import { useState } from "react";
import { Carousel } from "react-bootstrap";
import { motion, styleEffect } from "framer-motion";
import "./Hero.css";

function Hero() {
  const [index, setIndex] = useState(0);

  const slides = [
    {
      image: "/Images/Ocean_Academy_High_School_Slider_1.jpg",
      title: "Ocean Academy High School",
      subtitle: "Committed to Excellence Since 1993",
    },
    {
      image: "/Images/Ocean_Academy_High_School_Slider_2.jpg",
      title: "Ocean Academy High School",
      subtitle: "Values That Define Us",
    },
    {
      image: "Images/Ocean_Academy_High_School_Slider3.jpg",
      title: "Ocean Academy High School",
      subtitle: "Our Students, Our Pride",
    },
  ];

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  return (
    <div id="home" style={{ marginTop: "70px" }}>
      <Carousel
        activeIndex={index} // Which slide is active and we can know which state come from
        onSelect={handleSelect} // We changed the slide this code works the handleSelect function and update the index
        fade
        interval={5000}
        controls={true}
        indicators={true}
        pause={false}
      >
        {slides.map(
          (
            slide,
            idx // That's the loop for the slides Carousel.Item key = {idx} means the eaach slider's item is unique and idx is unique identifier
          ) => (
            <Carousel.Item key={idx}>
              <div
                className="hero-slide"
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${slide.image})`,
                }}
              >
                <motion.div
                  key={idx} // Each slider has been changed new animation'll be come
                  initial={{ opacity: 0, x: -100 }} // That's the initial state
                  animate={{ opacity: 1, x: 0 }} // That's the final state
                  exit={{ opacity: 0, x: 100 }} // That's the exit state
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="hero-content"
                >
                  <h1 className="hero-title">{slide.title}</h1>
                  <h3 className="hero-subtitle">{slide.subtitle}</h3>
                </motion.div>
              </div>
            </Carousel.Item>
          )
        )}
      </Carousel>
    </div>
  );
}

export default Hero;
