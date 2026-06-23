import { getOptionalEnv } from "../../config/env.js";
import { isSanityMediaConfigured } from "./sanity-media.service.js";
/** `MEDIA_STORAGE`: `auto` (Sanity se token ok), `sanity` (obrigatório) ou `disk` (só /uploads). */
export function resolveMediaStorageMode() {
    const pref = getOptionalEnv("MEDIA_STORAGE", "auto").toLowerCase();
    if (pref === "disk")
        return "disk";
    if (pref === "sanity") {
        if (!isSanityMediaConfigured()) {
            throw new Error("MEDIA_STORAGE=sanity exige SANITY_PROJECT_ID e SANITY_WRITE_TOKEN no .env da API.");
        }
        return "sanity";
    }
    return isSanityMediaConfigured() ? "sanity" : "disk";
}
//# sourceMappingURL=media-storage-mode.js.map