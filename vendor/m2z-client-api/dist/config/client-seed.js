import { getOptionalEnv } from "./env.js";
/**
 * Usuário admin criado no MongoDB no primeiro boot da API.
 * Regra M2Z: mesmo e-mail/senha do cadastro ClickUp (Projetos); nome = título do projeto.
 *
 * Prioridade:
 * - M2Z_ADMIN_* ou CLIENT_DEV_* / PROJECT_NAME
 */
export function resolveClientSeedUser() {
    const email = getOptionalEnv("M2Z_ADMIN_EMAIL") ||
        getOptionalEnv("CLIENT_DEV_EMAIL") ||
        "admin@m2z.com.br";
    const password = getOptionalEnv("M2Z_ADMIN_PASSWORD") ||
        getOptionalEnv("CLIENT_DEV_PASSWORD") ||
        "00Catalisti@,,";
    const name = getOptionalEnv("M2Z_ADMIN_NAME") ||
        getOptionalEnv("PROJECT_NAME") ||
        getOptionalEnv("CLIENT_PROJECT_NAME") ||
        getOptionalEnv("SITE_ID") ||
        "Admin";
    return { email, password, name };
}
//# sourceMappingURL=client-seed.js.map