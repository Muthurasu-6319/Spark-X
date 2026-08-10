import React from 'react';
import { Link } from 'react-router-dom';
import { InstagramLogo, WhatsappLogo, Phone } from '@phosphor-icons/react';
import './Footer.css';

const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-text">SPARK <span className="logo-x-gold">X</span> <span className="logo-subtext">DANCE STUDIO</span></span>
            </Link>
            <p>Where passion meets movement and every step tells a story.</p>
            <div className="footer-socials">
              <a href="#"><InstagramLogo size={24} weight="fill" /></a>
              <a href="#"><WhatsappLogo size={24} weight="fill" /></a>
              <a href="#"><Phone size={24} weight="fill" /></a>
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
              <a href="#">Instagram</a>
              <a href="#">WhatsApp</a>
              <a href="#">Phone</a>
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

