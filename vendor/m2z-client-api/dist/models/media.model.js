import mongoose, { Schema } from "mongoose";
const schema = new Schema({
    siteId: { type: String, index: true },
    user: { type: Schema.Types.ObjectId, ref: "User" },
    name: { type: String, required: true },
    key: { type: String, required: true },
    url: { type: String, required: true },
    thumbnail: { type: String },
    size: { type: Number, required: true },
    mimetype: { type: String, required: true },
}, { timestamps: true });
export default mongoose.model("Media", schema);
//# sourceMappingURL=media.model.js.map