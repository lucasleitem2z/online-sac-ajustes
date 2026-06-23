import * as react from 'react';
import { ReactNode } from 'react';

interface M2ZCdnUrls {
    control: {
        js: string;
        css: string;
    };
    dashboard: {
        runtime: string;
        app: string;
        css: string;
    };
}
/** Base pública do CDN (ex.: https://cdn.m2z.app.br). */
declare function getCdnBase(): string | undefined;
/** Pin de versão opcional — padrão `latest`. */
declare function getCdnVersion(): string;
declare function resolveCdnUrls(base?: string | undefined, version?: string): M2ZCdnUrls | undefined;
declare function isCdnEnabled(): boolean;

/** Import dinâmico de módulo ESM hospedado no CDN (ignora bundler do Next). */
declare function loadCdnModule<T>(url: string): Promise<T>;

/**
 * Injeta CSS do CDN quando NEXT_PUBLIC_M2Z_CDN_BASE está definido.
 * Monte no layout raiz do cliente (substitui imports npm de styles.css).
 */
declare function M2ZStyles(): react.JSX.Element | null;

interface M2ZApiConfig {
    baseUrl: string;
    siteId: string;
}
interface M2ZProviderFromCdnProps {
    config: M2ZApiConfig;
    children: ReactNode;
    forceEdit?: boolean;
    fallback?: ReactNode;
}
/**
 * Carrega M2ZProvider do CDN (entry dashboard/runtime).
 * Usado no layout raiz quando NEXT_PUBLIC_M2Z_CDN_BASE está definido.
 */
declare function M2ZProviderFromCdn({ config, children, forceEdit, fallback, }: M2ZProviderFromCdnProps): string | number | bigint | boolean | react.JSX.Element | Iterable<ReactNode> | Promise<string | number | bigint | boolean | react.ReactPortal | react.ReactElement<unknown, string | react.JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null;

export { type M2ZApiConfig, type M2ZCdnUrls, M2ZProviderFromCdn, type M2ZProviderFromCdnProps, M2ZStyles, getCdnBase, getCdnVersion, isCdnEnabled, loadCdnModule, resolveCdnUrls };
