import jwt from "jsonwebtoken";
import { jwtSecret } from "../../config/env.js";
import { UserModel } from "../../modules/users/user.model.js";
export async function protect(req, res, next) {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Não autorizado" });
    }
    try {
        const decoded = jwt.verify(header.slice(7), jwtSecret());
        const user = await UserModel.findById(decoded.id).select("-password");
        if (!user) {
            return res.status(401).json({ message: "Usuário não encontrado" });
        }
        req.user = user;
        next();
    }
    catch {
        return res.status(401).json({ message: "Token inválido ou expirado" });
    }
}
export async function optionalProtect(req, _res, next) {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer "))
        return next();
    try {
        const decoded = jwt.verify(header.slice(7), jwtSecret());
        const user = await UserModel.findById(decoded.id).select("-password");
        if (user)
            req.user = user;
    }
    catch {
        /* segue sem usuário */
    }
    next();
}
export function readSiteId(req) {
    return (req.headers.siteid ||
        req.headers["site-id"] ||
        req.headers["x-site-id"] ||
        req.body?.siteId ||
        req.query.siteId)?.trim();
}
//# sourceMappingURL=auth.middleware.js.map