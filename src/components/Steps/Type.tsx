import styles from "./styles/type.module.css";

interface PropertyType {
    id: number;
    value: string;
}

interface PropsType {
    types: PropertyType[];
    selectedType: number;
    onTypeSelect: (id: number) => void;
}

const Type = ({ types, selectedType, onTypeSelect }: PropsType) => {

    return (
        <>
            <h3>
                Quel type de bien immobilier proposez-vous ?
            </h3>
            <div className={styles.grid}>
                {types?.map((type) => (
                    <label key={type.id} className={styles.option}>
                        <input
                            type="checkbox"
                            checked={selectedType === type.id}
                            onChange={() => onTypeSelect(type.id)}
                        />
                        <span>{type.value}</span>
                    </label>
                ))}
            </div>
        </>
    );
};

export default Type;
