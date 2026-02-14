import React, { useState } from 'react';
import { Container, Row, Col, Nav, Tab } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaChalkboardTeacher, FaBook, FaUsers, FaAward } from 'react-icons/fa';
import '../styles/SSCCM.css';

const SSCCM = () => {
  const [activeTab, setActiveTab] = useState('staff');

  const staffData = [
    { id: 1, name: 'Dr. Harish Patel', position: 'HOD - Commerce', qualification: 'Ph.D. Commerce' },
    { id: 2, name: 'Ms. Sneha Gupta', position: 'Accountancy Teacher', qualification: 'M.Com, CA' },
    { id: 3, name: 'Mr. Suresh Kumar', position: 'Economics Teacher', qualification: 'M.A. Economics' },
    { id: 4, name: 'Ms. Riya Singh', position: 'Business Studies Teacher', qualification: 'M.B.A.' },
    { id: 5, name: 'Mr. Amit Sharma', position: 'Law Teacher', qualification: 'L.L.M.' },
  ];

  const courses = [
    { id: 1, name: 'Accountancy', description: 'Financial Accounting, Management Accounting, Auditing' },
    { id: 2, name: 'Economics', description: 'Micro & Macro Economics, Business Economics' },
    { id: 3, name: 'Business Studies', description: 'Business Management, Entrepreneurship, Marketing' },
    { id: 4, name: 'Business Law', description: 'Contract Law, Corporate Law, Consumer Protection' },
  ];

  const academies = [
    'CA (Chartered Accountant) Coaching',
    'CUET Preparation Program',
    'Entrepreneurship Development',
    'Financial Market Training',
  ];

  const studentLife = [
    'Business Competitions',
    'Case Study Analysis',
    'Industry Internships',
    'Finance Club Activities',
    'Guest Lectures from Professionals',
    'Skill Development Workshops',
  ];

  return (
    <div className="department-page ssccm-page">
      {/* Header */}
      <section className="dept-header">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1>Commerce (SSCCM)</h1>
            <p>Nurturing Business Leaders and Entrepreneurs</p>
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
                <h2>Welcome to Commerce Department</h2>
                <p>
                  Our Commerce Department is designed to prepare students for success in the business world. Offering comprehensive training in Accountancy, Economics, and Business Studies, we combine theoretical knowledge with practical experience. Our faculty ensures students are ready for competitive exams and successful careers in finance, management, and entrepreneurship.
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
                        Our Commerce Department maintains exceptional standards of excellence and is recognized by NAAC for its innovative teaching methods, industry partnerships, and student outcomes in competitive fields.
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

export default SSCCM;
