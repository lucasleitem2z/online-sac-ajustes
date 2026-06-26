import * as react from 'react';
import { ReactNode } from 'react';

interface M2ZApiConfig {
    baseUrl: string;
    siteId: string;
}
interface AuthUser {
    _id: string;
    name: string;
    email: string;
    role: string;
    plan: string;
    avatar: string;
}
interface AuthResponse {
    token: string;
    user: AuthUser;
}
interface SiteIntegrations {
    rdStationToken?: string;
    metaPixelId?: string;
    metaAccessToken?: string;
    googleAdsCID?: string;
    googleGtmTag?: string;
    googleGA4Tag?: string;
}
interface ProjectConfig {
    domain?: string;
    pages: unknown[];
    theme: Record<string, unknown>;
    integrations?: SiteIntegrations;
    blogEnabled?: boolean;
}
interface Lead {
    _id: string;
    siteId: string;
    name: string;
    email: string;
    phone?: string;
    customFields?: Record<string, unknown>;
    stageId: string;
    order?: number;
    value?: number;
    score?: number;
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    formName?: string;
    createdAt: string;
    updatedAt: string;
}
interface LeadStage {
    _id: string;
    siteId: string;
    name: string;
    description?: string;
    order: number;
    isDefault: boolean;
    integrationEvent?: string;
}
interface KanbanColumn extends LeadStage {
    leads: Lead[];
    hasMore: boolean;
    total: number;
}
interface IntegrationsStatus {
    google: {
        connected: boolean;
        accountId?: string;
        accountName?: string;
        pendingSelection?: boolean;
    };
    meta: {
        connected: boolean;
        pendingSelection?: boolean;
    };
    ga4: {
        googleConnected: boolean;
        configured: boolean;
        measurementId?: string;
        gtmContainerId?: string;
        pendingProperty?: boolean;
    };
}
interface MediaUploadResult {
    _id: string;
    url: string;
    thumbnail?: string;
    name: string;
    mimetype: string;
    size: number;
}

interface M2ZProviderProps {
    config: M2ZApiConfig;
    children: ReactNode;
    /** Habilita modo edição sem login (apenas dev). */
    forceEdit?: boolean;
}
/**
 * Provider raiz: autenticação + modo edição para @agencia/m2z-control.
 * Monte no layout raiz do app Next.js do cliente.
 */
declare function M2ZProvider({ config, children, forceEdit }: M2ZProviderProps): react.JSX.Element;

interface M2ZAuthContextValue {
    user: AuthUser | null;
    token: string | null;
    isAuthenticated: boolean;
    /** true quando role === admin (acesso master em qualquer cliente) */
    isMasterAdmin: boolean;
    isLoading: boolean;
    login: (email: string, password: string, options?: {
        master?: boolean;
    }) => Promise<void>;
    logout: () => void;
    refresh: () => Promise<void>;
}
interface M2ZAuthProviderProps {
    config: M2ZApiConfig;
    children: ReactNode;
}
declare function M2ZAuthProvider({ config, children }: M2ZAuthProviderProps): react.JSX.Element;
declare function useM2ZAuth(): M2ZAuthContextValue;

type EditMode = "edit" | "view";
interface EditModeContextValue {
    mode: EditMode;
    /** Edição inline ativa: login + ?mode=edit (ou forceEdit). */
    isEditEnabled: boolean;
    /** Usuário autenticado — exibe chrome do editor. */
    isEditorSession: boolean;
    /** ?mode=edit na URL, independente do login. */
    isEditUrlActive: boolean;
    setEditMode: (edit: boolean) => void;
}
interface EditModeProviderProps {
    children: ReactNode;
    /** Força modo edição independente do login e da URL (útil em dev). */
    forceEdit?: boolean;
}
/**
 * Habilita modo edição do @agencia/m2z-control quando o usuário está autenticado
 * e a URL contém ?mode=edit.
 */
declare function EditModeProvider({ children, forceEdit }: EditModeProviderProps): react.JSX.Element;
declare function useEditMode(): EditModeContextValue;
/** Atalho para passar em componentes @agencia/m2z-control. */
declare function useM2ZEditMode(): EditMode;

interface EditorSessionSplashProps {
    message?: string;
    className?: string;
}
/** Overlay fullscreen com símbolo M2Z — sessão do editor / redirect para login. */
declare function EditorSessionSplash({ message, className, }: EditorSessionSplashProps): react.ReactPortal | null;

interface EditModeGuardProps {
    children: ReactNode;
    /** Rota de login do cliente (ex.: `/login`). */
    loginPath?: string;
    loadingMessage?: string;
    redirectMessage?: string;
}
/**
 * Bloqueia o conteúdo editável até a sessão estar pronta.
 * Com ?mode=edit sem login, exibe splash e redireciona para login.
 */
declare function EditModeGuard({ children, loginPath, loadingMessage, redirectMessage, }: EditModeGuardProps): react.JSX.Element;

interface M2ZLogoProps {
    className?: string;
    title?: string;
}
/** Símbolo oficial M2Z (symbol_m2z.svg) — usa currentColor para adaptar ao tema. */
declare function M2ZLogo({ className, title }: M2ZLogoProps): react.JSX.Element;

/** Caminho público padrão — copiar `symbol_m2z.svg` para `/public/m2z-symbol.svg` no site Next.js. */
declare const M2Z_LOGO_SRC = "/m2z-symbol.svg";
/** URL oficial de referência (download / atualização). */
declare const M2Z_LOGO_OFFICIAL_URL = "https://www.m2z.com.br/m2z/vectors/symbol_m2z.svg";

type SiteEditorPageOption = {
    label: string;
    path: string;
    slug?: string;
};

interface SiteEditorToolbarProps {
    pageTitle?: string;
    /** Páginas editáveis do site (dropdown na toolbar). */
    pages?: SiteEditorPageOption[];
    /** Path da rota atual (ex.: `/quem-somos`). */
    currentPagePath?: string;
    /** @deprecated Símbolo oficial embutido em M2ZLogo. */
    logoSrc?: string;
    logoAlt?: string;
    settingsHref?: string;
    dashboardHref?: string;
    className?: string;
    onLogout?: () => void;
    /** Abre painel de configurações (paleta, etc.) em vez de navegar. */
    onSettingsClick?: () => void;
    /** Texto do botão publicar (ex.: Publicado, Publicar, Publicando…). */
    publishLabel?: string;
    /** Quando true, botão desabilitado (estado publicado sem alterações). */
    publishDisabled?: boolean;
    /** Publica alterações (ex.: grava no Sanity). */
    onPublish?: () => void;
}
/**
 * Barra superior do editor — visível apenas com login + ?mode=edit.
 */
declare function SiteEditorToolbar({ pageTitle, pages, currentPagePath, logoAlt, settingsHref, dashboardHref, className, onLogout, onSettingsClick, publishLabel, publishDisabled, onPublish, }: SiteEditorToolbarProps): react.JSX.Element | null;

interface EditorPublishNoticeProps {
    message: string | null;
    tone?: "info" | "success" | "error";
    className?: string;
}
/**
 * Aviso abaixo da toolbar — publicando / sincronizando após Sanity.
 */
declare function EditorPublishNotice({ message, tone, className, }: EditorPublishNoticeProps): react.JSX.Element | null;

/** SSR: não usar cache Next/Sanity em modo edição ou iframe de preview. */
declare function shouldBypassPublishedContentCache(searchParams: {
    mode?: string | string[];
    preview_frame?: string | string[];
}): boolean;
type SyncPublishedContentOptions = {
    maxAttempts?: number;
    delayMs?: number;
};
/**
 * Após publicar, busca snapshot fresco na API (sem cache do browser).
 * Repete algumas vezes para cobrir propagação do revalidate na Vercel.
 */
declare function syncPublishedContentAfterPublish<T>(contentApiPath: string, options?: SyncPublishedContentOptions): Promise<T | null>;

interface ProjectColorPalette {
    ink: string;
    body: string;
    mute: string;
    hairline: string;
    canvas: string;
    canvasSoft: string;
    surface: string;
    accent: string;
    accentHover: string;
}
declare const DEFAULT_PROJECT_COLOR_PALETTE: ProjectColorPalette;
declare const PROJECT_PALETTE_LABELS: Record<keyof ProjectColorPalette, string>;
declare function applyProjectColorPalette(palette: ProjectColorPalette, target?: HTMLElement): void;

interface SiteSettingsPanelProps {
    open: boolean;
    palette: ProjectColorPalette;
    onPaletteChange: (patch: Partial<ProjectColorPalette>) => void;
    onClose: () => void;
    className?: string;
}
declare function SiteSettingsPanel({ open, palette, onPaletteChange, onClose, className, }: SiteSettingsPanelProps): react.JSX.Element | null;

interface PreviewViewportBarProps {
    className?: string;
}
/**
 * Barra de viewport — visível em Preview (login + ?mode=edit).
 * Tablet/Mobile usam iframe com viewport real do Chromium.
 */
declare function PreviewViewportBar({ className }: PreviewViewportBarProps): react.JSX.Element | null;

interface SitePreviewFrameProps {
    widthPx: number;
    snapshot: unknown;
    className?: string;
}
/**
 * Iframe de preview com viewport fixo — mesmo motor Chromium, breakpoints reais.
 */
declare function SitePreviewFrame({ widthPx, snapshot, className }: SitePreviewFrameProps): react.JSX.Element;

type SiteSnapshot = unknown;
interface SiteEditHistoryContextValue {
    pushSnapshot: (snapshot: SiteSnapshot) => void;
    undo: () => void;
    redo: () => void;
    canUndo: boolean;
    canRedo: boolean;
    getPresentSnapshot: () => SiteSnapshot | null;
    registerRestore: (handler: (snapshot: SiteSnapshot) => void) => () => void;
}
interface SiteEditHistoryProviderProps {
    children: ReactNode;
}
/** Histórico undo/redo da página em edição (snapshot serializável). */
declare function SiteEditHistoryProvider({ children }: SiteEditHistoryProviderProps): react.JSX.Element;
declare function useSiteEditHistory(): SiteEditHistoryContextValue;
declare function useSiteEditHistoryOptional(): SiteEditHistoryContextValue | null;

type PreviewViewportPreset = "desktop" | "tablet" | "mobile";
declare const PREVIEW_VIEWPORT_WIDTH: Record<PreviewViewportPreset, number | null>;
interface PreviewViewportContextValue {
    preset: PreviewViewportPreset;
    setPreset: (preset: PreviewViewportPreset) => void;
    widthPx: number | null;
}
interface PreviewViewportProviderProps {
    children: ReactNode;
}
declare function PreviewViewportProvider({ children }: PreviewViewportProviderProps): react.JSX.Element;
declare function usePreviewViewport(): PreviewViewportContextValue;
declare function usePreviewViewportOptional(): PreviewViewportContextValue | null;

/**
 * Sincroniza snapshot da página com undo/redo global da toolbar.
 * Ignora pushes durante restore e agrupa edições rápidas.
 */
declare function useSiteSnapshotHistory<T>(getSnapshot: () => T, applySnapshot: (snapshot: T) => void, deps: unknown[]): {
    pushNow: () => void;
};

declare const M2Z_PREVIEW_SNAPSHOT_KEY = "m2z:preview-snapshot";
declare function writePreviewSnapshot(snapshot: unknown): void;
declare function readPreviewSnapshot<T>(): T | null;
declare function clearPreviewSnapshot(): void;

interface LoginPageProps {
    title?: string;
    subtitle?: string;
    onSuccess?: () => void;
    className?: string;
}
declare function LoginPage({ title, subtitle, onSuccess, className, }: LoginPageProps): react.JSX.Element;

interface DashboardNavItem {
    id: string;
    label: string;
    href: string;
    icon?: ReactNode;
}
interface DashboardLayoutProps {
    children: ReactNode;
    activeNav?: string;
    navItems?: DashboardNavItem[];
    brandLabel?: string;
    onNavigate?: (href: string) => void;
    className?: string;
}
declare function DashboardLayout({ children, activeNav, navItems, brandLabel, onNavigate, className, }: DashboardLayoutProps): react.JSX.Element;

interface LeadsKanbanProps {
    config: M2ZApiConfig;
    title?: string;
    className?: string;
}
declare function LeadsKanban({ config, title, className, }: LeadsKanbanProps): react.JSX.Element;

interface IntegrationsFormProps {
    config: M2ZApiConfig;
    returnUrl?: string;
    className?: string;
}
declare function IntegrationsForm({ config, returnUrl, className, }: IntegrationsFormProps): react.JSX.Element;

interface AuthGuardProps {
    children: ReactNode;
    fallback?: ReactNode;
    onUnauthenticated?: () => void;
}
/** Redireciona ou exibe fallback quando não autenticado. */
declare function AuthGuard({ children, fallback, onUnauthenticated, }: AuthGuardProps): react.JSX.Element;

interface LeadCardProps {
    name: string;
    email: string;
    phone?: string;
    value?: number;
    score?: number;
    customFields?: Record<string, unknown>;
    utmSource?: string;
    utmMedium?: string;
    createdAt: string;
    id: string;
}
declare function LeadCard({ name, email, phone, value, score, customFields, utmSource, utmMedium, createdAt, id, }: LeadCardProps): react.JSX.Element;

declare function getStoredToken(): string | null;
declare function getStoredUser(): AuthResponse["user"] | null;
declare function persistAuth(data: AuthResponse): void;
declare function clearAuth(): void;

declare const DEFAULT_LOGIN_PATH = "/dashboard/login";
declare function buildLoginRedirectUrl(options?: {
    loginPath?: string;
    returnTo?: string;
}): string;
/** Limpa auth local e redireciona para login (modo edição / API 401). */
declare function handleSessionExpired(options?: {
    loginPath?: string;
    returnTo?: string;
}): void;

interface UploadImageOptions {
    config: M2ZApiConfig;
    file: File;
    token?: string | null;
    tags?: string[];
}
/** Envia imagem para a API (conversão WebP no servidor via sharp). */
declare function uploadOptimizedImage(options: UploadImageOptions): Promise<MediaUploadResult>;

/** Faixa 2000–2399 — dashboard (sidebar, kanban, integrações). Editor toolbar usa 1200 (m2z-control). */
declare const M2Z_DASH_Z: {
    readonly EDITOR_TOOLBAR: 1200;
    readonly SIDEBAR: 2000;
    readonly HEADER: 2100;
    readonly MODAL: 2200;
    readonly TOOLTIP: 2300;
};
declare const M2Z_DASH_Z_CLASS: {
    readonly editorToolbar: "m2z-z-editor-toolbar";
    readonly sidebar: "m2z-z-dash-sidebar";
    readonly header: "m2z-z-dash-header";
    readonly modal: "m2z-z-dash-modal";
    readonly tooltip: "m2z-z-dash-tooltip";
};

/** Espelha MASTER_ROLES da API (auth.roles.ts). */
declare const MASTER_ROLES: readonly ["admin"];
type MasterRole = (typeof MASTER_ROLES)[number];
declare function isMasterRole(role: string | undefined): role is MasterRole;
declare function isMasterAdmin(user: AuthUser | null | undefined): boolean;
/** Heurística opcional para pré-selecionar fluxo master no login. */
declare function suggestsMasterLogin(email: string): boolean;

/** Credenciais master padrão — sobrescritas por env do projeto (ClickUp Projetos). */
declare function getDefaultLoginEmail(): string;
declare function getDefaultLoginPassword(): string;
/** @deprecated use getDefaultLoginEmail() */
declare const M2Z_MASTER_DEFAULT_EMAIL = "admin@m2z.com.br";
/** @deprecated use getDefaultLoginPassword() */
declare const M2Z_MASTER_DEFAULT_PASSWORD = "00Catalisti@,,";
/** Pré-preenche login em dev (Next.js `next dev`). Desative com NEXT_PUBLIC_M2Z_PREFILL_LOGIN=false */
declare function shouldPrefillMasterLogin(): boolean;

export { AuthGuard, type AuthGuardProps, type AuthResponse, type AuthUser, DEFAULT_LOGIN_PATH, DEFAULT_PROJECT_COLOR_PALETTE, DashboardLayout, type DashboardLayoutProps, type DashboardNavItem, type EditMode, type EditModeContextValue, EditModeGuard, type EditModeGuardProps, EditModeProvider, type EditModeProviderProps, EditorPublishNotice, type EditorPublishNoticeProps, EditorSessionSplash, type EditorSessionSplashProps, IntegrationsForm, type IntegrationsFormProps, type IntegrationsStatus, type KanbanColumn, type Lead, LeadCard, type LeadCardProps, type LeadStage, LeadsKanban, type LeadsKanbanProps, LoginPage, type LoginPageProps, type M2ZApiConfig, type M2ZAuthContextValue, M2ZAuthProvider, type M2ZAuthProviderProps, M2ZLogo, type M2ZLogoProps, M2ZProvider, type M2ZProviderProps, M2Z_DASH_Z, M2Z_DASH_Z_CLASS, M2Z_LOGO_OFFICIAL_URL, M2Z_LOGO_SRC, M2Z_MASTER_DEFAULT_EMAIL, M2Z_MASTER_DEFAULT_PASSWORD, M2Z_PREVIEW_SNAPSHOT_KEY, MASTER_ROLES, type MasterRole, type MediaUploadResult, PREVIEW_VIEWPORT_WIDTH, PROJECT_PALETTE_LABELS, PreviewViewportBar, type PreviewViewportBarProps, type PreviewViewportContextValue, type PreviewViewportPreset, PreviewViewportProvider, type PreviewViewportProviderProps, type ProjectColorPalette, type ProjectConfig, type SiteEditHistoryContextValue, SiteEditHistoryProvider, type SiteEditHistoryProviderProps, type SiteEditorPageOption, SiteEditorToolbar, type SiteEditorToolbarProps, type SiteIntegrations, SitePreviewFrame, type SitePreviewFrameProps, SiteSettingsPanel, type SiteSettingsPanelProps, type SiteSnapshot, type SyncPublishedContentOptions, type UploadImageOptions, applyProjectColorPalette, buildLoginRedirectUrl, clearAuth, clearPreviewSnapshot, getDefaultLoginEmail, getDefaultLoginPassword, getStoredToken, getStoredUser, handleSessionExpired, isMasterAdmin, isMasterRole, persistAuth, readPreviewSnapshot, shouldBypassPublishedContentCache, shouldPrefillMasterLogin, suggestsMasterLogin, syncPublishedContentAfterPublish, uploadOptimizedImage, useEditMode, useM2ZAuth, useM2ZEditMode, usePreviewViewport, usePreviewViewportOptional, useSiteEditHistory, useSiteEditHistoryOptional, useSiteSnapshotHistory, writePreviewSnapshot };
