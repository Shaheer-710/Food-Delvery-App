import React from 'react'
import Navbar from './components/navbar/Navbar.jsx'
import ControlledCarousel from './components/carousel/Carousel.jsx'
import Aboutus from './components/Aboutus/Aboutus.jsx'
import "./index.css";
import Menu from './components/Menu/Menu.jsx';
import Reservation from './components/Maereservaton/reservaton.jsx';
import Footer from './components/FOOTER/footer.jsx';

const Home = () => {
  return (
    <div>
      <Navbar />
      <ControlledCarousel/>
      <Aboutus/>
      <Menu/>
      <Reservation/>
      <Footer/>
  
    </div>
  )
}

export default Home