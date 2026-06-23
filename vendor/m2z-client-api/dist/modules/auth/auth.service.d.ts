import type { AuthResponseDto } from "./auth.types.js";
export declare function loginUser(email: string, password: string, siteId?: string): Promise<AuthResponseDto>;
export declare function getMe(userId: string): Promise<AuthResponseDto>;
//# sourceMappingURL=auth.service.d.ts.map