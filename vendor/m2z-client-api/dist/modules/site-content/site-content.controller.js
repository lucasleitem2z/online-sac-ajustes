import { asyncHandler } from "../../shared/middleware/async-handler.js";
import * as siteContentService from "./site-content.service.js";
export const getPage = asyncHandler(async (req, res) => {
    const siteId = String(req.params.siteId);
    const slug = String(req.params.slug);
    const row = await siteContentService.getPublishedSiteContent(siteId, slug);
    return res.json({ snapshot: row?.snapshot ?? null, meta: row });
});
export const publishPage = asyncHandler(async (req, res) => {
    const siteId = String(req.params.siteId);
    const slug = String(req.params.slug);
    const snapshot = req.body?.snapshot;
    if (!snapshot || typeof snapshot !== "object") {
        return res.status(400).json({ message: "Campo snapshot é obrigatório" });
    }
    const result = await siteContentService.publishSiteContent(siteId, slug, snapshot);
    return res.json({ ok: true, ...result });
});
//# sourceMappingURL=site-content.controller.js.map