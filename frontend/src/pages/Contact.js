import React, { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';
import '../styles/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your form submission logic here
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">
      {/* Page Header */}
      <section className="contact-header">
        <Container>
          <motion.h1 
            className="page-title"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Contact Us
          </motion.h1>
          <motion.p 
            className="page-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            We'd love to hear from you. Get in touch with us today!
          </motion.p>
        </Container>
      </section>

      {/* Contact Information */}
      <section className="contact-info-section">
        <Container>
          <Row>
            <Col md={6} lg={3} className="contact-info-card">
              <motion.div 
                className="info-box"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <FaPhone className="contact-icon" />
                <h4>Phone</h4>
                <p>+91 (123) 456-7890</p>
                <p>+91 (987) 654-3210</p>
              </motion.div>
            </Col>

            <Col md={6} lg={3} className="contact-info-card">
              <motion.div 
                className="info-box"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <FaEnvelope className="contact-icon" />
                <h4>Email</h4>
                <p>info@gurukulbhavnagar.edu</p>
                <p>admission@gurukulbhavnagar.edu</p>
              </motion.div>
            </Col>

            <Col md={6} lg={3} className="contact-info-card">
              <motion.div 
                className="info-box"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <FaMapMarkerAlt className="contact-icon" />
                <h4>Address</h4>
                <p>Swaminarayan Gurukul</p>
                <p>Bhavnagar, Gujarat 364001</p>
              </motion.div>
            </Col>

            <Col md={6} lg={3} className="contact-info-card">
              <motion.div 
                className="info-box"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <h4>Hours</h4>
                <p>Mon - Fri: 8:00 AM - 5:00 PM</p>
                <p>Sat: 9:00 AM - 1:00 PM</p>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Contact Form & Map */}
      <section className="contact-form-section">
        <Container>
          <Row>
            <Col lg={6} className="contact-form-wrapper">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2>Send us a Message</h2>
                <Form onSubmit={handleSubmit} className="contact-form">
                  <Form.Group className="mb-3">
                    <Form.Label>Name</Form.Label>
                    <Form.Control 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name" 
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your Email" 
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Phone</Form.Label>
                    <Form.Control 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Your Phone Number" 
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Subject</Form.Label>
                    <Form.Control 
                      type="text" 
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Subject" 
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Message</Form.Label>
                    <Form.Control 
                      as="textarea" 
                      rows={5} 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your Message" 
                      required
                    />
                  </Form.Group>

                  <Button type="submit" className="btn-submit">
                    Send Message
                  </Button>
                </Form>
              </motion.div>
            </Col>

            <Col lg={6} className="reach-us-wrapper">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2>Reach Us</h2>
                <div className="reach-us-content">
                  <p>Located in the heart of Bhavnagar, our institution is easily accessible from all major parts of the city.</p>
                  
                  <div className="location-map">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3664.123456789!2d72.1234567!3d21.7645678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSwaminarayan%20Gurukul!5e0!3m2!1sen!2sin!4v1234567890"
                      width="100%" 
                      height="300" 
                      style={{ border: 0, borderRadius: '8px' }}
                      allowFullScreen="" 
                      loading="lazy"
                      title="College Location"
                    ></iframe>
                  </div>

                  <h4 className="mt-4">Follow Us</h4>
                  <div className="social-links">
                    <a href="#facebook" className="social-icon" title="Facebook"><FaFacebook /></a>
                    <a href="#instagram" className="social-icon" title="Instagram"><FaInstagram /></a>
                    <a href="#twitter" className="social-icon" title="Twitter"><FaTwitter /></a>
                    <a href="#linkedin" className="social-icon" title="LinkedIn"><FaLinkedin /></a>
                  </div>
                </div>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Contact;
