import { ENV } from "@/lib/types";
import { createMiddleware } from "hono/factory";
import { InvoiceService } from "./service";
import { getDB } from "@/db/utils";
import { InvoiceRepository } from "./repository";
import { ClientRepository } from "../client/repository";
import { OrgRepository } from "../organization/repository";

export interface InvoiceContext {
    Bindings: ENV;
    Variables: { service: InvoiceService }
}

export const invoiceMiddleware = createMiddleware<InvoiceContext>(
    async (c, next) => {
        const { db, client } = await getDB(c.env.DB.connectionString)

        const invoiceRepository = new InvoiceRepository(db)
        const clientRepository = new ClientRepository(db)
        const orgRepository = new OrgRepository(db)

        const service = new InvoiceService(invoiceRepository, clientRepository, orgRepository)

        c.set("service", service)

        await next()

        c.executionCtx.waitUntil(client.end())
    }
)
