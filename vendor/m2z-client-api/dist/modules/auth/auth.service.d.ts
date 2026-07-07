import { type UserDocument } from "../users/index.js";
import type { AuthResponseDto } from "./auth.types.js";
export declare function loginUser(email: string, password: string, siteId?: string): Promise<AuthResponseDto>;
export declare function getMe(userId: string): Promise<AuthResponseDto>;
/** Valida Bearer JWT in-process (App Router / serverless — sem HTTP loopback). */
export declare function verifyBearerToken(authorization: string | null | undefined): Promise<UserDocument | null>;
//# sourceMappingURL=auth.service.d.ts.map