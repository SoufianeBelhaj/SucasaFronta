import { useEffect } from "react";
import styles from "./styles/snackbar.module.css";

interface SnackbarProps {
    message: string;
    open: boolean;
    onClose: () => void;
}

export default function Snackbar({ message, open, onClose }: SnackbarProps) {
    useEffect(() => {
        if (!open) return;

        const timer = setTimeout(onClose, 2000); // auto-hide
        return () => clearTimeout(timer);
    }, [open, onClose]);

    // Combine classes based on the 'open' state
    const snackbarClasses = `${styles.snackbar} ${open ? styles.show : ""}`;

    return (
        <div className={snackbarClasses}>
            {message}
        </div>
    );
}
