import { OrgEntry } from "@/db/db-types";
import { organizations } from "@/db/schema";
import { BusinessUpdateRequest } from "@invoice/shared";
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

    public async referralCount(orgID: number): Promise<{
        totalReferrals: number, activeReferrals: number
    }> {

        const [totalReferrals, activeReferrals] = await Promise.all([
            this.db.$count(
                organizations,
                and(eq(organizations.referredBy, orgID), eq(organizations.deleted, false)),
            ),

            // TODO!!!!
            this.db.$count(
                organizations,
                and(eq(organizations.referredBy, orgID), eq(organizations.deleted, false)),
            ),
        ])

        return { totalReferrals, activeReferrals }
    }

    public async updateReferralCode(orgID: number, referralCode: string) {
        await this.db
            .update(organizations)
            .set({ referralCode })
            .where(eq(organizations.id, orgID))
            .execute();
    }

    public async updateReferralEnabled(orgID: number, referralEnabled: boolean) {
        await this.db
            .update(organizations)
            .set({ referralEnabled })
            .where(and(eq(organizations.id, orgID), eq(organizations.deleted, false)))
            .execute();
    }

    public async updateBusinessSetting(
        orgID: number,
        blobURL: string | null,
        request: BusinessUpdateRequest
    ) {
        await this.db
            .update(organizations)
            .set({
                logoURL: blobURL || organizations.logoURL,
                name: request.name,
                address: request.address,
                city: request.city,
                country: request.country,
                website: request.website,
            })
            .where(and(eq(organizations.id, orgID), eq(organizations.deleted, false)));
    }
}
