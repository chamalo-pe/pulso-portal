import styles from './Error.module.css'

type ErrorPageProps = {
    titleCode: string,
    description: string
}

export const ErrorPage = (props: ErrorPageProps) => {
    return (
        <main className={styles.errorPage}>
            <h1 className={styles.title}>{props.titleCode}</h1>
            <p className={styles.description}>{props.description}</p>
        </main>
    )
}
