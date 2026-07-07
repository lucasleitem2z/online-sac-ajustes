import { mkdir, stat } from "node:fs/promises";
import { join } from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";
import { uploadsDir } from "../../config/env.js";
import { thumbnailKeyFromKey } from "./media-url.service.js";
export async function saveOptimizedImage(buffer, _originalName) {
    const dir = uploadsDir();
    await mkdir(dir, { recursive: true });
    const base = `${crypto.randomBytes(10).toString("hex")}-${Date.now()}`;
    const key = `${base}.webp`;
    const thumbnailKey = thumbnailKeyFromKey(key);
    await sharp(buffer)
        .resize({ width: 2560, withoutEnlargement: true })
        .webp({ quality: 82, effort: 4 })
        .toFile(join(dir, key));
    await sharp(buffer)
        .resize({ width: 400 })
        .webp({ quality: 70 })
        .toFile(join(dir, thumbnailKey));
    const size = (await stat(join(dir, key))).size;
    return { key, thumbnailKey, size };
}
//# sourceMappingURL=media-storage.service.js.map