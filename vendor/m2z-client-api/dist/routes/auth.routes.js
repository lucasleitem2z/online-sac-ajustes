import { Router } from "express";
import { readSiteId, protect } from "../middleware/auth.js";
import { getMe, loginUser } from "../services/auth.service.js";
const router = Router();
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const siteId = readSiteId(req);
        const data = await loginUser(email, password, siteId);
        res.json(data);
    }
    catch (err) {
        res.status(401).json({
            message: err instanceof Error ? err.message : "Falha no login",
        });
    }
});
router.get("/me", protect, async (req, res) => {
    try {
        const data = await getMe(req.user._id.toString());
        res.json(data);
    }
    catch (err) {
        res.status(401).json({
            message: err instanceof Error ? err.message : "Não autenticado",
        });
    }
});
export default router;
//# sourceMappingURL=auth.routes.js.map