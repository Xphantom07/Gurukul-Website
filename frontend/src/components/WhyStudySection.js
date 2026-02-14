import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import '../styles/WhyStudySection.css';
import { FaBook, FaUsers, FaAward, FaGlobeAmericas, FaHeartbeat, FaTrophy } from 'react-icons/fa';

const WhyStudySection = () => {
  const reasons = [
    {
      icon: FaBook,
      title: 'Quality Education',
      description: 'Rigorous curriculum designed by industry experts',
      color: '#FF6B6B',
    },
    {
      icon: FaUsers,
      title: 'Expert Faculty',
      description: 'Experienced educators dedicated to student success',
      color: '#4ECDC4',
    },
    {
      icon: FaAward,
      title: 'Excellence & Awards',
      description: 'Consistently recognized for academic excellence',
      color: '#FFE66D',
    },
    {
      icon: FaGlobeAmericas,
      title: 'Global Perspective',
      description: 'International exposure and partnerships',
      color: '#A8E6CF',
    },
    {
      icon: FaHeartbeat,
      title: 'Holistic Development',
      description: 'Character building through values and ethics',
      color: '#FF8B94',
    },
    {
      icon: FaTrophy,
      title: 'Career Success',
      description: '95%+ placement rate in top companies',
      color: '#C7CEEA',
    },
  ];

  return (
    <section className="why-study-section py-5">
      <Container>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="section-header"
        >
          <h2 className="section-title" data-aos="fade-up">
            Why Study at Gurukul?
          </h2>
          <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">
            Discover what makes us the preferred choice for quality education
          </p>
        </motion.div>

        <Row className="mt-5">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <Col lg={4} md={6} sm={12} key={index} className="mb-4">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="reason-card"
                >
                  <div className="reason-icon" style={{ backgroundColor: reason.color }}>
                    <Icon size={32} color="white" />
                  </div>
                  <h4 className="reason-title">{reason.title}</h4>
                  <p className="reason-text">{reason.description}</p>
                  <div className="reason-decoration"></div>
                </motion.div>
              </Col>
            );
          })}
        </Row>
      </Container>
    </section>
  );
};

export default WhyStudySection;
