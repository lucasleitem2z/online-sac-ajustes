import { asyncHandler } from "../../shared/middleware/async-handler.js";
import { getIntegrationsStatus } from "./integrations.service.js";
export const status = asyncHandler(async (req, res) => {
    const data = await getIntegrationsStatus(req.params.siteId);
    res.json(data);
});
//# sourceMappingURL=integrations.controller.js.map