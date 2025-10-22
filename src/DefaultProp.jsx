
export default function DefaultProp({user = "User"}) {

    return (
        <div>
            <h3>Hello {user}</h3>
        </div>
    );

}