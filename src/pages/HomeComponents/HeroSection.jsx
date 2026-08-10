import { Link } from 'react-router-dom';
import './HomeComponents.css';

const HeroSection = () => {
  return (
    <section className="hero-section dark-section">
      {/* Dynamic Animated Background elements */}
      <div className="hero-glow-circle circle-1"></div>
      <div className="hero-glow-circle circle-2"></div>
      <div className="hero-glow-circle circle-3"></div>
      <div className="hero-particles"></div>
      
      <div className="hero-overlay"></div>
      
      <div className="hero-grid container animate-fade-in">
        <div className="hero-content-left">
          <p className="hero-small-text">WELCOME TO SPARK X DANCE STUDIO</p>
          <h1 className="hero-heading">
            DANCE.<br/>MOVE.<br/><span className="gold-text">SPARK.</span>
          </h1>
          <p className="hero-subtext">Where passion meets movement and every step tells a story. Online classes are also available!</p>
          
          <div className="hero-buttons">
            <button className="btn btn-primary">BOOK A FREE TRIAL</button>
            <Link to="/classes" className="btn btn-outline-gold">EXPLORE CLASSES</Link>
          </div>
        </div>
        
        <div className="hero-content-right">
          <div className="hero-image-wrapper">
            <img src="/images/hero-dancer.png" alt="Spark X Dance Studio Dancer" />
            <div className="hero-image-blend"></div>
          </div>
        </div>
      </div>

      {/* Bottom bar — lives outside hero-content so it's always at the very bottom */}
      <div className="hero-bottom">
        <p className="scroll-indicator">SCROLL TO EXPLORE ↓</p>
        <div className="hero-highlight">
          KIDS &bull; TEENS &bull; ADULTS<br/>
          <span>ALL LEVELS WELCOME</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

