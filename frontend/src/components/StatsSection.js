import React, { useEffect, useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import '../styles/StatsSection.css';

const StatsSection = () => {
  const [stats, setStats] = useState({
    subjects: 0,
    students: 0,
    labs: 0,
    faculties: 0,
  });

  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: false,
  });

  useEffect(() => {
    if (!inView) return;

    const animateStats = {
      subjects: { target: 45, duration: 2 },
      students: { target: 1250, duration: 2 },
      labs: { target: 18, duration: 2 },
      faculties: { target: 150, duration: 2 },
    };

    const intervals = {};

    Object.keys(animateStats).forEach((key) => {
      const { target, duration } = animateStats[key];
      const increment = target / (duration * 60);
      let current = 0;

      intervals[key] = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(intervals[key]);
        }
        setStats((prev) => ({
          ...prev,
          [key]: Math.floor(current),
        }));
      }, 16);
    });

    return () => {
      Object.values(intervals).forEach((interval) => clearInterval(interval));
    };
  }, [inView]);

  const statsList = [
    { label: 'Subjects', value: stats.subjects, icon: '📚', color: '#FF6B6B' },
    { label: 'Students', value: stats.students, icon: '👥', color: '#4ECDC4' },
    { label: 'Labs & Classes', value: stats.labs, icon: '🔬', color: '#FFE66D' },
    { label: 'Faculties', value: stats.faculties, icon: '👨‍🏫', color: '#1DD1A1' },
  ];

  return (
    <section className="stats-section py-5" ref={ref}>
      <Container>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="section-header"
        >
          <h2 className="section-title" data-aos="fade-up">
            Our Stats & Numbers
          </h2>
          <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">
            A testament to our commitment to excellence
          </p>
        </motion.div>

        <Row className="mt-5">
          {statsList.map((stat, index) => (
            <Col lg={3} md={6} sm={6} xs={12} key={index} className="mb-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.15, type: 'spring' }}
                className="stat-card"
              >
                <div className="stat-icon" style={{ backgroundColor: stat.color }}>
                  {stat.icon}
                </div>
                <div className="stat-content">
                  <h3 className="stat-value">{stat.value}+</h3>
                  <p className="stat-label">{stat.label}</p>
                </div>
                <div className="stat-border" style={{ borderColor: stat.color }}></div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default StatsSection;
