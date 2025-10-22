
   const juice = (name) => {
        alert("Hello", name);
    }


export default function ButtonFuncCall() {

    function fruit(name) {
        alert(name);
    }

    const juice = (name) => {
        alert(name);
    }

    return (
        <div>
            <h1>This is Button Function Call</h1>
            <button onClick={() => juice("Pianapple")}>Button 1</button>
            <button onClick={() => juice("Pianapple")}>Button 1</button>
            <button onClick={() => fruit("Apple")}>Button 2</button>
        </div>
    );

}