import { useEffect, useRef, useState } from "react";
import { UserRound } from "lucide-react";

import styles from "./styles/roomsSelector.module.css"

export interface Room {
    guests: number
};

interface PropsType {
    rooms: Room[];
    addRoom: () => void;
    removeRoom: (index: number) => void;
    updateGuests: (index: number, delta: number) => void;
}

const RoomsSelector = ({ rooms, addRoom, removeRoom, updateGuests }: PropsType) => {

    const [openRooms, setOpenRooms] = useState<boolean>(false);
    const roomsRef = useRef<HTMLDivElement | null>(null);
    const totalGuests = rooms.reduce((sum, r) => sum + r.guests, 0);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (roomsRef.current && !roomsRef.current.contains(event.target as Node)) {
                setOpenRooms(false);
            }
        };

        if (openRooms)
            document.addEventListener("mousedown", handleClickOutside);

        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [openRooms]);

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpenRooms(false);
        };
        document.addEventListener("keydown", handleEsc);
        return () => document.removeEventListener("keydown", handleEsc);
    }, []);

    return (<div className={styles["rooms-container"]} ref={roomsRef}>
        <button
            className={styles["rooms-trigger"]}
            onClick={() => setOpenRooms((o) => !o)}
        >
            <span className={styles["icon"]}>
                <UserRound strokeWidth={1.5} />
            </span>
            {rooms.length} room{rooms.length > 1 && "s"} · {totalGuests} guest
            {totalGuests > 1 && "s"}
        </button>

        {openRooms && (
            <div className={styles["rooms-dropdown"]}>
                {rooms.map((room, index) => (
                    <div key={index} className={styles["room-row"]}>
                        <span>Room {index + 1}</span>
                        <div className={styles["guest-controls"]}>
                            <button onClick={() => updateGuests(index, -1)}>-</button>
                            <span>{room.guests}</span>
                            <button onClick={() => updateGuests(index, 1)}>+</button>
                        </div>
                        {rooms.length > 1 && (
                            <button
                                className={styles["remove-room"]}
                                onClick={() => removeRoom(index)}
                            >
                                ✕
                            </button>
                        )}
                    </div>
                ))}
                <button className={styles["add-room"]} onClick={addRoom}>
                    + Add room
                </button>
            </div>
        )}
    </div>);
}

export default RoomsSelector;
