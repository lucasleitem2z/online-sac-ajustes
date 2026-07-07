import mongoose from "mongoose";
import type { LeadDocument } from "./leads.types.js";
export declare const LeadModel: mongoose.Model<LeadDocument, {}, {}, {}, mongoose.Document<unknown, {}, LeadDocument, {}, {}> & LeadDocument & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=lead.model.d.ts.map