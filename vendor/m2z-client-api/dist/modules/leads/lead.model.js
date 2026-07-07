import mongoose, { Schema } from "mongoose";
const schema = new Schema({
    siteId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    email: { type: String, required: true, lowercase: true },
    phone: { type: String },
    customFields: { type: Schema.Types.Mixed, default: {} },
    stageId: { type: Schema.Types.ObjectId, ref: "LeadStage", required: true },
    order: { type: Number, default: 0 },
    value: { type: Number, default: 0 },
    score: { type: Number, default: 0 },
    utm_source: { type: String },
    utm_medium: { type: String },
    utm_campaign: { type: String },
    formName: { type: String },
}, { timestamps: true });
schema.index({ siteId: 1, stageId: 1, createdAt: -1 });
export const LeadModel = mongoose.model("Lead", schema);
//# sourceMappingURL=lead.model.js.map