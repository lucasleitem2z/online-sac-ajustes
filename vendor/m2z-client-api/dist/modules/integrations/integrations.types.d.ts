export interface IntegrationChannelStatus {
    connected: boolean;
    pendingSelection: boolean;
}
export interface Ga4IntegrationStatus {
    googleConnected: boolean;
    configured: boolean;
    measurementId?: string;
    gtmContainerId?: string;
    pendingProperty: boolean;
}
export interface IntegrationsStatusDto {
    google: IntegrationChannelStatus;
    meta: IntegrationChannelStatus;
    ga4: Ga4IntegrationStatus;
}
export type IntegrationConfig = Record<string, string>;
//# sourceMappingURL=integrations.types.d.ts.map