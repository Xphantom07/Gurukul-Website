import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import '../styles/PlacementSection.css';
import { FaBriefcase, FaChartLine, FaGraduationCap } from 'react-icons/fa';

const PlacementSection = () => {
  const placementStats = [
    {
      icon: FaGraduationCap,
      number: '95%',
      label: 'Placement Rate',
      color: '#FF6B6B',
    },
    {
      icon: FaChartLine,
      number: '₹12 LPA',
      label: 'Average Salary',
      color: '#4ECDC4',
    },
    {
      icon: FaBriefcase,
      number: '250+',
      label: 'Companies Hired',
      color: '#FFE66D',
    },
  ];

  const topCompanies = [
    'Google', 'Microsoft', 'Amazon', 'TCS', 'Infosys',
    'Accenture', 'Wipro', 'HCL', 'Goldman Sachs', 'McKinsey',
    'Deloitte', 'EY', 'KPMG', 'Cognizant', 'Tech Mahindra'
  ];

  return (
    <section className="placement-section py-5">
      <Container>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="section-header"
        >
          <h2 className="section-title" data-aos="fade-up">
            Placement Highlights
          </h2>
          <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">
            Our students are placed at top-tier companies globally
          </p>
        </motion.div>

        <Row className="mt-5 mb-5">
          {placementStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Col lg={4} md={6} sm={12} key={index} className="mb-4">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  whileHover={{ scale: 1.05 }}
                  className="placement-stat"
                >
                  <div className="placement-icon" style={{ backgroundColor: stat.color }}>
                    <Icon size={40} color="white" />
                  </div>
                  <h3 className="placement-number">{stat.number}</h3>
                  <p className="placement-label">{stat.label}</p>
                </motion.div>
              </Col>
            );
          })}
        </Row>

        <div className="companies-section">
          <h4 className="companies-title" data-aos="fade-up">
            Our Recruiting Partners
          </h4>
          <motion.div
            className="companies-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {topCompanies.map((company, index) => (
              <motion.div
                key={index}
                className="company-badge"
                whileHover={{ scale: 1.1 }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                {company}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default PlacementSection;
