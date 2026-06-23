import { Router } from "express";
import * as authController from "./auth.controller.js";
const router = Router();
router.post("/login", authController.login);
router.get("/me", authController.protect, authController.me);
export default router;
//# sourceMappingURL=auth.routes.js.map