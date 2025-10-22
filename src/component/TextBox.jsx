import DisplayText from './DisplayText'
export default function TextBox(){

    function showText(data) {
        alert("Hello World: "+ data); // Display data along with the alert message
    }

    return(
        <div>
            <DisplayText showText={showText} num="1"/>
            <DisplayText showText={showText} num="2"/>
            <DisplayText showText={showText} num="3"/>
            <DisplayText showText={showText} num="4"/>
            <DisplayText showText={showText} num="5"/>
            <DisplayText showText={showText} num="6"/>
        </div>
    )
}