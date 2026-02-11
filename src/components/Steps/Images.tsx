import { useState, type ChangeEvent, type DragEvent } from "react";
import styles from "./styles/images.module.css";
import { Plus, UploadCloud } from "lucide-react";

type FormErrors = Partial<Record<keyof FormData | "images", string>>;

export interface ImageFile {
    id: string;
    path: string;
    preview?: string; // Add preview URL for display
}

interface PropsType {
    images: ImageFile[];
    removeImage: (id: string) => void;
    handleFileChange: (e: ChangeEvent<HTMLInputElement>) => void;
    errors: FormErrors;
}

const Images = ({
                    images,
                    removeImage,
                    handleFileChange,
                    errors,
                }: PropsType) => {
    const [isDragging, setIsDragging] = useState(false);

    function handleDragOver(e: DragEvent<HTMLDivElement>) {
        e.preventDefault();
        setIsDragging(true);
    }

    function handleDragLeave() {
        setIsDragging(false);
    }

    function handleDrop(e: DragEvent<HTMLDivElement>) {
        e.preventDefault();
        setIsDragging(false);

        const files = e.dataTransfer.files;
        if (!files || files.length === 0) return;

        const event = {
            target: { files },
        } as unknown as ChangeEvent<HTMLInputElement>;

        handleFileChange(event);
    }

    return (
        <>
            <h3 className={styles.title}>Ajouter des photos</h3>
            <p className={styles.subtitle}>
                Glissez-déposez vos images ou cliquez pour les ajouter
            </p>

            <div
                className={`${styles.dropZone} ${isDragging ? styles.dragActive : ""
                } ${errors.images ? styles.errorInput : ""}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <UploadCloud size={32} />
                <span>Glissez vos images ici</span>
                <span className={styles.orText}>ou</span>

                <label className={styles.addButton}>
                    <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFileChange}
                        hidden
                    />
                    <Plus size={16} />
                    Ajouter des photos
                </label>
            </div>

            {errors.images && (
                <span className={styles.errorText}>{errors.images}</span>
            )}

            {images.length > 0 && (
                <div className={styles.imagesGrid}>
                    {images.map((img) => (
                        <div key={img.id} className={styles.imageItem}>
                            <img
                                src={img.preview || img.path}
                                alt="Uploaded preview"
                            />

                            <button
                                type="button"
                                onClick={() => removeImage(img.id)}
                                className={styles.removeBtn}
                                aria-label="Remove image"
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
};

export default Images;