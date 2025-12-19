import { useEffect, useRef, useState } from "react";
import "./datePicker.css";

export interface DateRange {
    start: string | null | undefined;
    end: string | null | undefined;
}

interface DatePrickerProps {
    value: DateRange;
    onChange: (value: DateRange) => void;
    excludeDates?: DateRange[] | undefined;
    collapsible?: boolean;
    autoCloseOnSelect?: boolean;
    placeholder?: string;
}

export default function DatePicker({
    value,
    onChange,
    excludeDates,
    collapsible = false,
    autoCloseOnSelect = true,
    placeholder = "Date d'arrivée  —  Date de départ"
}: DatePrickerProps) {
    const { start, end } = value;
    const currentDate = new Date();
    const [currentMonth, setCurrentMonth] = useState(currentDate);
    const [hoverDate, setHoverDate] = useState<Date | null>(null);

    const [open, setOpen] = useState(!collapsible);

    const wrapperRef = useRef<HTMLDivElement>(null);

    const startDate = start ? new Date(start) : null;
    const endDate = end ? new Date(end) : null;

    useEffect(() => {
        if (!collapsible) return;

        function handleClickOutside(e: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [collapsible]);

    function daysInMonth(year: number, month: number) {
        return new Date(year, month + 1, 0).getDate();
    }

    function handleDayClick(dateStr: string) {
        if (!startDate || (startDate && endDate)) {
            onChange({ start: dateStr, end: "" });
            return;
        }

        if (new Date(dateStr) > startDate) {
            onChange({ start, end: dateStr });
        } else if (new Date(dateStr).toDateString() === startDate.toDateString()) {
            onChange({ start: null, end: null })
        }
        else {
            onChange({ start: dateStr, end: "" });
        }
    }

    function isInRange(date: Date) {
        if (!startDate) return false;

        if (startDate && !endDate && hoverDate) {
            return date > startDate && date <= hoverDate;
        }

        if (startDate && endDate) {
            return date > startDate && date < endDate;
        }

        return false;
    }

    function generateCalendar(dateObj: Date) {
        const year = dateObj.getFullYear();
        const month = dateObj.getMonth();

        const firstDay = new Date(year, month, 1).getDay();
        const totalDays = daysInMonth(year, month);

        const days = [];
        for (let i = 0; i < firstDay; i++) days.push(null);
        for (let d = 1; d <= totalDays; d++) days.push(d);

        function format(d: number) {
            return `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
        }

        return (
            <div className="month-container" key={month}>
                {/* Month header */}
                <div className="month-header">
                    <span>
                        {dateObj.toLocaleString("default", { month: "long" })} {year}
                    </span>
                </div>

                {/* Weekday labels */}
                <div className="calendar-grid">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                        <div key={d} className="day-label">{d}</div>
                    ))}

                    {/* Days */}
                    {days.map((d, i) => {
                        if (d === null) return <div key={i} />;

                        const dayDate = new Date(year, month, d, 1);
                        const dateStr = format(d);

                        const isStart = startDate && dayDate.toDateString() === startDate.toDateString();
                        const isEnd = endDate && dayDate.toDateString() === endDate.toDateString();
                        const isPast = dayDate < currentDate || (startDate && dayDate < startDate);
                        const inRange = isInRange(dayDate);
                        const isExcluded = !excludeDates ? false : excludeDates.some(date => date.start && date.end &&
                            (
                                (dayDate >= new Date(date.start)) && (dayDate <= new Date(date.end)) ||
                                (startDate && (startDate <= new Date(date.start)) && (dayDate >= new Date(date.end)))
                            )
                        )

                        return (
                            <div
                                key={i}
                                className={[
                                    "day-cell",
                                    isStart ? "start" : "",
                                    isEnd ? "end" : "",
                                    inRange ? "range" : "",
                                    isPast ? "disabled" : "",
                                    isExcluded ? "disabled" : "",
                                ].join(" ")}
                                onClick={() => handleDayClick(dateStr)}
                                onMouseEnter={() => setHoverDate(dayDate)}
                                onMouseLeave={() => setHoverDate(null)}
                            >
                                {d}
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    }

    const nextMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);


    const collapsedLabel =
        start && end
            ? `${start}  —  ${end}`
            : start
                ? `${start}  —  ...`
                : placeholder;

    return (
        <div className="datepicker-wrapper" ref={wrapperRef}>
            {collapsible && (
                <div className="datepicker-field" onClick={() => setOpen(!open)}>
                    {collapsedLabel}
                </div>
            )}

            {collapsible && open && (
                <div className="datepicker-popup">
                    <div className="two-month-picker">
                        <div className="nav-bar">
                            <button onClick={() =>
                                setCurrentMonth(
                                    new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1)
                                )
                            }>
                                ←
                            </button>

                            <button onClick={() =>
                                setCurrentMonth(
                                    new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1)
                                )
                            }>
                                →
                            </button>
                        </div>

                        <div className="months-wrapper">
                            {generateCalendar(currentMonth)}
                            {generateCalendar(nextMonth)}
                        </div>
                    </div>
                </div>
            )}

            {!collapsible && (
                <div className="two-month-picker">
                    <div className="nav-bar">
                        <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}>
                            ←
                        </button>

                        <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}>
                            →
                        </button>
                    </div>

                    <div className="months-wrapper">
                        {generateCalendar(currentMonth)}
                        {generateCalendar(nextMonth)}
                    </div>
                </div>
            )}
        </div>
    );
}
