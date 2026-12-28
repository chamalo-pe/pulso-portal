import { useEffect, useId, useRef, type FormEventHandler, type ReactNode } from "react";

import styles from "./Modal.module.css";

type ModalProps = {
    open: boolean;
    title: string;
    description?: string;
    body: ReactNode;
    footer?: ReactNode;
    size?: "sm" | "md" | "lg" | "xl";
    busy?: boolean;
    closeOnBackdrop?: boolean;
    closeOnEscape?: boolean;
    showCloseButton?: boolean;
    onClose: () => void;
    onSubmit?: FormEventHandler<HTMLFormElement>;
};

export const Modal = ({
    open,
    title,
    description,
    body,
    footer,
    size = "md",
    busy = false,
    closeOnBackdrop = true,
    closeOnEscape = true,
    showCloseButton = true,
    onClose,
    onSubmit,
}: ModalProps) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const surfaceRef = useRef<HTMLDivElement>(null);
    const backdropPointerDown = useRef(false);
    const bounceAnimation = useRef<Animation | null>(null);

    const titleId = useId();
    const descriptionId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        bounceAnimation.current?.cancel();

        if (open) {
            if (!dialog.open) {
                dialog.showModal();
            }

            dialog.dataset.state = "open";
        } else if (dialog.open) {
            dialog.dataset.state = "closing";
        }
    }, [open]);

    useEffect(() => {
        const dialog = dialogRef.current;

        return () => {
            bounceAnimation.current?.cancel();
            dialog?.close();
        };
    }, []);

    const bounce = () => {
        const surface = surfaceRef.current;

        if (
            !surface ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            return;
        }

        bounceAnimation.current?.cancel();

        bounceAnimation.current = surface.animate(
            [
                { transform: "translateX(0)" },
                { transform: "translateX(-7px)" },
                { transform: "translateX(7px)" },
                { transform: "translateX(-4px)" },
                { transform: "translateX(4px)" },
                { transform: "translateX(0)" },
            ],
            {
                duration: 300,
                easing: "ease-in-out",
            },
        );
    };

    const isOutside = (clientX: number, clientY: number) => {
        const rect = dialogRef.current?.getBoundingClientRect();

        if (!rect) return false;

        return (
            clientX < rect.left ||
            clientX > rect.right ||
            clientY < rect.top ||
            clientY > rect.bottom
        );
    };

    const handleBackdrop = () => {
        if (!open) return;

        if (busy || !closeOnBackdrop) {
            bounce();
            return;
        }

        onClose();
    };

    const content = (
        <>
            <header className={styles.header}>
                <div className={styles.heading}>
                    <h2 id={titleId} className={styles.title}>
                        {title}
                    </h2>

                    {description && (
                        <p
                            id={descriptionId}
                            className={styles.description}
                        >
                            {description}
                        </p>
                    )}
                </div>

                {showCloseButton && (
                    <button
                        type="button"
                        className={styles.closeButton}
                        onClick={() => {
                            if (open && !busy) onClose();
                        }}
                        disabled={busy}
                        aria-label="Cerrar ventana"
                    >
                        <span aria-hidden="true">×</span>
                    </button>
                )}
            </header>

            <div className={styles.body}>
                {body}
            </div>

            {footer != null && (
                <footer className={styles.footer}>
                    {footer}
                </footer>
            )}
        </>
    );

    return (
        <dialog
            ref={dialogRef}
            className={`${styles.modal} ${styles[size]}`}
            aria-labelledby={titleId}
            aria-describedby={description ? descriptionId : undefined}
            aria-busy={busy}
            onCancel={event => {
                event.preventDefault();

                if (!open) return;

                if (busy || !closeOnEscape) {
                    bounce();
                    return;
                }

                onClose();
            }}
            onPointerDown={event => {
                backdropPointerDown.current =
                    event.target === event.currentTarget &&
                    isOutside(event.clientX, event.clientY);
            }}
            onPointerUp={event => {
                const clickedBackdrop =
                    backdropPointerDown.current &&
                    event.target === event.currentTarget &&
                    isOutside(event.clientX, event.clientY);

                backdropPointerDown.current = false;

                if (clickedBackdrop) {
                    handleBackdrop();
                }
            }}
            onPointerCancel={() => {
                backdropPointerDown.current = false;
            }}
            onAnimationEnd={event => {
                if (event.target !== event.currentTarget) return;

                if (
                    !open &&
                    event.currentTarget.dataset.state === "closing"
                ) {
                    event.currentTarget.close();
                }
            }}
        >
            <div ref={surfaceRef} className={styles.surface}>
                {onSubmit ? (
                    <form
                        className={styles.structure}
                        onSubmit={event => {
                            event.preventDefault();

                            if (open && !busy) {
                                onSubmit(event);
                            }
                        }}
                    >
                        {content}
                    </form>
                ) : (
                    <div className={styles.structure}>
                        {content}
                    </div>
                )}
            </div>
        </dialog>
    );
};