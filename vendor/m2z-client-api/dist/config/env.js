import { config } from "dotenv";
import { resolve } from "node:path";
/** Carrega .env.local e .env do monolito (cwd) — funciona antes dos imports ESM do pacote. */
function loadEnvFiles() {
    const cwd = process.cwd();
    config({ path: resolve(cwd, ".env.local") });
    config({ path: resolve(cwd, ".env") });
}
loadEnvFiles();
export function getEnv(name, fallback) {
    const v = process.env[name]?.trim();
    if (v)
        return v;
    if (fallback !== undefined)
        return fallback;
    throw new Error(`Variável obrigatória ausente: ${name}`);
}
export function getOptionalEnv(name, fallback = "") {
    return process.env[name]?.trim() || fallback;
}
/** Diretório de uploads no disco. `UPLOADS_DIR` sobrescreve (recomendado em dev no m2z-core). */
export function uploadsDir() {
    const custom = getOptionalEnv("UPLOADS_DIR");
    if (custom)
        return resolve(process.cwd(), custom);
    return resolve(process.cwd(), "public", "uploads");
}
export function publicApiUrl() {
    return getOptionalEnv("PUBLIC_API_URL", "http://localhost:5000");
}
/** Em dev aceita fallback; em produção exige JWT_SECRET. */
export function jwtSecret() {
    const secret = getOptionalEnv("JWT_SECRET");
    if (secret)
        return secret;
    if (process.env.NODE_ENV === "production") {
        throw new Error("Variável obrigatória ausente: JWT_SECRET");
    }
    return "m2z-dev-jwt-secret";
}
//# sourceMappingURL=env.js.map