import { Schema as S } from "effect";
import {
    InvoiceSchema,
    InvoiceItemSchema,
    ClientInfoSchema,
    ClientSchema,
    URLQuerySchema,
    ClientRequestSchema,
    InvoiceRequestSchema,
    ReferralToggleRequestSchema,
    PayoutMethodRequestSchema,
    DashboardRevenueQuerySchema,
    UserUpdateRequestSchema,
    BusinessUpdateRequestSchema,
    FeedBackRequestSchema,
    TokenSchema,
    PaginationMetaSchema,
    InvoiceStatsSchema,
    MonthlyRevenueSchema,
    NotificationKindsSchema,
    AppNotificationSchema,
    SignupRequestSchema,
    TokenResponseSchema,
    SigninRequestSchema,
} from "../schemas";

export type Invoice = S.Schema.Type<typeof InvoiceSchema>;
export type InvoiceItem = S.Schema.Type<typeof InvoiceItemSchema>;
export type ClientInfo = S.Schema.Type<typeof ClientInfoSchema>;
export type Client = S.Schema.Type<typeof ClientSchema>;
export type ClientRequest = S.Schema.Type<typeof ClientRequestSchema>;
export type URLQuery = S.Schema.Type<typeof URLQuerySchema>;
export type InvoiceRequest = S.Schema.Type<typeof InvoiceRequestSchema>
export type ReferralToggleRequest = S.Schema.Type<typeof ReferralToggleRequestSchema>
export type PayoutMethodRequest = S.Schema.Type<typeof PayoutMethodRequestSchema>
export type DashboardRevenueQuery = S.Schema.Type<typeof DashboardRevenueQuerySchema>
export type UserUpdateRequest = S.Schema.Type<typeof UserUpdateRequestSchema>
export type BusinessUpdateRequest = S.Schema.Type<typeof BusinessUpdateRequestSchema>
export type FeedbackRequest = S.Schema.Type<typeof FeedBackRequestSchema>
export type Token = S.Schema.Type<typeof TokenSchema>
export type PaginationMetadata = S.Schema.Type<typeof PaginationMetaSchema>
export type InvoiceStats = S.Schema.Type<typeof InvoiceStatsSchema>
export type MonthlyRevenue = S.Schema.Type<typeof MonthlyRevenueSchema>
export type NotificationKind = S.Schema.Type<typeof NotificationKindsSchema>
export type AppNotification = S.Schema.Type<typeof AppNotificationSchema>
export type SignupRequest = S.Schema.Type<typeof SignupRequestSchema>
export type SigninRequest = S.Schema.Type<typeof SigninRequestSchema>
export type TokenResponse = S.Schema.Type<typeof TokenResponseSchema>

type JWTPayload = {
    [key: string]: unknown;
    exp?: number | undefined;
    nbf?: number | undefined;
    iat?: number | undefined;
    iss?: string | undefined;
    aud?: string | string[] | undefined;
}

export type BaseTokenPayload = {
    userID: number;
    email: string;
    firstname: string;
    currentOrgID: number;
    organizationName?: string;
    otp?: string;
};

export type TokenPayload = JWTPayload & BaseTokenPayload;

export type InvoiceNumber = {
    currentNumber: number;
    year: number;
};

export type Country = {
    name: string;
    currency: string;
};

export type ReturnId = {
    id: number | undefined;
};

export type Dashboard = {
    stats: InvoiceStats;
    monthlyRevenues: MonthlyRevenue[];
};

export type QueryResult<T> = {
    data: T;
    meta: PaginationMetadata
}

export type Referral = {
    referralEnabled: boolean;
    referralCode: string | null;
    totalReferrals: number;
    activeReferrals: number;
    totalEarnings: number;
    payout: number;
    currency: string;
    payoutMethod: string | null
    // payoutMethod: {
    //     bankName: string,
    //     accountHolderName: string,
    //     accountNumber: string,
    //     routingNumber: string | null,
    // }
}

export type Setting = {
    user: {
        avatarURL: string | null,
        firstname: string | null,
    },
    business: {
        logoURL: string | null,
        name: string | null,
        email: string | null,
        website: string | null,
        address: string | null,
        city: string | null,
        country: string | null
    }
}

export type SelectOptions<T> = {
    value: T,
    label: string,
}
