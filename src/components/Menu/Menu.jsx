import React from 'react'
import Cards from '../Cards/Cards'
import './Menu.css'

const Menu = () => {
  return (
    <div className="menu-container">
      <h1 className="menu-title">Menu</h1>
      <h2 className="menu-subtitle">
        Taste the versatility and deliciousness of eggs in all their forms
      </h2>
      <div className="menu-cards">
        <Cards />
      </div>
    </div>
  )
}

export default Menu
