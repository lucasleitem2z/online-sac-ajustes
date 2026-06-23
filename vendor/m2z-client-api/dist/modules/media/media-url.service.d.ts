/** Origem pública da API (ex.: https://cliente.com ou http://localhost:5000). */
export declare function getPublicOrigin(): string;
/** Monta URL absoluta servida pelo monolito: `{origin}/uploads/{key}`. */
export declare function buildUploadUrl(key: string): string;
/** Deriva chave do thumbnail a partir da imagem principal. */
export declare function thumbnailKeyFromKey(key: string): string;
/** Extrai a chave de arquivo de uma URL legada ou path relativo. */
export declare function extractKeyFromUrl(value: string): string;
export declare function resolveThumbnailKey(media: {
    key: string;
    thumbnailKey?: string;
    thumbnail?: string;
}): string | undefined;
//# sourceMappingURL=media-url.service.d.ts.map