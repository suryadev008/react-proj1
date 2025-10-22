export default function DisplayText({showText,num}){

    return(
        <div>
            <h1 onClick={()=>{showText(num)}}>Display Name</h1>
        </div>

    )
}