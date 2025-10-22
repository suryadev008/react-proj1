import React, { useEffect, useState } from "react";
export default function WatchDesign({ colorName }) {

    const [time, setTime] = useState(0);
    useEffect(() => {
        const updateTime = () => {
            setTime(new Date().toLocaleTimeString());
        };
        updateTime();
        const intervelID = setInterval(updateTime, 1000);
        return () => clearInterval(intervelID);
    }, [])
    return (
        <div style={{
            marginTop: "20px",
            borderRadius: "10px",
            border: "5px solid black",
            width: "500px",
            height: "100px",
            textAlign: "center"
        }}>
            <h2 style={{ color: colorName }}>{time}</h2>
        </div >
    );
}

// src\watch-component\Watch-Design.jsx