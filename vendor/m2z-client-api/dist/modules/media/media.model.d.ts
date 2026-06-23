import mongoose from "mongoose";
import type { MediaDocument } from "./media.types.js";
export declare const MediaModel: mongoose.Model<MediaDocument, {}, {}, {}, mongoose.Document<unknown, {}, MediaDocument, {}, {}> & MediaDocument & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=media.model.d.ts.map