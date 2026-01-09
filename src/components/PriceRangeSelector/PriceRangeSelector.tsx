import { createElement, useCallback, useMemo, useState } from "react";
import { BarChart, Bar, ResponsiveContainer, Cell } from "recharts";
import MultiRangeSlider from "../MultiRangeSlider/MultiRangeSlider";
import styles from "./priceRangeSelector.module.css";

export interface PriceRange {
    min: number;
    max: number;
}

interface PropsType {
    prices: number[];
    selectedMin?: number | undefined;
    selectedMax?: number | undefined;
    onRangeChange: (range: PriceRange) => void;
}

export default function PriceRangeSelector({ prices, selectedMin, selectedMax, onRangeChange }: PropsType) {
    const minPrice: number = prices.length > 0 ? Math.min(...prices) : 0;
    const maxPrice: number = prices.length > 0 ? Math.max(...prices) : 100;

    const [currentMin, setCurrentMin] = useState(selectedMin ?? minPrice);
    const [currentMax, setCurrentMax] = useState(selectedMax ?? maxPrice);


    const histogramData = useMemo(() => {
        const ranges: PriceRange[] = [];
        const binCount: number = 40;
        const binSize: number = Math.max(1, Math.floor((maxPrice - minPrice) / binCount));

        for (let i = 0; minPrice + (i * binSize) < maxPrice; i++) {
            ranges.push({
                min: minPrice + (i * binSize),
                max: minPrice + ((i + 1) * binSize),
            });
        }

        if (ranges.length > 0) {
            const last = ranges[ranges.length - 1];
            if (last) {
                last.max = maxPrice + 1;
                ranges[ranges.length - 1] = last;
            }
        }

        return ranges.map((range, index) => {
            const count = prices.filter((price) => {
                return price >= range.min && price < range.max;
            }).length;

            return {
                count: count,
                min: range.min,
                max: range.max,
                index: index
            };
        });
    }, [prices, minPrice, maxPrice]);

    const priceToIndex = useCallback(
        (price: number) =>
            histogramData.findIndex(
                (bin) => price >= bin.min && price < bin.max
            ),
        [histogramData]
    );

    const isBarSelected = (index: number) => {
        if (minIndex === -1) return false;
        if (maxIndex === -1) return index === minIndex;
        return index >= minIndex && index <= maxIndex;
    };

    const minIndex = priceToIndex(currentMin);
    const maxIndex = priceToIndex(currentMax);
    const isSelected = minIndex !== -1 && maxIndex !== -1;

    const handleSliderChange = ({ min, max }: { min: number, max: number }) => {
        setCurrentMin(min);
        setCurrentMax(max);
        onRangeChange({ min, max });
    };

    return (
        <div className={styles.filterPanel}>
            <div className={styles.chartContainer}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={histogramData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                        <Bar
                            dataKey="count"
                            radius={[0, 0, 0, 0]}
                            style={{ cursor: 'pointer' }}
                        >
                            {histogramData.map((_entry, index) => {
                                const isInSelection = isBarSelected(index);
                                const isMin = index === minIndex;
                                const isMax = index === maxIndex;

                                let fill = '#3b82f6';
                                fill = isSelected && (isMin || isMax) ? '#1d4ed8' : '#2563eb';

                                return createElement(Cell, {
                                    key: 'cell-' + index,
                                    fill: fill,
                                    opacity: minIndex !== -1 && !isInSelection ? 0.3 : 1
                                });
                            })}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>

                <MultiRangeSlider
                    min={minPrice}
                    max={maxPrice}
                    selectedMin={currentMin}
                    selectedMax={currentMax}
                    onChange={handleSliderChange}
                />
            </div>
        </div>
    );
}