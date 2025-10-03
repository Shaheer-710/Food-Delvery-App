import { useState } from "react";
import Carousel from "react-bootstrap/Carousel";
import "./Carousel.css";
import { useNavigate } from "react-router-dom";

function ControlledCarousel() {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  const vew = () => {
    navigate("/fullmenu"); 
  };

  return (
    <Carousel activeIndex={index} onSelect={handleSelect} fade interval={3000}>
      <Carousel.Item>
        <img
          className="d-block w-100 carousel-img"
          src="/images/image1.jpg"
          alt="First slide"
        />
        <Carousel.Caption className="carousel-caption-custom">
          <h1 className="carousel-title">crack, cook, enjoy</h1>
          <p className="carousel-subtitle">
            Eggstraordinary flavors for any appetite
          </p>
          <button onClick={vew} className="carousel-btn">View Menu</button>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100 carousel-img"
          src="/images/image3.jpg"
          alt="Second slide"
        />
        <Carousel.Caption className="carousel-caption-custom">
          <h1 className="carousel-title">fresh, tasty, healthy</h1>
          <p className="carousel-subtitle">
            Made with love & the best ingredients
          </p>
          <button onClick={vew} className="carousel-btn">View Menu</button>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100 carousel-img"
          src="/images/pexels-janetrangdoan-793770.jpg"
          alt="Third slide"
        />
        <Carousel.Caption className="carousel-caption-custom">
          <h1 className="carousel-title">your morning, your way</h1>
          <p className="carousel-subtitle">
            From sunrise to brunch – we’ve got you covered
          </p>
          <button onClick={vew} className="carousel-btn">View Menu</button>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default ControlledCarousel;
