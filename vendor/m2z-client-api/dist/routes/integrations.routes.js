import { Router } from "express";
import ProjectConfig from "../models/project-config.model.js";
import { protect } from "../middleware/auth.js";
const router = Router();
router.get("/:siteId/status", protect, async (req, res) => {
    const config = await ProjectConfig.findOne({ siteId: req.params.siteId });
    const integrations = (config?.integrations ?? {});
    res.json({
        google: {
            connected: Boolean(integrations.googleAdsCustomerId),
            pendingSelection: false,
        },
        meta: {
            connected: Boolean(integrations.metaAccessToken),
            pendingSelection: false,
        },
        ga4: {
            googleConnected: Boolean(integrations.ga4PropertyId),
            configured: Boolean(integrations.googleGA4Tag || integrations.ga4MeasurementId),
            measurementId: integrations.googleGA4Tag || integrations.ga4MeasurementId,
            gtmContainerId: integrations.googleGtmTag || integrations.gtmContainerId,
            pendingProperty: false,
        },
    });
});
export default router;
//# sourceMappingURL=integrations.routes.js.map