import { createApp } from "./app.js";
export interface StartServerOptions {
    port?: number;
    siteId?: string;
}
/** Bootstrap Mongo + seed + project config; retorna app Express (sem listen). */
export declare function prepareApi(options?: StartServerOptions): Promise<import("express").Express>;
export declare function startServer(options?: StartServerOptions): Promise<{
    port: number;
    app: ReturnType<typeof createApp>;
}>;
export { createApp };
export { buildUploadUrl, getPublicOrigin } from "./modules/media/index.js";
export type { MediaDto } from "./modules/media/index.js";
//# sourceMappingURL=index.d.ts.map