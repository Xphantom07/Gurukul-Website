import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import '../styles/About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Vision, Mission, Goals Section */}
      <section className="vmg-section">
        <Container>
          <motion.h1 
            className="page-title"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            About Swaminarayan Gurukul
          </motion.h1>
          
          <Row className="vmg-container">
            <Col md={4} className="vmg-card">
              <motion.div 
                className="vmg-item"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h3>Vision</h3>
                <p>
                  To create a center of educational excellence that nurtures holistic development of students through academic rigor, character building, and spiritual values rooted in Swaminarayan philosophy.
                </p>
              </motion.div>
            </Col>
            
            <Col md={4} className="vmg-card">
              <motion.div 
                className="vmg-item"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <h3>Mission</h3>
                <p>
                  To provide quality education combining modern pedagogical methods with traditional values, empowering students to become responsible citizens, critical thinkers, and leaders of tomorrow.
                </p>
              </motion.div>
            </Col>
            
            <Col md={4} className="vmg-card">
              <motion.div 
                className="vmg-item"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h3>Goals</h3>
                <p>
                  To develop intellectually sharp, morally upright, and socially responsible individuals who contribute meaningfully to society and lead lives of purpose and integrity.
                </p>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* About Us Section */}
      <section className="about-us-section">
        <Container>
          <Row>
            <Col md={6} className="about-content">
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                About Us
              </motion.h2>
              <p>
                Swaminarayan Gurukul - Bhavnagar is a premier educational institution committed to academic excellence and character development. Established with the mission to blend traditional values with modern education, we provide a nurturing environment where students can thrive academically and personally.
              </p>
              <p>
                Our faculty comprises experienced educators dedicated to student success. With state-of-the-art facilities and a comprehensive curriculum, we prepare students for competitive exams and life challenges.
              </p>
              <ul className="about-features">
                <li>Experienced and Qualified Faculty</li>
                <li>Modern Learning Infrastructure</li>
                <li>Value-Based Education</li>
                <li>Holistic Development Programs</li>
              </ul>
            </Col>
            
            <Col md={6} className="about-trust">
              <motion.h2
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                About The Trust
              </motion.h2>
              <p>
                The Swaminarayan Gurukul Trust is dedicated to advancing education and social welfare. With a legacy of excellence, the trust operates multiple educational institutions providing quality education to thousands of students across regions.
              </p>
              <p>
                Our commitment to educational excellence, moral values, and social responsibility guides every initiative. We believe in creating leaders who will shape a better future for society.
              </p>
              <div className="trust-highlights">
                <div className="highlight-item">
                  <span className="highlight-number">20+</span>
                  <span className="highlight-text">Years of Excellence</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-number">10,000+</span>
                  <span className="highlight-text">Students Impacted</span>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Mandatory Disclosure Section */}
      <section className="disclosure-section">
        <Container>
          <h2 className="disclosure-title">Mandatory Disclosures</h2>
          
          <Row className="disclosure-content">
            <Col md={6}>
              <h4>Public Self Disclosure</h4>
              <div className="disclosure-box">
                <ul>
                  <li><strong>Institution Name:</strong> Swaminarayan Gurukul - Bhavnagar</li>
                  <li><strong>Registration Number:</strong> [Registration #]</li>
                  <li><strong>Affiliation:</strong> State Board of Education</li>
                  <li><strong>Principal:</strong> [Principal Name]</li>
                  <li><strong>Contact Number:</strong> [Phone Number]</li>
                  <li><strong>Email:</strong> info@gurukulbhavnagar.edu</li>
                </ul>
              </div>
            </Col>
            
            <Col md={6}>
              <h4>Academic Information</h4>
              <div className="disclosure-box">
                <ul>
                  <li><strong>Total Students:</strong> 1250+</li>
                  <li><strong>Total Faculty:</strong> 150+</li>
                  <li><strong>Accreditation:</strong> NAAC Accredited</li>
                  <li><strong>Facilities:</strong> Labs, Library, Sports Complex</li>
                  <li><strong>Average Class Size:</strong> 30-40 Students</li>
                  <li><strong>Grievance Redressal:</strong> grievance@gurukulbhavnagar.edu</li>
                </ul>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default About;
