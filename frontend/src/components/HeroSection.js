import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import '../styles/HeroSection.css';
import slide1 from '../assets/images/slide1.png';
import slide2 from '../assets/images/slide2.png';

const HeroSection = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: true,
    fade: true,
    dotsClass: 'slick-dots hero-dots',
  };

  const slides = [
    {
      image: slide1,
      title: 'Welcome to Swaminarayan Gurukul',
      subtitle: 'Excellence in Education, Character Building Through Values',
      cta: 'Explore Programs',
    },
    {
      image: slide2,
      title: 'Shape Your Future',
      subtitle: 'World-Class Education with Modern Facilities',
      cta: 'Learn More',
    },
  ];

  return (
    <div className="hero-section">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index} className="hero-slide">
            <div className="hero-image-wrapper">
              <img src={slide.image} alt={slide.title} className="hero-image" />
              <div className="hero-overlay"></div>
            </div>
            <div className="hero-content">
              <h1 className="hero-title" data-aos="fade-up">{slide.title}</h1>
              <p className="hero-subtitle" data-aos="fade-up" data-aos-delay="200">
                {slide.subtitle}
              </p>
              <button className="hero-cta-btn" data-aos="fade-up" data-aos-delay="400">
                {slide.cta}
              </button>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default HeroSection;
