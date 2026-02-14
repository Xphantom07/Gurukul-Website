import React, { useState } from 'react';
import { Container, Row, Col, Nav, Tab } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaChalkboardTeacher, FaBook, FaUsers, FaAward } from 'react-icons/fa';
import '../styles/SSCCS.css';

const SSCCS = () => {
  const [activeTab, setActiveTab] = useState('staff');

  const staffData = [
    { id: 1, name: 'Dr. Rajesh Sharma', position: 'HOD - Science', qualification: 'Ph.D. Physics' },
    { id: 2, name: 'Ms. Priya Patel', position: 'Physics Teacher', qualification: 'M.Sc. Physics' },
    { id: 3, name: 'Mr. Vikram Singh', position: 'Chemistry Teacher', qualification: 'M.Sc. Chemistry' },
    { id: 4, name: 'Dr. Anjali Verma', position: 'Biology Teacher', qualification: 'Ph.D. Biology' },
    { id: 5, name: 'Mr. Arun Kumar', position: 'Mathematics Teacher', qualification: 'M.Sc. Mathematics' },
  ];

  const courses = [
    { id: 1, name: 'Physics', description: 'Mechanics, Electromagnetism, Modern Physics' },
    { id: 2, name: 'Chemistry', description: 'Organic, Inorganic, Physical Chemistry' },
    { id: 3, name: 'Biology', description: 'Botany, Zoology, Human Physiology' },
    { id: 4, name: 'Mathematics', description: 'Algebra, Calculus, Geometry, Statistics' },
  ];

  const academies = [
    'Science Olympiad Academy',
    'NEET Preparation Program',
    'JEE Main & Advanced Coaching',
    'Research & Innovation Lab',
  ];

  const studentLife = [
    'Regular Science Seminars',
    'Laboratory Practical Sessions',
    'Science Exhibitions & Fairs',
    'Field Trips & Research Tours',
    'Mentorship Programs',
    'Career Counseling Sessions',
  ];

  return (
    <div className="department-page ssccs-page">
      {/* Header */}
      <section className="dept-header">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1>Science (SSCCS)</h1>
            <p>Building Scientific Minds for Tomorrow</p>
          </motion.div>
        </Container>
      </section>

      {/* Intro Section */}
      <section className="dept-intro">
        <Container>
          <Row>
            <Col md={12}>
              <motion.div 
                className="intro-box"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2>Welcome to Science Department</h2>
                <p>
                  Our Science Department is dedicated to fostering scientific curiosity and analytical thinking. With state-of-the-art laboratories and experienced faculty, we provide comprehensive education in Physics, Chemistry, Biology, and Mathematics. Our curriculum is designed to prepare students for competitive examinations and careers in science and technology.
                </p>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Tabs Section */}
      <section className="dept-tabs">
        <Container>
          <Tab.Container defaultActiveKey="staff">
            <Row className="tab-navigation">
              <Col md={12}>
                <Nav className="dept-nav">
                  <Nav.Item>
                    <Nav.Link eventKey="staff" onClick={() => setActiveTab('staff')}>
                      <FaChalkboardTeacher /> Staff
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="naac" onClick={() => setActiveTab('naac')}>
                      <FaAward /> NAAC
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="courses" onClick={() => setActiveTab('courses')}>
                      <FaBook /> Courses
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="student-corner" onClick={() => setActiveTab('student-corner')}>
                      <FaUsers /> Student Corner
                    </Nav.Link>
                  </Nav.Item>
                </Nav>
              </Col>
            </Row>

            <Tab.Content>
              {/* Staff Tab */}
              <Tab.Pane eventKey="staff">
                <Row className="tab-content">
                  {staffData.map((staff, index) => (
                    <Col md={6} key={staff.id} className="staff-card">
                      <motion.div
                        className="staff-item"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <h4>{staff.name}</h4>
                        <p className="position">{staff.position}</p>
                        <p className="qualification">{staff.qualification}</p>
                      </motion.div>
                    </Col>
                  ))}
                </Row>
              </Tab.Pane>

              {/* NAAC Tab */}
              <Tab.Pane eventKey="naac">
                <div className="tab-content">
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <h3>NAAC Accreditation</h3>
                    <div className="naac-info">
                      <p><strong>Accreditation Grade:</strong> A</p>
                      <p><strong>Last Assessment Year:</strong> 2023</p>
                      <p><strong>Validity Period:</strong> 5 Years</p>
                      <p>
                        Our institution maintains high standards of academic excellence and is recognized by the National Assessment and Accreditation Council for its commitment to quality education and research.
                      </p>
                      <ul>
                        <li>Curriculum Design and Development</li>
                        <li>Teaching-Learning and Evaluation</li>
                        <li>Research, Innovations and Extensions</li>
                        <li>Infrastructure and Learning Resources</li>
                        <li>Student Support and Progression</li>
                      </ul>
                    </div>
                  </motion.div>
                </div>
              </Tab.Pane>

              {/* Courses Tab */}
              <Tab.Pane eventKey="courses">
                <Row className="tab-content">
                  {courses.map((course, index) => (
                    <Col md={6} key={course.id} className="course-card">
                      <motion.div
                        className="course-item"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <h4>{course.name}</h4>
                        <p>{course.description}</p>
                      </motion.div>
                    </Col>
                  ))}
                </Row>
              </Tab.Pane>

              {/* Student Corner Tab */}
              <Tab.Pane eventKey="student-corner">
                <div className="tab-content">
                  <Row>
                    <Col md={6}>
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                      >
                        <h3>Academies</h3>
                        <ul className="student-list">
                          {academies.map((academy, index) => (
                            <li key={index}>{academy}</li>
                          ))}
                        </ul>
                      </motion.div>
                    </Col>

                    <Col md={6}>
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                      >
                        <h3>Student Life</h3>
                        <ul className="student-list">
                          {studentLife.map((activity, index) => (
                            <li key={index}>{activity}</li>
                          ))}
                        </ul>
                      </motion.div>
                    </Col>
                  </Row>
                </div>
              </Tab.Pane>
            </Tab.Content>
          </Tab.Container>
        </Container>
      </section>
    </div>
  );
};

export default SSCCS;
