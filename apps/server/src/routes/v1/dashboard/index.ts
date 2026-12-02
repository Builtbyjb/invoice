import { Hono } from "hono";
import { authMiddleware, AuthMiddlewareContext } from "@/middleware/authentication";
import { DashboardContext, dashboardMiddleware } from "./middleware";
import { sValidator } from "@hono/standard-validator";
import { Schema } from "effect";
import { DashboardRevenueQuerySchema } from "@invoice/shared";

const dashboardRouteV1 = new Hono<DashboardContext & AuthMiddlewareContext>();
dashboardRouteV1.use(authMiddleware)
dashboardRouteV1.use(dashboardMiddleware)

dashboardRouteV1.get("/stats", async (c) => {
    const jwt = c.get("jwt");
    const service = c.var.service;

    const result = await service.getDashboardStats(jwt.currentOrgID)

    return c.json({ message: "success", data: result }, 200);
});

dashboardRouteV1.get(
    "/dashboard/revenues",
    sValidator("query", Schema.toStandardSchemaV1(DashboardRevenueQuerySchema)),
    async (c) => {
        const jwt = c.get("jwt");
        const query = c.req.valid("query");
        const service = c.var.service;

        const monthlyRevenues = await service.getDashboardRevenues(jwt.currentOrgID, query)

        // console.log(monthlyRevenues);

        return c.json({ message: "Success", data: { monthlyRevenues } }, 200);
    },
);

export default dashboardRouteV1
