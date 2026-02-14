import React from 'react';
import HeroSection from '../components/HeroSection';
import DepartmentsSection from '../components/DepartmentsSection';
import CoursesSection from '../components/CoursesSection';
import WhyStudySection from '../components/WhyStudySection';
import UpdatesSection from '../components/UpdatesSection';
import StatsSection from '../components/StatsSection';
import FacilitiesSection from '../components/FacilitiesSection';
import PlacementSection from '../components/PlacementSection';
import ReviewsSection from '../components/ReviewsSection';

const Home = () => {
  return (
    <div className="home-page">
      <HeroSection />
      <DepartmentsSection />
      <CoursesSection />
      <WhyStudySection />
      <UpdatesSection />
      <StatsSection />
      <FacilitiesSection />
      <PlacementSection />
      <ReviewsSection />
    </div>
  );
};

export default Home;
