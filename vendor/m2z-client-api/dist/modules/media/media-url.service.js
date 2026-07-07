import { getOptionalEnv, publicApiUrl } from "../../config/env.js";
const UPLOADS_PATH = "/uploads";
/** Origem pública da API (ex.: https://cliente.com ou http://localhost:5000). */
export function getPublicOrigin() {
    return publicApiUrl().replace(/\/$/, "");
}
/** Monta URL pública da mídia. Padrão: path relativo `/uploads/` (Next rewrite, sem IP privado no optimizer). */
export function buildUploadUrl(key) {
    const absolute = getOptionalEnv("UPLOAD_URL_ABSOLUTE") === "true";
    if (absolute)
        return `${getPublicOrigin()}${UPLOADS_PATH}/${key}`;
    return `${UPLOADS_PATH}/${key}`;
}
/** Deriva chave do thumbnail a partir da imagem principal. */
export function thumbnailKeyFromKey(key) {
    return key.replace(/\.webp$/, "-thumb.webp");
}
/** Extrai a chave de arquivo de uma URL legada ou path relativo. */
export function extractKeyFromUrl(value) {
    const marker = `${UPLOADS_PATH}/`;
    const idx = value.indexOf(marker);
    if (idx >= 0)
        return value.slice(idx + marker.length);
    return value.split("/").pop() ?? value;
}
export function resolveThumbnailKey(media) {
    if (media.thumbnailKey)
        return media.thumbnailKey;
    if (media.thumbnail)
        return extractKeyFromUrl(media.thumbnail);
    return thumbnailKeyFromKey(media.key);
}
//# sourceMappingURL=media-url.service.js.map