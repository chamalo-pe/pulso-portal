import type { UserPortal } from "../../../types";
import { Table } from "../../ui/Table/Table";
import { getUserColumns, type UserActionsRenderer } from "./userColumns";

type UsersTableProps = {
    users: readonly UserPortal[];
    loading?: boolean;
    emptyMessage?: string;
    renderActions?: UserActionsRenderer;
};

export const UsersTable = ({
    users,
    loading = false,
    emptyMessage = "No se encontraron usuarios.",
    renderActions,
}: UsersTableProps) => (
    <Table
        columns={getUserColumns(renderActions)}
        data={users}
        getRowKey={user => user.userId}
        caption="Usuarios del gimnasio y sus accesos por sede"
        loading={loading}
        loadingMessage="Cargando usuarios…"
        emptyMessage={emptyMessage}
    />
);
