import { ENV } from "@/lib/types";
import { createMiddleware } from "hono/factory";
import { DashboardService } from "./service";
import { getDB } from "@/db/utils";
import { InvoiceRepository } from "../invoice/repository";
import { OrgRepository } from "../organization/repository";

export interface DashboardContext {
    Bindings: ENV;
    Variables: { service: DashboardService }
}

export const dashboardMiddleware = createMiddleware<DashboardContext>(
    async (c, next) => {
        const { db, client } = await getDB(c.env.DB.connectionString)

        const invoiceRepository = new InvoiceRepository(db)
        const orgRepository = new OrgRepository(db)

        const service = new DashboardService(invoiceRepository, orgRepository)

        c.set("service", service)

        await next()

        c.executionCtx.waitUntil(client.end())
    }
)
