import { useState } from 'react';

export default function StateEx() {
    const [name, setName] = useState("Banana")
    return <div>
        <h2>This is State Example { name }</h2>
        <button onClick={() => setName("Mango")}>Change Fruit</button>
    </div>

}