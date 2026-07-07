import mongoose, { Schema } from "mongoose";
const schema = new Schema({
    siteId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    description: { type: String, default: "" },
    order: { type: Number, required: true, default: 0 },
    isDefault: { type: Boolean, default: false },
    integrationEvent: { type: String, default: null },
}, { timestamps: true });
schema.index({ siteId: 1, order: 1 });
export const LeadStageModel = mongoose.model("LeadStage", schema);
//# sourceMappingURL=lead-stage.model.js.map