import React from 'react';

const CTASection = () => {
  return (
    <section className="cta-section dark-section">
      <div className="cta-overlay"></div>
      <div className="container text-center cta-content">
        <h2 className="cta-heading">READY TO<br/><span className="gold-text">SPARK YOUR MOVE?</span></h2>
        <p className="cta-subtext">Your dance journey starts with one step.</p>
        
        <div className="cta-buttons">
          <button className="btn btn-primary">BOOK YOUR FREE TRIAL</button>
          <a href="tel:9789501288" className="btn btn-outline-gold">CALL 97895 01288</a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
