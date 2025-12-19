import { AtSign, Mail, Phone } from "lucide-react";
import type { User } from "../../types/user";
import "./bookingsDrawer.css";
import { useState } from "react";

type DrawerProps = {
    isOpen: boolean;
    onClose: () => void;
    date: string | null;
    users: User[];
};

export function BookingsDrawer({ isOpen, onClose, date, users }: DrawerProps) {
    const [openPhoneUserId, setOpenPhoneUserId] = useState<string | null>(null);
    const [copiedUserId, setCopiedUserId] = useState<string | null>(null);
    const copyPhone = async (userId: string, phone: string) => {
        await navigator.clipboard.writeText(phone);
        setCopiedUserId(userId);
        setTimeout(() => setCopiedUserId(null), 1500);
    };
    return (
        isOpen ? (<div className={`drawer ${isOpen ? "open" : ""}`}>
            <div className="drawer-header">
                <h3>Bookings {date && `for ${date}`}</h3>
                <button onClick={onClose}>✕</button>
            </div>

            <div className="drawer-content">
                {users.length === 0 ? (
                    <p>No bookings for this day.</p>
                ) : (
                    <ul>
                        {users.map((user) => (
                            <li key={user.id} className="drawer-user">
                                <button className="drawer-user-button">
                                    {`${user.fName.charAt(0).toUpperCase()}${user.lName.charAt(0).toUpperCase()}`}
                                </button>
                                <div className="user-info">
                                    <strong>{`${user.fName} ${user.lName}`}</strong>
                                    {user.email && <span>{user.email}</span>}
                                </div>

                                <div className="user-actions">

                                    {user.phoneNum && (
                                        <div className="phone-action">
                                            <input
                                                type="text"
                                                readOnly
                                                value={
                                                    copiedUserId === user.id
                                                        ? "Copied!"
                                                        : user.phoneNum
                                                }
                                                className={`phone-input ${openPhoneUserId === user.id ? "open" : ""
                                                    } ${copiedUserId === user.id ? "copied" : ""}`}
                                                onClick={() =>
                                                    copyPhone(user.id, user.phoneNum)
                                                }
                                            />

                                            <button
                                                className="icon-btn"
                                                aria-label={`Show phone for ${user.fName}`}
                                                onClick={() =>
                                                    setOpenPhoneUserId(
                                                        openPhoneUserId === user.id ? null : user.id
                                                    )
                                                }
                                            >
                                                <Phone size={18} strokeWidth={1.75} />
                                            </button>
                                        </div>
                                    )}

                                    {user.email && (
                                        <button
                                            className="icon-btn"
                                            aria-label={`Email ${user.fName}`}
                                            onClick={() =>
                                                (window.location.href = `mailto:${user.email}`)
                                            }
                                        >
                                            <AtSign size={18} strokeWidth={1.75} />
                                        </button>
                                    )}

                                    <button
                                        className="icon-btn"
                                        aria-label={`Message ${user.fName}`}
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
        </div>) : <></>
    );
}
