import { LoginForm } from '../../components/Forms/Login/LoginForm';
import styles from './Login.module.css';


export const LoginPage = () => {
    return (
        <main className={styles.loginPage}>
            <div className={`${styles.loginPageSide} ${styles.left}`}></div>
            <div className={`${styles.loginPageSide} ${styles.right}`}>
                <section className={styles.loginCard}>
                    <header>
                        <h1 className={styles.title}>INICIA SESIÓN</h1>
                        <p className={styles.subtitle}>Ingresa tus credenciales para acceder a la plataforma.</p>
                    </header>
                    <LoginForm />
                </section>
            </div>
        </main>
    )
}
