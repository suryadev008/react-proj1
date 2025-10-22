import { useRef } from "react"
import InputRef from './InputRef'
const ParentComp = ()=>{

    const inputRef=useRef(null);

    function checkForm(){
        inputRef.current.value="1000";
        inputRef.current.focus();

    }
    return(
        <div>
            <InputRef ref={inputRef} />
            <button onClick={checkForm}>Check</button>
        </div>
    )
}

export default ParentComp;