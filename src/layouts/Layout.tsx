import styles from './Layout.module.css';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar/Sidebar';
import { Header } from './Header/Header';
import { useAppStore } from '../stores/useAppStore';

export const Layout = () => {
    const isOpen = useAppStore(
        state => state.layoutPreferences.sidebar === 'open',
    );

    const closeSidebar = useAppStore(state => state.closeSidebar);

    return (
        <div
            className={`${styles.layout} ${isOpen ? styles.sidebarOpen : ''
                }`}
        >
            <button
                type="button"
                className={styles.backdrop}
                onClick={closeSidebar}
                aria-label="Cerrar menú lateral"
                tabIndex={-1}
            />

            <aside
                id="app-sidebar"
                className={styles.sidebar}
                inert={!isOpen}
            >
                <Sidebar />
            </aside>

            <header className={styles.header}>
                <Header />
            </header>

            <main className={styles.content}>
                <Outlet />
            </main>
        </div>
    );
};