import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';

const AgeGroupsSection = () => {
  return (
    <section className="age-groups-section section-padding">
      <div className="container text-center">
        <h2 className="heading-secondary mb-5">ONE STUDIO. <br/><span className="gold-text">EVERY GENERATION.</span></h2>
        
        <div className="age-grid">
          <div className="age-card">
            <h3>KIDS</h3>
            <p className="age-range">4–12 YEARS</p>
            <p>Fun-filled dance training that builds confidence, coordination and creativity.</p>
            <Link to="/classes" className="btn btn-outline-dark mt-3" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              EXPLORE KIDS CLASSES <ArrowRight size={18} />
            </Link>
          </div>
          
          <div className="age-card">
            <h3>TEENS</h3>
            <p className="age-range">13–18 YEARS</p>
            <p>Energetic training focused on technique, performance and self-expression.</p>
            <Link to="/classes" className="btn btn-outline-dark mt-3" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              EXPLORE TEEN CLASSES <ArrowRight size={18} />
            </Link>
          </div>
          
          <div className="age-card">
            <h3>ADULTS</h3>
            <p className="age-range">18+ YEARS</p>
            <p>Stay active, learn new styles and enjoy the energy of dance.</p>
            <Link to="/classes" className="btn btn-outline-dark mt-3" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              EXPLORE ADULT CLASSES <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgeGroupsSection;
