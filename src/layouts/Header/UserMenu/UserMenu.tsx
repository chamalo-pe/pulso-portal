import { useEffect, useId, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdExpandMore, MdLogout, MdSwapHoriz } from "react-icons/md";
import { useSession } from "../../../hooks/useSession";
import { useAppStore } from "../../../stores/useAppStore";
import styles from "./UserMenu.module.css";
import { LuUserRound } from "react-icons/lu";
import { ConfirmLogoutModal } from "../../../components/Auth/ConfirmLogoutModal/ConfirmLogoutModal";
import { SwitchBranchModal } from "../../../components/Auth/SwitchBranchModal/SwitchBranchModal";
import type { Branch } from "../../../types";

export const UserMenu = () => {
    const session = useSession();
    const navigate = useNavigate();

    const signOut = useAppStore(state => state.signOut);
    const switchBranch = useAppStore(state => state.switchBranch);

    const [open, setOpen] = useState(false);
    const [isSigningOut, setIsSigningOut] = useState(false);
    const [confirmLogout, setConfirmLogout] = useState(false);
    const [switchBranchOpen, setSwitchBranchOpen] = useState(false);

    const containerRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const panelId = useId();

    useEffect(() => {
        if (!open) return;

        const handlePointerDown = (event: PointerEvent) => {
            if (
                event.target instanceof Node &&
                !containerRef.current?.contains(event.target)
            ) {
                setOpen(false);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setOpen(false);
                triggerRef.current?.focus();
            }
        };

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [open]);

    const handleLogout = async () => {
        if (isSigningOut) return;

        setIsSigningOut(true);

        try {
            await signOut();
        } catch {
            console.log("Se cerró la sesión local, pero no se pudo confirmar el cierre en el servidor.");
        } finally {
            setConfirmLogout(false);
            setOpen(false);
            setIsSigningOut(false);
            navigate("/", { replace: true });
        }
    };

    if (!session) return null;

    const { user } = session;
    const fullName = `${user.firstName} ${user.lastName}`;
    const initials = `${user.firstName[0] ?? ""}${user.lastName[0] ?? ""}`;
    const role = user.role === 1 ? "Administrador" : "Recepcionista";

    const handleSwitchBranch = async (branch: Branch): Promise<void> => {
        await switchBranch(branch);

        navigate("/dashboard", { replace: true });
    };

    return (
        <>
            <div
                ref={containerRef}
                className={styles.container}
                onBlur={event => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                        setOpen(false);
                    }
                }}
            >
                <button
                    ref={triggerRef}
                    type="button"
                    className={styles.trigger}
                    onClick={() => setOpen(previous => !previous)}
                    aria-expanded={open}
                    aria-controls={panelId}
                    aria-label={`Opciones de ${fullName}`}
                >
                    <span className={styles.triggerText}>
                        <strong>{fullName}</strong>
                        <span>{role}</span>
                    </span>

                    <span className={styles.avatar} aria-hidden="true">
                        {user.profilePhotoUrl ? (
                            <img src={user.profilePhotoUrl} alt="" />
                        ) : (
                            initials
                        )}
                    </span>

                    <MdExpandMore aria-hidden="true" />
                </button>

                {open && (
                    <div id={panelId} className={styles.panel}>

                        <div className={styles.actions}>
                            {user.hasMultipleBranches && (
                                <button
                                    type="button"
                                    className={styles.option}
                                    onClick={() => {
                                        setOpen(false);
                                        setSwitchBranchOpen(true);
                                    }}
                                >
                                    <MdSwapHoriz aria-hidden="true" />
                                    <span>Cambiar sede</span>
                                </button>
                            )}

                            <button
                                type="button"
                                className={styles.option}
                            >
                                <LuUserRound aria-hidden="true" />
                                <span>Mi perfil</span>
                            </button>

                            <button
                                type="button"
                                className={styles.option}
                                onClick={() => {
                                    setOpen(false)
                                    setConfirmLogout(true)
                                }}
                                disabled={isSigningOut}
                            >
                                <MdLogout aria-hidden="true" />
                                <span>Cerrar sesión</span>
                            </button>
                        </div>
                    </div>
                )}
            </div >
            <ConfirmLogoutModal
                open={confirmLogout}
                loading={isSigningOut}
                onClose={() => setConfirmLogout(false)}
                onConfirm={handleLogout}
            />
            <SwitchBranchModal
                open={switchBranchOpen}
                onClose={() => setSwitchBranchOpen(false)}
                onConfirm={handleSwitchBranch}
            />
        </>
    );
};