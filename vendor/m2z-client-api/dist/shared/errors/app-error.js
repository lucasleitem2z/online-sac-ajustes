export class AppError extends Error {
    statusCode;
    constructor(message, statusCode = 500) {
        super(message);
        this.name = "AppError";
        this.statusCode = statusCode;
    }
}
export function isAppError(error) {
    return error instanceof AppError;
}
//# sourceMappingURL=app-error.js.map