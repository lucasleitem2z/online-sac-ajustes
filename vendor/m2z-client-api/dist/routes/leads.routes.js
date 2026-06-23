import { Router } from "express";
import Lead from "../models/lead.model.js";
import LeadStage from "../models/lead-stage.model.js";
import { protect } from "../middleware/auth.js";
const router = Router();
const DEFAULT_STAGES = [
    { name: "Novo Lead", order: 0, isDefault: true },
    { name: "Contato Feito", order: 1 },
    { name: "Apresentação", order: 2 },
    { name: "Proposta Enviada", order: 3, integrationEvent: "MQL" },
    { name: "Oportunidade", order: 4, integrationEvent: "SQL" },
    { name: "Venda Concluida", order: 5, integrationEvent: "Purchase" },
    { name: "Desqualificados", order: 6, integrationEvent: "Disqualified" },
];
async function ensureStages(siteId) {
    let stages = await LeadStage.find({ siteId }).sort({ order: 1 }).lean();
    if (stages.length === 0) {
        await LeadStage.insertMany(DEFAULT_STAGES.map((s) => ({ ...s, siteId })));
        stages = await LeadStage.find({ siteId }).sort({ order: 1 }).lean();
    }
    return stages;
}
router.get("/kanban", protect, async (req, res) => {
    try {
        const siteId = String(req.query.siteId || "");
        if (!siteId)
            return res.status(400).json({ message: "siteId is required" });
        const stages = await ensureStages(siteId);
        const limit = 50;
        const stageIds = stages.map((s) => s._id);
        const counts = await Lead.aggregate([
            { $match: { siteId, stageId: { $in: stageIds } } },
            { $group: { _id: "$stageId", total: { $sum: 1 } } },
        ]);
        const totalMap = new Map(counts.map((c) => [c._id.toString(), c.total]));
        const result = await Promise.all(stages.map(async (stage) => {
            const leads = await Lead.find({ siteId, stageId: stage._id })
                .sort({ createdAt: -1 })
                .limit(limit + 1)
                .lean();
            const hasMore = leads.length > limit;
            if (hasMore)
                leads.pop();
            return {
                ...stage,
                leads,
                hasMore,
                total: totalMap.get(stage._id.toString()) || 0,
            };
        }));
        res.json(result);
    }
    catch (err) {
        res.status(500).json({
            message: err instanceof Error ? err.message : "Erro no kanban",
        });
    }
});
router.put("/:leadId/stage", protect, async (req, res) => {
    try {
        const { baseStageId, order } = req.body;
        const lead = await Lead.findById(req.params.leadId);
        if (!lead)
            return res.status(404).json({ message: "Lead not found" });
        const newStage = await LeadStage.findById(baseStageId);
        if (!newStage)
            return res.status(404).json({ message: "Stage not found" });
        lead.stageId = newStage._id;
        if (order !== undefined)
            lead.order = order;
        await lead.save();
        res.json({ message: "Lead stage updated", lead });
    }
    catch (err) {
        res.status(500).json({
            message: err instanceof Error ? err.message : "Erro ao mover lead",
        });
    }
});
export default router;
//# sourceMappingURL=leads.routes.js.map