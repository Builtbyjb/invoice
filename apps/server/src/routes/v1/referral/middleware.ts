import { createMiddleware } from "hono/factory"
import { ENV } from "@/lib/types"
import { ReferralService } from "./service"
import { getDB } from "@/db/utils"
import { OrgRepository } from "../organization/repository"

export interface ReferralContext {
    Bindings: ENV,
    Variables: { service: ReferralService }
}

export const referralMiddleware = createMiddleware<ReferralContext>(
    async (c, next) => {
        const { db, client } = await getDB(c.env.DB.connectionString)
        const orgRepository = new OrgRepository(db)
        const service = new ReferralService(orgRepository)

        c.set("service", service)

        await next()

        c.executionCtx.waitUntil(client.end())
    }
)
