import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./dropdownMenu.css";

export function DropDownMenu({ title, items }) {
    const [open, setOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(e: { target: any; }) {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="user-menu"ref={menuRef}>
            <button className="user-button" onClick={() => setOpen(!open)}>
                {title}
            </button>

            {open && (
                <div className="user-dropdown">
                    {
                        items.map((item) => {
                            return (
                                <>
                                    {item.link ? (
                                        <Link key={item.id} to={item.link}>{item.icon ? item.icon : null }{`${item.content}`}</Link>
                                    ) : item.action ? (
                                        <button key={item.id} onClick={item.action}>{item.icon ? item.icon : null }{item.content}</button>
                                    ) : item.isSeparator ? (
                                        <div className="user-separator" />
                                    ) : null
                                    }
                                </>
                            )
                        })
                    }
                </div>
            )}
        </div>
    );
}
