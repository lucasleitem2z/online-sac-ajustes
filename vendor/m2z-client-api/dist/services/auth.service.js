import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import ProjectConfig from "../models/project-config.model.js";
import { jwtSecret } from "../config/env.js";
export const MASTER_ROLES = ["admin"];
export function isMasterRole(role) {
    return MASTER_ROLES.includes(role);
}
async function formatAuthResponse(user) {
    const token = jwt.sign({ id: user._id.toString() }, jwtSecret(), {
        expiresIn: "7d",
    });
    return {
        token,
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            plan: user.plan,
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`,
            usage: { projectsUsed: 1, storageUsed: 0 },
        },
    };
}
export async function loginUser(email, password, siteId) {
    const user = await User.findOne({ email }).populate("projectConfigs");
    if (!user || !(await user.matchPassword(password))) {
        throw new Error("Credenciais inválidas");
    }
    if (!isMasterRole(user.role)) {
        if (!siteId)
            throw new Error("Site ID é obrigatório para este usuário");
        const project = await ProjectConfig.findOne({
            $or: [{ siteId }, { domain: siteId }],
        });
        if (!project) {
            throw new Error(`Projeto (siteId/domain: ${siteId}) não encontrado`);
        }
        const linked = user.projectConfigs?.some((cfg) => {
            const c = cfg;
            const id = c._id?.toString?.() ?? String(cfg);
            return id === project._id.toString() || c.siteId === siteId;
        });
        if (!linked)
            throw new Error("Acesso não autorizado para este site");
    }
    return formatAuthResponse(user);
}
export async function getMe(userId) {
    const user = await User.findById(userId);
    if (!user)
        throw new Error("Usuário não encontrado");
    return formatAuthResponse(user);
}
//# sourceMappingURL=auth.service.js.map