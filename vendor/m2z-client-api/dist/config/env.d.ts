export declare function getEnv(name: string, fallback?: string): string;
export declare function getOptionalEnv(name: string, fallback?: string): string;
/** Diretório de uploads no disco. `UPLOADS_DIR` sobrescreve (recomendado em dev no m2z-core). */
export declare function uploadsDir(): string;
export declare function publicApiUrl(): string;
/** Em dev aceita fallback; em produção exige JWT_SECRET. */
export declare function jwtSecret(): string;
//# sourceMappingURL=env.d.ts.map