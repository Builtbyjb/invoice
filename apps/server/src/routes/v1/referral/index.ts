import { Hono } from "hono";
import { authMiddleware, AuthMiddlewareContext } from "@/middleware/authentication";
import { effectValidator } from "@hono/effect-validator";
import {
    ReferralToggleRequestSchema,
    type ReferralToggleRequest,
    PayoutMethodRequestSchema,
    type PayoutMethodRequest
} from "@invoice/shared";
import { ReferralContext, referralMiddleware } from "./middleware";

const referralRouteV1 = new Hono<ReferralContext & AuthMiddlewareContext>();

referralRouteV1.use(authMiddleware);
referralRouteV1.use(referralMiddleware)

referralRouteV1.get("/details", async (c) => {
    const jwt = c.get("jwt");
    const service = c.var.service;

    const result = await service.getDetails(jwt.currentOrgID)

    return c.json({ message: "Referral details fetched successfully", data: result }, 200);
});

referralRouteV1.post("/toggle", effectValidator("json", ReferralToggleRequestSchema), async (c) => {
    const { referralEnabled } = c.req.valid("json") as ReferralToggleRequest;
    const jwt = c.get("jwt");
    const service = c.var.service;

    await service.toggleReferral(jwt.currentOrgID, referralEnabled)

    return c.json({ message: "Referral toggle updated successfully" }, 200);
});

referralRouteV1.post(
    "/payout-method",
    effectValidator("json", PayoutMethodRequestSchema),
    async (c) => {
        const request = c.req.valid("json") as PayoutMethodRequest;
        // const jwt = c.get("jwt");

        console.log(request)

        // await db
        //     .update(organizations)
        //     .set({
        //         referralPayoutMethod: JSON.stringify(request),
        //     })
        //     .where(eq(organizations.id, jwt.currentOrgId));

        return c.json({ message: "Payout method updated successfully" }, 200);
    },
);

export default referralRouteV1;
