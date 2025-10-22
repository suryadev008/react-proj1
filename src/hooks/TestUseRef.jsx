import { useRef } from "react"

export default function TestUseRef() {
    const inputRef = useRef(null);
    const h1ref = useRef(null);


    function inputFoucs() {
        console.log("hello")
        inputRef.current.focus();
    }

    function toggleBtn() {
        console.log("toggleBtn")
        inputRef.current.style.display;
        if (inputRef.current.style.display != "none") {
            inputRef.current.style.display = "none";
        } else {
            inputRef.current.style.display = "inline"
        }
    }
  const h1Update = () => {
    if (h1ref.current) {
      h1ref.current.style.color =
        h1ref.current.style.color !== "red" ? "red" : "black";
      console.log("h1Update color:", h1ref.current.style.color);
    }
  };


    return (
        <div>
            <input ref={inputRef} type="text" name="Username" />
            <button onClick={inputFoucs}>Focus me</button>
            <button onClick={toggleBtn}>Toggle</button>
            <h1 ref={h1ref}>Hello WOrld</h1>
            <button onClick={h1Update}>Change color</button>
        </div>
    )
}