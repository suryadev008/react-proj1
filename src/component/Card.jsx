import { useState } from "react";

function Card() {
    const [title, setTitle] = useState("Backend Dev");
    const [name, setName] = useState("Suraj");
    const [position, setPosition] = useState("CEO");
    const [bgClass, setBgClass] = useState("bg-default");
    const [bgTextClass, setBgTextClass] = useState("bg-default");

    function changeColor(color) {

        switch (color) {
            case 'Red':
                setBgClass("bg-red");
                setBgTextClass("text-white");
                break;
            case 'Yellow':
                setBgClass("bg-yellow");
                setBgTextClass("text-black");
                break;
            case 'Blue':
                setBgClass("bg-blue");
                setBgTextClass("text-white");
                break;
            default:
                setBgClass("bg-white");
                setBgTextClass("text-black");
        }
    }

    return (
        <div>
            <div className={`cardElm ${bgClass} ${bgTextClass}`}>
                <div className="titleElm">
                    <h1>{title}</h1>
                </div>
                <div className="bodyElm" style={{ color: 'red' }}>
                    <img src="https://cdn-icons-png.flaticon.com/512/3789/3789820.png" className="empImg" alt={title} />
                    <p>{name}</p>
                </div>
                <div className="footerElm">
                    <p>{position}</p>
                </div>
            </div>
            <button onClick={() => changeColor("Red")}>Red</button>
            <button onClick={() => changeColor("Yellow")}>Yellow</button>
            <button onClick={() => changeColor("Blue")}>Blue</button>
            <button onClick={() => changeColor("green")}>green</button>
        </div>
    )
}

export default Card;