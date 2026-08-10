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
    'Spark X Dance Studio – Best dance studio in Sivakasi. Expert Hip Hop, Western, Folk, Cinematic Folk & Breaking classes for Kids, Teens & Adults. Online & In-Studio.',
    'best dance studio in Sivakasi, dance classes in Sivakasi, hip hop classes Sivakasi, western dance Sivakasi, folk dance Sivakasi, dance classes for kids Sivakasi, Spark X Dance Studio'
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

