import User from "../models/user.model.js";
import { resolveClientSeedUser } from "../config/client-seed.js";
export async function seedDefaultAdmin() {
    const { email, password, name } = resolveClientSeedUser();
    const exists = await User.findOne({ email });
    if (exists)
        return;
    await User.create({
        name,
        email,
        password,
        role: "admin",
        plan: "ultimate",
    });
    console.log(`[m2z-client-api] Admin criado: ${name} <${email}>`);
}
export async function ensureProjectConfig(siteId) {
    const { default: ProjectConfig } = await import("../models/project-config.model.js");
    await ProjectConfig.findOneAndUpdate({ siteId }, {
        siteId,
        pages: [],
        theme: {},
        integrations: {},
        blogEnabled: false,
    }, { upsert: true, new: true });
}
//# sourceMappingURL=bootstrap.js.map