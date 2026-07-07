import { AppError } from "../../shared/errors/app-error.js";
import { LeadModel } from "./lead.model.js";
import { LeadStageModel } from "./lead-stage.model.js";
import { DEFAULT_LEAD_STAGES, } from "./leads.types.js";
const KANBAN_PAGE_SIZE = 50;
async function ensureStages(siteId) {
    let stages = await LeadStageModel.find({ siteId }).sort({ order: 1 }).lean();
    if (stages.length === 0) {
        await LeadStageModel.insertMany(DEFAULT_LEAD_STAGES.map((stage) => ({ ...stage, siteId })));
        stages = await LeadStageModel.find({ siteId }).sort({ order: 1 }).lean();
    }
    return stages;
}
export async function getKanban(siteId) {
    if (!siteId)
        throw new AppError("siteId is required", 400);
    const stages = await ensureStages(siteId);
    const stageIds = stages.map((stage) => stage._id);
    const counts = await LeadModel.aggregate([
        { $match: { siteId, stageId: { $in: stageIds } } },
        { $group: { _id: "$stageId", total: { $sum: 1 } } },
    ]);
    const totalMap = new Map(counts.map((c) => [c._id.toString(), c.total]));
    return Promise.all(stages.map(async (stage) => {
        const leads = await LeadModel.find({ siteId, stageId: stage._id })
            .sort({ createdAt: -1 })
            .limit(KANBAN_PAGE_SIZE + 1)
            .lean();
        const hasMore = leads.length > KANBAN_PAGE_SIZE;
        if (hasMore)
            leads.pop();
        return {
            ...stage,
            leads,
            hasMore,
            total: totalMap.get(stage._id.toString()) ?? 0,
        };
    }));
}
export async function updateLeadStage(leadId, body) {
    const lead = await LeadModel.findById(leadId);
    if (!lead)
        throw new AppError("Lead not found", 404);
    const newStage = await LeadStageModel.findById(body.baseStageId);
    if (!newStage)
        throw new AppError("Stage not found", 404);
    lead.stageId = newStage._id;
    if (body.order !== undefined)
        lead.order = body.order;
    await lead.save();
    return { message: "Lead stage updated", lead };
}
//# sourceMappingURL=leads.service.js.map