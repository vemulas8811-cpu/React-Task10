import React from "react";
import { Link, Outlet } from "react-router-dom";

function Services() {
  return (
    <div>
      <h1>Our Services</h1>

      <div className="sub-nav">
        <Link to="web-development">Web Development</Link>
        <Link to="app-development">App Development</Link>
        <Link to="ui-ux-design">UI/UX Design</Link>
      </div>

      <Outlet />
    </div>
  );
}

export default Services;