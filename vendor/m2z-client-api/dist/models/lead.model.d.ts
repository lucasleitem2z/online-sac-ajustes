import mongoose, { type Document } from "mongoose";
export interface ILead extends Document {
    siteId: string;
    name: string;
    email: string;
    phone?: string;
    customFields?: Record<string, unknown>;
    stageId: mongoose.Types.ObjectId;
    order?: number;
    value?: number;
    score?: number;
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    formName?: string;
}
declare const _default: mongoose.Model<ILead, {}, {}, {}, mongoose.Document<unknown, {}, ILead, {}, {}> & ILead & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
export default _default;
//# sourceMappingURL=lead.model.d.ts.map