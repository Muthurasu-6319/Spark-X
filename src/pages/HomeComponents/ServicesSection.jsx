import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';

const ServicesSection = () => {
  const services = [
    { title: 'Regular Classes', desc: 'Structured weekly dance training.' },
    { title: 'School & College Choreography', desc: 'Stage performances, culturals and competitions.' },
    { title: 'Personal Dance Training', desc: 'One-to-one focused training.' },
    { title: 'Student Special Batch', desc: 'Specialized batches for student groups.' },
    { title: 'Reels & Album Choreography', desc: 'Creative choreography for reels and music projects.' }
  ];

  return (
    <section className="services-section section-padding dark-section">
      <div className="container">
        <h2 className="heading-secondary text-center mb-5">MORE THAN JUST DANCE</h2>
        
        <div className="services-list">
          {services.map((service, idx) => (
            <div className="service-row" key={idx}>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <Link to="/services" className="btn btn-outline-gold" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            EXPLORE OUR SERVICES <ArrowRight size={20} weight="bold" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
