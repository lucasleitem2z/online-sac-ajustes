import mongoose, { Schema } from "mongoose";
const schema = new Schema({
    siteId: { type: String, required: true, index: true },
    slug: { type: String, required: true, index: true },
    snapshot: { type: Schema.Types.Mixed, required: true },
    publishedAt: { type: Date, required: true },
}, { timestamps: true });
schema.index({ siteId: 1, slug: 1 }, { unique: true });
export const SiteContentModel = mongoose.models.SiteContent ??
    mongoose.model("SiteContent", schema);
//# sourceMappingURL=site-content.model.js.map