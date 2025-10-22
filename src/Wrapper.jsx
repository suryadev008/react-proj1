
export default function Wrapper({children, border='2px solid blue'}) {

    return (
        <div style={{border: border, padding: '10px', margin: '10px'}}>
           {children}
        </div>
    );

}