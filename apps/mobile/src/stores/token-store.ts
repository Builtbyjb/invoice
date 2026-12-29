import * as SecureStore from "expo-secure-store";
import { type Token } from "@invoice/shared";
import { create } from "zustand"

const KEY = "tokens";
const OPTS: SecureStore.SecureStoreOptions = {
    keychainService: "com.acorp.invoice",
    keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
};

type TokenStore = {
    token?: Token | null;
    read: () => Promise<Token | null>
    save: (token: Token) => Promise<void>;
    delete: () => Promise<void>;
    resetCache: () => void;
}

export const useTokenStore = create<TokenStore>()((set, get) => ({
    token: undefined,
    read: async () => {
        let token = get().token
        if (token) return token

        const stored = await SecureStore.getItemAsync(KEY, OPTS)
        if (!stored) return null

        token = JSON.parse(stored)
        return token as Token
    },
    save: async (token: Token) => {
        await SecureStore.setItemAsync(KEY, JSON.stringify(token), OPTS)
        set({ token: token })
    },
    delete: async () => {
        set({ token: null })
        await SecureStore.deleteItemAsync(KEY, OPTS)
    },
    resetCache: () => {
        set({ token: undefined })
    }
}))
