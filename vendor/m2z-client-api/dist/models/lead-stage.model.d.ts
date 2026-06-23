import mongoose, { type Document } from "mongoose";
export interface ILeadStage extends Document {
    siteId: string;
    name: string;
    description?: string;
    order: number;
    isDefault: boolean;
    integrationEvent?: string;
}
declare const _default: mongoose.Model<ILeadStage, {}, {}, {}, mongoose.Document<unknown, {}, ILeadStage, {}, {}> & ILeadStage & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
export default _default;
//# sourceMappingURL=lead-stage.model.d.ts.map