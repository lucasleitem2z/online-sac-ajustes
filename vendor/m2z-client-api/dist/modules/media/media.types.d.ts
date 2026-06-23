import type { Types } from "mongoose";
/** Chaves de arquivo persistidas no Mongo — URLs são sempre derivadas pela API. */
export interface MediaDocument {
    _id: Types.ObjectId;
    siteId?: string;
    user?: Types.ObjectId;
    name: string;
    key: string;
    thumbnailKey?: string;
    /** @deprecated legado — preferir derivar de `key` */
    url?: string;
    /** @deprecated legado — preferir derivar de `thumbnailKey` */
    thumbnail?: string;
    size: number;
    mimetype: string;
    createdAt?: Date;
    updatedAt?: Date;
}
/** Resposta pública — URLs absolutas geradas pelo m2z-client-api. */
export interface MediaDto {
    _id: Types.ObjectId;
    siteId?: string;
    user?: Types.ObjectId;
    name: string;
    key: string;
    thumbnailKey?: string;
    url: string;
    thumbnail?: string;
    size: number;
    mimetype: string;
    createdAt?: Date;
    updatedAt?: Date;
}
export interface SavedImageFile {
    key: string;
    thumbnailKey: string;
    size: number;
}
export interface UploadMediaInput {
    buffer: Buffer;
    originalName: string;
    siteId?: string;
    userId?: string;
}
//# sourceMappingURL=media.types.d.ts.map