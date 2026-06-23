import { createApp } from "./app.js";
import { ensureProjectConfig, seedDefaultAdmin } from "./bootstrap/startup.js";
import { connectDb } from "./config/db.js";
import { getOptionalEnv } from "./config/env.js";
export async function startServer(options = {}) {
    await connectDb();
    await seedDefaultAdmin();
    const siteId = options.siteId ?? getOptionalEnv("SITE_ID", "meu-site");
    await ensureProjectConfig(siteId);
    const app = createApp();
    const port = options.port ?? Number(getOptionalEnv("PORT", "5000"));
    return new Promise((resolve) => {
        app.listen(port, () => {
            console.log(`[m2z-client-api] http://localhost:${port}/api/health`);
            console.log(`[m2z-client-api] siteId: ${siteId}`);
            resolve({ port, app });
        });
    });
}
export { createApp };
export { buildUploadUrl, getPublicOrigin } from "./modules/media/index.js";
//# sourceMappingURL=index.js.map