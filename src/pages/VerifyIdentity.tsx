import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./styles/verifyIdentity.module.css";

function VerifyIdentity() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        birthDate: "",
        document: null,
    });

    function handleChange(e: { target: { name: any; value: any; files: any; }; }) {
        const { name, value, files } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: files ? files[0] : value,
        }));
    }

    function handleSubmit(e: { preventDefault: () => void; }) {
        e.preventDefault();
        // Fake verification success
        navigate("/payment");
    }

    return (
        <div className={styles.page}>
            <div className={styles.card}>
                <h2>Vérification d’identité</h2>
                <p className={styles.subtitle}>
                    Pour assurer la sécurité de notre communauté, nous devons vérifier votre identité.
                </p>

                <form onSubmit={handleSubmit}>
                    <div className={styles.row}>
                        <div className={styles.formGroup}>
                            <label>Prénom</label>
                            <input
                                name="firstName"
                                required
                                value={form.firstName}
                                onChange={handleChange}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Nom</label>
                            <input
                                name="lastName"
                                required
                                value={form.lastName}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Date de naissance</label>
                        <input
                            type="date"
                            name="birthDate"
                            required
                            value={form.birthDate}
                            onChange={handleChange}
                        />
                    </div>

                    <div className={styles.uploadBox}>
                        <label>Document d’identité</label>
                        <input
                            type="file"
                            name="document"
                            accept="image/*,.pdf"
                            required
                            onChange={handleChange}
                        />
                        <span className={styles.uploadHint}>
                            Carte d’identité ou passeport (photo ou PDF)
                        </span>
                    </div>

                    <button className={styles.verifyBtn}>
                        Vérifier mon identité
                    </button>
                </form>

                <p className={styles.disclaimer}>
                    🔒 Vos informations sont utilisées uniquement pour la vérification et ne sont jamais partagées ou sauvegardées.
                </p>
            </div>
        </div>
    );
}

export default VerifyIdentity;
