import type { StateCreator } from "zustand"
import type { LoginForm } from "../types"
import { login } from "../services/AuthService"
import { clearCredentials, getRememberedCredentials, saveCredentials, saveSession } from "../services/SessionServices"

export type AuthSliceType = {
    loginRequest: LoginForm,
    sendCredentials: (request: LoginForm) => Promise<boolean>,
    isLoging: boolean
}

export const createAuthslice: StateCreator<AuthSliceType> = (set) => ({
    loginRequest: getRememberedCredentials(),
    remember: false,
    sendCredentials: async (request: LoginForm) => {
        set({ isLoging: true })
        try {
            const {email, password, remember} = request
            const res = await login({email, password});

            if (!res.success) return false

            saveSession(res.data)

            if (remember) {
                saveCredentials(request)
            } else {
                clearCredentials()
            }

            return true
        } finally {
            set({ isLoging: false })
        }
    },
    isLoging: false
})