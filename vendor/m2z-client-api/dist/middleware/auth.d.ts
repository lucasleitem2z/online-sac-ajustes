import type { Request, Response, NextFunction } from "express";
import { type IUser } from "../models/user.model.js";
export interface AuthRequest extends Request {
    user?: IUser;
}
export declare function protect(req: AuthRequest, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
/** Anexa usuário se Bearer válido; segue sem user se ausente. */
export declare function optionalProtect(req: AuthRequest, _res: Response, next: NextFunction): Promise<void>;
export declare function readSiteId(req: Request): string | undefined;
//# sourceMappingURL=auth.d.ts.map