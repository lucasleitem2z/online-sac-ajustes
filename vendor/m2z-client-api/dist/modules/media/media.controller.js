import multer from "multer";
import { AppError } from "../../shared/errors/app-error.js";
import { asyncHandler } from "../../shared/middleware/async-handler.js";
import { optionalProtect, protect, } from "../../shared/middleware/auth.middleware.js";
import { uploadMedia } from "./media.service.js";
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 20 * 1024 * 1024 },
});
async function handleUpload(req, res) {
    if (!req.file)
        throw new AppError("Arquivo não enviado", 400);
    if (!req.file.mimetype.startsWith("image/")) {
        throw new AppError("Apenas imagens são permitidas", 400);
    }
    const siteId = req.body.siteId;
    const media = await uploadMedia({
        buffer: req.file.buffer,
        originalName: req.file.originalname,
        siteId,
        userId: req.user?._id.toString(),
    });
    res.status(201).json(media);
}
export const uploadPublicHandlers = [
    optionalProtect,
    upload.single("file"),
    asyncHandler(handleUpload),
];
export const uploadAuthenticatedHandlers = [
    protect,
    upload.single("file"),
    asyncHandler(handleUpload),
];
//# sourceMappingURL=media.controller.js.map