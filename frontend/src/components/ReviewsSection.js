import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import Slider from 'react-slick';
import '../styles/ReviewsSection.css';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

const ReviewsSection = () => {
  const reviews = [
    {
      id: 1,
      name: 'Aarav Patel',
      category: 'Student',
      message: 'Gurukul has transformed my academic journey. The faculty is incredibly supportive and the facilities are world-class. I love the holistic approach to education here.',
      rating: 5,
      image: 'https://via.placeholder.com/80x80?text=Student1',
    },
    {
      id: 2,
      name: 'Priya Sharma',
      category: 'Alumni',
      message: 'My time at Gurukul prepared me perfectly for my career. The knowledge I gained and values I learned are invaluable. Highly recommend!',
      rating: 5,
      image: 'https://via.placeholder.com/80x80?text=Alumni1',
    },
    {
      id: 3,
      name: 'Rahul Desai',
      category: 'Student',
      message: 'The best decision my parents made was to enroll me here. Great teachers, amazing campus, and wonderful friends. Thank you Gurukul!',
      rating: 5,
      image: 'https://via.placeholder.com/80x80?text=Student2',
    },
    {
      id: 4,
      name: 'Neha Gupta',
      category: 'Alumni',
      message: 'Gurukul shaped my personality and career. The placement support and career guidance are exceptional. Grateful for everything!',
      rating: 5,
      image: 'https://via.placeholder.com/80x80?text=Alumni2',
    },
    {
      id: 5,
      name: 'Vikram Singh',
      category: 'Student',
      message: 'Excellent infrastructure, dedicated teachers, and a supportive community. Gurukul is the perfect place to grow and learn.',
      rating: 5,
      image: 'https://via.placeholder.com/80x80?text=Student3',
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
    dotsClass: 'reviews-dots',
  };

  return (
    <section id="reviews" className="reviews-section py-5">
      <Container>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="section-header"
        >
          <h2 className="section-title" data-aos="fade-up">
            Student & Alumni Reviews
          </h2>
          <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">
            Hear from our amazing community
          </p>
        </motion.div>

        <Slider {...settings} className="reviews-slider mt-5">
          {reviews.map((review) => (
            <motion.div
              key={review.id}
              whileHover={{ y: -10 }}
              className="review-card-wrapper"
            >
              <div className="review-card">
                <div className="review-header">
                  <div className="review-avatar">
                    <img src={review.image} alt={review.name} />
                  </div>
                  <div className="review-info">
                    <h5 className="review-name">{review.name}</h5>
                    <span className="review-category">{review.category}</span>
                  </div>
                </div>

                <div className="review-rating">
                  {[...Array(review.rating)].map((_, i) => (
                    <FaStar key={i} className="star" />
                  ))}
                </div>

                <div className="review-quote">
                  <FaQuoteLeft className="quote-icon" />
                </div>

                <p className="review-message">{review.message}</p>
              </div>
            </motion.div>
          ))}
        </Slider>
      </Container>
    </section>
  );
};

export default ReviewsSection;
