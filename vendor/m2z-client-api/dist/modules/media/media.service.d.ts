import type { MediaDocument, MediaDto, UploadMediaInput } from "./media.types.js";
export declare function toMediaDto(media: MediaDocument): MediaDto;
export declare function uploadMedia(input: UploadMediaInput): Promise<MediaDto>;
export declare function getMediaById(id: string): Promise<MediaDto | null>;
export declare function listMediaBySite(siteId: string): Promise<MediaDto[]>;
//# sourceMappingURL=media.service.d.ts.map