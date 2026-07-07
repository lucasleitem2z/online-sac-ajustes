import { mkdir, stat } from "node:fs/promises";
import { join } from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";
import { uploadsDir, publicApiUrl } from "../config/env.js";
export async function saveOptimizedImage(buffer, originalName) {
    const dir = uploadsDir();
    await mkdir(dir, { recursive: true });
    const base = `${crypto.randomBytes(10).toString("hex")}-${Date.now()}`;
    const fileName = `${base}.webp`;
    const fullPath = join(dir, fileName);
    await sharp(buffer)
        .resize({ width: 2560, withoutEnlargement: true })
        .webp({ quality: 82, effort: 4 })
        .toFile(fullPath);
    const thumbName = `${base}-thumb.webp`;
    await sharp(buffer)
        .resize({ width: 400 })
        .webp({ quality: 70 })
        .toFile(join(dir, thumbName));
    const size = (await stat(fullPath)).size;
    const origin = publicApiUrl().replace(/\/$/, "");
    return {
        fileName,
        size,
        url: `${origin}/uploads/${fileName}`,
        thumbnail: `${origin}/uploads/${thumbName}`,
    };
}
//# sourceMappingURL=images.js.map