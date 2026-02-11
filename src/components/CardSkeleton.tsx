import styles from "./styles/cardSkeleton.module.css";

function CardSkeleton() {
    return (
        <div className={`${styles.card} ${styles.skeleton}`}>
            <div className={styles.skeletonImg} />
            <div className={styles.cardContent}>
                <div className={`${styles.skeletonLine} ${styles.title}`} />
                <div className={styles.skeletonLine} />
                <div className={`${styles.skeletonLine} ${styles.short}`} />
                <div className={styles.skeletonButton} />
            </div>
        </div>
    );
}

export default CardSkeleton;
