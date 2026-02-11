import React, { useState, useRef } from "react";
import styles from "./styles/imageCarousel.module.css";

interface ImageCarouselProps {
  images: string[]; // array of image URLs
  className?: string;
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({ images, className }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const goToPrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;

    const diff = touchStartX.current - (e.changedTouches[0]?.clientX ?? 0);
    if (diff > 50) setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    if (diff < -50) setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));

    touchStartX.current = null;
  };

  if (!images || images.length === 0) {
    return <div className={styles.emptyCarousel}>No images available</div>;
  }

  return (
    <div
      className={`${styles.carousel} ${className || ""}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Image Track */}
      <div
        className={styles.carouselTrack}
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((url, i) => (
          <img
            key={i}
            src={url}
            className={styles.carouselImage}
            alt={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Navigation Buttons */}
      <button className={`${styles.carouselBtn} ${styles.prev}`} onClick={goToPrev}>
        ‹
      </button>
      <button className={`${styles.carouselBtn} ${styles.next}`} onClick={goToNext}>
        ›
      </button>

      {/* Dots */}
      <div className={styles.carouselDots}>
        {images.map((_, i) => (
          <div
            key={i}
            className={`${styles.dot} ${i === currentIndex ? styles.active : ""}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setCurrentIndex(i);
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;
