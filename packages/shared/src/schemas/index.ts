import { Schema as S, Effect } from "effect";

export const signinRequestSchema = S.Struct({
    email: S.String,
})

export const otpRequestSchema = S.Struct({
    code: S.String
})

export const signupRequestSchema = S.Struct({
    firstname: S.String,
    lastname: S.String,
    email: S.String,
    businessName: S.String,
    country: S.String,
    referral: S.NullOr(S.String)
})

export const UserUpdateRequestSchema = S.Struct({
    firstname: S.String,
    avatar: S.File,
});

export const UserSettingSchema = S.Struct({
    firstname: S.String,
    avatarURL: S.NullOr(S.String),
});

export const BusinessUpdateRequestSchema = S.Struct({
    name: S.String,
    email: S.String,
    website: S.NullOr(S.String),
    address: S.String,
    city: S.String,
    country: S.String,
    logo: S.File,
});

export const BusinessSettingSchema = S.Struct({
    logoURL: S.NullOr(S.String),
    name: S.String,
    email: S.String,
    website: S.String,
    address: S.String,
    city: S.String,
    country: S.String
})

export const SubscriptionPlanSchema = S.Struct({
    id: S.String,
    planCode: S.String,
    name: S.String,
    description: S.String,
    amount: S.Finite,
    currency: S.String,
    interval: S.String,
    features: S.Array(S.String),
    disabled: S.Boolean,
    featured: S.Boolean,
    cta: S.String
})

export const TopStatsSchema = S.Struct({
    totalRevenue: S.Finite,
    paidInvoices: S.Finite,
    pendingInvoices: S.Finite,
    totalClients: S.Finite,
});

export const FeedBackRequestSchema = S.Struct({
    subject: S.NullOr(S.String),
    description: S.String,
});

export const DashboardRevenueQuerySchema = S.Struct({
    year: S.Finite,
    currency: S.NullOr(S.String)
})

export const URLQuerySchema = S.Struct({
    page: S.Finite.pipe(S.withConstructorDefault(Effect.succeed(1))),
    size: S.Finite.pipe(S.withConstructorDefault(Effect.succeed(10))),
});

/*---------- Client Schemas -------- */
export const ClientRequestSchema = S.Struct({
    name: S.NonEmptyString,
    email: S.String,
    phone: S.String,
    address: S.String,
    city: S.String,
    country: S.String,
    note: S.String,
});

export const ClientSchema = S.Struct({
    id: S.String,
    organizationID: S.String,
    name: S.String,
    email: S.String,
    phone: S.String,
    address: S.String,
    city: S.String,
    country: S.String,
    note: S.NullOr(S.String),
    createdAt: S.Date,
});

export const ClientListSchema = S.Array(ClientSchema)

/*---------- Invoice Schemas -------*/
export const ClientInfoSchema = S.Struct({
    name: S.String,
    email: S.NullOr(S.String),
    phone: S.NullOr(S.String),
    address: S.NullOr(S.String),
    city: S.NullOr(S.String),
    country: S.NullOr(S.String),
});

export enum InvoiceStatus {
    draft = "draft",
    sent = "sent",
    paid = "paid",
    overdue = "overdue",
}

export const InvoiceStatusSchema = S.Enum(InvoiceStatus);

export const InvoiceItemSchema = S.Struct({
    id: S.String,
    description: S.String,
    quantity: S.Finite,
    unit: S.NullOr(S.String),
    price: S.Finite,
});

export const InvoiceRequestSchema = S.Struct({
    clientID: S.String,
    issueDate: S.Date,
    dueDate: S.Date,
    discount: S.Finite.check(S.isBetween({ minimum: 0, maximum: 100 })),
    taxRate: S.Finite.check(S.isBetween({ minimum: 0, maximum: 100 })),
    status: InvoiceStatusSchema,
    items: S.Array(InvoiceItemSchema),
    currency: S.String,
    notes: S.String,
    signature: S.NullOr(S.String),
});

export const InvoiceSchema = S.Struct({
    id: S.String,
    invoiceNumber: S.String,
    clientID: S.String,
    clientInfo: ClientInfoSchema,
    items: S.Array(InvoiceItemSchema),
    taxRate: S.Finite.check(S.isBetween({ minimum: 0, maximum: 100 })),
    discount: S.Finite.check(S.isBetween({ minimum: 0, maximum: 100 })),
    status: InvoiceStatusSchema,
    signature: S.NullOr(S.String),
    issueDate: S.Date,
    dueDate: S.Date,
    currency: S.String,
    notes: S.String,
    createdAt: S.Date,
});

export const InvoiceListSchema = S.Array(InvoiceSchema);

/* Referral Schema */
export const ReferralToggleRequestSchema = S.Struct({
    referralEnabled: S.Boolean
})

export const PayoutMethodRequestSchema = S.Struct({
    bankName: S.String,
    accountHolderName: S.String,
    accountNumber: S.String,
    routingNumber: S.NullOr(S.String)
})
