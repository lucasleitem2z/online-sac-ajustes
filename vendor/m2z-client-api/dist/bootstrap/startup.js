import { resolveClientSeedUser } from "../config/client-seed.js";
import { ensureProjectConfig } from "../modules/project-config/project-config.service.js";
import { UserModel } from "../modules/users/user.model.js";
export async function seedDefaultAdmin() {
    const { email, password, name } = resolveClientSeedUser();
    const exists = await UserModel.findOne({ email });
    if (exists)
        return;
    await UserModel.create({
        name,
        email,
        password,
        role: "admin",
        plan: "ultimate",
    });
    console.log(`[m2z-client-api] Admin criado: ${name} <${email}>`);
}
export { ensureProjectConfig };
//# sourceMappingURL=startup.js.map