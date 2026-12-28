import { useEffect, useRef } from "react";
import styles from "./Pagination.module.css";

type PaginationProps = {
    currentPage: number;
    pageSize: number;
    total: number;
    lastPage: number;
    onPageChange: (page: number) => void;
    loading?: boolean;
    itemLabel?: string;
};

type PageItem = number | "ellipsis-start" | "ellipsis-end";

function getPageItems(
    currentPage: number,
    lastPage: number,
): PageItem[] {
    if (lastPage <= 7) {
        return Array.from({ length: lastPage }, (_, index) => index + 1);
    }

    if (currentPage <= 4) {
        return [1, 2, 3, 4, 5, "ellipsis-end", lastPage];
    }

    if (currentPage >= lastPage - 3) {
        return [
            1,
            "ellipsis-start",
            lastPage - 4,
            lastPage - 3,
            lastPage - 2,
            lastPage - 1,
            lastPage,
        ];
    }

    return [
        1,
        "ellipsis-start",
        currentPage - 1,
        currentPage,
        currentPage + 1,
        "ellipsis-end",
        lastPage,
    ];
}

export const Pagination = ({
    currentPage,
    pageSize,
    total,
    lastPage,
    onPageChange,
    loading = false,
    itemLabel = "registros",
}: PaginationProps) => {
    const totalPages = Math.max(1, lastPage);
    const page = Math.min(Math.max(1, currentPage), totalPages);

    const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
    const end = total === 0 ? 0 : Math.min(page * pageSize, total);

    const pageItems = getPageItems(page, totalPages);

    const navRef = useRef<HTMLElement>(null);
    const restoreFocusRef = useRef(false);

    // Mantiene el foco si desaparece el botón pulsado al cambiar de página.
    useEffect(() => {
        if (!loading && restoreFocusRef.current) {
            const activeElement = document.activeElement;

            if (
                activeElement === document.body ||
                navRef.current?.contains(activeElement)
            ) {
                navRef.current
                    ?.querySelector<HTMLButtonElement>(
                        '[aria-current="page"]',
                    )
                    ?.focus();
            }

            restoreFocusRef.current = false;
        }
    }, [page, loading]);

    const changePage = (nextPage: number) => {
        if (
            loading ||
            total === 0 ||
            nextPage < 1 ||
            nextPage > totalPages ||
            nextPage === page
        ) {
            return;
        }

        restoreFocusRef.current = true;
        onPageChange(nextPage);
    };

    return (
        <div className={styles.pagination}>
            <p className={styles.summary} role="status">
                Mostrando{" "}
                <strong>
                    {start}–{end}
                </strong>{" "}
                de <strong>{total}</strong> {itemLabel}
            </p>

            <nav
                ref={navRef}
                className={styles.controls}
                aria-label="Paginación"
                aria-busy={loading}
            >
                <button
                    type="button"
                    className={`${styles.button} ${styles.direction}`}
                    onClick={() => changePage(page - 1)}
                    disabled={loading || page === 1 || total === 0}
                    aria-label="Ir a la página anterior"
                >
                    <span aria-hidden="true">‹</span>
                    <span className={styles.directionText}>Anterior</span>
                </button>

                <div className={styles.pages}>
                    {pageItems.map(item =>
                        typeof item === "number" ? (
                            <button
                                key={item}
                                type="button"
                                className={`${styles.button} ${item === page ? styles.active : ""
                                    }`}
                                onClick={() => changePage(item)}
                                aria-label={`Ir a la página ${item}`}
                                aria-current={
                                    item === page ? "page" : undefined
                                }
                                aria-disabled={
                                    loading || total === 0 || item === page
                                }
                            >
                                {item}
                            </button>
                        ) : (
                            <span
                                key={item}
                                className={styles.ellipsis}
                                aria-hidden="true"
                            >
                                …
                            </span>
                        ),
                    )}
                </div>

                <span className={styles.mobilePage}>
                    {page} / {totalPages}
                </span>

                <button
                    type="button"
                    className={`${styles.button} ${styles.direction}`}
                    onClick={() => changePage(page + 1)}
                    disabled={
                        loading || page === totalPages || total === 0
                    }
                    aria-label="Ir a la página siguiente"
                >
                    <span className={styles.directionText}>Siguiente</span>
                    <span aria-hidden="true">›</span>
                </button>
            </nav>
        </div>
    );
};