import type {
    BusinessUpdateRequest,
    FeedbackRequest,
    UserUpdateRequest,
    Setting
} from "@invoice/shared";
import { OrgRepository } from "../organization/repository";
import { UserRepository } from "../user/respository";
import { HTTPException } from "hono/http-exception";
import { Context } from "hono";
import { getBlobURL } from "@/lib/utils";

export class SettingService {
    private readonly userRepo: UserRepository
    private readonly orgRepo: OrgRepository

    constructor(userRepository: UserRepository, orgRepository: OrgRepository) {
        this.userRepo = userRepository
        this.orgRepo = orgRepository
    }

    public async getSetting(orgID: number, userID: number): Promise<Setting> {
        const user = await this.userRepo.findUserByID(userID)
        if (!user) throw new HTTPException(404, { message: "User not found" })

        const org = await this.orgRepo.findOrgByID(orgID)
        if (!org) throw new HTTPException(404, { message: "Organization not found" })

        return {
            user: {
                avatarURL: user.avatarURL,
                firstname: user.firstname
            },
            business: {
                logoURL: org.logoURL,
                name: org.name,
                email: user.email,
                website: org.website,
                address: org.address,
                city: org.city,
                country: org.country,
            }
        }
    }

    public async updateUserSetting(c: Context, userID: number, request: UserUpdateRequest) {
        let blobURL: string | null = null;
        if (request.avatar) {
            const value = await c.env.R2.put(`${userID}-avatar`, request.avatar, {
                httpMetadata: {
                    contentType: request.avatar.type,
                },
            });

            blobURL = getBlobURL(c, value?.key);
        }

        await this.userRepo.updateUserProfile(userID, blobURL, request.firstname)
    }

    public async updateBusinessSetting(c: Context, orgID: number, request: BusinessUpdateRequest) {
        let blobURL: string | null = null;
        if (request.logo) {
            const value = await c.env.R2.put(`${orgID}-logo`, request.logo, {
                httpMetadata: {
                    contentType: request.logo.type,
                },
            });

            blobURL = getBlobURL(c, value?.key);
        }

        await this.orgRepo.updateBusinessSetting(orgID, blobURL, request)
    }

    public async sendFeedback(c: Context, request: FeedbackRequest) {

        await c.env.SEND_EMAIL.send({
            from: "feedback@acorp.app",
            to: "awotideajibola@gmail.com",
            subject: `Feedback from ACORP Invoice: ${request.subject}`,
            text: request.description,
        });
    }
}
