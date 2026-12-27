import { GoChevronLeft } from 'react-icons/go';
import { BranchList } from '../../components/Login/BranchList/BranchList';
import { LoginForm } from '../../components/Login/LoginForm/LoginForm';
import { useAppStore } from '../../stores/useAppStore';
import styles from './Login.module.css';
import { Navigate } from 'react-router-dom';


export const LoginPage = () => {

    const step = useAppStore(state => state.step)
    const goBackStep = useAppStore(state => state.goBackStep)

    if (step === "authenticated") {
        return <Navigate to="/dashboard" replace />;
    }
    
    const screens = {
        credentials: {
            title: "Bienvenido",
            subtitle: "Inicia sesión para acceder a tu gimnasio.",
            child: <LoginForm />,
        },
        branch: {
            title: "Elige tu sede",
            subtitle: "Selecciona la sede en la que deseas trabajar.",
            child: <BranchList />,
        },
        authenticated: {
            title: "Sesión iniciada",
            subtitle: "Ya puedes acceder a la plataforma.",
            child: null,
        },
    };

    const { title, subtitle, child } = screens[step];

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
                        <section key={step} className={`${styles.loginCard} ${styles.show}`}>
                            <header>
                                {step !== "credentials" &&
                                    <button
                                        type='button'
                                        className={styles.btnBack}
                                        onClick={goBackStep}
                                        aria-controls='app-login'
                                        aria-label='Retroceder paso'>
                                        <GoChevronLeft />
                                    </button>
                                }
                                <h1 className={styles.title}>{title}</h1>
                                <p className={styles.subtitle}>{subtitle}</p>
                            </header>
                            {child}
                        </section>
                    </main>
                </div>
            </div>
        </main>
    )
}
