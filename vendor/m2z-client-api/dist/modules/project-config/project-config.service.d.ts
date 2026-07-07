import type { ProjectConfigDto, UpsertProjectConfigBody } from "./project-config.types.js";
export declare function getProjectConfig(siteId: string): Promise<ProjectConfigDto>;
export declare function upsertProjectConfig(siteId: string, userId: string, body: UpsertProjectConfigBody): Promise<import("mongoose").Document<unknown, {}, import("./project-config.types.js").ProjectConfigDocument, {}, {}> & import("./project-config.types.js").ProjectConfigDocument & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}>;
export declare function ensureProjectConfig(siteId: string): Promise<void>;
export declare function projectConfigExists(siteId: string): Promise<boolean>;
//# sourceMappingURL=project-config.service.d.ts.map