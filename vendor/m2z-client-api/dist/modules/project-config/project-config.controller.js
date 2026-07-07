import { asyncHandler } from "../../shared/middleware/async-handler.js";
import { getProjectConfig, upsertProjectConfig, } from "./project-config.service.js";
export const getBySiteId = asyncHandler(async (req, res) => {
    const data = await getProjectConfig(req.params.siteId);
    res.json(data);
});
export const upsert = asyncHandler(async (req, res) => {
    const body = req.body;
    const updated = await upsertProjectConfig(req.params.siteId, req.user._id.toString(), body);
    res.json(updated);
});
//# sourceMappingURL=project-config.controller.js.map