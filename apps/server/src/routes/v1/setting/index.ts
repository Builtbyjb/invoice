import { Hono } from "hono";
import { SettingContext, settingMiddleware } from "./middleware";
import { authMiddleware, AuthMiddlewareContext } from "@/middleware/authentication";
import { sValidator } from "@hono/standard-validator";
import { Schema } from "effect";
import {
    UserUpdateRequestSchema,
    BusinessUpdateRequestSchema,
    FeedBackRequestSchema,
} from "@invoice/shared";

const settingRouteV1 = new Hono<SettingContext & AuthMiddlewareContext>();
settingRouteV1.use(authMiddleware)
settingRouteV1.use(settingMiddleware)

settingRouteV1.get("/", async (c) => {
    const jwt = c.get("jwt");
    const service = c.var.service

    const setting = await service.getSetting(jwt.currentOrgID, jwt.userID)
    return c.json({ message: "Profile setting", data: setting }, 200);
});

settingRouteV1.put(
    "/settings/profile",
    sValidator("form", Schema.toStandardSchemaV1(UserUpdateRequestSchema)),
    async (c) => {
        const request = c.req.valid("form");
        const jwt = c.get("jwt");
        const service = c.var.service

        await service.updateUserSetting(c, jwt.userID, request)

        return c.json({ message: "User profile updated" }, 200);
    },
);

settingRouteV1.put(
    "/settings/business",
    sValidator("form", Schema.toStandardSchemaV1(BusinessUpdateRequestSchema)),
    async (c) => {
        const request = c.req.valid("form");
        const jwt = c.get("jwt");
        const service = c.var.service

        await service.updateBusinessSetting(c, jwt.currentOrgID, request)

        return c.json({ message: "Business Profile updated" }, 200);
    },
);

settingRouteV1.post(
    "/settings/feedback",
    sValidator("json", Schema.toStandardSchemaV1(FeedBackRequestSchema)),
    async (c) => {
        const request = c.req.valid("json");
        const service = c.var.service

        await service.sendFeedback(c, request)

        return c.json({ message: "Feedback submitted" }, 200);
    },
);

export default settingRouteV1
