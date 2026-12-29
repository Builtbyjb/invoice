import { create } from "zustand";
import { jwtDecode } from "jwt-decode";
import {
    isTokenExpired,
    TokenPayload,
    API,
    HTTPMethod,
    type Token,
    TokenResponseSchema,
} from "@invoice/shared";
import { useTokenStore } from "./token-store";
import { queryClient } from "../lib/query/query-client";
import { useCoordinatorStore } from "./coordinator-store";
import { useNotificationStore } from "./notification-store";
import { API_BASE_URL } from "@/lib/env";

export type AuthState = "undefined" | "authenticated" | "notAuthenticated";

type AuthStore = {
    state: AuthState;
    tempToken: string | null;
    initialize(): Promise<void>;
    beginOtp(code: string): void;
    cancelOtp(): void;
    completeOtp(token: Token): Promise<void>;
    handleUnauthorized(): void;
    signOut(): void;
};

const warn = (msg: string, e: unknown) => {
    if (process.env.NODE_ENV !== "test")
        console.warn(`${msg}: ${e instanceof Error ? e.message : String(e)}`);
};

export const useAuthStore = create<AuthStore>()((set, get) => ({
    state: "undefined",
    tempToken: null,

    async initialize() {
        try {
            const token = useTokenStore.getState().token;
            if (!token) {
                set({ state: "notAuthenticated" });
                return;
            }

            const decoded = jwtDecode<TokenPayload>(token.accessToken)
            if (!isTokenExpired(decoded.exp)) {
                set({ state: "authenticated" });
                return;
            }

            try {
                const api = new API(`${API_BASE_URL}/api/v1`)
                const response = await api.fetch<typeof TokenResponseSchema, Token>({
                    path: "/auth/refresh-token",
                    method: HTTPMethod.POST,
                    schema: TokenResponseSchema,
                    body: {
                        accessToken: token.accessToken
                    }
                })

                await useTokenStore.getState().save(response.data);
                set({ state: "authenticated" });
            } catch (e) {
                warn("AuthSession refresh failed", e);
                get().handleUnauthorized();
            }
        } catch (e) {
            warn("AuthSession initialization error", e);
            get().handleUnauthorized();
        }
    },

    beginOtp(token: string) {
        set({ tempToken: token });
    },

    cancelOtp() {
        set({ tempToken: null });
    },

    async completeOtp(token) {
        await useTokenStore.getState().save(token);
        set({ state: "authenticated", tempToken: null });
    },

    handleUnauthorized() {
        useTokenStore.getState().delete().catch(() => { });
        queryClient.clear();
        useNotificationStore.getState().reset();
        useCoordinatorStore.setState({ pendingInvoiceSearchToken: null });
        set({ state: "notAuthenticated", tempToken: null });
    },

    signOut() {
        get().handleUnauthorized();
    },
}));
