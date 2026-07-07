import { asyncHandler } from "../../shared/middleware/async-handler.js";
import { getKanban, updateLeadStage } from "./leads.service.js";
export const kanban = asyncHandler(async (req, res) => {
    const siteId = String(req.query.siteId || "");
    const data = await getKanban(siteId);
    res.json(data);
});
export const moveStage = asyncHandler(async (req, res) => {
    const body = req.body;
    const data = await updateLeadStage(req.params.leadId, body);
    res.json(data);
});
//# sourceMappingURL=leads.controller.js.map