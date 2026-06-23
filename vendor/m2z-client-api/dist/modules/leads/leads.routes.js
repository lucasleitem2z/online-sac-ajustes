import { Router } from "express";
import { protect } from "../../shared/middleware/auth.middleware.js";
import * as leadsController from "./leads.controller.js";
const router = Router();
router.get("/kanban", protect, leadsController.kanban);
router.put("/:leadId/stage", protect, leadsController.moveStage);
export default router;
//# sourceMappingURL=leads.routes.js.map