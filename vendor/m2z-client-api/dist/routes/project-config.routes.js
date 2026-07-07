import { Router } from "express";
import ProjectConfig from "../models/project-config.model.js";
import User from "../models/user.model.js";
import { protect } from "../middleware/auth.js";
import { isMasterRole } from "../services/auth.service.js";
const router = Router();
router.get("/:siteId", async (req, res) => {
    const siteId = req.params.siteId;
    const config = await ProjectConfig.findOne({
        $or: [{ siteId }, { domain: siteId }],
    });
    if (!config) {
        return res.json({
            domain: "",
            pages: [],
            theme: {},
            integrations: {},
            blogEnabled: false,
        });
    }
    res.json({
        domain: config.domain,
        pages: config.pages,
        theme: config.theme,
        integrations: config.integrations,
        blogEnabled: config.blogEnabled,
    });
});
router.post("/:siteId", protect, async (req, res) => {
    try {
        const siteId = req.params.siteId;
        const dbUser = await User.findById(req.user._id);
        if (!dbUser)
            return res.status(401).json({ message: "Usuário não encontrado" });
        const existing = await ProjectConfig.findOne({ siteId });
        if (!isMasterRole(dbUser.role) && existing) {
            const linked = dbUser.projectConfigs?.some((id) => id.toString() === existing._id.toString());
            if (!linked) {
                return res.status(403).json({ message: "Acesso negado" });
            }
        }
        const { domain, pages, theme, integrations, blogEnabled } = req.body;
        const updated = await ProjectConfig.findOneAndUpdate({ siteId }, {
            siteId,
            domain,
            pages: pages ?? [],
            theme: theme ?? {},
            integrations,
            blogEnabled,
        }, { upsert: true, new: true });
        if (!existing && !isMasterRole(dbUser.role)) {
            await User.findByIdAndUpdate(dbUser._id, {
                $push: { projectConfigs: updated._id },
            });
        }
        res.json(updated);
    }
    catch (err) {
        res.status(500).json({
            message: err instanceof Error ? err.message : "Erro ao salvar",
        });
    }
});
export default router;
//# sourceMappingURL=project-config.routes.js.map