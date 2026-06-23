import type { PublishedSiteContentDto } from "./site-content.types.js";
export declare function getPublishedSiteContent(siteId: string, slug: string): Promise<PublishedSiteContentDto | null>;
export declare function publishSiteContent(siteId: string, slug: string, snapshot: Record<string, unknown>): Promise<PublishedSiteContentDto>;
//# sourceMappingURL=site-content.service.d.ts.map