import { AppError } from "../../shared/errors/app-error.js";
import { projectConfigExists } from "../project-config/project-config.service.js";
import { MediaModel } from "./media.model.js";
import { saveOptimizedImage } from "./media-storage.service.js";
import { buildUploadUrl, resolveThumbnailKey, } from "./media-url.service.js";
export function toMediaDto(media) {
    const thumbnailKey = resolveThumbnailKey(media);
    return {
        _id: media._id,
        siteId: media.siteId,
        user: media.user,
        name: media.name,
        key: media.key,
        thumbnailKey,
        url: buildUploadUrl(media.key),
        thumbnail: thumbnailKey ? buildUploadUrl(thumbnailKey) : undefined,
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