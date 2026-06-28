import "../styles/Header.css";

import {
    getCurrentTime,
    getCurrentDate
} from "../utils/roomUtils";
import { useState, useEffect } from "react";
function Header({ room }) {
     const [time, setTime] = useState(getCurrentTime());

    useEffect(() => {

        const timer = setInterval(() => {

            setTime(getCurrentTime());

        }, 1000);

        return () => clearInterval(timer);

    }, []);

    return (

        <div className="header">

            <div className="header-left">

                <h2>{room.name}</h2>

                <p>
                    Floor {room.floor} • {room.seats} seats
                </p>

            </div>

            <div className="header-right">

                <h1>{getCurrentTime()}</h1>

                <p>{getCurrentDate()}</p>

            </div>

        </div>

    );

}

export default Header;