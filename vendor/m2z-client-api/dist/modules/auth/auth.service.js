import jwt from "jsonwebtoken";
import { jwtSecret } from "../../config/env.js";
import { AppError } from "../../shared/errors/app-error.js";
import { ProjectConfigModel } from "../project-config/project-config.model.js";
import { UserModel } from "../users/index.js";
import { isMasterRole } from "../users/user.types.js";
function formatAuthUser(user) {
    return {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        plan: user.plan,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`,
        usage: { projectsUsed: 1, storageUsed: 0 },
    };
}
function signToken(userId) {
    return jwt.sign({ id: userId }, jwtSecret(), { expiresIn: "7d" });
}
export async function loginUser(email, password, siteId) {
    const user = await UserModel.findOne({ email }).populate("projectConfigs");
    if (!user || !(await user.matchPassword(password))) {
        throw new AppError("Credenciais inválidas", 401);
    }
    if (!isMasterRole(user.role)) {
        if (!siteId) {
            throw new AppError("Site ID é obrigatório para este usuário", 401);
        }
        const project = await ProjectConfigModel.findOne({
            $or: [{ siteId }, { domain: siteId }],
        });
        if (!project) {
            throw new AppError(`Projeto (siteId/domain: ${siteId}) não encontrado`, 401);
        }
        const linked = user.projectConfigs?.some((cfg) => {
            const entry = cfg;
            const id = entry._id?.toString?.() ?? String(cfg);
            return id === project._id.toString() || entry.siteId === siteId;
        });
        if (!linked) {
            throw new AppError("Acesso não autorizado para este site", 401);
        }
    }
    return {
        token: signToken(user._id.toString()),
        user: formatAuthUser(user),
    };
}
export async function getMe(userId) {
    const user = await UserModel.findById(userId);
    if (!user)
        throw new AppError("Usuário não encontrado", 401);
    return {
        token: signToken(user._id.toString()),
        user: formatAuthUser(user),
    };
}
//# sourceMappingURL=auth.service.js.map