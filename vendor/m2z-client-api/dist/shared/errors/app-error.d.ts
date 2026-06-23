export declare class AppError extends Error {
    readonly statusCode: number;
    constructor(message: string, statusCode?: number);
}
export declare function isAppError(error: unknown): error is AppError;
//# sourceMappingURL=app-error.d.ts.map