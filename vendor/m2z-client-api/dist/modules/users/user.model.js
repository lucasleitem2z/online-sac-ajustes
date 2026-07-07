import mongoose, { Schema } from "mongoose";
import bcrypt from "bcryptjs";
const userSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
        type: String,
        enum: ["user", "admin", "editor", "demo"],
        default: "user",
    },
    plan: { type: String, default: "free" },
    projectConfigs: [{ type: Schema.Types.ObjectId, ref: "ProjectConfig" }],
});
userSchema.methods.matchPassword = async function matchPassword(entered) {
    return bcrypt.compare(entered, this.password);
};
userSchema.pre("save", async function hashPassword() {
    if (!this.isModified("password"))
        return;
    this.password = await bcrypt.hash(this.password, 10);
});
export const UserModel = mongoose.models.User ??
    mongoose.model("User", userSchema);
//# sourceMappingURL=user.model.js.map