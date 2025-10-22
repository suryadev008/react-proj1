import { useState } from "react";

export default function SkillsCheck() {
    const [skils, setSkils] = useState([]);

    const addSkills = (e) => {
        const value = e.target.value;
        console.log(value); 
        if (e.target.checked) {
            setSkils([...skils, value]);
        }
        console.log(skils); 
    }
    return (
        <div>
            <input type="checkbox" onChange={(e)=>{addSkills(e)}} name="skills" id="PHP" value="PHP" />
            <label htmlFor="PHP">PHP</label>
            
            <input type="checkbox" onChange={(e)=>{addSkills(e)}} name="skills" id="Java" value="Java" />
            <label htmlFor="Java">Java</label>

            <input type="checkbox" onChange={(e)=>{addSkills(e)}} name="skills" id="React" value="React" />
            <label htmlFor="React">React</label>
        <h1>{skils}</h1>
        </div>
    );
}
