export type ENV = {
    DB: Hyperdrive;
    OTP_EMAIL: string;
    JWT_SECRET: string;
    SEND_EMAIL: {
        send: (email: {
            to: string;
            from: string;
            subject: string;
            text: string;
            html?: string;
        }) => Promise<any>;
    };
    ENV: string;
    INVOICE_URL: string;
    SERVER_URL: string;
    R2: R2Bucket;
    RATE_LIMITER: RateLimit;
    KV_STORE: KVNamespace;
};
