import { useEffect, useRef, useState } from "react";
import { Calendar } from "lucide-react";
import styles from "./styles/datePicker.module.css";

export interface DateRange {
    start: string | null | undefined;
    end: string | null | undefined;
}

interface DatePickerProps {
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
}: DatePickerProps) {
    const { start, end } = value;
    const currentDate = new Date();
    const [currentMonth, setCurrentMonth] = useState(new Date());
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

        const clickedDate = new Date(dateStr);
        if (clickedDate > startDate) {
            onChange({ start, end: dateStr });
            if (autoCloseOnSelect && collapsible) setOpen(false);
        } else if (clickedDate.toDateString() === startDate.toDateString()) {
            onChange({ start: null, end: null });
        } else {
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

        const format = (d: number) =>
            `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

        return (
            <div className={styles.monthContainer} key={month}>
                <div className={styles.monthHeader}>
                    {dateObj.toLocaleString("fr-FR", { month: "long", year: "numeric" })}
                </div>

                <div className={styles.calendarGrid}>
                    {["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"].map((d) => (
                        <div key={d} className={styles.dayLabel}>{d}</div>
                    ))}

                    {days.map((d, i) => {
                        if (d === null) return <div key={`empty-${i}`} />;

                        const dayDate = new Date(year, month, d, 1);
                        const dateStr = format(d);

                        const isStart = startDate?.toDateString() === dayDate.toDateString();
                        const isEnd = endDate?.toDateString() === dayDate.toDateString();
                        const isPast = dayDate < new Date(currentDate.setHours(0, 0, 0, 0));
                        const inRange = isInRange(dayDate);

                        const isExcluded = excludeDates?.some(range => {
                            if (!range.start || !range.end) return false;
                            const s = new Date(range.start);
                            const e = new Date(range.end);
                            return dayDate >= s && dayDate <= e;
                        });

                        const classes = [
                            styles.dayCell,
                            isStart && styles.start,
                            isEnd && styles.end,
                            inRange && styles.range,
                            (isPast || isExcluded) && styles.disabled
                        ].filter(Boolean).join(" ");

                        return (
                            <div
                                key={dateStr}
                                className={classes}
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
    const collapsedLabel = start && end ? `${start}  —  ${end}` : start ? `${start}  —  ...` : placeholder;

    return (
        <div className={styles.datepickerWrapper} ref={wrapperRef}>
            {collapsible && (
                <div className={styles.datepickerField} onClick={() => setOpen(!open)}>
                    <span className={styles.icon}><Calendar size={20} strokeWidth={1.5} /></span>
                    {collapsedLabel}
                </div>
            )}

            {open && (
                <div className={collapsible ? styles.datepickerPopup : ""}>
                    <div className={styles.twoMonthPicker}>
                        <div className={styles.navBar}>
                            <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}>←</button>
                            <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}>→</button>
                        </div>

                        <div className={styles.monthsWrapper}>
                            {generateCalendar(currentMonth)}
                            {generateCalendar(nextMonth)}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
