import { useEffect, useRef, useState } from "react";
import "./bookingsCalendar.css";
import { AlignCenter, BookDashed, ChevronDown, ChevronUp, Dot } from "lucide-react";

type Props = {
    bookingsCount: Record<string, number>;
    initialMonth: number;
    initialYear: number;
    onDaySelect?: (date: Date) => void;
    selectedDate: Date | null;
    minYear?: number;
    maxYear?: number;
};
type MonthRef = { year: number; month: number };

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
];

export default function BookingsCalendar({
    bookingsCount,
    initialMonth,
    initialYear,
    onDaySelect,
    selectedDate,
    minYear = initialYear - 5,
    maxYear = initialYear + 5,
}: Props) {
    const [month, setMonth] = useState(initialMonth);
    const [year, setYear] = useState(initialYear);
    const [scrollDirection, setScrollDirection] = useState<"up" | "down" | "center">("center");
    const containerRef = useRef<HTMLDivElement | null>(null);
    const monthRef = useRef<HTMLDivElement | null>(null);
    const current = { year: initialYear, month: initialMonth }
    let monthsToRender = [current];

    let index = 1;
    while (index <= 12) {
        monthsToRender = [
            { year: current.month - index < 0 ? current.year - 1 : current.year, month: (current.month - index) < 0 ? current.month - index + 12 : current.month - index },
            ...monthsToRender,
            { year: current.month + index >= 12 ? current.year + 1 : current.year, month: (current.month + index) % 12 },
        ]
        index += 1;
    }

    const renderMonth = ({ year, month }: MonthRef) => {
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

        const daysInMonth = lastDay.getDate();
        const startWeekday = firstDay.getDay() || 7;

        const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

        return (
            <div className="month-block" key={`${year}-${month}`} ref={monthRef}>
                <h4 className="month-title">
                    {months[month]} {year}
                </h4>

                <div className="calendar">
                    {Array.from({ length: startWeekday - 1 }).map((_, i) => (
                        <div key={`empty-${i}`} className="calendar-cell empty" />
                    ))}

                    {days.map((day) => {
                        const dateKey = `${year}-${month + 1}-${day}`;
                        const count = bookingsCount[dateKey] || 0;

                        const isSelected =
                            selectedDate &&
                            selectedDate.getDate() === day &&
                            selectedDate.getMonth() === month &&
                            selectedDate.getFullYear() === year;

                        return (
                            <div
                                key={day}
                                className={`calendar-cell ${isSelected ? "selected" : ""}`}
                                onClick={() =>
                                    onDaySelect?.(new Date(year, month, day))
                                }
                            >
                                <span className="day">{day}</span>
                                {count > 0 && <span className="badge">{count} rés.</span>}
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    useEffect(() => {
        // Check if the ref is attached to a DOM node
        if (containerRef.current && monthRef.current) {
            containerRef.current.scrollTo({
                top: (containerRef.current.scrollHeight / monthsToRender.length) * 12,
                behavior: "smooth",
            });
        }

        const el = containerRef.current;
        if (!el) return;

        const handleScroll = () => {
            const isNearBottom =
                el.scrollTop >= (el.scrollHeight / monthsToRender.length) * Math.floor(monthsToRender.length / 2);

            const isCentered = Math.floor(el.scrollTop) === Math.floor((el.scrollHeight / monthsToRender.length) * Math.floor(monthsToRender.length / 2));

            if (isNearBottom) {
                setScrollDirection("up");
            } else if (isCentered) {
                setScrollDirection("center")
            }
            else {
                setScrollDirection("down");
            }
        };

        el.addEventListener("scroll", handleScroll);
        return () => el.removeEventListener("scroll", handleScroll);
    }, []);

    function handleButtonScroll(): void {
        if (containerRef.current) {
            containerRef.current.scrollTo({
                top: (containerRef.current.scrollHeight / monthsToRender.length) * 12,
                behavior: "smooth",
            });
        }
    }

    return (
        <div className="calendar-wrapper">
            {/* Header */}
            <div className="calendar-header">

                <div className="calendar-selectors">
                    <select
                    className="calendar-select"
                        value={`${year}-${month}`}
                        onChange={(e) => {
                            const [newYear, newMonth] = e.target.value.split("-").map(Number);
                            setYear(newYear);
                            setMonth(newMonth);
                        }}
                    >
                        {Array.from(
                            { length: maxYear - minYear + 1 },
                            (_, yIndex) => {
                                const y = minYear + yIndex;
                                return months.map((m, mIndex) => (
                                    <option
                                        key={`${y}-${mIndex}`}
                                        value={`${y}-${mIndex}`}
                                    >
                                        {m} {y}
                                    </option>
                                ));
                            }
                        ).flat()}
                    </select>
                </div>
            </div>

            {/* Weekdays */}
            <div className="calendar calendar-weekdays">
                {weekDays.map((day) => (
                    <div key={day} className="weekday">
                        {day}
                    </div>
                ))}
            </div>

            <div className="calendar-scroll" ref={containerRef}>
                {monthsToRender.map(renderMonth)}
            </div>
            {scrollDirection !== "center" && <button className="scroll-button" onClick={handleButtonScroll}>{
                scrollDirection === "down" ? <ChevronDown /> : scrollDirection === "up" ? <ChevronUp /> : <Dot />
            }</button>}
        </div>
    );
}