import { Router } from "express";
import { protect } from "../../shared/middleware/auth.middleware.js";
import * as projectConfigController from "./project-config.controller.js";
const router = Router();
router.get("/:siteId", projectConfigController.getBySiteId);
router.post("/:siteId", protect, projectConfigController.upsert);
export default router;
//# sourceMappingURL=project-config.routes.js.map