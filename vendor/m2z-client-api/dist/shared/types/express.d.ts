import type { Request } from "express";
import type { UserDocument } from "../../modules/users/user.types.js";
export interface AuthRequest extends Request {
    user?: UserDocument;
}
//# sourceMappingURL=express.d.ts.map