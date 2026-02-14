import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import '../styles/FacilitiesSection.css';
import { FaPlay } from 'react-icons/fa';

const FacilitiesSection = () => {
  const facilities = [
    {
      id: 1,
      name: 'Modern Laboratories',
      description: 'State-of-the-art labs with latest equipment',
      icon: '🔬',
      image: 'https://via.placeholder.com/300x200?text=Laboratories',
      color: '#FF6B6B',
    },
    {
      id: 2,
      name: 'Digital Classrooms',
      description: 'Interactive learning with smart boards',
      icon: '📱',
      image: 'https://via.placeholder.com/300x200?text=Classrooms',
      color: '#4ECDC4',
    },
    {
      id: 3,
      name: 'Sports Facilities',
      description: 'Olympic-sized ground with multiple sports',
      icon: '⚽',
      image: 'https://via.placeholder.com/300x200?text=Sports',
      color: '#FFE66D',
    },
    {
      id: 4,
      name: 'Library & E-Resources',
      description: '50,000+ books and digital resources',
      icon: '📚',
      image: 'https://via.placeholder.com/300x200?text=Library',
      color: '#1DD1A1',
    },
    {
      id: 5,
      name: 'Student Hostel',
      description: 'Comfortable, safe accommodation facilities',
      icon: '🏠',
      image: 'https://via.placeholder.com/300x200?text=Hostel',
      color: '#FF8B94',
    },
    {
      id: 6,
      name: 'Cafeteria',
      description: 'Hygienic food with nutritious menu',
      icon: '🍽️',
      image: 'https://via.placeholder.com/300x200?text=Cafeteria',
      color: '#C7CEEA',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="facilities" className="facilities-section py-5">
      <Container>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="section-header"
        >
          <h2 className="section-title" data-aos="fade-up">
            Our Facilities
          </h2>
          <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">
            World-class infrastructure for holistic development
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
        >
          <Row className="mt-5">
            {facilities.map((facility) => (
              <Col lg={4} md={6} sm={12} key={facility.id} className="mb-4">
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  className="facility-card"
                >
                  <div className="facility-image-wrapper">
                    <img src={facility.image} alt={facility.name} className="facility-image" />
                    <div className="facility-overlay" style={{ backgroundColor: facility.color }}>
                      <div className="facility-icon">{facility.icon}</div>
                    </div>
                  </div>
                  <div className="facility-content">
                    <h4 className="facility-name">{facility.name}</h4>
                    <p className="facility-description">{facility.description}</p>
                    <div className="facility-bar" style={{ backgroundColor: facility.color }}></div>
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>
      </Container>
    </section>
  );
};

export default FacilitiesSection;
