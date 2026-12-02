import { HTTPException } from "hono/http-exception";
import { OrgRepository } from "../organization/repository";
import { type Referral } from "@invoice/shared";

export class ReferralService {
    private readonly orgRepo: OrgRepository
    private readonly reward: number = 0.05

    constructor(orgRepository: OrgRepository) {
        this.orgRepo = orgRepository
    }

    public async getDetails(orgID: number): Promise<Referral> {
        const org = await this.orgRepo.findOrgByID(orgID)
        if (!org) throw new HTTPException(404, { message: "Organization not found" })

        const subAmount = this.getSubscriptionAmount(org.currency)

        const { totalReferrals, activeReferrals } = await this.orgRepo.referralCount(orgID)

        const payout = activeReferrals * subAmount * this.reward

        return {
            referralEnabled: org.referralEnabled,
            referralCode: org.referralCode,
            totalReferrals,
            activeReferrals,
            totalEarnings: org.totalEarnings,
            payout,
            currency: org.currency,
            payoutMethod: org.referralPayoutMethod
        }
    }

    public async toggleReferral(orgID: number, referralEnabled: boolean) {
        if (referralEnabled) {
            const org = await this.orgRepo.findOrgByID(orgID)
            if (!org) throw new HTTPException(404, { message: "Organization not found" })

            if (!org.referralCode) {
                const referralCode = this.generateReferralCode(org.name)
                await this.orgRepo.updateReferralCode(orgID, referralCode)
            }
        }

        await this.orgRepo.updateReferralEnabled(orgID, referralEnabled)
    }

    /* Subscription amounts per currency (in smallest unit for consistency, but returned as base unit here) */
    private getSubscriptionAmount(currency: string): number {
        switch (currency.toUpperCase()) {
            case "NGN":
                return 9870; // ~9,870 NGN
            case "USD":
                return 7; // $7
            case "CAD":
                return 10; // $10 CAD
            default:
                return 9870;
        }
    }

    private generateReferralCode(name: string): string {
        return name.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    }
}
