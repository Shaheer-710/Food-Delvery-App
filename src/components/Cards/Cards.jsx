import React from "react";
import menuData from "./carddata.jsx";
import "./cards.css";
import { useNavigate } from "react-router-dom";

const Cards = () => {

    const navigate = useNavigate();

  const newr = () => {
navigate("/orddernow");
  }

  return (
    <div className="menu-section">
      <div className="menu-grid">
        {menuData.map((item) => (
          <div key={item.id} className="menu-card">
            <img src={item.image} alt={item.name} className="menu-img" />
            <p className="menu-price">{item.price}</p>
            <h2 className="menu-name">{item.name}</h2>
            <button onClick={newr} className="order-btn">Order Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cards;