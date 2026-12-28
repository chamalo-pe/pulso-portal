import { useEffect, useState } from "react";
import { FiltersUsers } from "../../../../components/Users/FiltersUsers/FiltersUsers";
import { UsersTable } from "../../../../components/Users/UsersTable/UsersTable";
import { Pagination } from "../../../../components/ui/Pagination/Pagination";
import { ListBranches } from "../../../../services/GymService";
import { useAppStore } from "../../../../stores/useAppStore";
import { getErrorMessage } from "../../../../utils/getErrorMessage";
import type { Branch, FilterUsers } from "../../../../types";
import styles from "./UsersContent.module.css";

const initialFilters: FilterUsers = {
    page: 1,
    pageSize: 10,
    search: null,
    role: null,
    branchId: null,
    status: "all",
};

export const UsersContent = () => {
    const searchUsers = useAppStore(state => state.searchUsers);
    const clearUsers = useAppStore(state => state.clearUsers);
    const users = useAppStore(state => state.users);
    const pagination = useAppStore(state => state.paginationUsers);
    const loading = useAppStore(state => state.isSearchingUsers);
    const error = useAppStore(state => state.errorUsers);

    const [filters, setFilters] = useState<FilterUsers>(initialFilters);
    const [retryUsers, setRetryUsers] = useState(0);
    const [branches, setBranches] = useState<Branch[]>([]);
    const [loadingBranches, setLoadingBranches] = useState(true);
    const [branchesError, setBranchesError] = useState<string | null>(null);
    const [retryBranches, setRetryBranches] = useState(0);

    useEffect(() => {
        void searchUsers(filters);

        return () => {
            clearUsers();
        };
    }, [filters, retryUsers, searchUsers, clearUsers]);

    useEffect(() => {
        let active = true;

        const loadBranches = async () => {
            setLoadingBranches(true);
            setBranchesError(null);

            try {
                const response = await ListBranches();

                if (!response.success) throw new Error(response.message);

                if (active) setBranches(response.data);
            } catch (error: unknown) {
                if (active) {
                    setBranches([]);
                    setBranchesError(getErrorMessage(error));
                }
            } finally {
                if (active) setLoadingBranches(false);
            }
        };

        void loadBranches();

        return () => {
            active = false;
        };
    }, [retryBranches]);

    const hasFilters = Boolean(
        filters.search?.trim() ||
        filters.role ||
        filters.branchId ||
        filters.status !== "all",
    );

    return (
        <div className={styles.content}>
            <FiltersUsers
                value={filters}
                onChange={setFilters}
                branches={branches}
                loadingBranches={loadingBranches}
            />

            {branchesError && (
                <div className={styles.error}>
                    <div>
                        <h2>No se pudo cargar el filtro de sedes</h2>
                        <p role="alert">{branchesError}</p>
                    </div>
                    <button
                        type="button"
                        className="btn btn-neutral"
                        onClick={() => setRetryBranches(value => value + 1)}
                    >
                        Reintentar
                    </button>
                </div>
            )}

            {error ? (
                <div className={styles.error}>
                    <div>
                        <h2>No se pudieron obtener los usuarios</h2>
                        <p role="alert">{error}</p>
                    </div>
                    <button
                        type="button"
                        className="btn btn-neutral"
                        onClick={() => setRetryUsers(value => value + 1)}
                    >
                        Reintentar
                    </button>
                </div>
            ) : (
                <div className={styles.results}>
                    <div className={styles.table}>
                        <UsersTable
                            users={users}
                            loading={loading}
                            emptyMessage={hasFilters
                                ? "Ningún usuario coincide con los filtros."
                                : "Todavía no hay usuarios registrados."}
                        />
                    </div>

                    {pagination && (
                        <Pagination
                            currentPage={pagination.currentPage}
                            pageSize={pagination.perPage}
                            total={pagination.total}
                            lastPage={pagination.lastPage}
                            loading={loading}
                            itemLabel="usuarios"
                            onPageChange={page => {
                                setFilters(previous => ({ ...previous, page }));
                            }}
                        />
                    )}
                </div>
            )}
        </div>
    );
};
