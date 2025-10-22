import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import ErrorPage from "./pages/404.jsx";
import Navbar from "./Navbar.jsx";

const App = () => {
  return (
    <>
    <Navbar />
    <div>
      <h2>Hello World</h2>
    </div>

      <Routes>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/*" element={<ErrorPage />} />


      </Routes>


    </>
  )
}

export default App