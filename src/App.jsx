import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";
import Services from "./pages/Services";

import WebDevelopment from "./Pages/Services/WebDevelopment";
import AppDevelopment from "./Pages/Services/AppDevelopment";
import UIUXDesign from "./pages/Services/UIUXDesign";

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<Profile />} />

        {/* Nested Routing */}
        <Route path="/services" element={<Services />}>
          <Route path="web-development" element={<WebDevelopment />} />
          <Route path="app-development" element={<AppDevelopment />} />
          <Route path="ui-ux-design" element={<UIUXDesign />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
