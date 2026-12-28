import { useSession } from "../../../hooks/useSession";
import { UsersContent } from "./UsersContent/UsersContent";
import styles from "./SetUsersPage.module.css";
import { FaPlus } from "react-icons/fa";

export const SetUsersPage = () => {
  const session = useSession();

  if (!session) return null;

  const { gymId, branchId } = session.user;

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Configuración</p>
          <h1 className={styles.title}>Usuarios</h1>
          <p className={styles.subtitle}>
            Consulta los usuarios, sus accesos y el estado de sus credenciales.
          </p>
        </div>

        <button className="btn btn-red-primary">
          <FaPlus />
          Nuevo usuario
        </button>
      </header>

      <UsersContent key={`${gymId}:${branchId}`} />
    </section>
  );
};
