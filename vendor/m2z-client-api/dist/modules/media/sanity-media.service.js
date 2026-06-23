import { createClient } from "@sanity/client";
import sharp from "sharp";
import { getOptionalEnv } from "../../config/env.js";
const MAX_WIDTH = 2560;
const WEBP_QUALITY = 82;
const THUMB_WIDTH = 640;
const THUMB_QUALITY = 75;
let writeClient;
export function isSanityMediaConfigured() {
    const projectId = getOptionalEnv("SANITY_PROJECT_ID") ||
        getOptionalEnv("NEXT_PUBLIC_SANITY_PROJECT_ID");
    const token = getOptionalEnv("SANITY_WRITE_TOKEN") || getOptionalEnv("SANITY_API_TOKEN");
    return Boolean(projectId && token);
}
export function isSanityMediaPermissionError(error) {
    if (!error || typeof error !== "object")
        return false;
    const statusCode = error.statusCode;
    if (statusCode === 403)
        return true;
    const message = error instanceof Error ? error.message : String(error);
    return (message.includes("Insufficient permissions") ||
        message.includes("permission \"create\""));
}
function getSanityWriteClient() {
    if (writeClient !== undefined)
        return writeClient;
    const projectId = getOptionalEnv("SANITY_PROJECT_ID") ||
        getOptionalEnv("NEXT_PUBLIC_SANITY_PROJECT_ID");
    const dataset = getOptionalEnv("SANITY_DATASET") ||
        getOptionalEnv("NEXT_PUBLIC_SANITY_DATASET") ||
        "production";
    const token = getOptionalEnv("SANITY_WRITE_TOKEN") || getOptionalEnv("SANITY_API_TOKEN");
    if (!projectId || !token) {
        writeClient = null;
        return null;
    }
    writeClient = createClient({
        projectId,
        dataset,
        apiVersion: getOptionalEnv("SANITY_API_VERSION", "2024-01-01"),
        token,
        useCdn: false,
    });
    return writeClient;
}
function safeBaseName(name) {
    return (name
        .replace(/\.[^.]+$/, "")
        .replace(/[^a-zA-Z0-9-_]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 80) || "imagem");
}
/** WebP otimizado + upload para Sanity CDN (quando token configurado). */
export async function uploadOptimizedImageToSanity(buffer, originalName) {
    const client = getSanityWriteClient();
    if (!client)
        return null;
    const base = safeBaseName(originalName);
    const main = await sharp(buffer)
        .rotate()
        .resize({ width: MAX_WIDTH, withoutEnlargement: true })
        .webp({ quality: WEBP_QUALITY, effort: 4 })
        .toBuffer();
    const thumbnail = await sharp(buffer)
        .rotate()
        .resize({ width: THUMB_WIDTH, withoutEnlargement: true })
        .webp({ quality: THUMB_QUALITY, effort: 4 })
        .toBuffer();
    const asset = await client.assets.upload("image", main, {
        filename: `${base}.webp`,
        contentType: "image/webp",
    });
    const thumbAsset = await client.assets.upload("image", thumbnail, {
        filename: `${base}-thumb.webp`,
        contentType: "image/webp",
    });
    return {
        assetId: asset._id,
        url: asset.url,
        thumbnail: thumbAsset.url,
        size: main.length,
    };
}
//# sourceMappingURL=sanity-media.service.js.map