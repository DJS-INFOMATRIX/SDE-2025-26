import React from "react";
import { Link, Route, Routes } from "react-router-dom";
import About from "./About";
import Contact from "./Contact";


const App = () => {
  return (
    <>
      {/* <div>App</div> */}
      {/* <div className="">Browser router</div>
      <div className="">Routes>Route</div> */}
      {/* <Link to="/about">About</Link> */}
      
      <nav className="flex gap-4  justify-center items-center px-2 py-2 bg-amber-900 text-white">
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>
    </>
  );
};

export default App;
