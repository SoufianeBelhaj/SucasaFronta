import React, { useState, useRef } from "react";
import styles from "./imageCarousel.module.css";
import type { ImageFile } from "../Steps/Images/Images";

interface ImageCarouselProps {
  images: ImageFile[];
  className?: string;
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({ images, className }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const goToPrev = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent link navigation if inside a card
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent link navigation if inside a card
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  // Touch handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0] ? e.touches[0].clientX : null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    if (!e.changedTouches[0]) return;

    const diff = touchStartX.current - e.changedTouches[0].clientX;

    if (diff > 50) setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1)); // swipe left
    if (diff < -50) setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1)); // swipe right

    touchStartX.current = null;
  };

  return (
    <div
      className={`${styles.carousel} ${className || ""}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slides wrapper */}
      <div
        className={styles.carouselTrack}
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images?.map((image, i) => (
          <img
            key={i}
            src={image.path}
            className={styles.carouselImage}
            alt={`Slide ${i}`}
          />
        ))}
      </div>

      {/* Buttons */}
      <button
        className={`${styles.carouselBtn} ${styles.prev}`}
        onClick={goToPrev}
      >
        ‹
      </button>
      <button
        className={`${styles.carouselBtn} ${styles.next}`}
        onClick={goToNext}
      >
        ›
      </button>

      {/* Dots */}
      <div className={styles.carouselDots}>
        {images?.map((_, i) => (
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