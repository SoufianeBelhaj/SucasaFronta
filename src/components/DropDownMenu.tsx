import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import styles from "./styles/dropdownMenu.module.css";

export interface DropDownItem {
    id: number;
    content?: string;
    icon?: ReactNode;
    link?: string;
    action?: () => void;
    isSeparator?: boolean;
    isImportant?: boolean;
}

interface PropsType {
    title: string;
    items: DropDownItem[];
}

export function DropDownMenu({ title, items }: PropsType) {
    const [open, setOpen] = useState<boolean>(false);
    const menuRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className={styles.userMenu} ref={menuRef}>
            <button className={styles.userButton} onClick={() => setOpen(!open)}>
                {title}
            </button>

            {open && (
                <div className={styles.userDropdown}>
                    {items.map((item) => {
                        const itemClasses = `${styles.menuItem} ${item.isImportant ? styles.important : ""}`;

                        if (item.isSeparator)
                            return <div key={item.id} className={styles.userSeparator} />;

                        if (item.link)
                            return (
                                <Link
                                    key={item.id}
                                    to={item.link}
                                    className={itemClasses}
                                    onClick={() => setOpen(false)}
                                >
                                    {item.icon && <span className={styles.dropdownIcon}>{item.icon}</span>}
                                    {item.content}
                                </Link>
                            );

                        if (item.action)
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        item.action?.();
                                        setOpen(false);
                                    }}
                                    className={itemClasses}
                                >
                                    {item.icon && <span className={styles.dropdownIcon}>{item.icon}</span>}
                                    {item.content}
                                </button>
                            );

                        return null;
                    })}
                </div>
            )}
        </div>
    );
}
