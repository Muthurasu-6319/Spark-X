import React from 'react';
import { MapPin, Phone, InstagramLogo, ArrowRight } from '@phosphor-icons/react';

const LocationSection = () => {
  return (
    <section className="location-section section-padding">
      <div className="container">
        <h2 className="heading-secondary text-center mb-5">COME DANCE WITH US</h2>
        
        <div className="location-grid">
          <div className="location-info">
            <h3 className="location-title">###SPARK X DANCE STUDIOBRANDCAPS###</h3>
            
            <div className="contact-item mt-4">
              <MapPin size={28} className="gold-text" weight="fill" />
              <div>
                <p>Gnana Giri Road,</p>
                <p>Opposite to Jaycees Play School,</p>
                <p>Near Palaniandavar Theatre,</p>
                <p>Sivakasi.</p>
              </div>
            </div>
            
            <div className="contact-item mt-4">
              <Phone size={28} className="gold-text" weight="fill" />
              <p>97895 01288</p>
            </div>
            
            <div className="contact-item mt-4">
              <InstagramLogo size={28} className="gold-text" weight="fill" />
              <p>@sparkx_dancestudio</p>
            </div>
          </div>
          
          <div className="location-map">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15742.433716914937!2d77.78641315541995!3d9.455691600000007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06cfff995e3d5f%3A0xa67065a2ac33f905!2sSpark%20X%20Dance%20Studio!5e0!3m2!1sen!2sin!4v1786386447842!5m2!1sen!2sin" 
              width="100%" 
              height="350" 
              style={{ border: '1px solid var(--primary-gold)', borderRadius: 'var(--radius-sm)' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="strict-origin-when-cross-origin"
              title="Spark X Dance Studio Location Map"
            ></iframe>
            <div className="text-center mt-3">
              <a 
                href="https://maps.google.com/?q=Spark X Dance Studio+Dance+Studio+Gnana+Giri+Road+Sivakasi" 
                target="_blank" 
                rel="noreferrer" 
                className="btn btn-primary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                GET DIRECTIONS <ArrowRight size={20} weight="bold" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;

