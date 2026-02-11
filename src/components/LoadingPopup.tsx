import styles from "./styles/loadingPopup.module.css";

interface LoadingPopupProps {
    open: boolean;
}

export default function LoadingPopup({ open }: LoadingPopupProps) {
    if (!open) return null;

    return (
        <div className={styles.lpOverlay}>
            <div className={styles.lpPopup}>
                <div className={styles.lpSpinner}></div>
                <p>Loading...</p>
            </div>
        </div>
    );
}
