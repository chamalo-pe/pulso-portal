import { Modal } from "../../ui/Modal/Modal";

type Props = {
    open: boolean;
    loading: boolean;
    onClose: () => void;
    onConfirm: () => void;
};

export const ConfirmLogoutModal = ({
    open,
    loading,
    onClose,
    onConfirm,
}: Props) => (
    <Modal
        open={open}
        title="¿Cerrar sesión?"
        size="sm"
        busy={loading}
        closeOnBackdrop={true}
        onClose={onClose}
        body={
            <p>
                Saldrás del portal. Podrás volver a ingresar
                con tus credenciales.
            </p>
        }
        footer={
            <>
                <button
                    type="button"
                    className="btn btn-secondary"
                    disabled={loading}
                    onClick={onClose}
                >
                    Cancelar
                </button>

                <button
                    type="button"
                    className="btn btn-red-primary"
                    disabled={loading}
                    onClick={onConfirm}
                >
                    {loading ? "Cerrando sesión…" : "Cerrar sesión"}
                </button>
            </>
        }
    />
);