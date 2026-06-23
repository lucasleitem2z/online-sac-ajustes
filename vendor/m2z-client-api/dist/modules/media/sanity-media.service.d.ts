export interface SanityImageUploadResult {
    assetId: string;
    url: string;
    thumbnail: string;
    size: number;
}
export declare function isSanityMediaConfigured(): boolean;
export declare function isSanityMediaPermissionError(error: unknown): boolean;
/** WebP otimizado + upload para Sanity CDN (quando token configurado). */
export declare function uploadOptimizedImageToSanity(buffer: Buffer, originalName: string): Promise<SanityImageUploadResult | null>;
//# sourceMappingURL=sanity-media.service.d.ts.map