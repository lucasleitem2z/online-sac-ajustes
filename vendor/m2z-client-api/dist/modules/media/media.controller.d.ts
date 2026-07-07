import type { Response } from "express";
import { optionalProtect, protect } from "../../shared/middleware/auth.middleware.js";
export declare const uploadPublicHandlers: (((req: import("express").Request, res: Response, next: import("express").NextFunction) => void) | typeof optionalProtect)[];
export declare const uploadAuthenticatedHandlers: (((req: import("express").Request, res: Response, next: import("express").NextFunction) => void) | typeof protect)[];
//# sourceMappingURL=media.controller.d.ts.map