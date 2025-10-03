import React from "react";
import "./Navbar.css";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  
  const l11 = () => {
    navigate("/");
  }
  
  const l12 = () => {
    navigate("/fullmenu");
  }
  

  
  const l14 = () => {
    navigate("/orddernow"); 
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="logo">
          Eggcellent <span>Restaurant</span>
        </h1>
 
        <ul className="nav-links">
          <li onClick={l11}><a>Home</a></li>
          <li onClick={l12}><a>Menu</a></li>
          <li onClick={l14}><a>Order</a></li>
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;