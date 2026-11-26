import { LoginFormSchema, LoginResponseSchema } from "../schemas/auth-schema";
import type { LoginForm, LoginResponse } from "../types";

const sessionKey = "pulso.session"
const credentialsKey = "pulso.credentials"

const loadSession = () => {
    const storedSession = sessionStorage.getItem(sessionKey);
    if (!storedSession) return;

    try {
        return LoginResponseSchema.safeParse(JSON.parse(storedSession)).data;
    } catch {
        sessionStorage.removeItem(sessionKey);
    }
}

let session = loadSession()
let sessionGeneration = 0

export const updateSession = (nextSession: LoginResponse) => {
    sessionStorage.setItem(sessionKey, JSON.stringify(nextSession))
}

export const saveSession = (nextSession: LoginResponse) => {
    sessionGeneration++
    updateSession(nextSession)
}

export const readSession = (): LoginResponse | undefined => {
    return session
}

export const getSessionGeneration = (): Number => {
    return sessionGeneration
}

export const clearSession = (): void => {
    sessionStorage.removeItem(sessionKey);
    sessionGeneration++;
    session = undefined;
}

export const getRememberedCredentials = (): LoginForm => {
    let credentials: LoginForm = {
        email: "",
        password: "",
        remember: false
    }

    const rememberedCredentials = sessionStorage.getItem(credentialsKey)
    if (!rememberedCredentials) return credentials

    try {
        const result = LoginFormSchema.safeParse(JSON.parse(rememberedCredentials));
        if (!result.success) return credentials

        return credentials = { email: result.data.email, password: result.data.password, remember: result.data.remember }
    } catch {
        return credentials
    }
}

export const saveCredentials = (request: LoginForm) => {
    const { email, remember } = request
    sessionStorage.setItem(credentialsKey, JSON.stringify({ email, password: "", remember }))
}

export const clearCredentials = (): void => {
    sessionStorage.removeItem(credentialsKey)
}