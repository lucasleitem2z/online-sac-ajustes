import { Router } from "express";
import { protect } from "../../shared/middleware/auth.middleware.js";
import * as integrationsController from "./integrations.controller.js";
const router = Router();
router.get("/:siteId/status", protect, integrationsController.status);
export default router;
//# sourceMappingURL=integrations.routes.js.map