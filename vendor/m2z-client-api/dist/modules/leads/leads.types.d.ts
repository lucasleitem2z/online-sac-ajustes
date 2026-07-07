import type { Types } from "mongoose";
export interface LeadStageSeed {
    name: string;
    order: number;
    isDefault?: boolean;
    integrationEvent?: string;
}
export interface LeadDocument {
    _id: Types.ObjectId;
    siteId: string;
    name: string;
    email: string;
    phone?: string;
    customFields?: Record<string, unknown>;
    stageId: Types.ObjectId;
    order?: number;
    value?: number;
    score?: number;
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    formName?: string;
    createdAt?: Date;
    updatedAt?: Date;
}
export interface LeadStageDocument {
    _id: Types.ObjectId;
    siteId: string;
    name: string;
    description?: string;
    order: number;
    isDefault: boolean;
    integrationEvent?: string;
}
export interface KanbanStageDto extends LeadStageDocument {
    leads: LeadDocument[];
    hasMore: boolean;
    total: number;
}
export interface UpdateLeadStageBody {
    baseStageId: string;
    order?: number;
}
export declare const DEFAULT_LEAD_STAGES: LeadStageSeed[];
//# sourceMappingURL=leads.types.d.ts.map