import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { List, X, CaretDown } from '@phosphor-icons/react';
import './Navbar.css';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  {
    name: 'Classes',
    path: '/classes',
    dropdown: [
      { name: 'All Classes', path: '/classes' },
      { name: 'Schedule', path: '/schedule' },
      { name: 'Instructors', path: '/instructors' },
    ],
  },
  {
    name: 'Services',
    path: '/services',
    dropdown: [
      { name: 'Regular Classes', path: '/services/regular-classes' },
      { name: 'School & College Choreography', path: '/services/school-choreography' },
      { name: 'Personal Dance Training', path: '/services/personal-training' },
      { name: 'Student Special Batch', path: '/services/student-batch' },
      { name: 'Reels & Album Choreography', path: '/services/reels-album' },
    ],
  },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Events', path: '/events' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHero = location.pathname === '/';
  const isDark = isHero && !isScrolled;

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''} ${!isHero ? 'solid' : ''}`}>
      <div className="navbar-container container">

        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className={`logo-text ${isDark ? 'light' : ''}`}>
            SPARK <span className="logo-x-gold">X</span> <span className="logo-subtext">DANCE STUDIO</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className={`navbar-links ${isMobileMenuOpen ? 'active' : ''}`}>
          {navItems.map((item) => (
            <div className="nav-item" key={item.name}>
              {item.dropdown ? (
                <>
                  <button
                    className={`nav-link has-dropdown ${
                      isDark && !isMobileMenuOpen ? 'nav-light' : ''
                    } ${location.pathname === item.path ? 'active' : ''}`}
                    onClick={() =>
                      setOpenMobileDropdown(
                        openMobileDropdown === item.name ? null : item.name
                      )
                    }
                  >
                    {item.name}
                    <CaretDown size={13} weight="bold" className="caret" />
                  </button>

                  {/* Desktop dropdown */}
                  <div className="dropdown-menu">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.name}
                        to={sub.path}
                        className="dropdown-link"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>

                  {/* Mobile accordion */}
                  {isMobileMenuOpen && openMobileDropdown === item.name && (
                    <div className="mobile-dropdown">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.path}
                          className="mobile-dropdown-link"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.path}
                  className={`nav-link ${isDark && !isMobileMenuOpen ? 'nav-light' : ''} ${
                    location.pathname === item.path ? 'active' : ''
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              )}
            </div>
          ))}

          <button className="btn btn-primary nav-btn">BOOK A FREE TRIAL</button>
        </nav>

        <button
          className={`mobile-menu-btn ${isDark ? 'light' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} weight="bold" /> : <List size={28} weight="bold" />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
