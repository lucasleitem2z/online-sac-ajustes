import mongoose, { type Document } from "mongoose";
export interface IProjectConfig extends Document {
    siteId: string;
    domain?: string;
    pages: unknown[];
    theme: Record<string, unknown>;
    integrations?: Record<string, unknown>;
    blogEnabled?: boolean;
}
declare const _default: mongoose.Model<IProjectConfig, {}, {}, {}, mongoose.Document<unknown, {}, IProjectConfig, {}, {}> & IProjectConfig & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
export default _default;
//# sourceMappingURL=project-config.model.d.ts.map