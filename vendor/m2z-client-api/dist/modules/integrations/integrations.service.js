import { ProjectConfigModel } from "../project-config/project-config.model.js";
export async function getIntegrationsStatus(siteId) {
    const config = await ProjectConfigModel.findOne({ siteId });
    const integrations = (config?.integrations ?? {});
    return {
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
    };
}
//# sourceMappingURL=integrations.service.js.map