// components/LoadingPopup.tsx
import "./loadingPopup.css";

export default function LoadingPopup({ open }: { open: boolean }) {
    if (!open) return null;

    return (
        <div className="lp-overlay">
            <div className="lp-popup">
                <div className="lp-spinner"></div>
                <p>Loading...</p>
            </div>
        </div>
    );
}
