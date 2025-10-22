import { useState } from "react";

export default function GetInputVal() {
    const [name,setName]= useState("");

    return (
        <div>
            <input type="text" onChange={(e)=>{setName(e.target.value)}} name="username" id="username" className="username" value={name}/>
            <h1>{name}</h1>
            <button onClick={()=>{setName("")}}>Clear this</button>
        </div>
    );
}