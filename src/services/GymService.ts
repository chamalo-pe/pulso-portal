import { apiClient } from "../api/apiClient";
import { ListBranchesAPIResponseSchema } from "../schemas/gym-schema";
import type { ListBranchesAPIResponse } from "../types";

const API_URL = import.meta.env.VITE_API_URL;

export const ListBranches = async (): Promise<ListBranchesAPIResponse> => {
    const url = `${API_URL}/gyms/portal/branches`
    const { data } = await apiClient.get(url)
    const result = ListBranchesAPIResponseSchema.safeParse(data)

    if (!result.success)
        throw new Error("La API devolvió una respuesta inesperada al listar sedes.", { cause: result.error, },);

    return result.data
}