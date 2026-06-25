import { createApp } from "./app.js";
import { ensureProjectConfig, seedDefaultAdmin } from "./bootstrap/startup.js";
import { connectDb } from "./config/db.js";
import { getOptionalEnv } from "./config/env.js";
import { resolveMediaStorageMode } from "./modules/media/media-storage-mode.js";
/** Bootstrap Mongo + seed + project config; retorna app Express (sem listen). */
export async function prepareApi(options = {}) {
    await connectDb();
    await seedDefaultAdmin();
    const siteId = options.siteId ?? getOptionalEnv("SITE_ID", "meu-site");
    await ensureProjectConfig(siteId);
    return createApp();
}
export async function startServer(options = {}) {
    const app = await prepareApi(options);
    const port = options.port ?? Number(getOptionalEnv("PORT", "5000"));
    const mediaStorage = resolveMediaStorageMode();
    const siteId = options.siteId ?? getOptionalEnv("SITE_ID", "meu-site");
    return new Promise((resolve) => {
        app.listen(port, () => {
            console.log(`[m2z-client-api] http://localhost:${port}/api/health`);
            console.log(`[m2z-client-api] siteId: ${siteId}`);
            console.log(`[m2z-client-api] media storage: ${mediaStorage}`);
            resolve({ port, app });
        });
    });
}
export { createApp };
export { connectDb } from "./config/db.js";
export { buildUploadUrl, getPublicOrigin } from "./modules/media/index.js";
export { verifyBearerToken } from "./modules/auth/auth.service.js";
export { getPublishedSiteContent, publishSiteContent, } from "./modules/site-content/site-content.service.js";
//# sourceMappingURL=index.js.map