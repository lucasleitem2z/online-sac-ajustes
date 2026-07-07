import { AppError } from "../../shared/errors/app-error.js";
import { projectConfigExists } from "../project-config/project-config.service.js";
import { MediaModel } from "./media.model.js";
import { saveOptimizedImage } from "./media-storage.service.js";
import { resolveMediaStorageMode } from "./media-storage-mode.js";
import { isSanityMediaPermissionError, uploadOptimizedImageToSanity, } from "./sanity-media.service.js";
import { buildUploadUrl, resolveThumbnailKey, } from "./media-url.service.js";
const SANITY_ASSET_PERMISSION_HINT = "Token Sanity sem permissão para upload de imagens. Em sanity.io/manage → API → Tokens, " +
    "crie um token Editor com permissão Create (inclui assets) e defina SANITY_WRITE_TOKEN na API.";
export function toMediaDto(media) {
    const thumbnailKey = resolveThumbnailKey(media);
    const url = media.url && (media.url.startsWith("http://") || media.url.startsWith("https://"))
        ? media.url
        : buildUploadUrl(media.key);
    const thumbnail = media.thumbnail &&
        (media.thumbnail.startsWith("http://") || media.thumbnail.startsWith("https://"))
        ? media.thumbnail
        : thumbnailKey
            ? buildUploadUrl(thumbnailKey)
            : undefined;
    return {
        _id: media._id,
        siteId: media.siteId,
        user: media.user,
        name: media.name,
        key: media.key,
        thumbnailKey,
        url,
        thumbnail,
        size: media.size,
        mimetype: media.mimetype,
        createdAt: media.createdAt,
        updatedAt: media.updatedAt,
    };
}
export async function uploadMedia(input) {
    const { buffer, originalName, siteId, userId } = input;
    if (!userId && siteId) {
        const exists = await projectConfigExists(siteId);
        if (!exists)
            throw new AppError("siteId inválido", 404);
    }
    if (!userId && !siteId) {
        throw new AppError("Autenticação ou siteId obrigatório", 401);
    }
    const storage = resolveMediaStorageMode();
    if (storage === "sanity") {
        try {
            const sanity = await uploadOptimizedImageToSanity(buffer, originalName);
            if (!sanity) {
                throw new AppError("Upload Sanity indisponível — verifique SANITY_WRITE_TOKEN.", 503);
            }
            const media = await MediaModel.create({
                user: userId,
                siteId,
                name: originalName,
                key: sanity.assetId,
                url: sanity.url,
                thumbnail: sanity.thumbnail,
                size: sanity.size,
                mimetype: "image/webp",
            });
            return toMediaDto(media);
        }
        catch (error) {
            if (isSanityMediaPermissionError(error)) {
                throw new AppError(SANITY_ASSET_PERMISSION_HINT, 403);
            }
            throw error;
        }
    }
    const saved = await saveOptimizedImage(buffer, originalName);
    const media = await MediaModel.create({
        user: userId,
        siteId,
        name: originalName,
        key: saved.key,
        thumbnailKey: saved.thumbnailKey,
        size: saved.size,
        mimetype: "image/webp",
    });
    return toMediaDto(media);
}
export async function getMediaById(id) {
    const media = await MediaModel.findById(id);
    return media ? toMediaDto(media) : null;
}
export async function listMediaBySite(siteId) {
    const items = await MediaModel.find({ siteId }).sort({ createdAt: -1 });
    return items.map(toMediaDto);
}
//# sourceMappingURL=media.service.js.map