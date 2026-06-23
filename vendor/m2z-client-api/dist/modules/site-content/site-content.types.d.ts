export interface SiteContentDocument {
    siteId: string;
    slug: string;
    snapshot: Record<string, unknown>;
    publishedAt: Date;
}
export interface PublishSiteContentBody {
    snapshot: Record<string, unknown>;
}
export interface PublishedSiteContentDto {
    siteId: string;
    slug: string;
    snapshot: Record<string, unknown>;
    publishedAt: string;
    storage: "mongodb";
}
//# sourceMappingURL=site-content.types.d.ts.map