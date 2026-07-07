import { Router } from "express";
import multer from "multer";
import Media from "../models/media.model.js";
import ProjectConfig from "../models/project-config.model.js";
import { protect, optionalProtect } from "../middleware/auth.js";
import { saveOptimizedImage } from "../storage/images.js";
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 20 * 1024 * 1024 },
});
async function handleUpload(req, res) {
    try {
        if (!req.file)
            return res.status(400).json({ message: "Arquivo não enviado" });
        if (!req.file.mimetype.startsWith("image/")) {
            return res.status(400).json({ message: "Apenas imagens são permitidas" });
        }
        const siteId = req.body.siteId;
        if (!req.user && siteId) {
            const exists = await ProjectConfig.findOne({ siteId });
            if (!exists)
                return res.status(404).json({ message: "siteId inválido" });
        }
        if (!req.user && !siteId) {
            return res.status(401).json({ message: "Autenticação ou siteId obrigatório" });
        }
        const saved = await saveOptimizedImage(req.file.buffer, req.file.originalname);
        const media = await Media.create({
            user: req.user?._id,
            siteId,
            name: req.file.originalname,
            key: saved.fileName,
            url: saved.url,
            thumbnail: saved.thumbnail,
            size: saved.size,
            mimetype: "image/webp",
        });
        res.status(201).json(media);
    }
    catch (err) {
        res.status(500).json({
            message: err instanceof Error ? err.message : "Erro no upload",
        });
    }
}
const router = Router();
router.post("/upload", optionalProtect, upload.single("file"), handleUpload);
router.post("/", protect, upload.single("file"), handleUpload);
export default router;
//# sourceMappingURL=media.routes.js.map