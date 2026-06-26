"use client";
import { createContext, useState, useCallback, useEffect, useMemo, useContext, useRef, useSyncExternalStore, useId } from 'react';
import { jsx, jsxs, Fragment } from 'react/jsx-runtime';
import { createPortal } from 'react-dom';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useSensors, useSensor, PointerSensor, DndContext, DragOverlay } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// src/context/M2ZAuthProvider.tsx

// src/lib/auth-roles.ts
var MASTER_ROLES = ["admin"];
function isMasterRole(role) {
  return MASTER_ROLES.includes(role);
}
function isMasterAdmin(user) {
  return Boolean(user && isMasterRole(user.role));
}
function suggestsMasterLogin(email) {
  return /@m2z\.com\.br$/i.test(email.trim());
}

// src/lib/api/client.ts
var M2ZApiError = class extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
    this.name = "M2ZApiError";
  }
  status;
};
function resolveApiBase(baseUrl) {
  const trimmed = baseUrl.replace(/\/$/, "");
  return trimmed || "/api";
}
async function m2zFetch(config, path, options = {}) {
  const { token, skipSiteId, headers: customHeaders, ...init } = options;
  const base = resolveApiBase(config.baseUrl);
  const headers = new Headers(customHeaders);
  if (!headers.has("Content-Type") && !(init.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  if (!skipSiteId && config.siteId) {
    headers.set("siteid", config.siteId);
  }
  const response = await fetch(`${base}${path}`, { ...init, headers });
  if (!response.ok) {
    let message = `Erro ${response.status}`;
    try {
      const body = await response.json();
      if (body.message) message = body.message;
    } catch {
    }
    throw new M2ZApiError(message, response.status);
  }
  if (response.status === 204) return void 0;
  return await response.json();
}

// src/lib/api/auth.ts
var TOKEN_KEY = "m2z_auth_token";
var USER_KEY = "m2z_auth_user";
function getStoredToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}
function getStoredUser() {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
function persistAuth(data) {
  localStorage.setItem(TOKEN_KEY, data.token);
  localStorage.setItem(USER_KEY, JSON.stringify(data.user));
}
function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}
function isSiteAccessError(err) {
  if (!(err instanceof M2ZApiError)) return false;
  const msg = err.message.toLowerCase();
  return msg.includes("site id") || msg.includes("siteid") || msg.includes("autorizado") || msg.includes("projeto") || msg.includes("n\xE3o encontrado");
}
async function loginRequest(config, email, password, skipSiteId) {
  return m2zFetch(config, "/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
    skipSiteId
  });
}
async function login(config, email, password, options) {
  const useMasterFirst = options?.master ?? suggestsMasterLogin(email);
  if (useMasterFirst) {
    const data = await loginRequest(config, email, password, true);
    persistAuth(data);
    return data;
  }
  try {
    const data = await loginRequest(config, email, password, false);
    persistAuth(data);
    return data;
  } catch (err) {
    if (!isSiteAccessError(err)) throw err;
    const data = await loginRequest(config, email, password, true);
    if (!isMasterRole(data.user.role)) {
      throw err;
    }
    persistAuth(data);
    return data;
  }
}
async function fetchMe(config, token) {
  return m2zFetch(config, "/auth/me", { token });
}
var M2ZAuthContext = createContext(null);
function M2ZAuthProvider({ config, children }) {
  const [user, setUser] = useState(() => getStoredUser());
  const [token, setToken] = useState(() => getStoredToken());
  const [isLoading, setIsLoading] = useState(true);
  const refresh = useCallback(async () => {
    const stored = getStoredToken();
    if (!stored) {
      setUser(null);
      setToken(null);
      setIsLoading(false);
      return;
    }
    try {
      const data = await fetchMe(config, stored);
      persistAuth(data);
      setUser(data.user);
      setToken(data.token);
    } catch {
      clearAuth();
      setUser(null);
      setToken(null);
    } finally {
      setIsLoading(false);
    }
  }, [config]);
  useEffect(() => {
    void refresh();
  }, [refresh]);
  const login2 = useCallback(
    async (email, password, options) => {
      const data = await login(config, email, password, options);
      setUser(data.user);
      setToken(data.token);
    },
    [config]
  );
  const logout = useCallback(() => {
    clearAuth();
    setUser(null);
    setToken(null);
  }, []);
  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token && user),
      isMasterAdmin: isMasterAdmin(user),
      isLoading,
      login: login2,
      logout,
      refresh
    }),
    [user, token, isLoading, login2, logout, refresh]
  );
  return /* @__PURE__ */ jsx(M2ZAuthContext.Provider, { value, children });
}
function useM2ZAuth() {
  const ctx = useContext(M2ZAuthContext);
  if (!ctx) {
    throw new Error("useM2ZAuth deve ser usado dentro de M2ZAuthProvider");
  }
  return ctx;
}

// src/lib/url-edit-mode.ts
var EDIT_MODE_PARAM = "mode";
var EDIT_MODE_VALUE = "edit";
function readEditModeFromUrl() {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get(EDIT_MODE_PARAM) === EDIT_MODE_VALUE;
}
function setEditModeInUrl(enabled) {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  if (enabled) {
    url.searchParams.set(EDIT_MODE_PARAM, EDIT_MODE_VALUE);
  } else {
    url.searchParams.delete(EDIT_MODE_PARAM);
  }
  window.history.replaceState({}, "", url.toString());
  window.dispatchEvent(new PopStateEvent("popstate"));
}
function buildEditorPageHref(path) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(normalized, "http://local");
  url.searchParams.set(EDIT_MODE_PARAM, EDIT_MODE_VALUE);
  return `${url.pathname}${url.search}`;
}
function subscribeEditModeUrl(onStoreChange) {
  window.addEventListener("popstate", onStoreChange);
  const { pushState, replaceState } = history;
  history.pushState = function(...args) {
    pushState.apply(history, args);
    onStoreChange();
  };
  history.replaceState = function(...args) {
    replaceState.apply(history, args);
    onStoreChange();
  };
  return () => {
    window.removeEventListener("popstate", onStoreChange);
    history.pushState = pushState;
    history.replaceState = replaceState;
  };
}
var EditModeContext = createContext({
  mode: "view",
  isEditEnabled: false,
  isEditorSession: false,
  isEditUrlActive: false,
  setEditMode: () => {
  }
});
function useEditModeUrlParam() {
  return useSyncExternalStore(
    subscribeEditModeUrl,
    readEditModeFromUrl,
    () => false
  );
}
function EditModeProvider({ children, forceEdit }) {
  const { isAuthenticated } = useM2ZAuth();
  const isEditUrlActive = useEditModeUrlParam();
  const isEditorSession = isAuthenticated;
  const isEditEnabled = forceEdit === true || forceEdit !== false && isAuthenticated && isEditUrlActive;
  const mode = isEditEnabled ? "edit" : "view";
  const setEditMode = useCallback((edit) => {
    setEditModeInUrl(edit);
  }, []);
  const value = useMemo(
    () => ({
      mode,
      isEditEnabled,
      isEditorSession,
      isEditUrlActive,
      setEditMode
    }),
    [mode, isEditEnabled, isEditorSession, isEditUrlActive, setEditMode]
  );
  return /* @__PURE__ */ jsx(EditModeContext.Provider, { value, children });
}
function useEditMode() {
  return useContext(EditModeContext);
}
function useM2ZEditMode() {
  return useEditMode().mode;
}
var SiteEditHistoryContext = createContext(null);
var MAX_HISTORY = 60;
function snapshotsEqual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}
function SiteEditHistoryProvider({ children }) {
  const [stack, setStack] = useState({
    past: [],
    present: null,
    future: []
  });
  const restoringRef = useRef(false);
  const restoreHandlersRef = useRef(/* @__PURE__ */ new Set());
  const notifyRestore = useCallback((snapshot) => {
    restoringRef.current = true;
    for (const handler of restoreHandlersRef.current) {
      handler(snapshot);
    }
    queueMicrotask(() => {
      restoringRef.current = false;
    });
  }, []);
  const pushSnapshot = useCallback((snapshot) => {
    if (restoringRef.current) return;
    setStack((prev) => {
      if (prev.present !== null && snapshotsEqual(prev.present, snapshot)) {
        return prev;
      }
      return {
        past: prev.present !== null ? [...prev.past, prev.present].slice(-MAX_HISTORY) : prev.past,
        present: snapshot,
        future: []
      };
    });
  }, []);
  const undo = useCallback(() => {
    setStack((prev) => {
      if (prev.past.length === 0 || prev.present === null) return prev;
      const previous = prev.past[prev.past.length - 1];
      notifyRestore(previous);
      return {
        past: prev.past.slice(0, -1),
        present: previous,
        future: [prev.present, ...prev.future].slice(0, MAX_HISTORY)
      };
    });
  }, [notifyRestore]);
  const redo = useCallback(() => {
    setStack((prev) => {
      if (prev.future.length === 0) return prev;
      const next = prev.future[0];
      notifyRestore(next);
      return {
        past: prev.present !== null ? [...prev.past, prev.present].slice(-MAX_HISTORY) : prev.past,
        present: next,
        future: prev.future.slice(1)
      };
    });
  }, [notifyRestore]);
  const registerRestore = useCallback((handler) => {
    restoreHandlersRef.current.add(handler);
    return () => {
      restoreHandlersRef.current.delete(handler);
    };
  }, []);
  const value = useMemo(
    () => ({
      pushSnapshot,
      undo,
      redo,
      canUndo: stack.past.length > 0,
      canRedo: stack.future.length > 0,
      getPresentSnapshot: () => stack.present,
      registerRestore
    }),
    [
      pushSnapshot,
      undo,
      redo,
      stack.past.length,
      stack.future.length,
      stack.present,
      registerRestore
    ]
  );
  return /* @__PURE__ */ jsx(SiteEditHistoryContext.Provider, { value, children });
}
function useSiteEditHistory() {
  const ctx = useContext(SiteEditHistoryContext);
  if (!ctx) {
    throw new Error("useSiteEditHistory must be used within SiteEditHistoryProvider");
  }
  return ctx;
}
function useSiteEditHistoryOptional() {
  return useContext(SiteEditHistoryContext);
}
var PREVIEW_VIEWPORT_WIDTH = {
  desktop: null,
  tablet: 768,
  mobile: 390
};
var PreviewViewportContext = createContext(null);
function PreviewViewportProvider({ children }) {
  const [preset, setPreset] = useState("desktop");
  const value = useMemo(
    () => ({
      preset,
      setPreset,
      widthPx: PREVIEW_VIEWPORT_WIDTH[preset]
    }),
    [preset]
  );
  return /* @__PURE__ */ jsx(PreviewViewportContext.Provider, { value, children });
}
function usePreviewViewport() {
  const ctx = useContext(PreviewViewportContext);
  if (!ctx) {
    throw new Error("usePreviewViewport must be used within PreviewViewportProvider");
  }
  return ctx;
}
function usePreviewViewportOptional() {
  return useContext(PreviewViewportContext);
}
function M2ZProvider({ config, children, forceEdit }) {
  return /* @__PURE__ */ jsx(M2ZAuthProvider, { config, children: /* @__PURE__ */ jsx(EditModeProvider, { forceEdit, children: /* @__PURE__ */ jsx(SiteEditHistoryProvider, { children: /* @__PURE__ */ jsx(PreviewViewportProvider, { children }) }) }) });
}
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// src/lib/m2z-logo.ts
var M2Z_LOGO_SRC = "/m2z-symbol.svg";
var M2Z_LOGO_OFFICIAL_URL = "https://www.m2z.com.br/m2z/vectors/symbol_m2z.svg";
var M2Z_LOGO_VIEWBOX = "0 0 1039.22 1051.32";
var M2Z_LOGO_PATHS = [
  "M729.45,409c-103.26,91.57-253.45,91.82-357.7,2.67l-211.05-210.67,111.35-111.46,198.51,198.35.32-280.86,156.59-.14.8,280.47,198.09-197.85,111.35,111.46-208.27,208.03Z",
  "M295.96,1007.6l72.3-270.34-242.84,139.8-78.65-136.35,241.74-139.96L19.02,528l40.47-152.12,258.35,69.23c152.79,34.92,242.48,182.39,202.31,334.61l-72.03,268.71-152.15-40.83Z",
  "M736.61,815.06h281.71v113.56h-417.87v-58.98c0-133.01,70.9-179.44,200.78-203.29,56.47-10.67,77.8-15.06,77.8-33.88s-15.06-25.1-58.98-25.1c-63.37,0-113.56,15.06-158.74,42.67l-45.8-104.15c57.1-33.25,122.35-51.45,206.42-51.45,127.37,0,198.27,42.04,198.27,136.78s-77.8,117.33-188.86,138.66c-57.1,10.67-84.7,16.94-94.74,45.17Z"
];
function M2ZLogo({ className, title = "M2Z" }) {
  return /* @__PURE__ */ jsxs(
    "svg",
    {
      className: cn("m2z-logo", className),
      viewBox: M2Z_LOGO_VIEWBOX,
      xmlns: "http://www.w3.org/2000/svg",
      role: "img",
      "aria-label": title,
      children: [
        /* @__PURE__ */ jsx("title", { children: title }),
        M2Z_LOGO_PATHS.map((d) => /* @__PURE__ */ jsx("path", { d, fill: "currentColor" }, d.slice(0, 24)))
      ]
    }
  );
}
function EditorSessionSplash({
  message = "Carregando editor\u2026",
  className
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted || typeof document === "undefined") return null;
  return createPortal(
    /* @__PURE__ */ jsx(
      "div",
      {
        className: cn("m2z-editor-splash", className),
        role: "status",
        "aria-live": "polite",
        "aria-busy": "true",
        children: /* @__PURE__ */ jsxs("div", { className: "m2z-editor-splash__content", children: [
          /* @__PURE__ */ jsx("div", { className: "m2z-editor-splash__ring", "aria-hidden": "true", children: /* @__PURE__ */ jsx(M2ZLogo, { className: "m2z-editor-splash__logo", title: "M2Z" }) }),
          /* @__PURE__ */ jsx("p", { className: "m2z-editor-splash__message", children: message })
        ] })
      }
    ),
    document.body
  );
}

// src/lib/session-expired.ts
var DEFAULT_LOGIN_PATH = "/dashboard/login";
function buildLoginRedirectUrl(options) {
  if (typeof window === "undefined") return options?.loginPath ?? DEFAULT_LOGIN_PATH;
  const loginPath = options?.loginPath ?? DEFAULT_LOGIN_PATH;
  const url = new URL(loginPath, window.location.origin);
  const returnTo = options?.returnTo ?? `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (returnTo && returnTo !== loginPath && !returnTo.startsWith(loginPath)) {
    url.searchParams.set("returnTo", returnTo);
  }
  return url.toString();
}
function handleSessionExpired(options) {
  if (typeof window === "undefined") return;
  clearAuth();
  window.location.assign(buildLoginRedirectUrl(options));
}
function EditModeGuard({
  children,
  loginPath = DEFAULT_LOGIN_PATH,
  loadingMessage = "Preparando o editor\u2026",
  redirectMessage = "Redirecionando para login\u2026"
}) {
  const { isEditUrlActive } = useEditMode();
  const { isAuthenticated, isLoading } = useM2ZAuth();
  const awaitingSession = isEditUrlActive && (isLoading || !isAuthenticated);
  useEffect(() => {
    if (!isEditUrlActive || isLoading || isAuthenticated) return;
    const returnTo = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    window.location.assign(buildLoginRedirectUrl({ loginPath, returnTo }));
  }, [isEditUrlActive, isAuthenticated, isLoading, loginPath]);
  if (awaitingSession) {
    return /* @__PURE__ */ jsx(
      EditorSessionSplash,
      {
        message: isLoading ? loadingMessage : redirectMessage
      }
    );
  }
  return /* @__PURE__ */ jsx(Fragment, { children });
}
function IconPage({ className }) {
  return /* @__PURE__ */ jsxs("svg", { className, viewBox: "0 0 20 20", fill: "none", "aria-hidden": true, children: [
    /* @__PURE__ */ jsx(
      "path",
      {
        d: "M6 3.5h5l3.5 3.5V16a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 16V5A1.5 1.5 0 0 1 6 3.5Z",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinejoin: "round"
      }
    ),
    /* @__PURE__ */ jsx("path", { d: "M11 3.5V7h3.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinejoin: "round" })
  ] });
}
function normalizePath(path) {
  if (!path || path === "/") return "/";
  return path.replace(/\/+$/, "") || "/";
}
function pathsMatch(a, b) {
  return normalizePath(a) === normalizePath(b);
}
function EditorToolbarPagePicker({
  pages,
  currentPagePath = "/",
  pageTitle
}) {
  const listId = useId();
  const rootRef = useRef(null);
  const [open, setOpen] = useState(false);
  const current = pages.find((page) => pathsMatch(page.path, currentPagePath)) ?? pages.find((page) => page.label === pageTitle);
  const currentLabel = current?.label ?? pageTitle ?? "P\xE1gina";
  useEffect(() => {
    if (!open) return;
    function onPointerDown(event) {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }
    function onKeyDown(event) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);
  if (pages.length === 0) {
    return /* @__PURE__ */ jsxs("div", { className: "m2z-editor-toolbar__page-btn m2z-pointer-events-none m2z-opacity-80", children: [
      /* @__PURE__ */ jsx(IconPage, { className: "m2z-editor-toolbar__icon-sm" }),
      /* @__PURE__ */ jsx("span", { children: currentLabel })
    ] });
  }
  function navigate(path) {
    setOpen(false);
    const href = buildEditorPageHref(path);
    if (pathsMatch(path, currentPagePath)) return;
    window.location.assign(href);
  }
  return /* @__PURE__ */ jsxs("div", { ref: rootRef, className: "m2z-editor-toolbar__page-picker", children: [
    /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        className: "m2z-editor-toolbar__page-btn",
        "aria-haspopup": "listbox",
        "aria-expanded": open,
        "aria-controls": listId,
        onClick: () => setOpen((value) => !value),
        children: [
          /* @__PURE__ */ jsx(IconPage, { className: "m2z-editor-toolbar__icon-sm" }),
          /* @__PURE__ */ jsx("span", { className: "m2z-max-w-[9rem] m2z-truncate sm:m2z-max-w-[12rem]", children: currentLabel }),
          /* @__PURE__ */ jsx("svg", { viewBox: "0 0 12 12", className: "m2z-editor-toolbar__chevron", "aria-hidden": true, children: /* @__PURE__ */ jsx("path", { d: "M3 4.5 6 7.5 9 4.5", stroke: "currentColor", strokeWidth: "1.25", fill: "none" }) })
        ]
      }
    ),
    open ? /* @__PURE__ */ jsx("ul", { id: listId, className: "m2z-editor-toolbar__page-dropdown", role: "listbox", children: pages.map((page) => {
      const active = pathsMatch(page.path, currentPagePath);
      return /* @__PURE__ */ jsx("li", { role: "option", "aria-selected": active, children: /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          className: cn(
            "m2z-editor-toolbar__page-option",
            active && "m2z-editor-toolbar__page-option--active"
          ),
          onClick: () => navigate(page.path),
          children: page.label
        }
      ) }, page.slug ?? page.path);
    }) }) : null
  ] });
}
function IconUndo({ className }) {
  return /* @__PURE__ */ jsxs("svg", { className, viewBox: "0 0 20 20", fill: "none", "aria-hidden": true, children: [
    /* @__PURE__ */ jsx(
      "path",
      {
        d: "M6.5 4.5 3 8l3.5 3.5",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    ),
    /* @__PURE__ */ jsx(
      "path",
      {
        d: "M3 8h8.5a4.5 4.5 0 0 1 0 9H10",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    )
  ] });
}
function IconRedo({ className }) {
  return /* @__PURE__ */ jsxs("svg", { className, viewBox: "0 0 20 20", fill: "none", "aria-hidden": true, children: [
    /* @__PURE__ */ jsx(
      "path",
      {
        d: "M13.5 4.5 17 8l-3.5 3.5",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    ),
    /* @__PURE__ */ jsx(
      "path",
      {
        d: "M17 8H8.5a4.5 4.5 0 0 0 0 9H10",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    )
  ] });
}
function IconPencil({ className }) {
  return /* @__PURE__ */ jsx("svg", { className, viewBox: "0 0 20 20", fill: "none", "aria-hidden": true, children: /* @__PURE__ */ jsx(
    "path",
    {
      d: "M12.5 3.5 16.5 7.5 7 17H3v-4L12.5 3.5Z",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinejoin: "round"
    }
  ) });
}
function IconEye({ className }) {
  return /* @__PURE__ */ jsxs("svg", { className, viewBox: "0 0 20 20", fill: "none", "aria-hidden": true, children: [
    /* @__PURE__ */ jsx(
      "path",
      {
        d: "M2.5 10s2.5-5 7.5-5 7.5 5 7.5 5-2.5 5-7.5 5-7.5-5-7.5-5Z",
        stroke: "currentColor",
        strokeWidth: "1.5"
      }
    ),
    /* @__PURE__ */ jsx("circle", { cx: "10", cy: "10", r: "2.25", stroke: "currentColor", strokeWidth: "1.5" })
  ] });
}
function IconGear({ className }) {
  return /* @__PURE__ */ jsxs("svg", { className, viewBox: "0 0 20 20", fill: "none", "aria-hidden": true, children: [
    /* @__PURE__ */ jsx(
      "path",
      {
        d: "M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
        stroke: "currentColor",
        strokeWidth: "1.5"
      }
    ),
    /* @__PURE__ */ jsx(
      "path",
      {
        d: "M12.9 12.1 13.5 14l2 .35-.35 2-1.9.55-.55 1.9-2 .35-.55-1.9-1.9-.55-.35-2 1.9-.55.55-1.9ZM7.1 12.1l-.55 1.9-1.9.55-.35 2 2 .35.55 1.9 1.9-.55.35-2-.35-2-2-.35.55-1.9 1.9-.55.35-2-2-.35-.55-1.9Z",
        stroke: "currentColor",
        strokeWidth: "1.2",
        strokeLinejoin: "round"
      }
    )
  ] });
}
function IconLogout({ className }) {
  return /* @__PURE__ */ jsxs("svg", { className, viewBox: "0 0 20 20", fill: "none", "aria-hidden": true, children: [
    /* @__PURE__ */ jsx(
      "path",
      {
        d: "M8 3.5H5.5A1.5 1.5 0 0 0 4 5v10a1.5 1.5 0 0 0 1.5 1.5H8",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round"
      }
    ),
    /* @__PURE__ */ jsx(
      "path",
      {
        d: "M12 14.5 16 10l-4-4.5M16 10H8",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    )
  ] });
}
function IconCheck({ className }) {
  return /* @__PURE__ */ jsx("svg", { className, viewBox: "0 0 20 20", fill: "none", "aria-hidden": true, children: /* @__PURE__ */ jsx(
    "path",
    {
      d: "m5 10.5 3 3 7-7",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }
  ) });
}
function SiteEditorToolbar({
  pageTitle = "Home",
  pages = [],
  currentPagePath = "/",
  logoAlt = "M2Z",
  settingsHref = "/dashboard",
  dashboardHref = "/dashboard/leads",
  className,
  onLogout,
  onSettingsClick,
  publishLabel = "Publicado",
  publishDisabled = true,
  onPublish
}) {
  const { isEditUrlActive, isEditorSession, isEditEnabled, setEditMode } = useEditMode();
  const { user } = useM2ZAuth();
  const history2 = useSiteEditHistoryOptional();
  const canUndo = history2?.canUndo ?? false;
  const canRedo = history2?.canRedo ?? false;
  function handleUndo() {
    history2?.undo();
  }
  function handleRedo() {
    history2?.redo();
  }
  function handlePreview() {
    setEditMode(false);
  }
  function handleEdit() {
    setEditMode(true);
  }
  useEffect(() => {
    function onKeyDown(e) {
      if (!isEditEnabled || !history2) return;
      const mod = e.metaKey || e.ctrlKey;
      if (!mod || e.key.toLowerCase() !== "z") return;
      e.preventDefault();
      if (e.shiftKey) {
        if (canRedo) history2.redo();
      } else if (canUndo) {
        history2.undo();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isEditEnabled, history2, canUndo, canRedo]);
  if (!isEditUrlActive || !isEditorSession) return null;
  function handleExitEdit() {
    setEditMode(false);
    onLogout?.();
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("header", { className: cn("m2z-editor-toolbar", className), children: /* @__PURE__ */ jsxs("div", { className: "m2z-editor-toolbar__inner", children: [
      /* @__PURE__ */ jsxs("div", { className: "m2z-editor-toolbar__left", children: [
        /* @__PURE__ */ jsx("a", { href: "/", className: "m2z-editor-toolbar__brand", "aria-label": "M2Z", children: /* @__PURE__ */ jsx(
          M2ZLogo,
          {
            className: "m2z-editor-toolbar__logo m2z-text-white",
            title: logoAlt
          }
        ) }),
        /* @__PURE__ */ jsx("div", { className: "m2z-editor-toolbar__divider", "aria-hidden": true }),
        /* @__PURE__ */ jsx(
          EditorToolbarPagePicker,
          {
            pages,
            currentPagePath,
            pageTitle
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "m2z-editor-toolbar__center", children: [
        /* @__PURE__ */ jsxs("div", { className: "m2z-editor-toolbar__history", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "m2z-editor-toolbar__icon-btn",
              disabled: !canUndo,
              title: "Desfazer",
              "aria-label": "Desfazer",
              onClick: handleUndo,
              children: /* @__PURE__ */ jsx(IconUndo, { className: "m2z-editor-toolbar__icon" })
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "m2z-editor-toolbar__icon-btn",
              disabled: !canRedo,
              title: "Refazer",
              "aria-label": "Refazer",
              onClick: handleRedo,
              children: /* @__PURE__ */ jsx(IconRedo, { className: "m2z-editor-toolbar__icon" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "m2z-editor-toolbar__mode", role: "group", "aria-label": "Modo de visualiza\xE7\xE3o", children: [
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: cn(
                "m2z-editor-toolbar__mode-btn",
                isEditEnabled && "m2z-editor-toolbar__mode-btn--active"
              ),
              "aria-pressed": isEditEnabled,
              onClick: handleEdit,
              children: [
                /* @__PURE__ */ jsx(IconPencil, { className: "m2z-editor-toolbar__icon-sm" }),
                "Edit"
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: cn(
                "m2z-editor-toolbar__mode-btn",
                !isEditEnabled && "m2z-editor-toolbar__mode-btn--active"
              ),
              "aria-pressed": !isEditEnabled,
              onClick: handlePreview,
              children: [
                /* @__PURE__ */ jsx(IconEye, { className: "m2z-editor-toolbar__icon-sm" }),
                "Preview"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "m2z-editor-toolbar__right", children: [
        /* @__PURE__ */ jsxs("div", { className: "m2z-editor-toolbar__mode m2z-flex md:m2z-hidden", role: "group", "aria-label": "Modo", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: cn(
                "m2z-editor-toolbar__mode-btn",
                isEditEnabled && "m2z-editor-toolbar__mode-btn--active"
              ),
              "aria-pressed": isEditEnabled,
              onClick: handleEdit,
              children: "Edit"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: cn(
                "m2z-editor-toolbar__mode-btn",
                !isEditEnabled && "m2z-editor-toolbar__mode-btn--active"
              ),
              "aria-pressed": !isEditEnabled,
              onClick: handlePreview,
              children: "Preview"
            }
          )
        ] }),
        onSettingsClick ? /* @__PURE__ */ jsxs("button", { type: "button", className: "m2z-editor-toolbar__action", onClick: onSettingsClick, children: [
          /* @__PURE__ */ jsx(IconGear, { className: "m2z-editor-toolbar__icon-sm" }),
          "Configura\xE7\xF5es"
        ] }) : /* @__PURE__ */ jsxs("a", { href: settingsHref, className: "m2z-editor-toolbar__action", children: [
          /* @__PURE__ */ jsx(IconGear, { className: "m2z-editor-toolbar__icon-sm" }),
          "Configura\xE7\xF5es"
        ] }),
        /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            className: "m2z-editor-toolbar__action",
            onClick: handleExitEdit,
            title: "Sair do modo edi\xE7\xE3o",
            children: [
              /* @__PURE__ */ jsx(IconLogout, { className: "m2z-editor-toolbar__icon-sm" }),
              "Sair da edi\xE7\xE3o"
            ]
          }
        ),
        /* @__PURE__ */ jsx("a", { href: dashboardHref, className: "m2z-editor-toolbar__switch", children: "TROCAR" }),
        onPublish ? /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            className: cn(
              "m2z-editor-toolbar__publish",
              !publishDisabled && "m2z-editor-toolbar__publish--active"
            ),
            disabled: publishDisabled,
            title: publishDisabled ? "Nenhuma altera\xE7\xE3o pendente" : "Publicar altera\xE7\xF5es no site",
            "aria-label": publishLabel,
            onClick: onPublish,
            children: [
              publishDisabled ? /* @__PURE__ */ jsx(IconCheck, { className: "m2z-editor-toolbar__icon-sm" }) : null,
              publishLabel
            ]
          }
        ) : /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "m2z-editor-toolbar__saved",
            title: user?.email ? `Sess\xE3o: ${user.email}` : "Altera\xE7\xF5es salvas localmente",
            "aria-label": "Salvo",
            children: /* @__PURE__ */ jsx(IconCheck, { className: "m2z-editor-toolbar__icon-sm" })
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "m2z-editor-toolbar-spacer", "aria-hidden": true })
  ] });
}
function EditorPublishNotice({
  message,
  tone = "info",
  className
}) {
  if (!message) return null;
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: cn("m2z-editor-publish-notice", `m2z-editor-publish-notice--${tone}`, className),
      role: "status",
      "aria-live": "polite",
      children: [
        tone === "info" ? /* @__PURE__ */ jsx("span", { className: "m2z-editor-publish-notice__dot", "aria-hidden": true }) : null,
        /* @__PURE__ */ jsx("span", { children: message })
      ]
    }
  );
}

// src/lib/published-content-cache.ts
function shouldBypassPublishedContentCache(searchParams) {
  const mode = Array.isArray(searchParams.mode) ? searchParams.mode[0] : searchParams.mode;
  const preview = Array.isArray(searchParams.preview_frame) ? searchParams.preview_frame[0] : searchParams.preview_frame;
  return mode === "edit" || preview === "1";
}
async function syncPublishedContentAfterPublish(contentApiPath, options) {
  const maxAttempts = options?.maxAttempts ?? 6;
  const delayMs = options?.delayMs ?? 1200;
  const base = contentApiPath.replace(/\?.*$/, "");
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      const res = await fetch(`${base}?_t=${Date.now()}`, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data.snapshot) return data.snapshot;
      }
    } catch {
    }
    if (attempt < maxAttempts - 1) {
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  return null;
}

// src/lib/project-theme.ts
var DEFAULT_PROJECT_COLOR_PALETTE = {
  ink: "#1d1d1f",
  body: "#6e6e73",
  mute: "#aeaeb2",
  hairline: "#e8e8ed",
  canvas: "#ffffff",
  canvasSoft: "#f5f5f7",
  surface: "#fafafc",
  accent: "#1d1d1f",
  accentHover: "#333336"
};
var PROJECT_PALETTE_LABELS = {
  ink: "Texto principal",
  body: "Texto secund\xE1rio",
  mute: "Texto suave",
  hairline: "Bordas",
  canvas: "Fundo",
  canvasSoft: "Fundo suave",
  surface: "Superf\xEDcie",
  accent: "Destaque",
  accentHover: "Destaque hover"
};
var PROJECT_PALETTE_CSS_VARS = {
  ink: "--vc-ink",
  body: "--vc-body",
  mute: "--vc-mute",
  hairline: "--vc-hairline",
  canvas: "--vc-canvas",
  canvasSoft: "--vc-canvas-soft",
  surface: "--vc-surface",
  accent: "--vc-accent",
  accentHover: "--vc-accent-hover"
};
function applyProjectColorPalette(palette, target) {
  const el = target ?? (typeof document !== "undefined" ? document.documentElement : null);
  if (!el) return;
  for (const key of Object.keys(PROJECT_PALETTE_CSS_VARS)) {
    el.style.setProperty(PROJECT_PALETTE_CSS_VARS[key], palette[key]);
  }
}
function SettingsColorPicker({ label, value, onChange }) {
  const inputId = useId();
  const inputRef = useRef(null);
  const normalized = /^#[0-9a-f]{6}$/i.test(value) ? value : "#000000";
  const openPicker = () => {
    const input = inputRef.current;
    if (!input) return;
    if (typeof input.showPicker === "function") {
      void input.showPicker();
      return;
    }
    input.click();
  };
  return /* @__PURE__ */ jsxs("div", { className: "m2z-settings-palette__row", children: [
    /* @__PURE__ */ jsx("span", { className: "m2z-settings-palette__label", children: label }),
    /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        className: "m2z-settings-palette__picker",
        onClick: openPicker,
        "aria-label": `Escolher cor: ${label}`,
        children: [
          /* @__PURE__ */ jsx(
            "span",
            {
              className: "m2z-settings-palette__swatch",
              style: { backgroundColor: normalized },
              "aria-hidden": true
            }
          ),
          /* @__PURE__ */ jsx("span", { className: "m2z-settings-palette__hex", children: normalized.toUpperCase() })
        ]
      }
    ),
    /* @__PURE__ */ jsx(
      "input",
      {
        ref: inputRef,
        id: inputId,
        type: "color",
        className: "m2z-settings-palette__input-portal",
        value: normalized,
        onChange: (e) => onChange(e.target.value),
        tabIndex: -1,
        "aria-hidden": true
      }
    )
  ] });
}
function SiteSettingsPanel({
  open,
  palette,
  onPaletteChange,
  onClose,
  className
}) {
  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  useEffect(() => {
    applyProjectColorPalette(palette);
  }, [palette]);
  if (!open) return null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        className: "m2z-settings-backdrop",
        "aria-label": "Fechar configura\xE7\xF5es",
        onClick: onClose
      }
    ),
    /* @__PURE__ */ jsxs("aside", { className: cn("m2z-settings-panel", className), role: "dialog", "aria-label": "Configura\xE7\xF5es do site", children: [
      /* @__PURE__ */ jsxs("header", { className: "m2z-settings-panel__header", children: [
        /* @__PURE__ */ jsx("h2", { className: "m2z-settings-panel__title", children: "Configura\xE7\xF5es" }),
        /* @__PURE__ */ jsx("button", { type: "button", className: "m2z-settings-panel__close", onClick: onClose, "aria-label": "Fechar", children: "\xD7" })
      ] }),
      /* @__PURE__ */ jsxs("section", { className: "m2z-settings-panel__section", children: [
        /* @__PURE__ */ jsx("h3", { className: "m2z-settings-panel__subtitle", children: "Paleta de cores" }),
        /* @__PURE__ */ jsx("p", { className: "m2z-settings-panel__hint", children: "Tokens do projeto aplicados em tempo real na landing page." }),
        /* @__PURE__ */ jsx("div", { className: "m2z-settings-palette", children: Object.keys(PROJECT_PALETTE_LABELS).map((key) => /* @__PURE__ */ jsx(
          SettingsColorPicker,
          {
            label: PROJECT_PALETTE_LABELS[key],
            value: palette[key],
            onChange: (color) => onPaletteChange({ [key]: color })
          },
          key
        )) }),
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "m2z-settings-panel__reset",
            onClick: () => onPaletteChange(DEFAULT_PROJECT_COLOR_PALETTE),
            children: "Restaurar padr\xE3o"
          }
        )
      ] })
    ] })
  ] });
}
var PRESETS = [
  { id: "desktop", label: "Desktop" },
  { id: "tablet", label: "Tablet" },
  { id: "mobile", label: "Mobile" }
];
function PreviewViewportBar({ className }) {
  const { isEditUrlActive, isEditEnabled, isEditorSession } = useEditMode();
  const { preset, setPreset } = usePreviewViewport();
  if (!isEditUrlActive || !isEditorSession || isEditEnabled) return null;
  return /* @__PURE__ */ jsxs("div", { className: cn("m2z-preview-viewport-bar", className), role: "toolbar", "aria-label": "Tamanho da tela", children: [
    /* @__PURE__ */ jsx("span", { className: "m2z-preview-viewport-bar__label", children: "Viewport" }),
    /* @__PURE__ */ jsx("div", { className: "m2z-preview-viewport-bar__presets", role: "group", "aria-label": "Dispositivo", children: PRESETS.map((item) => {
      const width = PREVIEW_VIEWPORT_WIDTH[item.id];
      return /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          className: cn(
            "m2z-preview-viewport-bar__btn",
            preset === item.id && "m2z-preview-viewport-bar__btn--active"
          ),
          "aria-pressed": preset === item.id,
          onClick: () => setPreset(item.id),
          children: [
            item.label,
            width ? /* @__PURE__ */ jsxs("span", { className: "m2z-preview-viewport-bar__size", children: [
              width,
              "px"
            ] }) : null
          ]
        },
        item.id
      );
    }) }),
    /* @__PURE__ */ jsx("span", { className: "m2z-preview-viewport-bar__hint", children: "Preview usa o motor Chromium \u2014 media queries reais no iframe" })
  ] });
}

// src/lib/preview-snapshot.ts
var M2Z_PREVIEW_SNAPSHOT_KEY = "m2z:preview-snapshot";
function writePreviewSnapshot(snapshot) {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(M2Z_PREVIEW_SNAPSHOT_KEY, JSON.stringify(snapshot));
  } catch {
  }
}
function readPreviewSnapshot() {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(M2Z_PREVIEW_SNAPSHOT_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
function clearPreviewSnapshot() {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(M2Z_PREVIEW_SNAPSHOT_KEY);
}
function SitePreviewFrame({ widthPx, snapshot, className }) {
  const [src, setSrc] = useState(null);
  const history2 = useSiteEditHistoryOptional();
  const frameSrc = useMemo(() => {
    if (typeof window === "undefined") return null;
    const url = new URL(window.location.origin);
    url.pathname = "/";
    url.searchParams.set("preview_frame", "1");
    url.searchParams.delete("mode");
    return url.toString();
  }, []);
  useEffect(() => {
    const data = snapshot ?? history2?.getPresentSnapshot() ?? null;
    if (data) writePreviewSnapshot(data);
    setSrc(frameSrc);
  }, [snapshot, frameSrc, history2]);
  if (!src) {
    return /* @__PURE__ */ jsx("div", { className: cn("m2z-preview-frame m2z-preview-frame--loading", className), children: /* @__PURE__ */ jsx("p", { className: "m2z-preview-frame__loading", children: "Carregando preview\u2026" }) });
  }
  return /* @__PURE__ */ jsx("div", { className: cn("m2z-preview-frame", className), children: /* @__PURE__ */ jsx(
    "div",
    {
      className: "m2z-preview-frame__device",
      style: { width: widthPx, maxWidth: "100%" },
      children: /* @__PURE__ */ jsx(
        "iframe",
        {
          title: "Preview do site",
          src,
          className: "m2z-preview-frame__iframe",
          style: { width: widthPx, height: "100%" }
        },
        `${src}-${widthPx}`
      )
    }
  ) });
}
var DEBOUNCE_MS = 450;
function useSiteSnapshotHistory(getSnapshot, applySnapshot, deps) {
  const { pushSnapshot, registerRestore } = useSiteEditHistory();
  const applyRef = useRef(applySnapshot);
  const getRef = useRef(getSnapshot);
  applyRef.current = applySnapshot;
  getRef.current = getSnapshot;
  useEffect(() => registerRestore((s) => applyRef.current(s)), [registerRestore]);
  useEffect(() => {
    pushSnapshot(getRef.current());
  }, []);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      pushSnapshot(getRef.current());
    }, DEBOUNCE_MS);
    return () => window.clearTimeout(timer);
  }, deps);
  const pushNow = useCallback(() => {
    pushSnapshot(getRef.current());
  }, [pushSnapshot]);
  return { pushNow };
}

// src/lib/default-credentials.ts
function getDefaultLoginEmail() {
  return process.env.NEXT_PUBLIC_M2Z_LOGIN_EMAIL?.trim() || process.env.NEXT_PUBLIC_M2Z_ADMIN_EMAIL?.trim() || "admin@m2z.com.br";
}
function getDefaultLoginPassword() {
  return process.env.NEXT_PUBLIC_M2Z_LOGIN_PASSWORD?.trim() || process.env.NEXT_PUBLIC_M2Z_ADMIN_PASSWORD?.trim() || "00Catalisti@,,";
}
var M2Z_MASTER_DEFAULT_EMAIL = "admin@m2z.com.br";
var M2Z_MASTER_DEFAULT_PASSWORD = "00Catalisti@,,";
function shouldPrefillMasterLogin() {
  if (process.env.NEXT_PUBLIC_M2Z_PREFILL_LOGIN === "false") return false;
  return process.env.NODE_ENV === "development";
}
var prefill = shouldPrefillMasterLogin();
function LoginPage({
  title = "M2Z Control",
  subtitle = "Entre para gerenciar leads, integra\xE7\xF5es e editar o site.",
  onSuccess,
  className
}) {
  const { login: login2, isLoading } = useM2ZAuth();
  const [email, setEmail] = useState(prefill ? getDefaultLoginEmail() : "");
  const [password, setPassword] = useState(
    prefill ? getDefaultLoginPassword() : ""
  );
  const [masterMode, setMasterMode] = useState(prefill);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  useEffect(() => {
    setMasterMode(suggestsMasterLogin(email));
  }, [email]);
  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login2(email, password, { master: masterMode });
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha no login");
    } finally {
      setSubmitting(false);
    }
  }
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: cn(
        "m2z-dash-root m2z-flex m2z-min-h-screen m2z-items-center m2z-justify-center m2z-bg-m2z-canvas m2z-p-6",
        className
      ),
      children: /* @__PURE__ */ jsxs("div", { className: "m2z-w-full m2z-max-w-md m2z-rounded-linear-lg m2z-border m2z-border-m2z-line m2z-bg-m2z-surface m2z-p-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "m2z-mb-8 m2z-text-center", children: [
          /* @__PURE__ */ jsx(M2ZLogo, { className: "m2z-mx-auto m2z-mb-4 m2z-h-12 m2z-w-12 m2z-text-m2z-ink" }),
          /* @__PURE__ */ jsx("h1", { className: "m2z-font-display m2z-text-2xl m2z-font-semibold m2z-text-m2z-ink", children: title }),
          /* @__PURE__ */ jsx("p", { className: "m2z-mt-2 m2z-text-sm m2z-text-m2z-muted", children: subtitle })
        ] }),
        /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "m2z-space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "m2z-mb-1.5 m2z-block m2z-text-sm m2z-font-medium", children: "E-mail" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "email",
                required: true,
                autoComplete: "email",
                className: "m2z-dash-input",
                value: email,
                onChange: (e) => setEmail(e.target.value),
                disabled: submitting || isLoading
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "m2z-mb-1.5 m2z-block m2z-text-sm m2z-font-medium", children: "Senha" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "password",
                required: true,
                autoComplete: "current-password",
                className: "m2z-dash-input",
                value: password,
                onChange: (e) => setPassword(e.target.value),
                disabled: submitting || isLoading
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("label", { className: "m2z-flex m2z-cursor-pointer m2z-items-start m2z-gap-2 m2z-text-sm m2z-text-m2z-muted", children: [
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "checkbox",
                checked: masterMode,
                onChange: (e) => setMasterMode(e.target.checked),
                className: "m2z-mt-1",
                disabled: submitting || isLoading
              }
            ),
            /* @__PURE__ */ jsxs("span", { children: [
              /* @__PURE__ */ jsx("strong", { className: "m2z-font-medium m2z-text-m2z-ink", children: "Acesso master M2Z" }),
              /* @__PURE__ */ jsx("br", {}),
              "Equipe M2Z \u2014 entra em qualquer cliente (role admin na API)."
            ] })
          ] }),
          error && /* @__PURE__ */ jsx("p", { className: "m2z-rounded-linear-md m2z-border m2z-border-red-500/30 m2z-bg-red-500/10 m2z-px-3 m2z-py-2 m2z-text-sm m2z-text-red-300", children: error }),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "submit",
              disabled: submitting || isLoading,
              className: "m2z-dash-btn-primary m2z-w-full",
              children: submitting ? "Entrando\u2026" : "Entrar"
            }
          )
        ] })
      ] })
    }
  );
}

// src/lib/z-index.ts
var M2Z_DASH_Z = {
  EDITOR_TOOLBAR: 1200,
  SIDEBAR: 2e3,
  HEADER: 2100,
  MODAL: 2200,
  TOOLTIP: 2300
};
var M2Z_DASH_Z_CLASS = {
  editorToolbar: "m2z-z-editor-toolbar",
  sidebar: "m2z-z-dash-sidebar",
  header: "m2z-z-dash-header",
  modal: "m2z-z-dash-modal",
  tooltip: "m2z-z-dash-tooltip"
};
var defaultNav = [
  { id: "dashboard", label: "Dashboard", href: "/dashboard" },
  { id: "leads", label: "Leads", href: "/dashboard/leads" },
  { id: "integracoes", label: "Integra\xE7\xF5es", href: "/dashboard/integracoes" }
];
function DashboardLayout({
  children,
  activeNav = "leads",
  navItems = defaultNav,
  brandLabel = "M2Z Control",
  onNavigate,
  className
}) {
  const { user, logout, isMasterAdmin: isMasterAdmin2 } = useM2ZAuth();
  return /* @__PURE__ */ jsxs("div", { className: cn("m2z-dash-root m2z-flex m2z-min-h-screen m2z-bg-m2z-canvas", className), children: [
    /* @__PURE__ */ jsxs(
      "aside",
      {
        className: cn(
          "m2z-flex m2z-w-60 m2z-shrink-0 m2z-flex-col m2z-border-r m2z-border-m2z-line m2z-bg-m2z-sidebar",
          M2Z_DASH_Z_CLASS.sidebar
        ),
        children: [
          /* @__PURE__ */ jsxs("div", { className: "m2z-flex m2z-items-center m2z-gap-2.5 m2z-border-b m2z-border-m2z-line m2z-px-4 m2z-py-4", children: [
            /* @__PURE__ */ jsx(M2ZLogo, { className: "m2z-h-8 m2z-w-8 m2z-text-m2z-ink" }),
            /* @__PURE__ */ jsx("span", { className: "m2z-font-display m2z-text-sm m2z-font-semibold m2z-text-m2z-ink", children: brandLabel })
          ] }),
          /* @__PURE__ */ jsxs("nav", { className: "m2z-flex-1 m2z-p-3", children: [
            /* @__PURE__ */ jsx("p", { className: "m2z-mb-2 m2z-px-2 m2z-text-[11px] m2z-font-semibold m2z-uppercase m2z-tracking-wide m2z-text-m2z-muted", children: "Menu" }),
            /* @__PURE__ */ jsx("ul", { className: "m2z-space-y-0.5", children: navItems.map((item) => {
              const active = item.id === activeNav;
              return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  onClick: () => onNavigate?.(item.href),
                  className: cn(
                    "m2z-flex m2z-w-full m2z-items-center m2z-gap-2 m2z-rounded-linear-md m2z-px-3 m2z-py-2 m2z-text-left m2z-text-sm m2z-font-medium m2z-transition-colors",
                    active ? "m2z-bg-m2z-surface-2 m2z-text-m2z-ink" : "m2z-text-m2z-muted hover:m2z-bg-m2z-surface/80 hover:m2z-text-m2z-ink"
                  ),
                  children: item.label
                }
              ) }, item.id);
            }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "m2z-border-t m2z-border-m2z-line m2z-p-3", children: [
            user && /* @__PURE__ */ jsxs("div", { className: "m2z-mb-3 m2z-rounded-linear-md m2z-bg-m2z-surface/80 m2z-p-3", children: [
              /* @__PURE__ */ jsxs("div", { className: "m2z-flex m2z-items-center m2z-gap-2", children: [
                /* @__PURE__ */ jsx("p", { className: "m2z-truncate m2z-text-sm m2z-font-medium m2z-text-m2z-ink", children: user.name }),
                isMasterAdmin2 && /* @__PURE__ */ jsx("span", { className: "m2z-shrink-0 m2z-rounded-full m2z-bg-m2z-primary/20 m2z-px-1.5 m2z-py-0.5 m2z-text-[9px] m2z-font-semibold m2z-uppercase m2z-text-m2z-primary-hover", children: "Master" })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "m2z-truncate m2z-text-xs m2z-text-m2z-muted", children: user.email })
            ] }),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                onClick: logout,
                className: "m2z-dash-btn-ghost m2z-w-full m2z-text-xs",
                children: "Sair"
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsx("main", { className: "m2z-flex m2z-min-w-0 m2z-flex-1 m2z-flex-col m2z-bg-m2z-canvas", children })
  ] });
}

// src/lib/api/leads.ts
async function fetchKanban(config, token) {
  return m2zFetch(
    config,
    `/leads/kanban?siteId=${encodeURIComponent(config.siteId)}`,
    { token }
  );
}
async function moveLeadToStage(config, token, leadId, baseStageId, order) {
  return m2zFetch(config, `/leads/${leadId}/stage`, {
    method: "PUT",
    token,
    body: JSON.stringify({ baseStageId, order })
  });
}
function formatRelativeTime(dateStr) {
  const date = new Date(dateStr);
  const diffMs = Date.now() - date.getTime();
  const days = Math.floor(diffMs / (1e3 * 60 * 60 * 24));
  if (days === 0) return "hoje";
  if (days === 1) return "h\xE1 1 dia";
  return `h\xE1 ${days} dias`;
}
function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(value ?? 0);
}
function pickCustomField(fields, ...keys) {
  if (!fields) return "";
  for (const key of keys) {
    const val = fields[key];
    if (val != null && String(val).trim()) return String(val);
  }
  return "";
}
function LeadCard({
  name,
  email,
  phone,
  value,
  score,
  customFields,
  utmSource,
  utmMedium,
  createdAt,
  id
}) {
  const company = pickCustomField(customFields, "company", "empresa", "Nome da empresa");
  const product = pickCustomField(
    customFields,
    "product",
    "produto",
    "Qual produto voc\xEA precisa?"
  );
  const sourceLabel = utmMedium === "cpc" || utmSource === "google" ? "Google Ads" : utmSource || "M2Z_Lead";
  return /* @__PURE__ */ jsxs("article", { className: "m2z-rounded-linear-md m2z-border m2z-border-m2z-line m2z-bg-m2z-surface m2z-p-3.5", children: [
    /* @__PURE__ */ jsxs("div", { className: "m2z-mb-2 m2z-flex m2z-items-start m2z-justify-between m2z-gap-2", children: [
      /* @__PURE__ */ jsx("h3", { className: "m2z-font-semibold m2z-leading-tight m2z-text-m2z-ink", children: name }),
      score != null && /* @__PURE__ */ jsx("span", { className: "m2z-shrink-0 m2z-rounded-linear-sm m2z-bg-m2z-surface-2 m2z-px-2 m2z-py-0.5 m2z-text-xs m2z-font-medium m2z-text-m2z-ink-muted", children: score })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "m2z-space-y-1 m2z-text-sm m2z-text-m2z-muted", children: [
      /* @__PURE__ */ jsx("p", { children: email }),
      phone && /* @__PURE__ */ jsx("p", { children: phone })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "m2z-mt-2 m2z-text-sm m2z-font-semibold m2z-text-m2z-success", children: formatCurrency(value) }),
    company && /* @__PURE__ */ jsxs("p", { className: "m2z-mt-2 m2z-text-xs m2z-text-m2z-muted", children: [
      /* @__PURE__ */ jsx("span", { className: "m2z-font-medium m2z-text-m2z-ink-muted", children: "Empresa" }),
      /* @__PURE__ */ jsx("br", {}),
      company
    ] }),
    product && /* @__PURE__ */ jsxs("p", { className: "m2z-mt-2 m2z-text-xs m2z-text-m2z-muted", children: [
      /* @__PURE__ */ jsx("span", { className: "m2z-font-medium m2z-text-m2z-ink-muted", children: "Produto" }),
      /* @__PURE__ */ jsx("br", {}),
      product
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "m2z-mt-3 m2z-flex m2z-flex-wrap m2z-gap-1.5", children: [
      /* @__PURE__ */ jsx("span", { className: "m2z-dash-badge", children: "M2Z_Lead" }),
      /* @__PURE__ */ jsx("span", { className: "m2z-dash-badge", children: sourceLabel })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "m2z-mt-3 m2z-flex m2z-items-center m2z-justify-between m2z-text-xs m2z-text-m2z-muted", children: [
      /* @__PURE__ */ jsx("span", { children: formatRelativeTime(createdAt) }),
      /* @__PURE__ */ jsx("span", { className: "m2z-font-mono m2z-text-[10px]", children: id.slice(-8) })
    ] })
  ] });
}
function SortableLead({ lead }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: lead._id, data: { lead, stageId: lead.stageId } });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1
  };
  return /* @__PURE__ */ jsx("div", { ref: setNodeRef, style, ...attributes, ...listeners, children: /* @__PURE__ */ jsx(
    LeadCard,
    {
      id: lead._id,
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      value: lead.value,
      score: lead.score,
      customFields: lead.customFields,
      utmSource: lead.utm_source,
      utmMedium: lead.utm_medium,
      createdAt: lead.createdAt
    }
  ) });
}
function KanbanColumnView({ column }) {
  return /* @__PURE__ */ jsxs("div", { className: "m2z-flex m2z-w-72 m2z-shrink-0 m2z-flex-col", children: [
    /* @__PURE__ */ jsxs("header", { className: "m2z-mb-3 m2z-flex m2z-items-center m2z-justify-between", children: [
      /* @__PURE__ */ jsx("h2", { className: "m2z-text-sm m2z-font-semibold", children: column.name }),
      /* @__PURE__ */ jsx("span", { className: "m2z-rounded-full m2z-bg-m2z-surface m2z-px-2 m2z-py-0.5 m2z-text-xs m2z-font-medium", children: column.total })
    ] }),
    /* @__PURE__ */ jsx(
      SortableContext,
      {
        items: column.leads.map((l) => l._id),
        strategy: verticalListSortingStrategy,
        children: /* @__PURE__ */ jsxs("div", { className: "m2z-flex m2z-min-h-[120px] m2z-flex-col m2z-gap-2 m2z-rounded-linear-lg m2z-border m2z-border-m2z-line m2z-bg-m2z-surface/60 m2z-p-2", children: [
          column.leads.map((lead) => /* @__PURE__ */ jsx(SortableLead, { lead }, lead._id)),
          column.leads.length === 0 && /* @__PURE__ */ jsx("p", { className: "m2z-py-8 m2z-text-center m2z-text-xs m2z-text-m2z-muted", children: "Vazio" })
        ] })
      }
    )
  ] });
}
function LeadsKanban({
  config,
  title = "Gest\xE3o de Leads",
  className
}) {
  const { token } = useM2ZAuth();
  const [columns, setColumns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeLead, setActiveLead] = useState(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );
  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchKanban(config, token);
      setColumns(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao carregar leads");
    } finally {
      setLoading(false);
    }
  }, [config, token]);
  useEffect(() => {
    void load();
  }, [load]);
  async function handleDragEnd(event) {
    setActiveLead(null);
    const { active, over } = event;
    if (!over || !token) return;
    const leadId = String(active.id);
    const fromStageId = active.data.current.stageId;
    let toStageId = fromStageId;
    const overData = over.data.current;
    if (overData?.stageId) {
      toStageId = overData.stageId;
    } else if (overData?.lead) {
      toStageId = overData.lead.stageId;
    } else {
      const col = columns.find((c) => c.leads.some((l) => l._id === over.id));
      if (col) toStageId = col._id;
    }
    if (fromStageId === toStageId) return;
    setColumns((prev) => {
      const next = prev.map((col) => ({ ...col, leads: [...col.leads] }));
      let movedLead;
      for (const col of next) {
        const idx = col.leads.findIndex((l) => l._id === leadId);
        if (idx >= 0) {
          movedLead = col.leads.splice(idx, 1)[0];
          col.total -= 1;
          break;
        }
      }
      if (!movedLead) return prev;
      const target = next.find((c) => c._id === toStageId);
      if (target) {
        movedLead = { ...movedLead, stageId: toStageId };
        target.leads.unshift(movedLead);
        target.total += 1;
      }
      return next;
    });
    try {
      await moveLeadToStage(config, token, leadId, toStageId, 0);
    } catch {
      void load();
    }
  }
  function handleDragStart(event) {
    const lead = event.active.data.current.lead;
    setActiveLead(lead);
  }
  return /* @__PURE__ */ jsxs("div", { className: cn("m2z-flex m2z-min-h-0 m2z-flex-1 m2z-flex-col", className), children: [
    /* @__PURE__ */ jsxs(
      "header",
      {
        className: cn(
          "m2z-flex m2z-items-center m2z-justify-between m2z-border-b m2z-border-m2z-line m2z-px-6 m2z-py-4",
          M2Z_DASH_Z_CLASS.header
        ),
        children: [
          /* @__PURE__ */ jsx("h1", { className: "m2z-font-display m2z-text-xl m2z-font-semibold", children: title }),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => void load(),
              className: "m2z-dash-btn-ghost",
              "aria-label": "Atualizar",
              children: "\u21BB"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "m2z-min-h-0 m2z-flex-1 m2z-overflow-x-auto m2z-p-6", children: [
      loading && /* @__PURE__ */ jsx("p", { className: "m2z-text-sm m2z-text-m2z-muted", children: "Carregando kanban\u2026" }),
      error && /* @__PURE__ */ jsx("p", { className: "m2z-rounded-linear-md m2z-border m2z-border-red-500/30 m2z-bg-red-500/10 m2z-px-3 m2z-py-2 m2z-text-sm m2z-text-red-300", children: error }),
      !loading && !error && /* @__PURE__ */ jsxs(
        DndContext,
        {
          sensors,
          onDragStart: handleDragStart,
          onDragEnd: (e) => void handleDragEnd(e),
          children: [
            /* @__PURE__ */ jsx("div", { className: "m2z-flex m2z-gap-4", children: columns.map((column) => /* @__PURE__ */ jsx(KanbanColumnView, { column }, column._id)) }),
            /* @__PURE__ */ jsx(DragOverlay, { children: activeLead ? /* @__PURE__ */ jsx(
              LeadCard,
              {
                id: activeLead._id,
                name: activeLead.name,
                email: activeLead.email,
                phone: activeLead.phone,
                value: activeLead.value,
                score: activeLead.score,
                customFields: activeLead.customFields,
                utmSource: activeLead.utm_source,
                utmMedium: activeLead.utm_medium,
                createdAt: activeLead.createdAt
              }
            ) : null })
          ]
        }
      )
    ] })
  ] });
}

// src/lib/api/integrations.ts
async function fetchProjectConfig(config) {
  return m2zFetch(
    config,
    `/project-config/${encodeURIComponent(config.siteId)}`
  );
}
async function saveIntegrations(config, token, integrations, existing) {
  return m2zFetch(
    config,
    `/project-config/${encodeURIComponent(config.siteId)}`,
    {
      method: "POST",
      token,
      body: JSON.stringify({
        domain: existing.domain,
        pages: existing.pages,
        theme: existing.theme,
        integrations: { ...existing.integrations, ...integrations },
        blogEnabled: existing.blogEnabled
      })
    }
  );
}
async function fetchIntegrationsStatus(config, token) {
  return m2zFetch(
    config,
    `/integrations/${encodeURIComponent(config.siteId)}/status`,
    { token }
  );
}
function buildGoogleOAuthUrl(config, userId, returnUrl) {
  const base = config.baseUrl.replace(/\/$/, "");
  const params = new URLSearchParams({
    siteId: config.siteId,
    userId,
    returnUrl
  });
  return `${base}/integrations/google/authorize?${params}`;
}
var emptyIntegrations = {
  rdStationToken: "",
  metaPixelId: "",
  metaAccessToken: "",
  googleAdsCID: "",
  googleGtmTag: "",
  googleGA4Tag: ""
};
function IntegrationsForm({
  config,
  returnUrl,
  className
}) {
  const { token, user } = useM2ZAuth();
  const [form, setForm] = useState(emptyIntegrations);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [googleConnected, setGoogleConnected] = useState(false);
  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const [project, status] = await Promise.all([
        fetchProjectConfig(config),
        fetchIntegrationsStatus(config, token)
      ]);
      setForm({ ...emptyIntegrations, ...project.integrations });
      setGoogleConnected(status.ga4.googleConnected);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao carregar");
    } finally {
      setLoading(false);
    }
  }, [config, token]);
  useEffect(() => {
    void load();
  }, [load]);
  async function handleSave() {
    if (!token) return;
    setSaving(true);
    setMessage(null);
    setError(null);
    try {
      const existing = await fetchProjectConfig(config);
      await saveIntegrations(config, token, form, existing);
      setMessage("Configura\xE7\xF5es salvas com sucesso.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao salvar");
    } finally {
      setSaving(false);
    }
  }
  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }
  const oauthUrl = user && returnUrl ? buildGoogleOAuthUrl(config, user._id, returnUrl) : null;
  return /* @__PURE__ */ jsxs("div", { className: cn("m2z-flex m2z-min-h-0 m2z-flex-1 m2z-flex-col", className), children: [
    /* @__PURE__ */ jsxs(
      "header",
      {
        className: cn(
          "m2z-border-b m2z-border-m2z-line m2z-px-6 m2z-py-4",
          M2Z_DASH_Z_CLASS.header
        ),
        children: [
          /* @__PURE__ */ jsx("h1", { className: "m2z-font-display m2z-text-xl m2z-font-semibold", children: "Tokens e IDs" }),
          /* @__PURE__ */ jsx("p", { className: "m2z-mt-1 m2z-max-w-2xl m2z-text-sm m2z-text-m2z-muted", children: "Identificadores usados no site publicado. O GTM dispara o GA4 no navegador. Relat\xF3rios do dashboard usam OAuth (abaixo) + property GA4 na API." })
        ]
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "m2z-flex-1 m2z-overflow-y-auto m2z-p-6", children: loading ? /* @__PURE__ */ jsx("p", { className: "m2z-text-sm m2z-text-m2z-muted", children: "Carregando\u2026" }) : /* @__PURE__ */ jsxs("div", { className: "m2z-mx-auto m2z-max-w-2xl m2z-space-y-5", children: [
      /* @__PURE__ */ jsx(
        Field,
        {
          label: "RD Station Token",
          value: form.rdStationToken ?? "",
          onChange: (v) => updateField("rdStationToken", v)
        }
      ),
      /* @__PURE__ */ jsx(
        Field,
        {
          label: "Meta Pixel ID",
          placeholder: "Ex: 123456789012345",
          value: form.metaPixelId ?? "",
          onChange: (v) => updateField("metaPixelId", v)
        }
      ),
      /* @__PURE__ */ jsx(
        Field,
        {
          label: "Meta Access Token",
          placeholder: "Ex: EAA...",
          value: form.metaAccessToken ?? "",
          onChange: (v) => updateField("metaAccessToken", v)
        }
      ),
      /* @__PURE__ */ jsx(
        Field,
        {
          label: "Google Ads CID",
          sublabel: "Conversion ID",
          placeholder: "Ex: AW-123456789",
          value: form.googleAdsCID ?? "",
          onChange: (v) => updateField("googleAdsCID", v)
        }
      ),
      /* @__PURE__ */ jsx(
        Field,
        {
          label: "Google GTM Tag",
          sublabel: "Container ID",
          placeholder: "Ex: GTM-XXXXXXX",
          value: form.googleGtmTag ?? "",
          onChange: (v) => updateField("googleGtmTag", v)
        }
      ),
      /* @__PURE__ */ jsx(
        Field,
        {
          label: "Google GA4 Tag",
          sublabel: "Measurement ID no site (G-...). Relat\xF3rios: OAuth + property GA4.",
          placeholder: "Ex: G-XXXXXXXX",
          value: form.googleGA4Tag ?? "",
          onChange: (v) => updateField("googleGA4Tag", v)
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "m2z-rounded-xl m2z-border m2z-border-m2z-line m2z-bg-m2z-surface/50 m2z-p-4", children: [
        /* @__PURE__ */ jsx("p", { className: "m2z-mb-2 m2z-text-sm m2z-font-medium", children: "Google OAuth (relat\xF3rios)" }),
        /* @__PURE__ */ jsx("p", { className: "m2z-mb-3 m2z-text-xs m2z-text-m2z-muted", children: googleConnected ? "Google conectado. Selecione property GA4 na API se necess\xE1rio." : "Conecte a conta Google para relat\xF3rios GA4 e Google Ads." }),
        oauthUrl && !googleConnected && /* @__PURE__ */ jsx("a", { href: oauthUrl, className: "m2z-dash-btn-ghost m2z-inline-flex", children: "Conectar Google" })
      ] }),
      message && /* @__PURE__ */ jsx("p", { className: "m2z-rounded-lg m2z-bg-emerald-50 m2z-px-3 m2z-py-2 m2z-text-sm m2z-text-emerald-800", children: message }),
      error && /* @__PURE__ */ jsx("p", { className: "m2z-rounded-lg m2z-bg-red-50 m2z-px-3 m2z-py-2 m2z-text-sm m2z-text-red-700", children: error }),
      /* @__PURE__ */ jsx("div", { className: "m2z-flex m2z-justify-end m2z-pt-2", children: /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          disabled: saving,
          onClick: () => void handleSave(),
          className: "m2z-dash-btn-primary m2z-min-w-[200px]",
          children: saving ? "Salvando\u2026" : "Salvar configura\xE7\xF5es"
        }
      ) })
    ] }) })
  ] });
}
function Field({
  label,
  sublabel,
  placeholder,
  value,
  onChange
}) {
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("label", { className: "m2z-mb-1.5 m2z-block m2z-text-sm m2z-font-medium", children: label }),
    sublabel && /* @__PURE__ */ jsx("p", { className: "m2z-mb-1.5 m2z-text-xs m2z-text-m2z-muted", children: sublabel }),
    /* @__PURE__ */ jsx(
      "input",
      {
        type: "text",
        className: "m2z-dash-input",
        placeholder,
        value,
        onChange: (e) => onChange(e.target.value)
      }
    )
  ] });
}
function AuthGuard({
  children,
  fallback = null,
  onUnauthenticated
}) {
  const { isAuthenticated, isLoading } = useM2ZAuth();
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      onUnauthenticated?.();
    }
  }, [isLoading, isAuthenticated, onUnauthenticated]);
  if (isLoading) {
    return /* @__PURE__ */ jsx(EditorSessionSplash, { message: "Carregando\u2026" });
  }
  if (!isAuthenticated) return /* @__PURE__ */ jsx(Fragment, { children: fallback });
  return /* @__PURE__ */ jsx(Fragment, { children });
}

// src/lib/api/media.ts
async function uploadOptimizedImage(options) {
  const { config, file, token, tags } = options;
  const base = resolveApiBase(config.baseUrl);
  const form = new FormData();
  form.append("file", file);
  form.append("siteId", config.siteId);
  if (tags?.length) form.append("tags", tags.join(","));
  const headers = { siteid: config.siteId };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`${base}/media/upload`, {
    method: "POST",
    headers,
    body: form
  });
  if (!response.ok) {
    let message = `Upload falhou (${response.status})`;
    try {
      const body = await response.json();
      if (body.message) message = body.message;
    } catch {
    }
    throw new Error(message);
  }
  return await response.json();
}

export { AuthGuard, DEFAULT_LOGIN_PATH, DEFAULT_PROJECT_COLOR_PALETTE, DashboardLayout, EditModeGuard, EditModeProvider, EditorPublishNotice, EditorSessionSplash, IntegrationsForm, LeadCard, LeadsKanban, LoginPage, M2ZAuthProvider, M2ZLogo, M2ZProvider, M2Z_DASH_Z, M2Z_DASH_Z_CLASS, M2Z_LOGO_OFFICIAL_URL, M2Z_LOGO_SRC, M2Z_MASTER_DEFAULT_EMAIL, M2Z_MASTER_DEFAULT_PASSWORD, M2Z_PREVIEW_SNAPSHOT_KEY, MASTER_ROLES, PREVIEW_VIEWPORT_WIDTH, PROJECT_PALETTE_LABELS, PreviewViewportBar, PreviewViewportProvider, SiteEditHistoryProvider, SiteEditorToolbar, SitePreviewFrame, SiteSettingsPanel, applyProjectColorPalette, buildLoginRedirectUrl, clearAuth, clearPreviewSnapshot, getDefaultLoginEmail, getDefaultLoginPassword, getStoredToken, getStoredUser, handleSessionExpired, isMasterAdmin, isMasterRole, persistAuth, readPreviewSnapshot, shouldBypassPublishedContentCache, shouldPrefillMasterLogin, suggestsMasterLogin, syncPublishedContentAfterPublish, uploadOptimizedImage, useEditMode, useM2ZAuth, useM2ZEditMode, usePreviewViewport, usePreviewViewportOptional, useSiteEditHistory, useSiteEditHistoryOptional, useSiteSnapshotHistory, writePreviewSnapshot };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map