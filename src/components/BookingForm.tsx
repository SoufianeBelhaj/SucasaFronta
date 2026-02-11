import type { ReservationFormData } from "../types/ReservationFormData";
import styles from "./styles/bookingForm.module.css";

interface BookingFormProps {
    formData: ReservationFormData;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

function BookingForm({ formData, onChange }: BookingFormProps) {
    const { firstname, lastname, email, country, phone } = formData;

    return (
        <form className={styles.form}>
            <div className={styles.formRow}>
                <div className={`${styles.formGroup} ${styles.half}`}>
                    <label>Prénom</label>
                    <input
                        type="text"
                        name="firstname"
                        value={firstname}
                        onChange={onChange}
                        required
                        disabled
                    />
                </div>

                <div className={`${styles.formGroup} ${styles.half}`}>
                    <label>Nom</label>
                    <input
                        type="text"
                        name="lastname"
                        value={lastname}
                        onChange={onChange}
                        required
                        disabled
                    />
                </div>
            </div>

            <div className={styles.formGroup}>
                <label>Email</label>
                <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={onChange}
                    required
                    disabled
                />
            </div>

            <div className={styles.formGroup}>
                <label>Pays</label>
                <select
                    name="country"
                    value={country ?? ""}
                    onChange={onChange}
                    required
                    disabled
                >
                    <option value="">Sélectionner un pays</option>
                    <option value="Morocco">Maroc</option>
                    <option value="France">France</option>
                    <option value="USA">États-Unis</option>
                    <option value="UK">Royaume-Uni</option>
                    <option value="Canada">Canada</option>
                    <option value="Germany">Allemagne</option>
                    <option value="Spain">Espagne</option>
                </select>
            </div>

            <div className={styles.formGroup}>
                <label>Numéro de téléphone</label>
                <input
                    type="tel"
                    name="phone"
                    value={phone ?? ""}
                    onChange={onChange}
                    required
                    disabled
                />
            </div>
        </form>
    );
}

export default BookingForm;