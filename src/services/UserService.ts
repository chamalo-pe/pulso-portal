import { apiClient } from "../api/apiClient";
import { GetUsersAPIResponseSchema } from "../schemas/user-schema";
import type { FilterUsers, GetUsersAPIResponse } from "../types";

const API_URL = import.meta.env.VITE_API_URL;

export const getUsers = async (filters: FilterUsers): Promise<GetUsersAPIResponse> => {
    const { page, pageSize, search, role, branchId, status } = filters

    const params: Record<string, string | number> = {};

    if (Number.isInteger(page) && page >= 1)
        params.page = page;

    if (Number.isInteger(pageSize) && pageSize >= 1 && pageSize <= 100)
        params.pageSize = pageSize;

    const normalizedSearch = search?.trim();

    if (normalizedSearch)
        params.search = normalizedSearch;

    if (role === "admin" || role === "receptionist")
        params.role = role;

    if (typeof branchId === "number" && Number.isInteger(branchId) && branchId >= 1)
        params.branchId = branchId;

    if (status === "all" || status === "enabled" || status === "disabled")
        params.status = status;

    const { data } = await apiClient.get(`${API_URL}/users`, {
        params,
    });
    const result = GetUsersAPIResponseSchema.safeParse(data)

    if (!result.success) {
        // console.error(
        //     result.error.issues.map(issue => ({
        //         campo: issue.path.join("."),
        //         mensaje: issue.message,
        //     })),
        // );
        throw new Error("La API devolvió una respuesta inesperada al obtener usuarios.", { cause: result.error, },);
    }

    return result.data
}