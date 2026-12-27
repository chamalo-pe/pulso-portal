import type { StateCreator } from "zustand";
import type { FilterUsers, Pagination, UserPortal } from "../types";

import { getUsers } from "../services/UserService";
import { getSessionGeneration } from "../services/SessionServices";
import { getErrorMessage } from "../utils/getErrorMessage";


export type UserSliceType = {
    users: UserPortal[];
    paginationUsers: Pagination | null;
    isSearchingUsers: boolean;
    errorUsers: string | null;

    searchUsers: (filters: FilterUsers) => Promise<void>;
    clearUsers: () => void;
};

export const createUserSlice: StateCreator<UserSliceType> = (set) => {
    let latestRequestId = 0;

    return {
        users: [],
        paginationUsers: null,
        isSearchingUsers: false,
        errorUsers: null,

        searchUsers: async (filters) => {
            const requestId = ++latestRequestId;
            const generation = getSessionGeneration();

            const isCurrentRequest = () =>
                requestId === latestRequestId &&
                generation === getSessionGeneration();

            set({
                users: [],
                paginationUsers: null,
                isSearchingUsers: true,
                errorUsers: null,
            });

            try {
                const response = await getUsers(filters);

                if (!isCurrentRequest()) return;

                if (!response.success) {
                    throw new Error(response.message);
                }

                set({
                    users: response.data,
                    paginationUsers: response.pagination,
                });
            } catch (error: unknown) {
                if (!isCurrentRequest()) return;

                set({
                    users: [],
                    paginationUsers: null,
                    errorUsers: getErrorMessage(error),
                });
            } finally {
                if (requestId === latestRequestId) {
                    if (generation !== getSessionGeneration()) {
                        set({
                            users: [],
                            paginationUsers: null,
                            errorUsers: null,
                            isSearchingUsers: false,
                        });
                    } else {
                        set({ isSearchingUsers: false });
                    }
                }
            }
        },

        clearUsers: () => {
            latestRequestId++;

            set({
                users: [],
                paginationUsers: null,
                isSearchingUsers: false,
                errorUsers: null,
            });
        },
    };
};