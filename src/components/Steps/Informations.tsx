import type { ChangeEvent } from "react";
import { Bath, Bed, Users } from "lucide-react";

import type { Amenity } from "../../types/Amenity";
import type { Logement } from "../../types/Logement";

import styles from "./styles/informations.module.css";

type FormErrors = Partial<Record<keyof Logement, string>>;

interface PropsType {
    formData: Logement;
    handleTextChange: (
        e: ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => void;
    amenities: Amenity[] | undefined;
    toggleAmenity: (id: number) => void;
    errors: FormErrors;
}

const Informations = ({
    formData,
    handleTextChange,
    amenities,
    toggleAmenity,
    errors,
}: PropsType) => {
    return (
        <>
            <h3>Parlez-nous de votre propriété</h3>
            {/* Title */}
            <div className={styles.formSection}>
                <label>
                    Titre <span className={styles.helperText}>(Ex. Chambre centre ville)</span>
                </label>
                <input
                    name="title"
                    placeholder="Titre de l'annonce"
                    value={formData.title || ""}
                    onChange={handleTextChange}
                    className={errors.title ? styles.errorInput : ""}
                />
                {errors.title && (
                    <span className={styles.errorText}>{errors.title}</span>
                )}
            </div>

            {/* Description */}
            <div className={`${styles.formSection} ${styles.sectionDivider}`}>
                <label>
                    Description <span className={styles.helperText}>(Max 500 caractères)</span>
                </label>
                <textarea
                    name="description"
                    placeholder="Ex. Chambre spacieuse et lumineuse au centre-ville"
                    maxLength={500}
                    value={formData.description || ""}
                    onChange={handleTextChange}
                    className={errors.description ? styles.errorInput : ""}
                />
                <div className={styles.bottomContainer}>
                    <div className={styles.charCounter}>
                        {formData.description?.length || 0} / 500
                    </div>
                    {errors.description && (
                        <span className={styles.errorText}>{errors.description}</span>
                    )}
                </div>
            </div>

            {/* Guests / Rooms */}
            <div className={styles.formRowTriple}>
                <div className={styles.formSection}>
                    <label><Users /> Voyageurs</label>
                    <input
                        type="number"
                        name="guests"
                        placeholder="0"
                        value={formData.guests || ""}
                        onChange={handleTextChange}
                        min={1}
                        className={errors.guests ? styles.errorInput : ""}
                    />
                    {errors.guests && (
                        <span className={styles.errorText}>{errors.guests}</span>
                    )}
                </div>

                <div className={styles.formSection}>
                    <label><Bed /> Chambres</label>
                    <input
                        type="number"
                        name="bedrooms"
                        placeholder="0"
                        className={errors.bedrooms ? styles.errorInput : ""}
                        value={formData.bedrooms || ""}
                        onChange={handleTextChange}
                        min={1}
                    />
                    {errors.bedrooms && (
                        <span className={styles.errorText}>{errors.bedrooms}</span>
                    )}
                </div>

                <div className={styles.formSection}>
                    <label><Bath /> Bains</label>
                    <input
                        type="number"
                        name="bathrooms"
                        placeholder="0"
                        value={formData.bathrooms || ""}
                        onChange={handleTextChange}
                        className={errors.bathrooms ? styles.errorInput : ""}
                        min={1}
                    />
                    {errors.bathrooms && (
                        <span className={styles.errorText}>{errors.bathrooms}</span>
                    )}
                </div>
            </div>

            {/* Amenities */}
            <div className={`${styles.formSection} ${styles.sectionDivider}`}>
                <label>
                    Équipements <span className={styles.helperText}>{formData.amenities?.length ?? 0} sélectionné(s)</span>
                </label>
                <div className={styles.amenitiesGrid}>
                    {amenities?.map((a) => (
                        <label key={a.idAmenity} className={styles.amenityOption}>
                            <input
                                type="checkbox"
                                checked={formData.amenities?.includes(a.idAmenity)}
                                onChange={() => toggleAmenity(a.idAmenity)}
                            />
                            <span>{a.icon} {a.displayName}</span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Price */}
            <div className={styles.formSection}>
                <label>
                    Prix (DH) <span className={styles.helperText}>par nuit</span>
                </label>
                <input
                    type="number"
                    name="price"
                    placeholder="ex. 150"
                    value={formData.price || ""}
                    onChange={handleTextChange}
                    className={errors.price ? styles.errorInput : ""}
                />
                {errors.price && (
                    <span className={styles.errorText}>{errors.price}</span>
                )}
            </div>
        </>
    );
};

export default Informations;
