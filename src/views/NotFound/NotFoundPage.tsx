import styles from './NotFound.module.css'

export const NotFoundPage = () => {
  return (
    <main className={styles.notFoundPage}>
      <h1 className={styles.title}>404</h1>
      <p className={styles.description}>Está intentando ingresar a una dirección inválida.</p>
    </main>
  )
}
