import React from "react";
import menuData from "../Cards/carddata.jsx";
import "./fullmenu.css";

const FullMenu = () => {
  return (
    <div className="fullmenu-section">
      <h1 className="fullmenu-title">Our Full Menu</h1>
      <p className="fullmenu-subtitle">
        Explore our delicious range of egg-based dishes
      </p>

      <div className="fullmenu-grid">
        {menuData.map((item) => (
          <div key={item.id} className="fullmenu-card">
            <img src={item.image} alt={item.name} className="fullmenu-img" />
            <h2 className="fullmenu-name">{item.name}</h2>
            <p className="fullmenu-price">{item.price}</p>
            <button className="order-btn">Order Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FullMenu;
