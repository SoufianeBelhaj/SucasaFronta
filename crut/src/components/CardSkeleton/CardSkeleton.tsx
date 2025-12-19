import "./cardSkeleton.css";

function CardSkeleton() {
    return (
        <div className="card skeleton">
            <div className="skeleton-img" />
            <div className="card-content">
                <div className="skeleton-line title" />
                <div className="skeleton-line" />
                <div className="skeleton-line short" />
                <div className="skeleton-button" />
            </div>
        </div>
    );
}

export default CardSkeleton;
