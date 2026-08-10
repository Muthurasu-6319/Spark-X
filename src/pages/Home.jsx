import React from 'react';
import HeroSection from './HomeComponents/HeroSection';
import IntroSection from './HomeComponents/IntroSection';
import StylesSection from './HomeComponents/StylesSection';
import WhySparkXSection from './HomeComponents/WhySparkXSection';
import AgeGroupsSection from './HomeComponents/AgeGroupsSection';
import PopularClassesSection from './HomeComponents/PopularClassesSection';
import SchedulePreviewSection from './HomeComponents/SchedulePreviewSection';
import ServicesSection from './HomeComponents/ServicesSection';
import GalleryPreviewSection from './HomeComponents/GalleryPreviewSection';
import TestimonialsSection from './HomeComponents/TestimonialsSection';
import CTASection from './HomeComponents/CTASection';
import LocationSection from './HomeComponents/LocationSection';

import useSeo from '../hooks/useSeo';

const Home = () => {
  useSeo(
    'Best Dance Classes in Sivakasi | Hip Hop, Western, Folk & Breaking',
    'Welcome to Spark X Dance Studio in Sivakasi. Join our expert dance classes for Hip Hop, Western, Freestyle, Cinematic Folk, and Breaking. All ages welcome (Online & In-Studio)!'
  );

  return (
    <div className="home-page">
      <HeroSection />
      <IntroSection />
      <StylesSection />
      <WhySparkXSection />
      <AgeGroupsSection />
      <PopularClassesSection />
      <SchedulePreviewSection />
      <ServicesSection />
      <GalleryPreviewSection />
      <TestimonialsSection />
      <CTASection />
      <LocationSection />
    </div>
  );
};

export default Home;

