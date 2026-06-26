import * as react from 'react';
import { ReactNode, CSSProperties, MouseEvent } from 'react';
import { Extensions } from '@tiptap/core';

type EditMode = "edit" | "view";

interface M2ZEditorProps {
    content?: string;
    mode?: EditMode;
    placeholder?: string;
    className?: string;
    onChange?: (html: string) => void;
}
/**
 * Editor rich-text M2Z — WYSIWYG + SSR: view e fallback edit renderizam HTML estático.
 */
declare function M2ZEditor({ content, mode, placeholder, className, onChange, }: M2ZEditorProps): react.JSX.Element;

type EditableTextProps = M2ZEditorProps;
/** Texto editável via M2Z Editor (Tiptap customizado). */
declare function EditableText(props: EditableTextProps): react.JSX.Element;

/** HTML vazio para novo item de lista editável. */
declare const EMPTY_EDITABLE_LIST_ITEM = "<p></p>";
declare function patchEditableListItem(items: string[], index: number, html: string): string[];
declare function removeEditableListItem(items: string[], index: number, minItems?: number): string[];
declare function addEditableListItem(items: string[], options?: {
    html?: string;
    maxItems?: number;
}): string[];

type EditableItemListProps = {
    items: string[];
    mode?: EditMode;
    onItemsChange?: (items: string[]) => void;
    /** 1 ou 2 colunas no layout da lista */
    columns?: 1 | 2;
    className?: string;
    listClassName?: string;
    itemClassName?: string;
    itemViewClassName?: string;
    /** Marcador à esquerda (check, bullet, número…) */
    renderMarker?: (index: number) => ReactNode;
    addLabel?: string;
    newItemHtml?: string;
    minItems?: number;
    maxItems?: number;
    placeholder?: string;
};
declare function EditableItemList({ items, mode, onItemsChange, columns, className, listClassName, itemClassName, itemViewClassName, renderMarker, addLabel, newItemHtml, minItems, maxItems, placeholder, }: EditableItemListProps): react.JSX.Element;

interface CreateM2ZEditorExtensionsOptions {
    placeholder?: string;
    openLinksOnClick?: boolean;
}
/** Extensões do editor M2Z — composição própria sobre Tiptap core. */
declare function createM2ZEditorExtensions(options?: CreateM2ZEditorExtensionsOptions): Extensions;

interface EditableImageProps {
    src: string;
    alt?: string;
    mode?: EditMode;
    /** Posição horizontal da imagem (0–100) */
    objectPositionX?: number;
    /** Posição vertical da imagem (0–100) */
    objectPositionY?: number;
    /** Zoom da imagem (1 = 100%, até 2.5 = 250%) */
    objectScale?: number;
    className?: string;
    containerClassName?: string;
    onPositionXChange?: (xPercent: number) => void;
    onPositionChange?: (yPercent: number) => void;
    onScaleChange?: (scale: number) => void;
    onUpload?: (file: File) => void | Promise<void>;
    accept?: string;
    /** Portal do chrome de edição (hint, zoom, upload) — ex.: host no EditableHeroBanner */
    editChromeHost?: HTMLElement | null;
    /** Controles extras no chrome de edição (ex.: botão de overlay no hero). */
    extraEditChrome?: React.ReactNode;
    /** Permite arrastar para reposicionar (desligado no hero até o usuário ativar). */
    allowReposition?: boolean;
}
declare function EditableImage({ src, alt, mode, objectPositionX: controlledX, objectPositionY: controlledY, objectScale: controlledScale, className, containerClassName, onPositionXChange, onPositionChange, onScaleChange, onUpload, accept, editChromeHost, extraEditChrome, allowReposition, }: EditableImageProps): react.JSX.Element;

type HeroOverlayVariant = "none" | "solid" | "gradient-bottom" | "gradient-top" | "gradient-left" | "gradient-right" | "gradient-diagonal" | "vignette" | "duo-vertical" | "duo-diagonal";
declare const HERO_OVERLAY_VARIANTS: HeroOverlayVariant[];
declare const HERO_OVERLAY_LABELS: Record<HeroOverlayVariant, string>;
type HeroContentAlign = "left" | "center" | "right";

declare const CONTENT_VERTICAL_ALIGN_CLASS: {
    readonly start: "m2z-justify-start";
    readonly center: "m2z-justify-center";
    readonly end: "m2z-justify-end";
};
type HeroContentVerticalAlign = keyof typeof CONTENT_VERTICAL_ALIGN_CLASS;
interface EditableHeroBannerProps {
    children?: ReactNode;
    backgroundImage?: string;
    overlayVariant?: HeroOverlayVariant;
    overlayColor?: string;
    overlayColor2?: string;
    overlayOpacity?: number;
    overlayColorsInverted?: boolean;
    backgroundPositionX?: number;
    backgroundPositionY?: number;
    backgroundScale?: number;
    contentAlign?: HeroContentAlign;
    /** Alinhamento vertical do bloco de conteúdo na hero. */
    contentVerticalAlign?: HeroContentVerticalAlign;
    /** Largura em `ch`; use 0 para largura total (ex.: mesmo container do header). */
    contentMaxWidthCh?: number;
    /** Classe do wrapper do conteúdo (ex.: container do site). */
    contentClassName?: string;
    mode?: EditMode;
    className?: string;
    minHeight?: string | number;
    onBackgroundChange?: (url: string) => void;
    onOverlayVariantChange?: (variant: HeroOverlayVariant) => void;
    onOverlayColorChange?: (color: string) => void;
    onOverlayColor2Change?: (color: string) => void;
    onOverlayOpacityChange?: (opacity: number) => void;
    onOverlayColorsInvertedChange?: (inverted: boolean) => void;
    onBackgroundPositionXChange?: (x: number) => void;
    onBackgroundPositionChange?: (y: number) => void;
    onBackgroundScaleChange?: (scale: number) => void;
    onContentAlignChange?: (align: HeroContentAlign) => void;
    onContentMaxWidthChChange?: (ch: number) => void;
}
declare function EditableHeroBanner({ children, backgroundImage, overlayVariant, overlayColor, overlayColor2, overlayOpacity, overlayColorsInverted, backgroundPositionX, backgroundPositionY, backgroundScale, contentAlign, contentVerticalAlign, contentMaxWidthCh, contentClassName, mode, className, minHeight, onBackgroundChange, onOverlayVariantChange, onOverlayColorChange, onOverlayColor2Change, onOverlayOpacityChange, onOverlayColorsInvertedChange, onBackgroundPositionXChange, onBackgroundPositionChange, onBackgroundScaleChange, onContentAlignChange, onContentMaxWidthChChange, }: EditableHeroBannerProps): react.JSX.Element;

type FormFieldType = "text" | "email" | "tel" | "textarea" | "select" | "media" | "date" | "boolean";
interface FormSelectOption {
    label: string;
    value: string;
}
interface FormFieldBase {
    id: string;
    type: FormFieldType;
    label: string;
    required?: boolean;
    /** Grid 12 colunas — padrão 12 (largura total). */
    colSpan?: 4 | 6 | 8 | 12;
    /** Identificador RD Station para este campo (opcional). */
    rdStationIdentifier?: string;
}
interface TextFormField extends FormFieldBase {
    type: "text" | "email" | "tel" | "textarea" | "date";
    placeholder?: string;
}
interface SelectFormField extends FormFieldBase {
    type: "select";
    options: FormSelectOption[];
    placeholder?: string;
}
interface MediaFormField extends FormFieldBase {
    type: "media";
    accept?: string;
    maxFiles?: number;
    /** Tamanho máximo por arquivo em bytes. */
    maxSize?: number;
}
interface BooleanFormField extends FormFieldBase {
    type: "boolean";
}
type FormField = TextFormField | SelectFormField | MediaFormField | BooleanFormField;
type FormValues = Record<string, string | File | boolean | null>;
type FormType = "lead" | "trabalhe_conosco" | "contato";
interface WhatsAppRedirectConfig {
    enabled?: boolean;
    /** Número internacional sem '+' — ex: 5511999999999 */
    phone?: string;
    /** Template com variáveis {fieldId} */
    message?: string;
}
interface FormConfig {
    form_name?: string;
    formId?: string;
    formType?: FormType;
    gtmEventName?: string;
    rdStationConversionIdentifier?: string;
    sendEmailTo?: boolean;
    sendEmail?: string;
    webhookUrl?: string;
    method?: "POST" | "PUT" | "GET";
    whatsappRedirect?: WhatsAppRedirectConfig;
}
interface FormSubmissionItem {
    fieldId: string;
    label: string;
    type: FormFieldType;
    value: string;
}

declare function buildFormSubmission(fields: FormField[], values: FormValues): FormSubmissionItem[];
declare function validateFormValues(fields: FormField[], values: FormValues): string | null;

interface EditableFormRenderSubmitProps {
    disabled?: boolean;
    formId: string;
    isSubmitting?: boolean;
}
interface EditableFormProps {
    fields: FormField[];
    mode?: EditMode;
    className?: string;
    onFieldsChange?: (fields: FormField[]) => void;
    onSubmit?: (values: FormValues) => void | Promise<void>;
    formConfig?: FormConfig;
    onFormConfigChange?: (config: FormConfig) => void;
    renderSubmit?: (props: EditableFormRenderSubmitProps) => ReactNode;
    inputClassName?: string;
    labelClassName?: string;
    fieldClassName?: string;
    hideFieldLabels?: boolean;
    isSubmitting?: boolean;
    onValidationError?: (message: string) => void;
}
declare function EditableForm({ fields: controlledFields, mode, className, onFieldsChange, onSubmit, formConfig, onFormConfigChange, renderSubmit, inputClassName, labelClassName, fieldClassName, hideFieldLabels, isSubmitting, onValidationError, }: EditableFormProps): react.JSX.Element;

declare const SESSION_EXPIRED_MESSAGE = "Sess\u00E3o expirada. Fa\u00E7a login novamente.";
declare class SessionExpiredError extends Error {
    constructor(message?: string);
}
declare function isSessionExpiredMessage(message: string): boolean;
declare function isSessionExpiredError(error: unknown): boolean;

type EditorToastVariant = "success" | "error" | "warning" | "info";
type EditorToastItem = {
    id: string;
    message: string;
    variant: EditorToastVariant;
    durationMs: number;
};
type EditorToastInput = {
    message: string;
    variant?: EditorToastVariant;
    durationMs?: number;
};
type EditorToastContextValue = {
    push: (input: EditorToastInput) => string;
    dismiss: (id: string) => void;
    success: (message: string, durationMs?: number) => string;
    error: (message: string, durationMs?: number) => string;
    warning: (message: string, durationMs?: number) => string;
    info: (message: string, durationMs?: number) => string;
};
declare function EditorToastProvider({ children }: {
    children: ReactNode;
}): react.JSX.Element;
declare function useEditorToast(): EditorToastContextValue;
declare function useEditorToastOptional(): EditorToastContextValue | null;

/**
 * Escala de z-index reservada para o modo edição (@agencia/m2z-control).
 *
 * Regra: componentes do site do cliente devem ficar abaixo de M2Z_EDITOR_BASE (999).
 * Use sempre estas constantes — nunca valores soltos em className ou style.
 *
 * @see docs/Z_INDEX.md
 */
declare const M2Z_Z: {
    /** Conteúdo do site (cliente): máximo permitido antes do modo edição */
    readonly SITE_MAX: 999;
    /** Início da faixa reservada ao m2z-control */
    readonly EDITOR_BASE: 1000;
    /** Dicas visuais (ex.: "Arraste para reposicionar") */
    readonly EDITOR_HINT: 1010;
    /** Controles locais (botões trocar imagem, handles de drag) */
    readonly EDITOR_CONTROL: 1100;
    /** Painéis laterais, barras de ferramentas do editor */
    readonly EDITOR_PANEL: 1200;
    /** Menus flutuantes (Tiptap bubble menu, popovers do editor) */
    readonly EDITOR_BUBBLE: 1300;
    /** Modais exclusivos do modo edição */
    readonly EDITOR_MODAL: 1400;
    /** Toasts / feedback do editor */
    readonly EDITOR_TOAST: 1500;
    /** Teto da faixa m2z-control — não ultrapassar */
    readonly EDITOR_MAX: 1599;
};
type M2ZEditorZIndex = (typeof M2Z_Z)[keyof typeof M2Z_Z];
/** Classes Tailwind geradas a partir da escala (prefixo m2z- aplicado pelo build) */
declare const M2Z_Z_CLASS: {
    readonly hint: "m2z-z-editor-hint";
    readonly control: "m2z-z-editor-control";
    readonly panel: "m2z-z-editor-panel";
    readonly bubble: "m2z-z-editor-bubble";
    readonly modal: "m2z-z-editor-modal";
    readonly toast: "m2z-z-editor-toast";
};
/**
 * Camadas **dentro** de EditableHeroBanner (0–4).
 * Não misturar com M2Z_Z global — o hero usa `isolate` e empilha só entre si.
 */
declare const M2Z_HERO_LAYER: {
    readonly BACKGROUND: 0;
    readonly OVERLAY: 1;
    readonly CONTENT: 2;
    readonly IMAGE_CHROME: 3;
    readonly SETTINGS_PANEL: 4;
};
declare const M2Z_HERO_LAYER_CLASS: {
    readonly background: "m2z-z-hero-bg";
    readonly overlay: "m2z-z-hero-overlay";
    readonly content: "m2z-z-hero-content";
    readonly imageChrome: "m2z-z-hero-image-chrome";
    readonly settingsPanel: "m2z-z-hero-settings";
};

interface UploadImageOptions {
    apiBaseUrl: string;
    siteId: string;
    file: File;
    token?: string | null;
    tags?: string[];
}
interface UploadImageResult {
    url: string;
    thumbnail?: string;
    mimetype: string;
    size: number;
}
/**
 * Envia imagem para POST /api/media/upload (WebP no servidor via sharp).
 * Use como handler `onUpload` do EditableImage.
 */
declare function uploadOptimizedImage(options: UploadImageOptions): Promise<UploadImageResult>;
/** Atalho para usar como `onUpload` do EditableImage. */
declare function createImageUploadHandler(config: {
    apiBaseUrl: string;
    siteId: string;
    getToken?: () => string | null;
}): (file: File) => Promise<string>;

/**
 * Normaliza URLs de mídia para o Next/Image e snapshots.
 * Converte `http://localhost:5000/uploads/...` em `/uploads/...` (mesma origem via rewrite).
 * URLs do Sanity CDN permanecem absolutas.
 */
declare function normalizeMediaUrl(value: string): string;

interface ColorPickerFieldProps {
    label: string;
    value: string;
    onChange: (color: string) => void;
}
/** Campo de cor com swatch clicável que abre o color picker nativo. */
declare function ColorPickerField({ label, value, onChange }: ColorPickerFieldProps): react.JSX.Element;

interface ResizableTextBlockProps {
    mode?: EditMode;
    maxWidthCh: number;
    onMaxWidthChChange?: (ch: number) => void;
    minCh?: number;
    maxCh?: number;
    className?: string;
    children: ReactNode;
}
/**
 * Bloco de texto com largura em `ch` — responsivo (min(100%, Nch)) e redimensionável no modo edição.
 */
declare function ResizableTextBlock({ mode, maxWidthCh, onMaxWidthChChange, minCh, maxCh, className, children, }: ResizableTextBlockProps): react.JSX.Element;

type SectionBackgroundKind = "solid" | "gradient" | "image" | "icons";
type SectionGradientDirection = "to-bottom" | "to-top" | "to-right" | "to-left" | "diagonal";
type IconPatternEffect = "scroll" | "mouse";
interface SectionBackgroundConfig {
    kind: SectionBackgroundKind;
    color: string;
    color2: string;
    gradientDirection: SectionGradientDirection;
    imageUrl: string;
    imageParallax: boolean;
    /** ID do preset em `SECTION_ICON_PRESETS` (persistir este campo). */
    iconId: string;
    /** Fallback quando `iconId` é `custom` ou preset removido. */
    iconGlyph: string;
    iconCount: number;
    iconOpacity: number;
    iconColor: string;
    iconEffect: IconPatternEffect;
}
declare const SECTION_BACKGROUND_LABELS: Record<SectionBackgroundKind, string>;
declare function createDefaultSectionBackground(overrides?: Partial<SectionBackgroundConfig>): SectionBackgroundConfig;

interface EditableSectionProps {
    children: ReactNode;
    background: SectionBackgroundConfig;
    mode?: EditMode;
    id?: string;
    className?: string;
    contentClassName?: string;
    minHeight?: string | number;
    onBackgroundChange?: (patch: Partial<SectionBackgroundConfig>) => void;
    onImageUpload?: (file: File) => Promise<string> | string;
}
declare function EditableSection({ children, background, mode, id, className, contentClassName, minHeight, onBackgroundChange, onImageUpload, }: EditableSectionProps): react.JSX.Element;

interface SectionIconPreset {
    /** ID estável — persista no snapshot/CMS, não o glifo Unicode. */
    id: string;
    glyph: string;
    label: string;
}
/**
 * Catálogo de ícones para background `kind: "icons"`.
 * Projetos cliente podem estender via `customGlyphs` no picker (ver docs).
 */
declare const SECTION_ICON_PRESETS: SectionIconPreset[];
declare const DEFAULT_SECTION_ICON_ID = "diamond";
declare function findSectionIconPreset(iconId: string): SectionIconPreset | undefined;
/** Resolve o glifo exibido — preset por `iconId`, fallback em `iconGlyph`. */
declare function resolveSectionIconGlyph(config: {
    iconId: string;
    iconGlyph: string;
}): string;
declare function iconIdFromGlyph(glyph: string): string;

interface SectionIconPickerProps {
    iconId: string;
    onSelect: (preset: SectionIconPreset) => void;
    className?: string;
}
declare function SectionIconPicker({ iconId, onSelect, className }: SectionIconPickerProps): react.JSX.Element;

type EditableButtonVariant = "primary" | "secondary" | "outline" | "outline-white" | "ghost" | "link";
type EditableButtonSize = "sm" | "md" | "lg";
type EditableButtonRadius = "none" | "sm" | "md" | "lg" | "full";
type EditableButtonAction = "scroll_to_form" | "scroll_to_anchor" | "scroll_to_plans" | "whatsapp" | string;
interface EditableButtonData {
    label?: string;
    href?: string;
    target?: "_blank" | "_self";
    action?: EditableButtonAction;
    anchor?: string;
    variant?: EditableButtonVariant;
    size?: EditableButtonSize;
    fontSize?: number;
    radius?: EditableButtonRadius;
    gaEvent?: string;
    icon?: string;
}
interface EditableButtonPageOption {
    slug: string;
    label: string;
    path: string;
}
interface EditableButtonAnchorOption {
    id: string;
    label: string;
}
declare const BUTTON_ICON_PRESETS: readonly [{
    readonly id: "none";
    readonly label: "Nenhum";
}, {
    readonly id: "ArrowRight";
    readonly label: "Seta";
}, {
    readonly id: "Mail";
    readonly label: "E-mail";
}, {
    readonly id: "Phone";
    readonly label: "Telefone";
}, {
    readonly id: "MessageCircle";
    readonly label: "Chat";
}, {
    readonly id: "Instagram";
    readonly label: "Instagram";
}, {
    readonly id: "Facebook";
    readonly label: "Facebook";
}, {
    readonly id: "Linkedin";
    readonly label: "LinkedIn";
}, {
    readonly id: "Download";
    readonly label: "Download";
}, {
    readonly id: "Star";
    readonly label: "Estrela";
}, {
    readonly id: "Heart";
    readonly label: "Coração";
}, {
    readonly id: "MapPin";
    readonly label: "Local";
}];

interface EditableButtonRenderProps {
    variant: NonNullable<EditableButtonData["variant"]>;
    size: NonNullable<EditableButtonData["size"]>;
    className?: string;
    style?: CSSProperties;
    href?: string;
    target?: string;
    type?: "button" | "submit";
    disabled?: boolean;
    onClick?: (event: MouseEvent) => void;
    children: ReactNode;
}
interface EditableButtonProps {
    mode?: EditMode;
    data?: EditableButtonData;
    fallback?: Partial<EditableButtonData>;
    className?: string;
    type?: "button" | "submit";
    disabled?: boolean;
    pages?: EditableButtonPageOption[];
    anchors?: EditableButtonAnchorOption[];
    onChange?: (patch: Partial<EditableButtonData>) => void;
    onWhatsApp?: () => void;
    onTrack?: (data: EditableButtonData) => void;
    renderButton: (props: EditableButtonRenderProps) => ReactNode;
    renderIcon?: (iconName: string) => ReactNode;
    children?: ReactNode;
}
declare function EditableButton({ mode, data, fallback, className, type, disabled, pages, anchors, onChange, onWhatsApp, onTrack, renderButton, renderIcon, children, }: EditableButtonProps): string | number | bigint | boolean | react.JSX.Element | Iterable<ReactNode> | Promise<string | number | bigint | boolean | react.ReactPortal | react.ReactElement<unknown, string | react.JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined;

interface EditableButtonConfigPanelProps {
    open: boolean;
    onClose: () => void;
    anchorEl: HTMLElement | null;
    data: EditableButtonData;
    onPatch: (patch: Partial<EditableButtonData>) => void;
    pages?: EditableButtonPageOption[];
    anchors?: EditableButtonAnchorOption[];
}
declare function EditableButtonConfigPanel({ open, onClose, anchorEl, data, onPatch, pages, anchors, }: EditableButtonConfigPanelProps): react.ReactPortal | null;

declare function canNavigateViaHref(data: EditableButtonData): boolean;
declare function resolveButtonData(data: EditableButtonData | undefined, fallback?: Partial<EditableButtonData>): EditableButtonData;
interface ButtonNavigateOptions {
    onWhatsApp?: () => void;
    onTrack?: (data: EditableButtonData) => void;
    isEdit?: boolean;
    onClick?: (event: MouseEvent) => void;
}
declare function handleButtonNavigate(data: EditableButtonData, event: MouseEvent, options?: ButtonNavigateOptions): void;

type ImageGalleryLayout = "mosaic" | "marquee-rows" | "marquee-single";
interface ImageGalleryItem {
    src: string;
    alt?: string;
}
interface ImageGalleryConfig {
    layout: ImageGalleryLayout;
    /** Duração de um ciclo do marquee (segundos). */
    marqueeDuration?: number;
    /** Colunas do mosaico (desktop). */
    mosaicColumns?: number;
    /** Altura de cada logo (px). */
    itemHeight?: number;
    /** Espaço entre logos (px). */
    gap?: number;
}
declare const IMAGE_GALLERY_LAYOUT_LABELS: Record<ImageGalleryLayout, string>;
declare const DEFAULT_IMAGE_GALLERY_CONFIG: ImageGalleryConfig;

interface EditableImageGalleryProps {
    items: ImageGalleryItem[];
    mode?: EditMode;
    config?: ImageGalleryConfig;
    onConfigChange?: (config: ImageGalleryConfig) => void;
    onItemsChange?: (items: ImageGalleryItem[]) => void;
    onUpload?: (file: File) => Promise<string>;
    manageTitle?: string;
    onRestoreDefaults?: () => void;
    restoreDefaultsLabel?: string;
    className?: string;
}
declare function EditableImageGallery({ items, mode, config: controlledConfig, onConfigChange, onItemsChange, onUpload, manageTitle, onRestoreDefaults, restoreDefaultsLabel, className, }: EditableImageGalleryProps): react.JSX.Element;

interface EditableImageGalleryManageModalProps {
    open: boolean;
    title?: string;
    items: ImageGalleryItem[];
    config: ImageGalleryConfig;
    onClose: () => void;
    onItemsChange: (items: ImageGalleryItem[]) => void;
    onConfigPatch: (patch: Partial<ImageGalleryConfig>) => void;
    onUpload?: (file: File) => Promise<string>;
    onRestoreDefaults?: () => void;
    restoreDefaultsLabel?: string;
}
declare function EditableImageGalleryManageModal({ open, title, items, config, onClose, onItemsChange, onConfigPatch, onUpload, onRestoreDefaults, restoreDefaultsLabel, }: EditableImageGalleryManageModalProps): react.ReactPortal | null;

interface EditableImageGalleryConfigPanelProps {
    open: boolean;
    config: ImageGalleryConfig;
    anchorEl: HTMLElement | null;
    onClose: () => void;
    onPatch: (patch: Partial<ImageGalleryConfig>) => void;
}
declare function EditableImageGalleryConfigPanel({ open, config, anchorEl, onClose, onPatch, }: EditableImageGalleryConfigPanelProps): react.ReactPortal | null;

interface BrandLogoConfig {
    src: string;
    alt?: string;
    /** Largura base em px (menu e rodapé). */
    width?: number;
}
type BrandLogoRole = "site" | "header-top" | "header-scrolled" | "footer";
declare const BRAND_LOGO_ROLE_LABELS: Record<BrandLogoRole, string>;
declare const BRAND_LOGO_ROLE_HINTS: Record<BrandLogoRole, string>;
declare const DEFAULT_BRAND_LOGO_CONFIG: BrandLogoConfig;
declare const BRAND_LOGO_WIDTH_MIN = 72;
declare const BRAND_LOGO_WIDTH_MAX = 200;

interface EditableBrandLogoProps {
    src: string;
    alt?: string;
    mode?: EditMode;
    /** Largura configurada (slider). */
    width?: number;
    /** Largura efetiva no layout (ex.: menu compacto ao rolar). */
    displayWidth?: number;
    className?: string;
    imageClassName?: string;
    onUpload?: (file: File) => Promise<string>;
    onConfigPatch?: (patch: Partial<BrandLogoConfig>) => void;
    /** Contexto para textos do painel (topo, scroll, rodapé). */
    role?: BrandLogoRole;
    /** Em par de logos: false esmaece no modo edição. */
    active?: boolean;
    /** Esconde botões abaixo da logo (painel externo no switcher do header). */
    suppressInlineActions?: boolean;
}
declare function EditableBrandLogo({ src, alt, mode, width, displayWidth, className, imageClassName, onUpload, onConfigPatch, role, active, suppressInlineActions, }: EditableBrandLogoProps): react.JSX.Element;

interface EditableBrandLogoSwitcherProps {
    dualLogo: boolean;
    /** Estado “sólido” do header do cliente (ex.: após scroll). */
    isCompact: boolean;
    mode?: EditMode;
    logo: BrandLogoConfig;
    logoScrolled?: BrandLogoConfig;
    className?: string;
    initialImageClassName?: string;
    scrolledImageClassName?: string;
    onUpload?: (file: File) => Promise<string>;
    onDualLogoChange?: (dualLogo: boolean) => void;
    onLogoPatch?: (patch: Partial<BrandLogoConfig>) => void;
    onLogoScrolledPatch?: (patch: Partial<BrandLogoConfig>) => void;
}
declare function EditableBrandLogoSwitcher({ dualLogo, isCompact, mode, logo, logoScrolled, className, initialImageClassName, scrolledImageClassName, onUpload, onDualLogoChange, onLogoPatch, onLogoScrolledPatch, }: EditableBrandLogoSwitcherProps): react.JSX.Element;

export { BRAND_LOGO_ROLE_HINTS, BRAND_LOGO_ROLE_LABELS, BRAND_LOGO_WIDTH_MAX, BRAND_LOGO_WIDTH_MIN, BUTTON_ICON_PRESETS, type BooleanFormField, type BrandLogoConfig, type BrandLogoRole, ColorPickerField, type ColorPickerFieldProps, DEFAULT_BRAND_LOGO_CONFIG, DEFAULT_IMAGE_GALLERY_CONFIG, DEFAULT_SECTION_ICON_ID, EMPTY_EDITABLE_LIST_ITEM, type EditMode, EditableBrandLogo, type EditableBrandLogoProps, EditableBrandLogoSwitcher, type EditableBrandLogoSwitcherProps, EditableButton, type EditableButtonAction, type EditableButtonAnchorOption, EditableButtonConfigPanel, type EditableButtonConfigPanelProps, type EditableButtonData, type EditableButtonPageOption, type EditableButtonProps, type EditableButtonRadius, type EditableButtonRenderProps, type EditableButtonSize, type EditableButtonVariant, EditableForm, type EditableFormProps, type EditableFormRenderSubmitProps, EditableHeroBanner, type EditableHeroBannerProps, EditableImage, EditableImageGallery, EditableImageGalleryConfigPanel, type EditableImageGalleryConfigPanelProps, EditableImageGalleryManageModal, type EditableImageGalleryManageModalProps, type EditableImageGalleryProps, type EditableImageProps, EditableItemList, type EditableItemListProps, EditableSection, type EditableSectionProps, EditableText, type EditableTextProps, type EditorToastInput, type EditorToastItem, EditorToastProvider, type EditorToastVariant, type FormConfig, type FormField, type FormFieldType, type FormSelectOption, type FormSubmissionItem, type FormType, type FormValues, HERO_OVERLAY_LABELS, HERO_OVERLAY_VARIANTS, type HeroContentAlign, type HeroOverlayVariant, IMAGE_GALLERY_LAYOUT_LABELS, type IconPatternEffect, type ImageGalleryConfig, type ImageGalleryItem, type ImageGalleryLayout, M2ZEditor, type M2ZEditorProps, type M2ZEditorZIndex, M2Z_HERO_LAYER, M2Z_HERO_LAYER_CLASS, M2Z_Z, M2Z_Z_CLASS, type MediaFormField, ResizableTextBlock, type ResizableTextBlockProps, SECTION_BACKGROUND_LABELS, SECTION_ICON_PRESETS, SESSION_EXPIRED_MESSAGE, type SectionBackgroundConfig, type SectionBackgroundKind, type SectionGradientDirection, SectionIconPicker, type SectionIconPickerProps, type SectionIconPreset, type SelectFormField, SessionExpiredError, type TextFormField, type UploadImageOptions, type UploadImageResult, type WhatsAppRedirectConfig, addEditableListItem, buildFormSubmission, canNavigateViaHref, createDefaultSectionBackground, createImageUploadHandler, createM2ZEditorExtensions, findSectionIconPreset, handleButtonNavigate, iconIdFromGlyph, isSessionExpiredError, isSessionExpiredMessage, normalizeMediaUrl, patchEditableListItem, removeEditableListItem, resolveButtonData, resolveSectionIconGlyph, uploadOptimizedImage, useEditorToast, useEditorToastOptional, validateFormValues };
