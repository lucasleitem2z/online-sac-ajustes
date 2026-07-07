import { isAppError } from "../errors/app-error.js";
export function errorHandler(err, _req, res, _next) {
    if (isAppError(err)) {
        return res.status(err.statusCode).json({ message: err.message });
    }
    const message = err instanceof Error ? err.message : "Erro interno";
    return res.status(500).json({ message });
}
//# sourceMappingURL=error.middleware.js.map