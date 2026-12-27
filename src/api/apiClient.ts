import axios from "axios";
import type { InternalAxiosRequestConfig } from "axios";
import { refreshtoken } from "../services/AuthService";
import {
    clearSession,
    getSessionGeneration,
    readSession,
    updateSession,
} from "../services/SessionServices";

type ProtectedConfig = InternalAxiosRequestConfig & {
    _retry?: boolean;
    _sessionGeneration?: number;
};

export const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 15_000,
});

let refreshFlight: {
    generation: number;
    promise: Promise<string>;
} | null = null;

function renewToken(generation: number): Promise<string> {
    // Todas las solicitudes de esta sesión comparten el refresh.
    if (refreshFlight?.generation === generation) {
        return refreshFlight.promise;
    }

    const promise = (async () => {
        const current = readSession();

        if (!current?.token.refreshToken) {
            throw new Error("No hay un refresh token disponible.");
        }

        const response = await refreshtoken({
            refreshToken: current.token.refreshToken,
        });

        if (!response.success || !response.data.token) {
            throw new Error("No se pudo renovar la sesión.");
        }

        if (generation !== getSessionGeneration()) {
            throw new Error("La sesión cambió durante la renovación.");
        }

        updateSession({
            ...current,
            token: response.data,
        });

        return response.data.token;
    })();

    refreshFlight = { generation, promise };

    void promise.then(
        () => {
            if (refreshFlight?.promise === promise) refreshFlight = null;
        },
        () => {
            if (refreshFlight?.promise === promise) refreshFlight = null;
        },
    );

    return promise;
}

apiClient.interceptors.request.use((config: ProtectedConfig) => {
    const current = readSession();
    const generation = getSessionGeneration();

    if (
        config._sessionGeneration !== undefined &&
        config._sessionGeneration !== generation
    ) {
        throw new Error("La solicitud pertenece a una sesión anterior.");
    }

    config._sessionGeneration = generation;

    if (current?.token.token) {
        config.headers.set(
            "Authorization",
            `Bearer ${current.token.token}`,
        );
    }

    return config;
});

apiClient.interceptors.response.use(
    response => response,
    async (error: unknown) => {
        if (!axios.isAxiosError(error)) throw error;

        const config = error.config as ProtectedConfig | undefined;

        if (!config || error.response?.status !== 401) throw error;

        const generation = config._sessionGeneration;

        if (generation !== getSessionGeneration()) throw error;

        const current = readSession();

        if (config._retry || !current?.token.refreshToken) {
            clearSession();
            throw error;
        }

        config._retry = true;

        try {
            const currentToken = current.token.token;
            const sentAuthorization = config.headers.get("Authorization");

            const token =
                currentToken &&
                    sentAuthorization !== `Bearer ${currentToken}`
                    ? currentToken
                    : await renewToken(generation);

            if (generation !== getSessionGeneration()) throw error;

            config.headers.set("Authorization", `Bearer ${token}`);
        } catch (refreshError) {
            if (
                generation === getSessionGeneration() &&
                axios.isAxiosError(refreshError) &&
                refreshError.response?.status === 401
            ) {
                clearSession();
            }

            throw refreshError;
        }

        return apiClient.request(config);
    },
);