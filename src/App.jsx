import React from 'react'
import Home from './Home.jsx'
import "./index.css";
import { Route, Routes } from 'react-router-dom';
import FullMenu from './components/FullMenu/FullMenu.jsx';
import OrderNow from './components/Order/Ordernow.jsx';
import Reservation from './components/Maereservaton/reservaton.jsx';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fullmenu" element={<FullMenu />} />
        <Route path="/orddernow" element={<OrderNow />} />
        <Route path="/reservat" element={<Reservation />} />


      </Routes>
    </div>
  )
}

export default App;