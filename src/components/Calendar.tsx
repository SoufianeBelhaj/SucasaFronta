import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, Dot } from "lucide-react";
import styles from "./styles/calendar.module.css";
import { capitalize } from "../utils/capitalize";

type Props = {
    bookingsCount: Record<string, number>;
    initialMonth: number;
    initialYear: number;
    onDaySelect?: (date: Date) => void;
    selectedDate: Date | null;
    minYear?: number;
    maxYear?: number;
};

type MonthRef = {
    year: number;
    month: number;
};

const weekDays = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
const months = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
];

export default function Calendar({
    bookingsCount,
    initialMonth,
    initialYear,
    onDaySelect,
    selectedDate,
}: Props) {
    const [calendarIndex, setCalendarIndex] = useState(12);
    const [scrollDirection, setScrollDirection] =
        useState<"up" | "down" | "center">("center");

    const containerRef = useRef<HTMLDivElement | null>(null);

    /** Build months around the initial month (±12 months) */
    const current: MonthRef = { year: initialYear, month: initialMonth };
    let monthsToRender: MonthRef[] = [current];

    for (let i = 1; i <= 12; i++) {
        monthsToRender = [
            {
                year: current.month - i < 0 ? current.year - 1 : current.year,
                month:
                    current.month - i < 0
                        ? current.month - i + 12
                        : current.month - i,
            },
            ...monthsToRender,
            {
                year: current.month + i >= 12 ? current.year + 1 : current.year,
                month: (current.month + i) % 12,
            },
        ];
    }

    const renderMonth = ({ year, month }: MonthRef) => {
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startWeekday = firstDay.getDay() || 7; // Monday = 1

        return (
            <div className={styles.monthBlock} key={`${year}-${month}`}>
                <h4 className={styles.monthTitle}>
                    {months[month]} {year}
                </h4>

                <div className={styles.calendar}>
                    {/* Empty cells before first day */}
                    {Array.from({ length: startWeekday - 1 }).map((_, i) => (
                        <div
                            key={`empty-${i}`}
                            className={`${styles.calendarCell} ${styles.empty}`}
                        />
                    ))}

                    {/* Days */}
                    {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(
                        (day) => {
                            const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                            const count = bookingsCount[dateKey] || 0;

                            const isSelected =
                                selectedDate &&
                                selectedDate.getDate() === day &&
                                selectedDate.getMonth() === month &&
                                selectedDate.getFullYear() === year;

                            return (
                                <div
                                    key={day}
                                    className={[
                                        styles.calendarCell,
                                        isSelected && styles.selected,
                                    ]
                                        .filter(Boolean)
                                        .join(" ")}
                                    onClick={() =>
                                        onDaySelect?.(new Date(year, month, day))
                                    }
                                >
                                    <span className={styles.day}>{day}</span>

                                    {count > 0 && (
                                        <span className={styles.badge}>
                                            {count} rés.
                                        </span>
                                    )}
                                </div>
                            );
                        }
                    )}
                </div>
            </div>
        );
    };

    /** Scroll to center month on mount */
    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const center =
            (el.scrollHeight / monthsToRender.length) *
            Math.floor(monthsToRender.length / 2);

        el.scrollTo({ top: center, behavior: "smooth" });

        const handleScroll = () => {
            if (el.scrollTop > center) setScrollDirection("up");
            else if (Math.floor(el.scrollTop) === Math.floor(center))
                setScrollDirection("center");
            else setScrollDirection("down");
        };

        el.addEventListener("scroll", handleScroll);
        return () => el.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToCenter = (index?: number) => {
        const el = containerRef.current;
        if (!el) return;

        const center = index !== undefined ?
            (el.scrollHeight / monthsToRender.length) * index :
            (el.scrollHeight / monthsToRender.length) * Math.floor(monthsToRender.length / 2);

        el.scrollTo({ top: center, behavior: "smooth" });
    };

    return (
        <div className={styles.calendarWrapper}>
            {/* Header */}
            <div className={styles.calendarHeader}>
                <div className={styles.calendarSelectors}>
                    <select
                        value={calendarIndex}
                        onChange={(e) => {
                            const index = parseInt(e.target.value);
                            scrollToCenter(index);
                            setCalendarIndex(index);
                        }}
                    >
                        {monthsToRender.map((m, index) => (
                            <option value={index} key={`${m.year}-${m.month}`}>
                                {capitalize(new Date(m.year, m.month).toLocaleDateString("fr-FR", {
                                    month: "long",
                                    year: "numeric",
                                }))}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Weekdays */}
            <div className={`${styles.calendar} ${styles.calendarWeekdays}`}>
                {weekDays.map((d) => (
                    <div key={d} className={styles.weekday}>
                        {d}
                    </div>
                ))}
            </div>

            {/* Scrollable months */}
            <div className={styles.calendarScroll} ref={containerRef}>
                {monthsToRender.map(renderMonth)}
            </div>

            {/* Floating scroll-to-center button */}
            {scrollDirection !== "center" && (
                <button
                    className={styles.scrollButton}
                    onClick={() => scrollToCenter()}
                >
                    {scrollDirection === "down" ? (
                        <ChevronDown />
                    ) : scrollDirection === "up" ? (
                        <ChevronUp />
                    ) : (
                        <Dot />
                    )}
                </button>
            )}
        </div>
    );
}
