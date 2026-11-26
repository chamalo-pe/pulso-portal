import { LoginForm } from '../../components/Forms/Login/LoginForm';
import styles from './Login.module.css';


export const LoginPage = () => {
    return (
        <main className={styles.loginPage}>
            <div className={`${styles.loginPageSide} ${styles.left}`}>
                <div className={styles.loginPanel}>
                    <header className={styles.header}>
                        <h1 className={styles.logo}>PUL<span className={styles.sublogo}>SO •</span></h1>
                    </header>
                    <main className={styles.main}>
                        <div>
                            <div className={styles.phrases}>
                                <h4 className={`${styles.phrase} ${styles.phrase1}`}>GESTIONA.</h4>
                                <h4 className={`${styles.phrase} ${styles.phrase2}`}>CONECTA.</h4>
                                <h4 className={`${styles.phrase} ${styles.phrase3}`}>EVOLUCIONA.</h4>
                            </div>
                            <div className={styles.separator}></div>
                            <p className={styles.slogan}>El control de tu gimnasio, en un solo lugar</p>
                        </div>
                    </main>
                    <footer className={styles.footer}>
                        <p className={styles.copyright}>© {new Date().getFullYear()} CHAMALO S.A.C.</p>
                    </footer>
                </div>
            </div>
            <div className={`${styles.loginPageSide} ${styles.right}`}>
                <div className={styles.loginPanel}>
                    <header className={styles.header}>
                        <h1 className={styles.logo}>PUL<span className={styles.sublogo}>SO •</span></h1>
                        <div className={styles.separator}></div>
                    </header>
                    <main className={styles.main}>
                        <section className={styles.loginCard}>
                            <header>
                                <h1 className={styles.title}>BIENVENIDO</h1>
                                <p className={styles.subtitle}>Ingresa tus credenciales para acceder a la plataforma.</p>
                            </header>
                            <LoginForm />
                        </section>
                    </main>
                </div>
            </div>
        </main>
    )
}
