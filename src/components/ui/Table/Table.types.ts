import type { ReactNode } from "react";

export type TableColumn<T> = {
    id: string;
    header: ReactNode;
    render: (row: T) => ReactNode;
    align?: "left" | "center" | "right";
    width?: string | number;
};

export type TableProps<T> = {
    columns: readonly TableColumn<T>[];
    data: readonly T[];
    getRowKey: (row: T) => string | number;
    caption: string;
    loading?: boolean;
    loadingMessage?: string;
    emptyMessage?: string;
};