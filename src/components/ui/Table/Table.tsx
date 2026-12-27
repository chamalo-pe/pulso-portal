import { useId } from "react";
import styles from "./Table.module.css";
import type { TableProps } from "./Table.types";

export function Table<T>({
    columns,
    data,
    getRowKey,
    caption,
    loading = false,
    loadingMessage = "Cargando datos…",
    emptyMessage = "No se encontraron resultados.",
}: TableProps<T>) {
    const captionId = useId();

    if (columns.length === 0) return null;

    return (
        <div className={styles.container}>
            <div
                className={styles.scroll}
                role="region"
                aria-labelledby={captionId}
                aria-busy={loading}
                tabIndex={0}
            >
                <table className={styles.table}>
                    <caption id={captionId} className={styles.srOnly}>
                        {caption}
                    </caption>

                    <thead>
                        <tr>
                            {columns.map(column => (
                                <th
                                    key={column.id}
                                    scope="col"
                                    style={{
                                        textAlign: column.align ?? "left",
                                        width: column.width,
                                    }}
                                >
                                    {column.header}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    className={styles.message}
                                >
                                    {loadingMessage}
                                </td>
                            </tr>
                        ) : data.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    className={styles.message}
                                >
                                    {emptyMessage}
                                </td>
                            </tr>
                        ) : (
                            data.map(row => (
                                <tr key={getRowKey(row)}>
                                    {columns.map(column => (
                                        <td
                                            key={column.id}
                                            style={{
                                                textAlign:
                                                    column.align ?? "left",
                                            }}
                                        >
                                            {column.render(row)}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <span className={styles.srOnly} role="status">
                {loading ? loadingMessage : ""}
            </span>
        </div>
    );
}