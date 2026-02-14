import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="footer-top">
        <Container>
          <Row className="py-5">
            <Col md={3} sm={6} xs={12} className="footer-col">
              <h5 className="footer-title">About Us</h5>
              <p className="footer-text">
                Swaminarayan Gurukul is a premier educational institution dedicated to excellence in academics and holistic development.
              </p>
            </Col>
            <Col md={3} sm={6} xs={12} className="footer-col">
              <h5 className="footer-title">Quick Links</h5>
              <ul className="footer-links">
                <li><a href="#departments">Departments</a></li>
                <li><a href="#courses">Courses</a></li>
                <li><a href="#facilities">Facilities</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </Col>
            <Col md={3} sm={6} xs={12} className="footer-col">
              <h5 className="footer-title">Contact Info</h5>
              <ul className="footer-contact">
                <li><FaPhone /> +91 98765 43210</li>
                <li><FaEnvelope /> info@gurukulbhavnagar.edu</li>
                <li><FaMapMarkerAlt /> Bhavnagar, Gujarat</li>
              </ul>
            </Col>
            <Col md={3} sm={6} xs={12} className="footer-col">
              <h5 className="footer-title">Follow Us</h5>
              <div className="social-icons">
                <a href="#facebook" className="social-icon"><FaFacebook /></a>
                <a href="#instagram" className="social-icon"><FaInstagram /></a>
                <a href="#linkedin" className="social-icon"><FaLinkedin /></a>
                <a href="#twitter" className="social-icon"><FaTwitter /></a>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
      <div className="footer-bottom">
        <Container>
          <Row>
            <Col lg={6} sm={6} xs={12}>
              <p className="footer-copyright">
                &copy; {currentYear} Swaminarayan Gurukul, Bhavnagar. All rights reserved.
              </p>
            </Col>
            <Col lg={6} sm={6} xs={12} className="text-end">
              <p className="footer-links-bottom">
                <a href="#privacy">Privacy Policy</a> | <a href="#terms">Terms & Conditions</a>
              </p>
            </Col>
          </Row>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;
