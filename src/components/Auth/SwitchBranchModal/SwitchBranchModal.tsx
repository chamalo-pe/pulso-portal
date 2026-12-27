import { useEffect, useRef, useState } from "react";
import { TbBuildings } from "react-icons/tb";
import { Modal } from "../../ui/Modal/Modal";
import { ListBranches } from "../../../services/GymService";
import { useSession } from "../../../hooks/useSession";
import { getErrorMessage } from "../../../utils/getErrorMessage";
import type { Branch } from "../../../types";
import styles from "./SwitchBranchModal.module.css";

type Props = {
    open: boolean;
    onClose: () => void;

    // Debe completar el cambio y actualizar la sesión.
    // Si falla, debe lanzar el error.
    onConfirm: (branch: Branch) => Promise<void>;
};

export const SwitchBranchModal = ({
    open,
    onClose,
    onConfirm,
}: Props) => {
    const session = useSession();
    const currentBranchId = session?.user.branchId;
    const gymId = session?.user.gymId;

    const [branches, setBranches] = useState<Branch[]>([]);
    const [selectedId, setSelectedId] = useState<number | null>(null);

    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [loadError, setLoadError] = useState<string | null>(null);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [reload, setReload] = useState(0);

    // Evita dos confirmaciones antes del siguiente render.
    const submittingRef = useRef(false);

    useEffect(() => {
        if (!open) return;

        let active = true;

        const load = async () => {
            setLoading(true);
            setLoadError(null);
            setSubmitError(null);
            setBranches([]);
            setSelectedId(null);

            try {
                const response = await ListBranches();

                if (!response.success) {
                    throw new Error(response.message);
                }

                if (active) {
                    setBranches(response.data);
                }
            } catch (error: unknown) {
                if (active) {
                    setLoadError(getErrorMessage(error));
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        void load();

        return () => {
            active = false;
        };
    }, [open, gymId, reload]);

    const selectedBranch = branches.find(
        branch =>
            branch.branchId === selectedId &&
            branch.gymId === gymId,
    );

    const canConfirm =
        !loading &&
        !loadError &&
        !submitting &&
        selectedBranch !== undefined &&
        selectedBranch.branchId !== currentBranchId;

    const handleConfirm = async () => {
        if (!canConfirm || !selectedBranch || submittingRef.current) {
            return;
        }

        submittingRef.current = true;
        setSubmitting(true);
        setSubmitError(null);

        try {
            await onConfirm(selectedBranch);
            onClose();
        } catch (error: unknown) {
            setSubmitError(getErrorMessage(error));
        } finally {
            submittingRef.current = false;
            setSubmitting(false);
        }
    };

    return (
        <Modal
            open={open}
            title="Cambiar de sede"
            description="Selecciona la sede con la que deseas trabajar."
            size="md"
            busy={submitting}
            closeOnBackdrop={true}
            onClose={() => {
                if (!submittingRef.current) onClose();
            }}
            body={
                <div className={styles.content}>
                    {loading && (
                        <p className={styles.message} role="status">
                            Cargando sedes…
                        </p>
                    )}

                    {!loading && loadError && (
                        <div className={styles.feedback}>
                            <p className={styles.error} role="alert">
                                {loadError}
                            </p>

                            <button
                                type="button"
                                className="btn btn-neutral"
                                onClick={() => setReload(value => value + 1)}
                            >
                                Reintentar
                            </button>
                        </div>
                    )}

                    {!loading && !loadError && branches.length === 0 && (
                        <p className={styles.message}>
                            No se encontraron sedes disponibles.
                        </p>
                    )}

                    {!loading && !loadError && branches.length > 0 && (
                        <fieldset
                            className={styles.list}
                            disabled={submitting}
                        >
                            <legend className={styles.srOnly}>
                                Sedes disponibles
                            </legend>

                            {branches.map(branch => {
                                const isCurrent =
                                    branch.branchId === currentBranchId;

                                return (
                                    <label
                                        key={`${branch.gymId}-${branch.branchId}`}
                                        className={[
                                            styles.branch,
                                            isCurrent ? styles.current : "",
                                        ].join(" ")}
                                    >
                                        <input
                                            type="radio"
                                            name="switch-branch"
                                            value={branch.branchId}
                                            checked={
                                                selectedId === branch.branchId
                                            }
                                            disabled={isCurrent}
                                            onChange={() => {
                                                setSelectedId(branch.branchId);
                                                setSubmitError(null);
                                            }}
                                        />

                                        <span
                                            className={styles.icon}
                                            aria-hidden="true"
                                        >
                                            <TbBuildings />
                                        </span>

                                        <span className={styles.details}>
                                            <strong>{branch.branchName}</strong>

                                            {branch.address && (
                                                <span>{branch.address}</span>
                                            )}

                                            {branch.isMain && (
                                                <small>Sede principal</small>
                                            )}
                                        </span>

                                        {isCurrent && (
                                            <span className={styles.badge}>
                                                Actual
                                            </span>
                                        )}
                                    </label>
                                );
                            })}
                        </fieldset>
                    )}

                    {submitError && (
                        <p className={styles.error} role="alert">
                            {submitError}
                        </p>
                    )}
                </div>
            }
            footer={
                <>
                    <button
                        type="button"
                        className="btn btn-secondary"
                        disabled={submitting}
                        onClick={onClose}
                    >
                        Cancelar
                    </button>

                    <button
                        type="button"
                        className="btn btn-primary"
                        disabled={!canConfirm}
                        onClick={handleConfirm}
                    >
                        {submitting ? "Cambiando sede…" : "Cambiar sede"}
                    </button>
                </>
            }
        />
    );
};