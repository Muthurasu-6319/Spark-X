import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, ChartBar } from '@phosphor-icons/react';
import useSeo from '../hooks/useSeo';
import './Classes.css';

const allClasses = [
  {
    id: 'hip-hop',
    name: 'HIP HOP',
    tags: ['Urban', 'Energetic', 'Powerful'],
    desc: 'Learn rhythm, grooves, body movement and urban choreography.',
    suitable: 'Teens & Adults',
    level: 'Beginner → Advanced',
    ageGroups: ['teens', 'adults'],
    img: '/images/style-hiphop.png',
  },
  {
    id: 'freestyle',
    name: 'FREESTYLE',
    tags: ['Creative', 'Expressive', 'Dynamic'],
    desc: 'Develop your own movement and express yourself through music.',
    suitable: 'Teens & Adults',
    level: 'All Levels',
    ageGroups: ['teens', 'adults'],
    img: '/images/style-freestyle.png',
  },
  {
    id: 'western',
    name: 'WESTERN',
    tags: ['Modern', 'Stylish', 'High Energy'],
    desc: 'Learn popular western dance movements and choreography.',
    suitable: 'Kids • Teens • Adults',
    level: 'Beginner → Advanced',
    ageGroups: ['kids', 'teens', 'adults'],
    img: '/images/style-western.png',
  },
  {
    id: 'folk',
    name: 'FOLK',
    tags: ['Traditional', 'Powerful', 'Cultural'],
    desc: 'Experience traditional folk movements with energetic choreography.',
    suitable: 'Kids • Teens • Adults',
    level: 'Beginner → Advanced',
    ageGroups: ['kids', 'teens', 'adults'],
    img: '/images/style-folk.png',
  },
  {
    id: 'cinematic-folk',
    name: 'CINEMATIC FOLK',
    tags: ['Folk', 'Cinema', 'Performance'],
    desc: 'A unique blend of traditional folk movement and cinematic choreography.',
    suitable: 'Teens • Adults',
    level: 'Intermediate',
    ageGroups: ['teens', 'adults'],
    img: '/images/style-cinematic-folk.png',
  },
  {
    id: 'breaking',
    name: 'BREAKING',
    tags: ['Power', 'Footwork', 'Control'],
    desc: 'Learn foundational breaking movements, footwork and power techniques.',
    suitable: 'Teens • Adults',
    level: 'Beginner → Advanced',
    ageGroups: ['teens', 'adults'],
    img: '/images/style-breaking.png',
  },
];

const styleFilters = ['ALL', 'HIP HOP', 'FREESTYLE', 'WESTERN', 'FOLK', 'CINEMATIC FOLK', 'BREAKING'];
const ageFilters = ['ALL', 'KIDS', 'TEENS', 'ADULTS'];

const Classes = () => {
  useSeo(
    'Dance Classes in Sivakasi | Hip Hop, Western, Folk & Breaking',
    'Explore dance classes at Spark X Dance Studio in Sivakasi. Hip Hop, Western, Freestyle, Folk, Cinematic Folk & Breaking for all ages. Book a free trial!',
    'hip hop classes Sivakasi, western dance classes Sivakasi, folk dance Sivakasi, breaking dance Sivakasi, dance classes for teens Sivakasi, dance classes for adults Sivakasi'
  );

  const [styleFilter, setStyleFilter] = useState('ALL');
  const [ageFilter, setAgeFilter] = useState('ALL');

  const filtered = allClasses.filter((cls) => {
    const styleMatch = styleFilter === 'ALL' || cls.name === styleFilter;
    const ageMatch = ageFilter === 'ALL' || cls.ageGroups.includes(ageFilter.toLowerCase());
    return styleMatch && ageMatch;
  });

  return (
    <div className="classes-page">
      {/* ── Hero ── */}
      <section className="classes-hero">
        <div className="classes-hero-overlay" />
        <div className="container text-center classes-hero-content">
          <span className="section-label-light">SPARK X DANCE STUDIO DANCE CLASSES</span>
          <h1 className="classes-hero-heading">
            FIND YOUR RHYTHM.<br />
            OWN YOUR <span className="gold-text">MOVE.</span>
          </h1>
          <p className="classes-hero-sub">
            Explore our dance styles and find the one that moves you. Online classes are also available for all styles!
          </p>
        </div>
        <div className="about-breadcrumb">
          <span>HOME</span><span className="bc-sep">/</span>
          <span>CLASSES</span><span className="bc-sep">/</span>
          <span className="gold-text">ALL CLASSES</span>
        </div>
      </section>

      {/* ── Filters ── */}
      <section className="filters-section">
        <div className="container">
          <div className="filter-row">
            <p className="filter-label">Dance Style</p>
            <div className="filter-chips">
              {styleFilters.map((f) => (
                <button
                  key={f}
                  className={`filter-chip ${styleFilter === f ? 'active' : ''}`}
                  onClick={() => setStyleFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-row">
            <p className="filter-label">Age Group</p>
            <div className="filter-chips">
              {ageFilters.map((f) => (
                <button
                  key={f}
                  className={`filter-chip ${ageFilter === f ? 'active' : ''}`}
                  onClick={() => setAgeFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Class Cards ── */}
      <section className="classes-grid-section section-padding">
        <div className="container">
          {filtered.length === 0 ? (
            <div className="no-results">
              <p>No classes match your filter. Try a different combination.</p>
              <button className="btn btn-outline-dark mt-3" onClick={() => { setStyleFilter('ALL'); setAgeFilter('ALL'); }}>
                CLEAR FILTERS
              </button>
            </div>
          ) : (
            <div className="classes-grid">
              {filtered.map((cls) => (
                <div className="class-card" key={cls.id}>
                  <div className="class-card-img" style={{ backgroundImage: `url(${cls.img})` }}>
                    <div className="class-card-img-overlay" />
                    <div className="class-tags">
                      {cls.tags.map((t) => <span key={t} className="class-tag">{t}</span>)}
                    </div>
                  </div>
                  <div className="class-card-body">
                    <h3 className="class-name">{cls.name}</h3>
                    <p className="class-desc">{cls.desc}</p>
                    <div className="class-meta">
                      <span><Users size={15} weight="fill" /> {cls.suitable}</span>
                      <span><ChartBar size={15} weight="fill" /> {cls.level}</span>
                    </div>
                    <Link to={`/classes/${cls.id}`} className="btn btn-outline-dark mt-3">
                      VIEW DETAILS <ArrowRight size={16} weight="bold" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="classes-cta section-padding bg-white border-top">
        <div className="container text-center">
          <h2 className="heading-secondary text-black mb-3">NOT SURE WHERE TO START?</h2>
          <p className="subheading mb-5">Book a free trial and we'll help you find the perfect class.</p>
          <div className="cta-buttons">
            <button className="btn btn-primary">BOOK A FREE TRIAL</button>
            <Link to="/schedule" className="btn btn-outline-dark">
              VIEW SCHEDULE <ArrowRight size={18} weight="bold" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Classes;

