// Code for before react 19 
// import { forwardRef, useRef } from "react"

// const InputRef = (props,ref)=>{

//     return(
//         <input type="text" ref={ref}/>
//     )
// }
// export default forwardRef(InputRef);

// code for react 19
const InputRef = (props)=>{

    return(
        <input type="text" ref={props.ref}/>
    )
}
export default InputRef;