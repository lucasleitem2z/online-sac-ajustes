import { SiteContentModel } from "./site-content.model.js";
export async function getPublishedSiteContent(siteId, slug) {
    const row = await SiteContentModel.findOne({ siteId, slug }).lean();
    if (!row)
        return null;
    return {
        siteId: row.siteId,
        slug: row.slug,
        snapshot: row.snapshot,
        publishedAt: row.publishedAt.toISOString(),
        storage: "mongodb",
    };
}
export async function publishSiteContent(siteId, slug, snapshot) {
    const publishedAt = new Date();
    const row = await SiteContentModel.findOneAndUpdate({ siteId, slug }, { siteId, slug, snapshot, publishedAt }, { upsert: true, new: true });
    return {
        siteId: row.siteId,
        slug: row.slug,
        snapshot: row.snapshot,
        publishedAt: row.publishedAt.toISOString(),
        storage: "mongodb",
    };
}
//# sourceMappingURL=site-content.service.js.map