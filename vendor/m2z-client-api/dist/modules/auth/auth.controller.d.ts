import type { Response } from "express";
import { protect } from "../../shared/middleware/auth.middleware.js";
export declare const login: (req: import("express").Request, res: Response, next: import("express").NextFunction) => void;
export declare const me: (req: import("express").Request, res: Response, next: import("express").NextFunction) => void;
export { protect };
//# sourceMappingURL=auth.controller.d.ts.map