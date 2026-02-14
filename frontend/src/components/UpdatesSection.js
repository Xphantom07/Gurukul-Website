import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import '../styles/UpdatesSection.css';
import { FaClock, FaTag } from 'react-icons/fa';

const UpdatesSection = () => {
  const updates = [
    {
      id: 1,
      title: 'New Lab Equipment Installed',
      description: 'State-of-the-art physics and chemistry lab equipment has been installed for better practical learning.',
      date: '2024-02-05',
      category: 'announcement',
      icon: '🔬',
    },
    {
      id: 2,
      title: 'Annual Sports Day Celebration',
      description: 'Join us for our annual sports day featuring various athletic competitions and cultural performances.',
      date: '2024-02-10',
      category: 'event',
      icon: '🏅',
    },
    {
      id: 3,
      title: 'Admission Open for 2024-25',
      description: 'Admissions are now open for Pre-School through College. Enroll your child for quality education.',
      date: '2024-02-08',
      category: 'news',
      icon: '📢',
    },
  ];

  const getCategoryColor = (category) => {
    switch (category) {
      case 'announcement':
        return '#FF6B6B';
      case 'event':
        return '#4ECDC4';
      case 'news':
        return '#FFE66D';
      default:
        return '#95E1D3';
    }
  };

  return (
    <section className="updates-section py-5">
      <Container>
        <div className="section-header">
          <h2 className="section-title" data-aos="fade-up">
            Latest Updates & News
          </h2>
          <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">
            Stay informed with the latest announcements
          </p>
        </div>

        <Row className="mt-5">
          {updates.map((update, index) => (
            <Col lg={4} md={6} sm={12} key={update.id} className="mb-4">
              <div className="update-card" data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="update-icon">{update.icon}</div>
                <div className="update-badge" style={{ backgroundColor: getCategoryColor(update.category) }}>
                  <FaTag size={12} /> {update.category}
                </div>
                <h4 className="update-title">{update.title}</h4>
                <p className="update-description">{update.description}</p>
                <div className="update-date">
                  <FaClock size={14} /> {new Date(update.date).toLocaleDateString()}
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default UpdatesSection;
