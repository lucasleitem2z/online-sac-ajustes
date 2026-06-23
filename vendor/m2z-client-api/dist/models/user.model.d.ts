import mongoose, { type Document } from "mongoose";
export type UserRole = "user" | "admin" | "editor" | "demo";
export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: UserRole;
    plan: string;
    projectConfigs?: mongoose.Types.ObjectId[];
    matchPassword(entered: string): Promise<boolean>;
}
declare const _default: mongoose.Model<IUser, {}, {}, {}, mongoose.Document<unknown, {}, IUser, {}, {}> & IUser & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
export default _default;
//# sourceMappingURL=user.model.d.ts.map