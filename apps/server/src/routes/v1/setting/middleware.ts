import { createMiddleware } from "hono/factory";
import { ENV } from "@/lib/types";
import { SettingService } from "./service";
import { getDB } from "@/db/utils";
import { UserRepository } from "../user/respository";
import { OrgRepository } from "../organization/repository";

export interface SettingContext {
    Bindings: ENV,
    Variables: { service: SettingService }
}

export const settingMiddleware = createMiddleware<SettingContext>(
    async (c, next) => {
        const { db, client } = await getDB(c.env.DB.connectionString)

        const userRepository = new UserRepository(db)
        const orgRepository = new OrgRepository(db)

        const service = new SettingService(userRepository, orgRepository)

        c.set("service", service)

        await next()

        c.executionCtx.waitUntil(client.end())
    }
)
