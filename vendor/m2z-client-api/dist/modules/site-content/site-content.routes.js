import { Router } from "express";
import { protect } from "../../shared/middleware/auth.middleware.js";
import * as siteContentController from "./site-content.controller.js";
const router = Router();
router.get("/:siteId/pages/:slug", siteContentController.getPage);
router.put("/:siteId/pages/:slug", protect, siteContentController.publishPage);
export default router;
//# sourceMappingURL=site-content.routes.js.map