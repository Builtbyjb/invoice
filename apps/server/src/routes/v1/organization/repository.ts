import { OrgEntry } from "@/db/db-types";
import { organizations } from "@/db/schema";
import { and, eq } from "drizzle-orm";
import { NodePgDatabase } from "drizzle-orm/node-postgres";

export class OrgRepository {
    private readonly db: NodePgDatabase

    constructor(database: NodePgDatabase) {
        this.db = database
    }

    public async findOrgByID(orgID: number): Promise<OrgEntry | null> {
        const result = await this.db
            .select()
            .from(organizations)
            .where(and(eq(organizations.id, orgID), eq(organizations.deleted, false)))
            .then((result) => result[0])

        if (!result) return null

        return result
    }
}
