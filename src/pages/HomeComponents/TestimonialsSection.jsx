import React from 'react';
import { Quotes } from '@phosphor-icons/react';

const TestimonialsSection = () => {
  return (
    <section className="testimonials-section section-padding bg-light-gray">
      <div className="container">
        <h2 className="heading-secondary text-center mb-5">WHAT OUR DANCERS SAY</h2>
        
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <Quotes size={40} className="quote-icon" weight="fill" />
            <p className="testimonial-text">"Amazing environment and energetic training. Spark X Dance Studio made me enjoy dance even more."</p>
            <div className="testimonial-author">
              <h4>Student Name</h4>
              <p>Student</p>
            </div>
          </div>
          
          <div className="testimonial-card">
            <Quotes size={40} className="quote-icon" weight="fill" />
            <p className="testimonial-text">"The trainers are very friendly and give individual attention to the kids."</p>
            <div className="testimonial-author">
              <h4>Parent Name</h4>
              <p>Parent</p>
            </div>
          </div>
          
          <div className="testimonial-card">
            <Quotes size={40} className="quote-icon" weight="fill" />
            <p className="testimonial-text">"I joined as a beginner and within months I could see a massive improvement. Best studio in town!"</p>
            <div className="testimonial-author">
              <h4>Adult Student Name</h4>
              <p>Student</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

