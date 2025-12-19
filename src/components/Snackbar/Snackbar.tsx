import { useEffect } from "react";
import "./snackbar.css"

export default function Snackbar({ message, open, onClose }) {
    useEffect(() => {
        if (!open) return;
        const timer = setTimeout(onClose, 2000); // auto-hide
        return () => clearTimeout(timer);
    }, [open, onClose]);

    return (
        <div className={`snackbar ${open ? "show" : ""}`}>
            {message}
        </div>
    );
}
