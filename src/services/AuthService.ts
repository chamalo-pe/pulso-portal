import axios from "axios";
import type { LoginAPIResponse, LoginRequest } from "../types";
import { LoginAPIResponseSchema } from "../schemas/auth-schema";

const API_URL = import.meta.env.VITE_API_URL;

export const login = async (credentials: LoginRequest): Promise<LoginAPIResponse> => {
    const url = `${API_URL}/auth/login`
    const { data } = await axios.post(url, credentials)
    const result = LoginAPIResponseSchema.safeParse(data)

    if (!result.success)
        throw new Error("La API devolvió una respuesta inesperada al validar credenciales.", { cause: result.error, },);

    return result.data
}