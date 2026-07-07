"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_PROJECT_COLOR_PALETTE,
  useM2ZDashboard,
  useSiteSnapshotHistory,
} from "@/lib/m2z";
import type { SectionBackgroundConfig, EditableButtonData } from "@agencia/m2z-control";
import type { ProjectColorPalette } from "@agencia/m2z-dashboard";
import { useM2ZControl } from "@/lib/m2z";
import { useEditSessionActive } from "@/lib/m2z/edit-session";
import { buildPageBaseline } from "@/lib/page-baseline";
import { publishPage } from "@/lib/content/page-store";
import { LOGIN_PATH } from "@/lib/auth-routes";
import { type PageSlug } from "@/lib/snapshots/defaults";
import { getSectionBackgroundsForSlug } from "@/lib/section-backgrounds";
import { setAtPathSimple, setValueAtPathSimple, patchObjectAtPath } from "@/lib/snapshots/path";

export type PageSnapshot = Record<string, unknown> & {
  theme?: ProjectColorPalette;
  sectionBackgrounds?: Record<string, SectionBackgroundConfig>;
};

interface PageContextValue {
  slug: PageSlug;
  state: PageSnapshot;
  setField: (path: string, value: string) => void;
  setPathValue: (path: string, value: unknown) => void;
  update: (patch: Partial<PageSnapshot>) => void;
  updatePalette: (patch: Partial<ProjectColorPalette>) => void;
  patchSectionBackground: (
    sectionId: string,
    patch: Partial<SectionBackgroundConfig>,
  ) => void;
  patchButton: (path: string, patch: Partial<EditableButtonData>) => void;
  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;
  isDirty: boolean;
  isPublishing: boolean;
  publishError: string | null;
  publish: () => Promise<void>;
}

const PageContext = createContext<PageContextValue | null>(null);

const DEFAULT_THEME = DEFAULT_PROJECT_COLOR_PALETTE;

const noop = () => {};
const noopAsync = async () => {};

function PageProviderView({
  slug,
  children,
  initialPublished,
}: {
  slug: PageSlug;
  children: ReactNode;
  initialPublished?: PageSnapshot | null;
}) {
  const state = useMemo(
    () => buildPageBaseline(slug, initialPublished),
    [slug, initialPublished],
  );

  const value = useMemo<PageContextValue>(
    () => ({
      slug,
      state,
      setField: noop,
      setPathValue: noop,
      update: noop,
      updatePalette: noop,
      patchSectionBackground: noop,
      patchButton: noop,
      settingsOpen: false,
      setSettingsOpen: noop,
      isDirty: false,
      isPublishing: false,
      publishError: null,
      publish: noopAsync,
    }),
    [slug, state],
  );

  return <PageContext.Provider value={value}>{children}</PageContext.Provider>;
}

function PageProviderEdit({
  slug,
  children,
  initialPublished,
}: {
  slug: PageSlug;
  children: ReactNode;
  initialPublished?: PageSnapshot | null;
}) {
  const dashboard = useM2ZDashboard();
  const {
    createDefaultSectionBackground,
    isSessionExpiredError,
    SessionExpiredError,
    useEditorToast,
  } = useM2ZControl();
  const toast = useEditorToast();
  const { handleSessionExpired } = dashboard;

  const baseline = useMemo(
    () => buildPageBaseline(slug, initialPublished),
    [slug, initialPublished],
  );

  const [state, setState] = useState<PageSnapshot>(baseline);
  const [publishedSnapshot, setPublishedSnapshot] = useState<PageSnapshot>(baseline);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishError, setPublishError] = useState<string | null>(null);

  const isDirty = useMemo(
    () => JSON.stringify(state) !== JSON.stringify(publishedSnapshot),
    [state, publishedSnapshot],
  );

  useSiteSnapshotHistory(
    () => state,
    (snapshot) => setState(snapshot as PageSnapshot),
    [state],
  );

  const setField = useCallback((path: string, value: string) => {
    setState((prev) => setAtPathSimple(prev, path, value));
  }, []);

  const setPathValue = useCallback((path: string, value: unknown) => {
    setState((prev) => setValueAtPathSimple(prev, path, value));
  }, []);

  const update = useCallback((patch: Partial<PageSnapshot>) => {
    setState((prev) => ({ ...prev, ...patch }));
  }, []);

  const updatePalette = useCallback(
    (patch: Partial<ProjectColorPalette>) => {
      setState((prev) => {
        const theme = { ...DEFAULT_THEME, ...prev.theme, ...patch };
        dashboard.applyProjectColorPalette(theme);
        return { ...prev, theme };
      });
    },
    [dashboard],
  );

  const patchSectionBackground = useCallback(
    (sectionId: string, patch: Partial<SectionBackgroundConfig>) => {
      setState((prev) => {
        const slugDefaults = getSectionBackgroundsForSlug(slug);
        const backgrounds = {
          ...slugDefaults,
          ...(prev.sectionBackgrounds ?? {}),
        };
        const current =
          backgrounds[sectionId] ??
          createDefaultSectionBackground({ kind: "solid", color: "#ffffff" });
        return {
          ...prev,
          sectionBackgrounds: {
            ...backgrounds,
            [sectionId]: { ...current, ...patch },
          },
        };
      });
    },
    [slug, createDefaultSectionBackground],
  );

  const patchButton = useCallback((path: string, patch: Partial<EditableButtonData>) => {
    setState((prev) => patchObjectAtPath(prev, path, patch as Record<string, unknown>));
  }, []);

  const publishFn = useCallback(async () => {
    setIsPublishing(true);
    setPublishError(null);
    try {
      const token = dashboard.getStoredToken();
      if (!token) {
        throw new SessionExpiredError();
      }

      const result = await fetch(`/api/content/${slug}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ snapshot: state }),
      });

      if (!result.ok) {
        const body = (await result.json()) as { message?: string };
        if (result.status === 401) {
          throw new SessionExpiredError();
        }
        throw new Error(body.message ?? "Falha ao publicar");
      }

      setPublishedSnapshot(state);
      toast.success("Alterações publicadas");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro ao publicar";
      if (isSessionExpiredError(error)) {
        toast.error(message);
        window.setTimeout(() => {
          handleSessionExpired({ returnTo: window.location.href, loginPath: LOGIN_PATH });
        }, 400);
        return;
      }
      setPublishError(message);
      toast.error(message);
    } finally {
      setIsPublishing(false);
    }
  }, [slug, state, dashboard, toast, isSessionExpiredError, handleSessionExpired, SessionExpiredError]);

  const value = useMemo(
    () => ({
      slug,
      state,
      setField,
      setPathValue,
      update,
      updatePalette,
      patchSectionBackground,
      patchButton,
      settingsOpen,
      setSettingsOpen,
      isDirty,
      isPublishing,
      publishError,
      publish: publishFn,
    }),
    [
      slug,
      state,
      setField,
      setPathValue,
      update,
      updatePalette,
      patchSectionBackground,
      patchButton,
      settingsOpen,
      isDirty,
      isPublishing,
      publishError,
      publishFn,
    ],
  );

  return <PageContext.Provider value={value}>{children}</PageContext.Provider>;
}

export function PageProvider({
  slug,
  children,
  initialPublished,
}: {
  slug: PageSlug;
  children: ReactNode;
  initialPublished?: PageSnapshot | null;
}) {
  const editSession = useEditSessionActive();

  if (editSession) {
    return (
      <PageProviderEdit slug={slug} initialPublished={initialPublished}>
        {children}
      </PageProviderEdit>
    );
  }

  return (
    <PageProviderView slug={slug} initialPublished={initialPublished}>
      {children}
    </PageProviderView>
  );
}

export function usePageContext(): PageContextValue {
  const ctx = useContext(PageContext);
  if (!ctx) throw new Error("usePageContext must be used within PageProvider");
  return ctx;
}

export function usePageContextOptional(): PageContextValue | null {
  return useContext(PageContext);
}
