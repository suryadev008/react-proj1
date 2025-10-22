// const { useEffect, useState } = require("react")
import { useEffect,useState } from "react";
import styles from "../assets/css/Title.module.css"; 

function Title(){
    
    const [title,setTitle]=useState("Hello World");
    useEffect(()=>{
        setTitle("New Title")
    },[]);
    return(<h1 className={styles.title}>{title}</h1>)
}

export default Title;