import type { NextFunction, Request, Response } from "express";
import type { AuthRequest } from "../../shared/types/express.js";
export type { AuthRequest } from "../../shared/types/express.js";
export declare function protect(req: AuthRequest, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
export declare function optionalProtect(req: AuthRequest, _res: Response, next: NextFunction): Promise<void>;
export declare function readSiteId(req: Request): string | undefined;
//# sourceMappingURL=auth.middleware.d.ts.map