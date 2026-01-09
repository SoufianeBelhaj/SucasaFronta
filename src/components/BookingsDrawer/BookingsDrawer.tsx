import { AtSign, Mail, Phone } from "lucide-react";
import { useState } from "react";
import type { User } from "../../types/user";
import styles from "./bookingsDrawer.module.css";

type DrawerProps = {
    isOpen: boolean;
    onClose: () => void;
    date: string | null;
    users: User[];
};

export function BookingsDrawer({
    isOpen,
    onClose,
    date,
    users,
}: DrawerProps) {
    const [openPhoneUserId, setOpenPhoneUserId] = useState<number | null>(null);
    const [copiedUserId, setCopiedUserId] = useState<number | null>(null);

    const copyPhone = async (userId: number, phone: string) => {
        await navigator.clipboard.writeText(phone);
        setCopiedUserId(userId);
        setTimeout(() => setCopiedUserId(null), 1500);
    };

    if (!isOpen) return null;

    return (
        <div className={`${styles.drawer} ${styles.open}`}>
            <div className={styles.drawerHeader}>
                <h4>
                    Réservations | {date && <span> {date}</span>}
                </h4>
                {/* <button onClick={onClose}>✕</button> */}
            </div>

            <div className={styles.drawerContent}>
                {users.length === 0 ? (
                    <p className={styles.contentMessage}>Aucune réservation pour ce jour</p>
                ) : (
                    <ul>
                        {users.map((user) => (
                            <li key={user.id} className={styles.drawerUser}>
                                <button className={styles.drawerUserButton}>
                                    {`${user.fName[0] && user.fName[0].toUpperCase()}${user.lName[0] && user.lName[0].toUpperCase()}`}
                                </button>

                                <div className={styles.userInfo}>
                                    <strong>{`${user.fName} ${user.lName}`}</strong>
                                    {user.email && <span>{user.email}</span>}
                                </div>

                                <div className={styles.userActions}>
                                    {user.phoneNum && (
                                        <div className={styles.phoneAction}>
                                            <input
                                                type="text"
                                                readOnly
                                                value={
                                                    copiedUserId === user.id
                                                        ? "Copied!"
                                                        : user.phoneNum
                                                }
                                                className={[
                                                    styles.phoneInput,
                                                    openPhoneUserId === user.id &&
                                                    styles.openPhone,
                                                    copiedUserId === user.id &&
                                                    styles.copied,
                                                ]
                                                    .filter(Boolean)
                                                    .join(" ")}
                                                onClick={() =>
                                                    copyPhone(user.id, user.phoneNum!)
                                                }
                                            />

                                            <button
                                                className={styles.iconBtn}
                                                onClick={() =>
                                                    setOpenPhoneUserId(
                                                        openPhoneUserId === user.id
                                                            ? null
                                                            : user.id
                                                    )
                                                }
                                            >
                                                <Phone size={18} strokeWidth={1.75} />
                                            </button>
                                        </div>
                                    )}

                                    {user.email && (
                                        <button
                                            className={styles.iconBtn}
                                            onClick={() =>
                                                (window.location.href = `mailto:${user.email}`)
                                            }
                                        >
                                            <AtSign size={18} strokeWidth={1.75} />
                                        </button>
                                    )}

                                    <button
                                        className={styles.iconBtn}
                                        onClick={() =>
                                            (window.location.href = `/direct-messages/${user.id}`)
                                        }
                                    >
                                        <Mail size={18} strokeWidth={1.75} />
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}