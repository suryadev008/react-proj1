import { useEffect } from "react";

const InputForm = (submit, handleForm) => {
    return (
        <div>
            <form action={handleForm}>
                <input type="text" />
                <br />
                <br />
                <input type="text" />
                <br />
                <br />
                <button type="submit">{submit==true ? 'Submitting...' : 'Submit'}</button>
            </form>

        </div>
    )
}
export default InputForm;