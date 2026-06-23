import type { Types } from "mongoose";
export type UserRole = "user" | "admin" | "editor" | "demo";
export interface UserDocument {
    _id: Types.ObjectId;
    name: string;
    email: string;
    password: string;
    role: UserRole;
    plan: string;
    projectConfigs?: Types.ObjectId[];
    matchPassword(entered: string): Promise<boolean>;
}
export interface AuthUserDto {
    _id: Types.ObjectId;
    name: string;
    email: string;
    role: UserRole;
    plan: string;
    avatar: string;
    usage: {
        projectsUsed: number;
        storageUsed: number;
    };
}
export interface AuthResponseDto {
    token: string;
    user: AuthUserDto;
}
export declare const MASTER_ROLES: readonly ["admin"];
export declare function isMasterRole(role: string): boolean;
//# sourceMappingURL=user.types.d.ts.map