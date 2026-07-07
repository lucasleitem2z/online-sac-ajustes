import { AppError } from "../../shared/errors/app-error.js";
import { isMasterRole } from "../users/user.types.js";
import { UserModel } from "../users/user.model.js";
import { ProjectConfigModel } from "./project-config.model.js";
const EMPTY_CONFIG = {
    domain: "",
    pages: [],
    theme: {},
    integrations: {},
    blogEnabled: false,
};
function toDto(config) {
    return {
        domain: config.domain ?? "",
        pages: config.pages ?? [],
        theme: config.theme ?? {},
        integrations: config.integrations ?? {},
        blogEnabled: config.blogEnabled ?? false,
    };
}
export async function getProjectConfig(siteId) {
    const config = await ProjectConfigModel.findOne({
        $or: [{ siteId }, { domain: siteId }],
    });
    return config ? toDto(config) : EMPTY_CONFIG;
}
export async function upsertProjectConfig(siteId, userId, body) {
    const dbUser = await UserModel.findById(userId);
    if (!dbUser)
        throw new AppError("Usuário não encontrado", 401);
    const existing = await ProjectConfigModel.findOne({ siteId });
    if (!isMasterRole(dbUser.role) && existing) {
        const linked = dbUser.projectConfigs?.some((id) => id.toString() === existing._id.toString());
        if (!linked)
            throw new AppError("Acesso negado", 403);
    }
    const updated = await ProjectConfigModel.findOneAndUpdate({ siteId }, {
        siteId,
        domain: body.domain,
        pages: body.pages ?? [],
        theme: body.theme ?? {},
        integrations: body.integrations,
        blogEnabled: body.blogEnabled,
    }, { upsert: true, new: true });
    if (!existing && !isMasterRole(dbUser.role)) {
        await UserModel.findByIdAndUpdate(dbUser._id, {
            $push: { projectConfigs: updated._id },
        });
    }
    return updated;
}
export async function ensureProjectConfig(siteId) {
    await ProjectConfigModel.findOneAndUpdate({ siteId }, {
        siteId,
        pages: [],
        theme: {},
        integrations: {},
        blogEnabled: false,
    }, { upsert: true, new: true });
}
export async function projectConfigExists(siteId) {
    const exists = await ProjectConfigModel.findOne({ siteId }).select("_id").lean();
    return Boolean(exists);
}
//# sourceMappingURL=project-config.service.js.map