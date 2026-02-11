import { useCallback, useEffect, useState, useRef } from "react";
import styles from "./styles/multiRangeSlider.module.css";

interface Range {
    min: number;
    max: number;
}

interface PropsType {
    min: number;
    max: number;
    selectedMin: number;
    selectedMax: number;
    onChange: (range: Range) => void
}

const MultiRangeSlider = ({ min, max, selectedMin, selectedMax, onChange }: PropsType) => {
    const minValRef = useRef(selectedMin);
    const maxValRef = useRef(selectedMax);
    const range = useRef<HTMLDivElement | null>(null);

    const getPercent = useCallback(
        (value: number) => Math.round(((value - min) / (max - min)) * 100),
        [min, max]
    );

    useEffect(() => {
        const minPercent = getPercent(selectedMin);
        const maxPercent = getPercent(maxValRef.current);

        if (range.current) {
            range.current.style.left = `${minPercent}%`;
            range.current.style.width = `${maxPercent - minPercent}%`;
        }
    }, [selectedMin, getPercent]);

    useEffect(() => {
        const minPercent = getPercent(minValRef.current);
        const maxPercent = getPercent(selectedMax);

        if (range.current) {
            range.current.style.width = `${maxPercent - minPercent}%`;
        }
    }, [selectedMax, getPercent]);

    // useEffect(() => {
    //     console.log("effect", { min: minVal, max: maxVal })
    //     onChange({ min: minVal, max: maxVal });
    // }, [minVal, maxVal, onChange]);

    return (
        <div className={styles.container}>
            <input
                type="range"
                min={min}
                max={max}
                value={selectedMin}
                onChange={(event) => {
                    const value = Math.min(Number(event.target.value), selectedMax - 1);
                    onChange({ min: value, max: selectedMax });
                    minValRef.current = value;
                }}
                className={`${styles.thumb} ${styles.thumbLeft}`}
                style={{ zIndex: selectedMin > max - 100 ? "5" : undefined }}
            />
            <input
                type="range"
                min={min}
                max={max}
                value={selectedMax}
                onChange={(event) => {
                    const value = Math.max(Number(event.target.value), selectedMin + 1);
                    onChange({ min: selectedMin, max: value });
                    maxValRef.current = value;
                }}
                className={`${styles.thumb} ${styles.thumbRight}`}
            />

            <div className={styles.slider}>
                <div className={styles.sliderTrack} />
                <div ref={range} className={styles.sliderRange} />
                <div className={styles.sliderLeftValue}>{selectedMin}</div>
                <div className={styles.sliderRightValue}>{selectedMax}</div>
            </div>
        </div>
    );
};

export default MultiRangeSlider;
