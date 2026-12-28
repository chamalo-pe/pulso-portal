import { useId } from "react";
import { MdOutlineFilterAltOff, MdSearch } from "react-icons/md";
import type { Branch, FilterUsers } from "../../../types";
import styles from "./FiltersUsers.module.css";

type FiltersUsersProps = {
    value: FilterUsers;
    onChange: (filters: FilterUsers) => void;
    branches?: readonly Pick<Branch, "branchId" | "branchName">[];
    loadingBranches?: boolean;
    disabled?: boolean;
};

const statuses: { value: FilterUsers["status"]; label: string }[] = [
    { value: "all", label: "Todos" },
    { value: "enabled", label: "Activos" },
    { value: "disabled", label: "Inactivos" },
];

export const FiltersUsers = ({
    value,
    onChange,
    branches = [],
    loadingBranches = false,
    disabled = false,
}: FiltersUsersProps) => {
    const id = useId();

    const update = (patch: Partial<FilterUsers>) => {
        onChange({ ...value, ...patch, page: 1 });
    };

    const hasFilters = Boolean(
        value.search || value.role || value.branchId || value.status !== "all",
    );

    return (
        <fieldset className={styles.filters} disabled={disabled}>
            <legend className={styles.srOnly}>Filtrar usuarios</legend>

            <div className={styles.field} style={{ maxWidth: '350px' }}>
                <label htmlFor={`${id}-search`}>Usuario</label>
                <div className={styles.search}>
                    <label className={styles.srOnly} htmlFor={`${id}-search`}>
                        Buscar usuarios
                    </label>
                    <div
                        className={`form-control-container-icon ${styles.search}`}
                    >
                        <MdSearch
                            aria-hidden="true"
                            className={`form-control-icon form-control-icon_start ${styles.searchIcon}`}
                        />
                        <input
                            id={`${id}-search`}
                            className={`form-control-into ${styles.inputSearchMember}`}
                            type="search"
                            placeholder="Buscar usuario..."
                            onChange={event => update({ search: event.target.value || null })}
                        />
                    </div>
                </div>
            </div>

            <div className={styles.field} style={{ maxWidth: '250px' }}>
                <p className={styles.label}>Estado</p>
                <div className={styles.statuses} role="group" aria-label="Estado del usuario">
                    {statuses.map(status => (
                        <button
                            key={status.value}
                            type="button"
                            className={styles.status}
                            aria-pressed={value.status === status.value}
                            onClick={() => update({ status: status.value })}
                        >
                            {status.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className={styles.selects}>
                <div className={styles.field}>
                    <label htmlFor={`${id}-role`}>Rol</label>
                    <select
                        id={`${id}-role`}
                        value={value.role ?? ""}
                        onChange={event => {
                            const role = event.target.value;
                            update({ role: role === "admin" || role === "receptionist" ? role : null });
                        }}
                    >
                        <option value="">Todos los roles</option>
                        <option value="admin">Administrador</option>
                        <option value="receptionist">Recepcionista</option>
                    </select>
                </div>

                <div className={styles.field}>
                    <label htmlFor={`${id}-branch`}>Sede</label>
                    <select
                        id={`${id}-branch`}
                        value={value.branchId ?? ""}
                        disabled={loadingBranches}
                        onChange={event => update({
                            branchId: event.target.value ? Number(event.target.value) : null,
                        })}
                    >
                        <option value="">
                            {loadingBranches ? "Cargando sedes…" : "Todas las sedes"}
                        </option>
                        {branches.map(branch => (
                            <option key={branch.branchId} value={branch.branchId}>
                                {branch.branchName}
                            </option>
                        ))}
                    </select>
                </div>

                <div className={styles.field}>
                    <label htmlFor={`${id}-size`}>Por página</label>
                    <select
                        id={`${id}-size`}
                        value={value.pageSize}
                        onChange={event => update({ pageSize: Number(event.target.value) })}
                    >
                        {[...new Set([10, 25, 50, 100, value.pageSize])]
                            .sort((a, b) => a - b)
                            .map(size => <option key={size} value={size}>{size}</option>)}
                    </select>
                </div>
            </div>


            <div className={styles.field}>
                <p className={styles.label} style={{ color: "transparent" }}>Accion</p>
                <button
                    type="button"
                    disabled={!hasFilters}
                    className="btn btn-neutral btn-clear-filters"
                    onClick={() => update({ search: null, role: null, branchId: null, status: "all" })}
                >
                    <MdOutlineFilterAltOff />
                    Limpiar filtros
                </button>
            </div>

        </fieldset>
    );
};
