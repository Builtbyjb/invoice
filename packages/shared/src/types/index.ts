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

export type MonthlyRevenue = {
    month: string;
    amount: number;
};

export type InvoiceStats = {
    paidCount: number;
    sentCount: number;
    overdueCount: number;
    draftCount: number;
};

export type Dashboard = {
    stats: InvoiceStats;
    monthlyRevenues: MonthlyRevenue[];
};

export type PaginationMetadata = {
    totalCount: number;
    totalPages: number;
    currentPage: number;
    perPage: number;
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
