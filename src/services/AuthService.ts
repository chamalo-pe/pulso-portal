import axios from "axios";
import type { LoginAPIResponse, LoginRequest, RefreshTokenAPIResponse, RefreshTokenRequest, SelectBranchAPIResponse, SwitchBranchAPIResponse } from "../types";
import { LoginAPIResponseSchema, LogoutAPIResponseSchema, RefreshTokenAPIResponseSchema, SelectBranchAPIResponseSchema, SwitchBranchAPIResponseSchema } from "../schemas/auth-schema";
import { apiClient } from "../api/apiClient";

const API_URL = import.meta.env.VITE_API_URL;

export const login = async (credentials: LoginRequest): Promise<LoginAPIResponse> => {
    const url = `${API_URL}/auth/portal/login`
    const { data } = await axios.post(url, credentials)
    const result = LoginAPIResponseSchema.safeParse(data)

    if (!result.success)
        throw new Error("La API devolvió una respuesta inesperada al validar credenciales.", { cause: result.error, },);

    return result.data
}

export const selectBranch = async (branchId: number, token: string): Promise<SelectBranchAPIResponse> => {
    const url = `${API_URL}/auth/portal/select-branch`
    const { data } = await axios.post(url, branchId, {
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        }
    })
    const result = SelectBranchAPIResponseSchema.safeParse(data)

    if (!result.success)
        throw new Error("La API devolvió una respuesta inesperada al seleccionar la sede.", { cause: result.error, },);

    return result.data
}

export const switchBranch = async (branchId: number) : Promise<SwitchBranchAPIResponse> => {
    const url = `${API_URL}/auth/portal/switch-branch`
    const { data } = await apiClient.post(url, branchId, {
        headers: {
            "Content-Type": "application/json",
        }
    })
    const result = SwitchBranchAPIResponseSchema.safeParse(data)

    if (!result.success)
        throw new Error("La API devolvió una respuesta inesperada al cambiar de sede.", { cause: result.error, },);

    return result.data
}

export const refreshtoken = async (request: RefreshTokenRequest): Promise<RefreshTokenAPIResponse> => {
    const url = `${API_URL}/auth/refresh-token`
    const { data } = await axios.post(url, request)
    const result = RefreshTokenAPIResponseSchema.safeParse(data)

    if (!result.success)
        throw new Error("La API devolvió una respuesta inesperada al refrescar token.", { cause: result.error, },);

    return result.data
}

export const logout = async (): Promise<void> => {
    const url = `${API_URL}/auth/logout`
    const { data } = await apiClient.post(url)
    const result = LogoutAPIResponseSchema.safeParse(data)
    if (!result.success)
        throw new Error("La API devolvió una respuesta inesperada al cerrar sesión.", { cause: result.error, },);
}