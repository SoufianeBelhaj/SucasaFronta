import { AtSign, Mail, Phone } from "lucide-react";
import { useState } from "react";
import type { Reservation } from "../types/Reservation";
import type { Utilisateur } from "../types/Utilisateur";
import styles from "./styles/bookingsDrawer.module.css";

type DrawerProps = {
    isOpen: boolean;
    onClose: () => void;
    date: string | null;
    bookings: Reservation[];
    users: Utilisateur[];
};

export function BookingsDrawer({
                                   isOpen,
                                   onClose,
                                   date,
                                   bookings,
                                   users,
                               }: DrawerProps) {
    const [openPhoneUserId, setOpenPhoneUserId] = useState<number | null>(null);
    const [copiedUserId, setCopiedUserId] = useState<number | null>(null);

    const copyPhone = async (userId: number, phone: string) => {
        try {
            await navigator.clipboard.writeText(phone);
            setCopiedUserId(userId);
            setTimeout(() => setCopiedUserId(null), 1500);
        } catch (error) {
            console.error('Failed to copy phone number:', error);
        }
    };

    const getUserForBooking = (booking: Reservation): Utilisateur | undefined => {
        return users.find(user => user.idUtilisateur === booking.utilisateur?.idUtilisateur);
    };

    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString('fr-FR', {
            weekday: 'short',
            day: 'numeric',
            month: 'short',
        });
    };

    if (!isOpen) return null;

    return (
        <div className={`${styles.drawer} ${styles.open}`}>
            <div className={styles.drawerHeader}>
                <div>
                    <h4>Réservations</h4>
                    {date && <span className={styles.dateText}>{date}</span>}
                </div>
                <button onClick={onClose} className={styles.closeBtn}>✕</button>
            </div>

            <div className={styles.drawerContent}>
                {!bookings || bookings.length === 0 ? (
                    <p className={styles.contentMessage}>Aucune réservation pour ce jour</p>
                ) : (
                    <ul className={styles.bookingsList}>
                        {bookings.map((booking) => {
                            const user = getUserForBooking(booking);
                            const logement = booking.logement;

                            return (
                                <li key={booking.idReservation} className={styles.bookingItem}>
                                    {/* Booking Header */}
                                    <div className={styles.bookingHeader}>
                                        <span className={styles.bookingId}>#{booking.idReservation}</span>
                                        <span className={`${styles.statusBadge} ${styles[booking.status?.toLowerCase() || '']}`}>
                                            {booking.status || 'CONFIRMED'}
                                        </span>
                                    </div>

                                    {/* Logement Info */}
                                    {logement && (
                                        <div className={styles.logementSection}>
                                            <h5 className={styles.logementTitle}>🏡 {logement.title}</h5>
                                            <p className={styles.logementLocation}>
                                                {[logement.city, logement.country].filter(Boolean).join(', ')}
                                            </p>
                                        </div>
                                    )}

                                    {/* Booking Dates */}
                                    <div className={styles.datesSection}>
                                        <div className={styles.dateItem}>
                                            <span className={styles.dateLabel}>Arrivée:</span>
                                            <span className={styles.dateValue}>{formatDate(booking.dateDebResv)}</span>
                                        </div>
                                        <div className={styles.dateItem}>
                                            <span className={styles.dateLabel}>Départ:</span>
                                            <span className={styles.dateValue}>{formatDate(booking.dateFinResv)}</span>
                                        </div>
                                    </div>

                                    {/* User Info */}
                                    {user && (
                                        <div className={styles.userSection}>
                                            <div className={styles.drawerUser}>
                                                <div className={styles.userAvatar}>
                                                    {user.prenomUtilisateur?.[0]?.toUpperCase() || ''}
                                                    {user.nomUtilisateur?.[0]?.toUpperCase() || ''}
                                                </div>

                                                <div className={styles.userInfo}>
                                                    <strong>{`${user.prenomUtilisateur} ${user.nomUtilisateur}`}</strong>
                                                    {user.email && <span>{user.email}</span>}
                                                </div>

                                                <div className={styles.userActions}>
                                                    {user.numTelephone && (
                                                        <div className={styles.phoneAction}>
                                                            <input
                                                                type="text"
                                                                readOnly
                                                                value={
                                                                    copiedUserId === user.idUtilisateur
                                                                        ? "Copié!"
                                                                        : user.numTelephone
                                                                }
                                                                className={[
                                                                    styles.phoneInput,
                                                                    openPhoneUserId === user.idUtilisateur &&
                                                                    styles.openPhone,
                                                                    copiedUserId === user.idUtilisateur &&
                                                                    styles.copied,
                                                                ]
                                                                    .filter(Boolean)
                                                                    .join(" ")}
                                                                onClick={() =>
                                                                    copyPhone(user.idUtilisateur, user.numTelephone!)
                                                                }
                                                            />

                                                            <button
                                                                className={styles.iconBtn}
                                                                onClick={() =>
                                                                    setOpenPhoneUserId(
                                                                        openPhoneUserId === user.idUtilisateur
                                                                            ? null
                                                                            : user.idUtilisateur
                                                                    )
                                                                }
                                                                aria-label="Toggle phone"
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
                                                            aria-label="Send email"
                                                        >
                                                            <AtSign size={18} strokeWidth={1.75} />
                                                        </button>
                                                    )}

                                                    <button
                                                        className={styles.iconBtn}
                                                        onClick={() =>
                                                            (window.location.href = `/direct-messages/${user.idUtilisateur}`)
                                                        }
                                                        aria-label="Send message"
                                                    >
                                                        <Mail size={18} strokeWidth={1.75} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Total Price */}
                                    {booking.totalPrice && (
                                        <div className={styles.priceSection}>
                                            <span className={styles.priceLabel}>Total:</span>
                                            <span className={styles.priceValue}>{booking.totalPrice.toFixed(2)} €</span>
                                        </div>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                )}
            </div>
        </div>
    );
}