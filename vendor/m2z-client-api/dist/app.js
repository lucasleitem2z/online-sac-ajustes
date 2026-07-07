import express from "express";
import cors from "cors";
import { uploadsDir } from "./config/env.js";
import { authRoutes } from "./modules/auth/index.js";
import { integrationsRoutes } from "./modules/integrations/index.js";
import { leadsRoutes } from "./modules/leads/index.js";
import { mediaRoutes } from "./modules/media/index.js";
import { projectConfigRoutes } from "./modules/project-config/index.js";
import { siteContentRoutes } from "./modules/site-content/index.js";
import { errorHandler } from "./shared/middleware/error.middleware.js";
export function createApp() {
    const app = express();
    app.use(cors());
    app.use(express.json({ limit: "10mb" }));
    app.use(express.urlencoded({ extended: true }));
    app.use("/uploads", express.static(uploadsDir()));
    app.get("/api/health", (_req, res) => {
        res.json({ ok: true, service: "@agencia/m2z-client-api" });
    });
    app.use("/api/auth", authRoutes);
    app.use("/api/project-config", projectConfigRoutes);
    app.use("/api/leads", leadsRoutes);
    app.use("/api/media", mediaRoutes);
    app.use("/api/integrations", integrationsRoutes);
    app.use("/api/content", siteContentRoutes);
    app.use(errorHandler);
    return app;
}
export { uploadsDir };
//# sourceMappingURL=app.js.map