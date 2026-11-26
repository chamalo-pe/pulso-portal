import { IoMdMenu } from 'react-icons/io'
import styles from './Header.module.css'
import { useAppStore } from '../../stores/useAppStore'
import { MdSearch } from 'react-icons/md';
import { FaRegBell } from 'react-icons/fa';

export const Header = () => {

    const openSidebar = useAppStore(state => state.openSidebar);
    const closeSidebar = useAppStore(state => state.closeSidebar);
    const sidebar = useAppStore(state => state.layoutPreferences.sidebar);

    const toggleSidebar = () => {
        if (sidebar === "open") {
            closeSidebar();
        } else {
            openSidebar();
        }
    };

    return (
        <>
            <button
                type="button"
                className={`btn ${styles.btnBurguer}`}
                onClick={toggleSidebar}
                aria-controls="app-sidebar"
                aria-expanded={sidebar === 'open'}
                aria-label="Alternar menú lateral"
            >
                <IoMdMenu />
            </button>
            <div
                className={`form-control-container-icon ${styles.search}`}
            >
                <MdSearch
                    aria-hidden="true"
                    className={`form-control-icon form-control-icon_start ${styles.inputSearchMemberIcon}`}
                />
                <input
                    className={`form-control-into ${styles.inputSearchMember}`}
                    id="member"
                    type="search"
                    aria-label="Buscar socio por DNI o nombre"
                    placeholder="Buscar socio por DNI o nombre..."
                />
            </div>
            <div className={styles.account}>
                <div className={styles.notificationContainer}>
                    <FaRegBell className={styles.icon} />
                </div>
                <div className={styles.separator}></div>
                <div className={styles.personalInformation}>
                    <div className={styles.user}>
                        <p className={styles.username}>Victor Timoteo</p>
                        <span className={styles.role}>Administrador</span>
                    </div>
                    <div className={styles.profilePicture}>

                    </div>
                </div>
            </div>
        </>
    )
}
