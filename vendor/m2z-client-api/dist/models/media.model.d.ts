import mongoose, { type Document } from "mongoose";
export interface IMedia extends Document {
    siteId?: string;
    user?: mongoose.Types.ObjectId;
    name: string;
    key: string;
    url: string;
    thumbnail?: string;
    size: number;
    mimetype: string;
}
declare const _default: mongoose.Model<IMedia, {}, {}, {}, mongoose.Document<unknown, {}, IMedia, {}, {}> & IMedia & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
export default _default;
//# sourceMappingURL=media.model.d.ts.map