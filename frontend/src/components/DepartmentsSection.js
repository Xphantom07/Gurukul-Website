import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import '../styles/DepartmentsSection.css';
import { FaFlask, FaCalculator } from 'react-icons/fa';

const DepartmentsSection = () => {
  const departments = [
    {
      id: 1,
      name: 'Science',
      code: 'SSCCS',
      description: 'Physics, Chemistry, Mathematics, Biology',
      icon: FaFlask,
      color: '#FF6B6B',
      students: 450,
      faculties: 35,
    },
    {
      id: 2,
      name: 'Commerce',
      code: 'SSCCM',
      description: 'Accountancy, Economics, Business Studies',
      icon: FaCalculator,
      color: '#4ECDC4',
      students: 320,
      faculties: 28,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  return (
    <section id="departments" className="departments-section py-5">
      <Container>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="section-header"
        >
          <h2 className="section-title" data-aos="fade-up">
            Our Departments
          </h2>
          <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">
            Explore our diverse academic programs designed for your success
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        >
          <Row className="mt-5">
            {departments.map((dept) => {
              const Icon = dept.icon;
              return (
                <Col lg={4} md={6} sm={12} key={dept.id} className="mb-4">
                  <motion.div
                    variants={itemVariants}
                    className="dept-card"
                    whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                  >
                    <div className="dept-header" style={{ borderColor: dept.color }}>
                      <div className="dept-icon" style={{ backgroundColor: dept.color }}>
                        <Icon size={40} />
                      </div>
                      <h3 className="dept-name">{dept.name}</h3>
                      <span className="dept-code">{dept.code}</span>
                    </div>
                    <div className="dept-body">
                      <p className="dept-description">{dept.description}</p>
                      <div className="dept-stats">
                        <div className="stat">
                          <span className="stat-number">{dept.students}</span>
                          <span className="stat-label">Students</span>
                        </div>
                        <div className="stat">
                          <span className="stat-number">{dept.faculties}</span>
                          <span className="stat-label">Faculties</span>
                        </div>
                      </div>
                      <button className="dept-btn" style={{ borderColor: dept.color }}>
                        Explore Department
                      </button>
                    </div>
                  </motion.div>
                </Col>
              );
            })}
          </Row>
        </motion.div>
      </Container>
    </section>
  );
};

export default DepartmentsSection;
