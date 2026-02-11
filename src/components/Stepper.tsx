import styles from "./styles/stepper.module.css";

interface PropsType {
    steps: string[];
    currentStep: number;
}

export default function Stepper({ steps, currentStep }: PropsType) {
    return (
        <div className={styles.container}>
            {steps.map((step, index) => {
                const isActive = index === currentStep;
                const isCompleted = index < currentStep;

                return (
                    <div key={step} className={styles.stepWrapper}>
                        <div
                            className={`${styles.circle} ${isCompleted
                                    ? styles.completed
                                    : isActive
                                        ? styles.active
                                        : ""
                                }`}
                        >
                            {}
                        </div>

                        <span className={styles.label}>{step}</span>

                        {index !== steps.length - 1 && (
                            <div
                                className={`${styles.line} ${isCompleted ? styles.completedLine : ""
                                    }`}
                            />
                        )}
                    </div>
                );
            })}
        </div>
    );
}
