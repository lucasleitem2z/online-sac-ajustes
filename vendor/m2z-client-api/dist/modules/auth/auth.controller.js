import { asyncHandler } from "../../shared/middleware/async-handler.js";
import { protect, readSiteId, } from "../../shared/middleware/auth.middleware.js";
import { getMe, loginUser } from "./auth.service.js";
export const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const siteId = readSiteId(req);
    const data = await loginUser(email, password, siteId);
    res.json(data);
});
export const me = asyncHandler(async (req, res) => {
    const data = await getMe(req.user._id.toString());
    res.json(data);
});
export { protect };
//# sourceMappingURL=auth.controller.js.map