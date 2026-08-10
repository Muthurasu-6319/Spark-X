import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';

const StylesSection = () => {
  const styles = [
    { name: 'HIP HOP', desc: 'Urban energy. Powerful movement.', img: '/images/style-hiphop.png' },
    { name: 'FREESTYLE', desc: 'Express yourself through movement.', img: '/images/style-freestyle.png' },
    { name: 'WESTERN', desc: 'Modern western dance training.', img: '/images/style-western.png' },
    { name: 'FOLK', desc: 'Traditional roots with energetic choreography.', img: '/images/style-folk.png' },
    { name: 'CINEMATIC FOLK', desc: 'Folk + cinematic performance style.', img: '/images/style-cinematic-folk.png' },
    { name: 'BREAKING', desc: 'Power moves, footwork & breaking fundamentals.', img: '/images/style-breaking.png' }
  ];

  return (
    <section className="styles-section section-padding">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="heading-secondary">FIND YOUR STYLE</h2>
          <p className="subheading">Explore the styles that move you.</p>
        </div>
        
        <div className="styles-grid">
          {styles.map((style, idx) => (
            <Link to="/classes" className="style-card" key={idx} style={{ backgroundImage: `url(${style.img})`, display: 'block', textDecoration: 'none' }}>
              <span className="style-card-watermark">###SPARK X DANCE STUDIOBRANDCAPS###</span>
              <div className="style-card-overlay"></div>
              <div className="style-card-content">
                <h3>{style.name}</h3>
                <p>{style.desc}</p>
                <span className="view-class">VIEW CLASS <ArrowRight size={16} /></span>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="text-center mt-5">
          <Link to="/classes" className="btn btn-outline-dark" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            VIEW ALL CLASSES <ArrowRight size={20} weight="bold" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default StylesSection;

