import mongoose from "mongoose";
import { getEnv } from "./env.js";
export async function connectDb() {
    const uri = getEnv("MONGO_URI");
    if (mongoose.connection.readyState === 1)
        return;
    await mongoose.connect(uri);
    console.log("[m2z-client-api] MongoDB conectado");
}
//# sourceMappingURL=db.js.map