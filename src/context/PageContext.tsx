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
import { publishPage } from "@/lib/content/page-store";
import {
  createDefaultSnapshot,
  mergeSnapshots,
  type PageSlug,
} from "@/lib/snapshots/defaults";
import { getSectionBackgroundsForSlug } from "@/lib/section-backgrounds";
import { setAtPathSimple, patchObjectAtPath } from "@/lib/snapshots/path";

export type PageSnapshot = Record<string, unknown> & {
  theme?: ProjectColorPalette;
  sectionBackgrounds?: Record<string, SectionBackgroundConfig>;
};

interface PageContextValue {
  slug: PageSlug;
  state: PageSnapshot;
  setField: (path: string, value: string) => void;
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

export function PageProvider({
  slug,
  children,
  initialPublished,
}: {
  slug: PageSlug;
  children: ReactNode;
  initialPublished?: PageSnapshot | null;
}) {
  const dashboard = useM2ZDashboard();
  const control = useM2ZControl();
  const { createDefaultSectionBackground } = control;

  const baseline = useMemo(() => {
    const defaults = {
      ...createDefaultSnapshot(slug),
      theme: DEFAULT_THEME,
    } as PageSnapshot;
    if (!initialPublished) return defaults;
    return {
      ...mergeSnapshots(defaults, initialPublished),
      theme: { ...DEFAULT_THEME, ...initialPublished.theme },
      sectionBackgrounds: {
        ...getSectionBackgroundsForSlug(slug),
        ...defaults.sectionBackgrounds,
        ...initialPublished.sectionBackgrounds,
      },
    } as PageSnapshot;
  }, [slug, initialPublished]);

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

  const update = useCallback((patch: Partial<PageSnapshot>) => {
    setState((prev) => ({ ...prev, ...patch }));
  }, []);

  const updatePalette = useCallback((patch: Partial<ProjectColorPalette>) => {
    setState((prev) => {
      const theme = { ...DEFAULT_THEME, ...prev.theme, ...patch };
      dashboard.applyProjectColorPalette(theme);
      return { ...prev, theme };
    });
  }, [dashboard]);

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
      if (!token) throw new Error("Sessão expirada. Faça login novamente.");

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
          throw new Error("Sessão expirada. Faça login novamente.");
        }
        throw new Error(body.message ?? "Falha ao publicar");
      }

      setPublishedSnapshot(state);
    } catch (error) {
      setPublishError(error instanceof Error ? error.message : "Erro ao publicar");
    } finally {
      setIsPublishing(false);
    }
  }, [slug, state, dashboard]);

  const value = useMemo(
    () => ({
      slug,
      state,
      setField,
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

export function usePageContext(): PageContextValue {
  const ctx = useContext(PageContext);
  if (!ctx) throw new Error("usePageContext must be used within PageProvider");
  return ctx;
}

export function usePageContextOptional(): PageContextValue | null {
  return useContext(PageContext);
}
