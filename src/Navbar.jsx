import React from "react";
import { Link } from "react-router";
export default function Navbar() {
  return <>
  <div>
    <div>Logo</div>
    <ul>
        <li>
            <Link to="/">Home</Link>
        </li>
        <li>
            <Link to="/about">About</Link>      
        </li>
    </ul>
  </div>
  </>;

}

