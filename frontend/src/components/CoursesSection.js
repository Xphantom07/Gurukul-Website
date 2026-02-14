import React, { useRef, useEffect } from 'react';
import '../styles/CoursesSection.css';
import { FaGraduationCap } from 'react-icons/fa';

const CoursesSection = () => {
  const courses = [
    { name: 'Pre-School', icon: '🎈', color: '#FF9FF3' },
    { name: 'Primary', icon: '📚', color: '#54A0FF' },
    { name: 'Secondary', icon: '📖', color: '#48DBFB' },
    { name: 'High School', icon: '🎓', color: '#1DD1A1' },
    { name: 'College', icon: '🏆', color: '#FFA502' },
    { name: 'Pre-School', icon: '🎈', color: '#FF9FF3' },
    { name: 'Primary', icon: '📚', color: '#54A0FF' },
    { name: 'Secondary', icon: '📖', color: '#48DBFB' },
    { name: 'High School', icon: '🎓', color: '#1DD1A1' },
    { name: 'College', icon: '🏆', color: '#FFA502' },
  ];

  const scrollRef = useRef(null);

  useEffect(() => {
    const scroll = scrollRef.current;
    if (!scroll) return;

    let scrollAmount = 0;
    const interval = setInterval(() => {
      scrollAmount += 2;
      scroll.style.transform = `translateX(-${scrollAmount}px)`;

      if (scrollAmount >= scroll.scrollWidth / 2) {
        scrollAmount = 0;
      }
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="courses" className="courses-section py-5">
      <div className="courses-header">
        <h2 className="section-title" data-aos="fade-up">
          Courses We Offer
        </h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">
          Quality education from Pre-School to College level
        </p>
      </div>

      <div className="marquee-container">
        <div className="marquee" ref={scrollRef}>
          {courses.map((course, index) => (
            <div key={index} className="course-card" style={{ borderTopColor: course.color }}>
              <div className="course-icon">{course.icon}</div>
              <h3 className="course-name">{course.name}</h3>
              <div className="course-hover-content">
                <p>Explore our comprehensive {course.name} program with expert faculty and modern facilities</p>
                <button className="course-btn">Learn More</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
