
import { useState } from 'react';
import InputForm from './InputForm'
import { useEffect } from 'react';


const ParentComp = () => {
    const [submit, setSubmit] = useState(false);

    const handleForm = async (e) => {
         e.preventDefault();
        setSubmit(true);
         await new Promise((res) => setTimeout(res, 3000));
        console, log("Submit")
        setSubmit(false)
    }

    useEffect(() => {
        console.log("submit", submit);
    },[])
    return (
        <div>
            <InputForm submit={submit} handleForm={handleForm} />
        </div>
    )
}
export default ParentComp;
