import { Router } from "express";
import * as mediaController from "./media.controller.js";
const router = Router();
router.post("/upload", ...mediaController.uploadPublicHandlers);
router.post("/", ...mediaController.uploadAuthenticatedHandlers);
export default router;
//# sourceMappingURL=media.routes.js.map