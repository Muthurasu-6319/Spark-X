import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, InstagramLogo } from '@phosphor-icons/react';
import useSeo from '../hooks/useSeo';
import './DetailPages.css';

const instructorData = {
  'instructor-1': {
    name: 'Dinesh',
    role: 'Lead Choreographer & Creative Director',
    styles: ['Hip Hop', 'Freestyle', 'Breaking', 'Cinematic'],
    experience: '5+ Years',
    img: '/images/hero-dancer.png',
    about: 'A passionate dance instructor with a strong background in urban dance styles. Known for high-energy sessions and a personalized teaching approach that brings out the best in every student.',
    achievements: ['National-level performance', 'Choreographed 10+ stage shows', 'Training background from leading dance academies'],
    schedule: [
      { day: 'Monday', slots: ['6:00 PM – Kids', '7:00 PM – Teens'] },
      { day: 'Wednesday', slots: ['6:00 PM – Kids', '7:00 PM – Teens'] },
      { day: 'Friday', slots: ['6:00 PM – Kids', '7:00 PM – Teens'] },
    ],
    gallery: [
      '/images/style-hiphop.png',
      '/images/style-freestyle.png',
      '/images/style-breaking.png',
    ],
  },
  'instructor-2': {
    name: 'Siva',
    role: 'Dance Instructor & Folk Specialist',
    styles: ['Western', 'Folk', 'Cinematic Folk'],
    experience: '4+ Years',
    img: '/images/owner-teaching.png',
    about: 'Specializing in folk and western styles, this instructor brings cultural depth and modern energy together. Committed to building discipline and creativity in every student.',
    achievements: ['Choreographed school & college events', 'Performed at regional festivals', 'Trained 200+ students'],
    schedule: [
      { day: 'Saturday', slots: ['4:30 PM – Kids', '6:00 PM – Teens'] },
      { day: 'Sunday', slots: ['4:30 PM – Kids', '6:00 PM – Teens'] },
    ],
    gallery: [
      '/images/style-western.png',
      '/images/style-folk.png',
      '/images/style-cinematic-folk.png',
    ],
  },
};

const InstructorProfile = () => {
  const { instructorId } = useParams();
  const inst = instructorData[instructorId];

  useSeo(
    inst ? `${inst.name} - Dance Instructor Profile` : 'Instructor Profile',
    inst ? `Learn more about ${inst.name}, ${inst.role} at Spark X Dance Studio. Specialized in ${inst.styles.join(', ')}.` : 'Spark X Dance Studio trainer profile.'
  );

  if (!inst) return (
    <div style={{ padding: '8rem 2rem', textAlign: 'center' }}>
      <h2>Instructor not found.</h2>
      <Link to="/instructors" className="btn btn-outline-dark" style={{ marginTop: '2rem', display: 'inline-flex' }}>
        <ArrowLeft size={18} /> BACK TO TEAM
      </Link>
    </div>
  );

  return (
    <div className="instructor-profile-page">
      {/* Hero */}
      <section className="ip-hero" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.75),rgba(0,0,0,0.75)),url(${inst.img})` }}>
        <div className="ip-hero-overlay" />
        <div className="container ip-hero-content">
          <Link to="/instructors" className="back-link"><ArrowLeft size={18} /> ALL INSTRUCTORS</Link>
          <h1 className="ip-name">{inst.name}</h1>
          <p className="ip-role">{inst.role}</p>
          <div className="ip-styles">
            {inst.styles.map((s) => <span key={s} className="instructor-chip">{s}</span>)}
          </div>
          <div className="detail-breadcrumb">
            <span>HOME</span><span className="bc-sep">/</span>
            <Link to="/instructors" style={{ color: 'inherit' }}>INSTRUCTORS</Link>
            <span className="bc-sep">/</span>
            <span className="gold-text">PROFILE</span>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="ip-body container section-padding">
        <div className="ip-grid">
          {/* Main Content */}
          <div className="ip-main">
            <div className="detail-block">
              <span className="section-label">ABOUT</span>
              <p className="detail-overview">{inst.about}</p>
            </div>

            <div className="detail-block">
              <span className="section-label">SPECIALIZATIONS</span>
              <div className="ip-spec-chips">
                {inst.styles.map((s) => (
                  <span key={s} className="ip-spec-chip">{s}</span>
                ))}
              </div>
            </div>

            <div className="detail-block">
              <span className="section-label">ACHIEVEMENTS</span>
              <ul className="learn-list">
                {inst.achievements.map((a, i) => (
                  <li key={i}><span className="learn-bullet">✦</span>{a}</li>
                ))}
              </ul>
            </div>

            {/* Gallery */}
            <div className="detail-block">
              <span className="section-label">GALLERY</span>
              <div className="ip-gallery">
                {inst.gallery.map((g, i) => (
                  <div key={i} className="ip-gallery-img" style={{ backgroundImage: `url(${g})` }} />
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="class-detail-sidebar">
            <div className="sidebar-card">
              <h3>EXPERIENCE</h3>
              <p className="sidebar-exp">{inst.experience}</p>
            </div>

            <div className="sidebar-card">
              <h3>CLASSES SCHEDULE</h3>
              {inst.schedule.map((s, i) => (
                <div className="sidebar-batch" key={i}>
                  <p className="sidebar-batch-name">{s.day}</p>
                  {s.slots.map((slot) => (
                    <p key={slot} className="sidebar-batch-time">• {slot}</p>
                  ))}
                </div>
              ))}
            </div>

            <div className="sidebar-cta">
              <p className="sidebar-cta-label">WANT TO LEARN WITH {inst.name.split(' ')[0]}?</p>
              <button className="btn btn-primary" style={{ width: '100%' }}>BOOK A FREE TRIAL</button>
              <Link to="/schedule" className="btn btn-outline-dark" style={{ width: '100%', marginTop: '0.75rem', display: 'inline-flex', justifyContent: 'center' }}>
                VIEW CLASS SCHEDULE <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorProfile;
