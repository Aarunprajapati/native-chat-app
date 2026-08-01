import { createAuthClient } from "better-auth/react";
import { expoClient } from "@better-auth/expo/client";
import * as SecureStore from "expo-secure-store";

export const authClient = createAuthClient({
    baseURL: "http://10.203.120.139:8080", // Base URL of your Better Auth backend.
    plugins: [
        expoClient({
            scheme: "chatapp",
            storagePrefix: "chatapp",
            storage: SecureStore,
        })
    ]
});