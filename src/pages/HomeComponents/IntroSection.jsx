import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import logoImg from '../../assets/cropped_circle_image.png';

const IntroSection = () => {
  return (
    <section className="intro-section dark-section section-padding">
      <div className="container intro-grid">
        <div className="intro-left">
          <img src={logoImg} alt="Spark X Dance Studio" className="intro-logo-img" />
        </div>
        <div className="intro-right">
          <p className="intro-text">
            A space where dancers of every age and skill level can learn, express, perform and grow.
          </p>
          <ul className="intro-list">
            <li>Kids</li>
            <li>Teens</li>
            <li>Adults</li>
            <li>Beginners</li>
            <li>Experienced dancers</li>
            <li>Online Classes (Available globally)</li>
          </ul>
          <Link to="/about" className="btn btn-outline-gold mt-4" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', maxWidth: '100%' }}>
            DISCOVER MORE <ArrowRight size={18} weight="bold" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;

