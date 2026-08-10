import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, InstagramLogo } from '@phosphor-icons/react';
import useSeo from '../hooks/useSeo';
import './Instructors.css';

const instructors = [
  {
    id: 'instructor-1',
    name: 'Dinesh',
    role: 'Lead Choreographer & Creative Director',
    styles: ['Hip Hop', 'Freestyle', 'Breaking'],
    experience: '5+ Years',
    img: '/images/hero-dancer.png',
    instagram: '@sparkx_dancestudio',
    about:
      'A passionate dance instructor with a strong background in urban dance styles. Known for high-energy sessions and a personalized teaching approach that brings out the best in every student.',
    specializations: ['Hip Hop', 'Freestyle', 'Breaking', 'Cinematic'],
    schedule: [
      { day: 'Monday', slots: ['6:00 PM – Kids', '7:00 PM – Teens'] },
      { day: 'Wednesday', slots: ['6:00 PM – Kids', '7:00 PM – Teens'] },
      { day: 'Friday', slots: ['6:00 PM – Kids', '7:00 PM – Teens'] },
    ],
  },
  {
    id: 'instructor-2',
    name: 'Siva',
    role: 'Dance Instructor & Folk Specialist',
    styles: ['Western', 'Folk', 'Cinematic Folk'],
    experience: '4+ Years',
    img: '/images/owner-teaching.png',
    instagram: '@sparkx_dancestudio',
    about:
      'Specializing in folk and western styles, this instructor brings cultural depth and modern energy together. Committed to building discipline and creativity in every student.',
    specializations: ['Western', 'Folk', 'Cinematic Folk'],
    schedule: [
      { day: 'Saturday', slots: ['4:30 PM – Kids', '6:00 PM – Teens'] },
      { day: 'Sunday', slots: ['4:30 PM – Kids', '6:00 PM – Teens'] },
    ],
  },
];

/* ─── Instructor Card ─────────────────────── */
const InstructorCard = ({ instructor }) => (
  <div className="instructor-card">
    <div className="instructor-img-wrap">
      <img src={instructor.img} alt={instructor.name} />
      <div className="instructor-img-overlay" />
    </div>
    <div className="instructor-card-info">
      <h3>{instructor.name}</h3>
      <p className="instructor-role">{instructor.role}</p>
      <div className="instructor-style-chips">
        {instructor.styles.map((s) => (
          <span key={s} className="instructor-chip">{s}</span>
        ))}
      </div>
      <p className="instructor-exp">{instructor.experience} Experience</p>
      <Link to={`/instructors/${instructor.id}`} className="btn btn-outline-dark mt-3">
        VIEW PROFILE <ArrowRight size={16} weight="bold" />
      </Link>
    </div>
  </div>
);

/* ─── Instructors Page ────────────────────── */
const Instructors = () => {
  useSeo(
    'Meet Our Professional Dance Trainers | Spark X Dance Studio',
    'Learn from the best. Meet our expert dance trainers specialized in Hip Hop, Breaking, Western, and Cinematic Folk dance styles.'
  );

  return (
    <div className="instructors-page">
      {/* ── Hero ── */}
      <section className="instructors-hero">
        <div className="instructors-hero-overlay" />
        <div className="container text-center instructors-hero-content">
          <span className="section-label-light">OUR TEAM</span>
          <h1 className="instructors-hero-heading">
            TRAIN WITH PASSION.<br />
            LEARN FROM <span className="gold-text">EXPERIENCE.</span>
          </h1>
          <p className="instructors-hero-sub">
            Meet the people who turn every class into an experience.
          </p>
        </div>
        <div className="about-breadcrumb">
          <span>HOME</span><span className="bc-sep">/</span>
          <span>CLASSES</span><span className="bc-sep">/</span>
          <span className="gold-text">INSTRUCTORS</span>
        </div>
      </section>

      {/* ── Grid ── */}
      <section className="instructors-grid-section section-padding">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label">MEET THE SPARK X DANCE STUDIO TEAM</span>
            <h2 className="heading-secondary">THE PEOPLE BEHIND <span className="gold-text">THE MOVES.</span></h2>
          </div>
          <div className="instructors-grid">
            {instructors.map((inst) => (
              <InstructorCard key={inst.id} instructor={inst} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Join the team CTA ── */}
      <section className="join-team-section section-padding dark-section">
        <div className="container text-center">
          <span className="section-label-light">CAREERS</span>
          <h2 className="heading-secondary">PASSIONATE ABOUT <span className="gold-text">DANCE?</span></h2>
          <p className="join-team-sub">We're always looking for talented instructors who share our passion for movement and teaching.</p>
          <Link to="/contact" className="btn btn-outline-gold mt-4">
            GET IN TOUCH <ArrowRight size={18} weight="bold" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Instructors;
