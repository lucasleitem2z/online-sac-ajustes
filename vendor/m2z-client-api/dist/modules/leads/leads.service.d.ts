import { type KanbanStageDto, type UpdateLeadStageBody } from "./leads.types.js";
export declare function getKanban(siteId: string): Promise<KanbanStageDto[]>;
export declare function updateLeadStage(leadId: string, body: UpdateLeadStageBody): Promise<{
    message: string;
    lead: import("mongoose").Document<unknown, {}, import("./leads.types.js").LeadDocument, {}, {}> & import("./leads.types.js").LeadDocument & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    };
}>;
//# sourceMappingURL=leads.service.d.ts.map