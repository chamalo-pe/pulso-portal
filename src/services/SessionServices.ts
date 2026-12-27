import { LoginFormSchema, SessionSchema } from "../schemas/auth-schema";
import type { LoginForm, Session } from "../types";

const sessionKey = "pulso.session"
const credentialsKey = "pulso.credentials"
const listeners = new Set<() => void>();

export const subscribeSession = (listener: () => void) => {
    listeners.add(listener);

    return () => {
        listeners.delete(listener);
    };
};

const notifySession = () => {
    listeners.forEach(listener => listener());
};

const loadSession = () => {
    const storedSession = sessionStorage.getItem(sessionKey);
    if (!storedSession) return;

    try {
        return SessionSchema.safeParse(JSON.parse(storedSession)).data;
    } catch {
        sessionStorage.removeItem(sessionKey);
    }
}

let session = loadSession()
let sessionGeneration = 0

export const updateSession = (nextSession: Session) => {
    sessionStorage.setItem(sessionKey, JSON.stringify(nextSession))
    session = nextSession
    notifySession()
}

export const saveSession = (nextSession: Session) => {
    sessionGeneration++
    updateSession(nextSession)
}

export const readSession = (): Session | undefined => {
    return session
}

export const getSessionGeneration = (): number => {
    return sessionGeneration
}

export const clearSession = (): void => {
    sessionStorage.removeItem(sessionKey);
    sessionGeneration++;
    session = undefined;
    notifySession()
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