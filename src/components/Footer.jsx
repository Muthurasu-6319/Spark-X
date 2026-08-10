import React from 'react';
import { Link } from 'react-router-dom';
import { InstagramLogo, WhatsappLogo, Phone } from '@phosphor-icons/react';
import logoImg from '../assets/cropped_circle_image.png';
import './Footer.css';

const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img src={logoImg} alt="Spark X Dance Studio" className="footer-logo-img" />
            </Link>
            <p>Where passion meets movement and every step tells a story.</p>
            <div className="footer-socials">
              <a href="https://www.instagram.com/sparkx_dancestudio/" target="_blank" rel="noreferrer" title="Instagram"><InstagramLogo size={24} weight="fill" /></a>
              <a href="https://wa.me/919789501288" target="_blank" rel="noreferrer" title="WhatsApp"><WhatsappLogo size={24} weight="fill" /></a>
              <a href="tel:+919789501288" title="Call Us"><Phone size={24} weight="fill" /></a>
            </div>
          </div>

          <div className="footer-links-grid">
            <div className="footer-links-col">
              <h4>Navigation</h4>
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/classes">Classes</Link>
              <Link to="/schedule">Schedule</Link>
              <Link to="/services">Services</Link>
            </div>
            <div className="footer-links-col">
              <h4>&nbsp;</h4>
              <Link to="/gallery">Gallery</Link>
              <Link to="/events">Events</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/blog">Blog</Link>
            </div>
            <div className="footer-links-col">
              <h4>Connect</h4>
              <a href="https://www.instagram.com/sparkx_dancestudio/" target="_blank" rel="noreferrer">Instagram</a>
              <a href="https://wa.me/919789501288" target="_blank" rel="noreferrer">WhatsApp</a>
              <a href="tel:+919789501288">📞 97895 01288</a>
            </div>
          </div>
        </div>
      </footer>
      
      <div className="footer-bottom">
        <div className="container">
          <p>
            &copy; 2026 SPARK X DANCE STUDIO. All Rights Reserved. | Developed by{' '}
            <a
              href="https://genzneuralx.com"
              target="_blank"
              rel="noreferrer"
              className="footer-dev-link"
              style={{ color: 'var(--primary-gold)', textDecoration: 'none', fontWeight: '600' }}
            >
              Gen Z Neural-X
            </a>
          </p>
        </div>
      </div>
    </>
  );
};

export default Footer;

