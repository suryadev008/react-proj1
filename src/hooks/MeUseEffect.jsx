import { useEffect, useState } from "react";

function MeUseEffect() {
    const [cnt, setCnt] = useState(0);
    const [name, setName] = useState(0);

     function counterInc() {
            console.log("Hello");
        }
    useEffect(() => {
       counterInc();
    },[name])

    // call every time 
useEffect({
})

// call once only
useEffect({
},[])


// call on single or multiple states
useEffect({
},[states1,states2])

// call on single or multiple prompts
useEffect({
},[promp1,promp2])

    return (
        <div>
            <p>Count: {cnt}</p>
            <p>Name: {name}</p>
            <button onClick={() => { setCnt(cnt + 1) }}>Increass </button>
            <button onClick={() => { setName(name+1) }}>Increass </button>
        </div>
    )
}
export default MeUseEffect;