import type { Types } from "mongoose";
export interface ProjectConfigDocument {
    _id: Types.ObjectId;
    siteId: string;
    domain?: string;
    pages: unknown[];
    theme: Record<string, unknown>;
    integrations?: Record<string, unknown>;
    blogEnabled?: boolean;
}
export interface ProjectConfigDto {
    domain: string;
    pages: unknown[];
    theme: Record<string, unknown>;
    integrations: Record<string, unknown>;
    blogEnabled: boolean;
}
export interface UpsertProjectConfigBody {
    domain?: string;
    pages?: unknown[];
    theme?: Record<string, unknown>;
    integrations?: Record<string, unknown>;
    blogEnabled?: boolean;
}
//# sourceMappingURL=project-config.types.d.ts.map