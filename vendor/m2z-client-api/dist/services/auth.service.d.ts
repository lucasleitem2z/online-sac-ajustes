export declare const MASTER_ROLES: readonly ["admin"];
export declare function isMasterRole(role: string): boolean;
export declare function loginUser(email: string, password: string, siteId?: string): Promise<{
    token: string;
    user: {
        _id: import("mongoose").Types.ObjectId;
        name: string;
        email: string;
        role: import("../models/user.model.js").UserRole;
        plan: string;
        avatar: string;
        usage: {
            projectsUsed: number;
            storageUsed: number;
        };
    };
}>;
export declare function getMe(userId: string): Promise<{
    token: string;
    user: {
        _id: import("mongoose").Types.ObjectId;
        name: string;
        email: string;
        role: import("../models/user.model.js").UserRole;
        plan: string;
        avatar: string;
        usage: {
            projectsUsed: number;
            storageUsed: number;
        };
    };
}>;
//# sourceMappingURL=auth.service.d.ts.map