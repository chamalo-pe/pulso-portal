import { TbBuildings } from "react-icons/tb"
import { useAppStore } from "../../../stores/useAppStore"
import styles from './BranchList.module.css'
import type { GymBranchAuth } from "../../../types"
import { toast } from "sonner"

export const BranchList = () => {
    const branches = useAppStore(state => state.branches)
    const selectBranch = useAppStore(state => state.selectBranch)
    const isSelectingBranch = useAppStore(state => state.isSelectingBranch)

    const handleSelectBranch = async (branch: GymBranchAuth) => {
        try {
            const res = await selectBranch(branch)

            if (!res.success) toast.error(res.message)
        } catch (error: unknown) {
            toast.error("Ocurrió un error al seleccionar la sede.")
        }
    }


    return (
        <section className={styles.branches}>
            {branches.length ? branches.map((item) => (
                <button
                    key={item.branchId}
                    className={`card ${styles.branch}`}
                    onClick={() => handleSelectBranch(item)}
                    disabled={isSelectingBranch}>
                    <div className={styles.image}>
                        <TbBuildings className={styles.icon} />
                    </div>
                    <div className={styles.separator}></div>
                    <p className={styles.name}>{item.branchName}</p>
                </button>
            )) : <p>No se encontraron sedes.</p>}
        </section>
    )
}
