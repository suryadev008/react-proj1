import { useState } from 'react';

export default function Counter() {
    const [counter, setCounter] = useState(0);

    function handleIncreassOnClick() {
        setCounter(counter + 1);
    }

      function handleDescreassOnClick() {
        if(counter>0){
            setCounter(counter - 1);
        }
    }

    return (
        <div>
            <h1>This is Counter</h1>
            <p>Count: {counter}</p>

            <button onClick={handleIncreassOnClick}>Increment</button>
            <button onClick={handleDescreassOnClick}>Descreass</button>
        </div>
    );
}