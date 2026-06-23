import mongoose, { Schema } from "mongoose";
const schema = new Schema({
    siteId: { type: String, required: true, unique: true, index: true },
    domain: { type: String, index: true },
    pages: { type: Schema.Types.Mixed, default: [] },
    theme: { type: Schema.Types.Mixed, default: {} },
    integrations: { type: Schema.Types.Mixed, default: {} },
    blogEnabled: { type: Boolean, default: false },
}, { timestamps: true });
export const ProjectConfigModel = mongoose.model("ProjectConfig", schema);
//# sourceMappingURL=project-config.model.js.map