import React, { useState } from "react";
import WatchDesign from "./Watch-Design";

export default function ColorSelection() {
    const [color, setColor] = useState("");
    return (<div>
        <select name="colors" onChange={(e) => { setColor(e.target.value) }} id="colors" value={color}>
            <option value="" >Select color</option>
            <option value="red">Red</option>
            <option value="green" >Green</option>
            <option value="blue" >Blue</option>
            <option value="yellow">Yellow</option>
        </select>
        {color && <h3 style={{ color: color }}>This is {color} color</h3>}
        < WatchDesign colorName={color} />
    </div>
    );
}