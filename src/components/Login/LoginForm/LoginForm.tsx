import { useState, type FormEvent } from 'react'
import styles from './LoginForm.module.css'
import { CiLock, CiMail } from 'react-icons/ci'
import { GoEye, GoEyeClosed } from 'react-icons/go'
import { useAppStore } from '../../../stores/useAppStore'
import { toast } from 'sonner'
import { getErrorMessage } from '../../../utils/getErrorMessage'

export const LoginForm = () => {
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const sendCredentials = useAppStore((state) => state.sendCredentials);
    const isLoging = useAppStore((state) => state.isLoging);
    const request = useAppStore((state) => state.loginRequest)

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        setError(null)
        e.preventDefault()

        const form = new FormData(e.currentTarget);
        const email = String(form.get("email") ?? "").trim();
        const password = String(form.get("password") ?? "").trim();
        const remember = String(form.get("remember") ?? "") === "on";

        if (email === "") {
            toast.error("Debe ingresar un correo.")
            return
        }

        if (password === "") {
            toast.error("Debe ingresar una contraseña.")
            return
        }
        try {
            const res = await sendCredentials({ email, password, remember })
            if (!res.success) toast.error(res.message)
            return

            
        } catch (error: unknown) {
            setError(getErrorMessage(error))
        }
    }

    return (
        <form className={styles.loginForm} onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="email">Correo</label>
                <div className='form-control-container-icon'>
                    <CiMail className='form-control-icon form-control-icon_start' />
                    <input
                        readOnly={isLoging}
                        required
                        autoComplete='example@correo.com'
                        className='form-control'
                        id="email"
                        name='email'
                        maxLength={150}
                        defaultValue={request.email}
                        type="email"
                        placeholder="Ingresa tu correo" />
                </div>
            </div>
            <div className="form-group">
                <label htmlFor="password">Contraseña</label>
                <div className='form-control-container-icon'>
                    <CiLock className='form-control-icon form-control-icon_start' />
                    <input
                        readOnly={isLoging}
                        required
                        className='form-control'
                        id="password"
                        name='password'
                        maxLength={20}
                        type={showPassword ? "text" : "password"}
                        placeholder="Ingresa tu contraseña" />
                    <button
                        className='form-control-icon form-control-icon_end btn-icon-none'
                        type='button'
                        onClick={() => setShowPassword((visible) => !visible)}
                        aria-label={
                            showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                        }>
                        {!showPassword
                            ? <GoEye />
                            : <GoEyeClosed />}
                    </button>
                </div>
            </div>
            <div className="form-group-checkbox">
                <input defaultChecked={request.remember} id="remember" type="checkbox" name='remember' />
                <label className={styles.labelCheckbox} htmlFor="remember">Recordarme</label>
            </div>
            <input disabled={isLoging} className='btn btn-primary' type="submit" value={isLoging ? "Cargando..." : "Iniciar Sesión"} />
            {error && <p className={styles.errorMessage}>{error}</p>}
        </form>
    )
}
