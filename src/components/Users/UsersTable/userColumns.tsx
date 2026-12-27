import type { ReactNode } from "react";
import type { UserPortal } from "../../../types";
import type { TableColumn } from "../../ui/Table/Table.types";
import styles from "./UsersTable.module.css";
import { UserAccessesCell } from "./UserAccessesCell/UserAccessesCell";

export type UserActionsRenderer = (user: UserPortal) => ReactNode;

const credentialLabels: Record<UserPortal["credentialStatus"], string> = {
    NOT_CONFIGURED: "Sin configurar",
    TEMP_EXPIRED: "Temporal vencida",
    CHANGE_REQUIRED: "Cambio requerido",
    CONFIGURED: "Configuradas",
};

export function getUserColumns(
    renderActions?: UserActionsRenderer,
): TableColumn<UserPortal>[] {
    const columns: TableColumn<UserPortal>[] = [
        {
            id: "user",
            header: "Usuario",
            render: user => {
                const name = [
                    user.firstName,
                    user.middleName,
                    user.lastName,
                    user.secondLastName,
                ].filter(Boolean).join(" ");
                const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`;

                return (
                    <div className={styles.identity}>
                        <span className={styles.avatar} aria-hidden="true">
                            {initials.toLocaleUpperCase("es")}
                            {user.profilePhotoUrl && (
                                <img
                                    key={user.profilePhotoUrl}
                                    src={user.profilePhotoUrl}
                                    alt=""
                                    loading="lazy"
                                    onError={event => {
                                        event.currentTarget.style.display = "none";
                                    }}
                                />
                            )}
                        </span>
                        <div className={styles.identityText}>
                            <strong>{name}</strong>
                            <a href={`mailto:${user.email}`}>{user.email}</a>
                        </div>
                    </div>
                );
            },
        },
        {
            id: "document",
            header: "Documento",
            render: user => (
                <div className={styles.document}>
                    <span className={styles.documentType}>{user.documentType}</span>
                    <span>{user.documentNumber}</span>
                </div>
            ),
        },
        {
            id: "phone",
            header: "Teléfono",
            render: user => user.phone ? (
                <a className={styles.phone} href={`tel:${user.phone}`}>
                    {user.phone}
                </a>
            ) : <span className={styles.muted}>-</span>,
        },
        {
            id: "accesses",
            header: "Sedes y roles",
            render: user => <UserAccessesCell user={user}/>,
        },
        {
            id: "status",
            header: "Estado",
            render: user => (
                <span className={`${styles.badge} ${user.isUserActive ? styles.success : styles.neutral}`}>
                    <span className={styles.dot} aria-hidden="true" />
                    {user.isUserActive ? "Activo" : "Inactivo"}
                </span>
            ),
        },
        {
            id: "credentials",
            header: "Credenciales",
            render: user => (
                <span className={`${styles.badge} ${
                    user.credentialStatus === "CONFIGURED"
                        ? styles.success
                        : user.credentialStatus === "TEMP_EXPIRED"
                            ? styles.danger
                            : styles.warning
                }`}>
                    {credentialLabels[user.credentialStatus]}
                </span>
            ),
        },
    ];

    if (renderActions) {
        columns.push({
            id: "actions",
            header: "Acciones",
            align: "right",
            render: user => <div className={styles.actions}>{renderActions(user)}</div>,
        });
    }

    return columns;
}
