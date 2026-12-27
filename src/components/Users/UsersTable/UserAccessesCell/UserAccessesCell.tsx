import { useId } from "react";
import { useSession } from "../../../../hooks/useSession";
import type { UserPortal } from "../../../../types";
import styles from './UserAccessesCell.module.css'

const roleLabels: Record<string, string> = {
    admin: "Administrador",
    receptionist: "Recepcionista",
    trainer: "Entrenador",
    member: "Socio",
};

export const UserAccessesCell = ({ user }: { user: UserPortal }) => {
    const popoverId = useId();
    const session = useSession();

    const primaryAccess =
        user.accesses.find(
            access => access.branchId === session?.user.branchId,
        ) ?? user.accesses[0];

    if (!primaryAccess) {
        return <span className={styles.muted}>Sin sedes asignadas</span>;
    }

    const extraCount = user.accesses.length - 1;

    return (
        <div className={styles.branchCell}>
            <div className={styles.branchSummary}>
                <strong
                    className={styles.branchName}
                    title={primaryAccess.branchName}
                >
                    {primaryAccess.branchName}
                </strong>

                {extraCount > 0 && (
                    <button
                        type="button"
                        className={styles.moreBranches}
                        popoverTarget={popoverId}
                        aria-label={`Ver las ${user.accesses.length} sedes de ${user.firstName}`}
                    >
                        +{extraCount}
                    </button>
                )}
            </div>

            <span className={styles.muted}>
                {primaryAccess.roles
                    .map(role => roleLabels[role] ?? role)
                    .join(" · ") || "Sin rol"}
                {!primaryAccess.isActive && " · Acceso inactivo"}
            </span>

            {extraCount > 0 && (
                <div
                    id={popoverId}
                    popover="auto"
                    className={styles.branchesPopover}
                >
                    <strong>Sedes de {user.firstName}</strong>

                    <ul className={styles.branchDetails}>
                        {user.accesses.map(access => (
                            <li key={access.accessId}>
                                <strong>{access.branchName}</strong>

                                <span className={styles.muted}>
                                    {access.roles
                                        .map(role => roleLabels[role] ?? role)
                                        .join(" · ") || "Sin rol"}
                                    {" · "}
                                    {access.isActive ? "Activo" : "Inactivo"}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};