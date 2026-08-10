import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import useSeo from '../hooks/useSeo';
import './Services.css';

const servicesList = [
  {
    id: 'regular-classes',
    number: '01',
    name: 'Regular Classes',
    tagline: 'Weekly structured dance training for all age groups.',
    tags: ['Kids', 'Teens', 'Adults', 'All Styles'],
    img: '/images/owner-teaching.png',
  },
  {
    id: 'school-choreography',
    number: '02',
    name: 'School & College Choreography',
    tagline: 'Professional choreography for events, culturals and competitions.',
    tags: ['Annual Day', 'Culturals', 'Competitions'],
    img: '/images/style-cinematic-folk.png',
  },
  {
    id: 'personal-training',
    number: '03',
    name: 'Personal Dance Training',
    tagline: 'One-on-one sessions focused entirely on your goals.',
    tags: ['1-on-1', 'Custom Plan', 'All Styles'],
    img: '/images/hero-dancer.png',
  },
  {
    id: 'student-batch',
    number: '04',
    name: 'Student Special Batch',
    tagline: 'Team-based training for students, school groups and dance teams.',
    tags: ['Group', 'School', 'College', 'Teams'],
    img: '/images/style-freestyle.png',
  },
  {
    id: 'reels-album',
    number: '05',
    name: 'Reels & Album Choreography',
    tagline: 'Creative choreography for social media, music videos and artist projects.',
    tags: ['Reels', 'Music Video', 'Albums', 'Content'],
    img: '/images/style-hiphop.png',
  },
];

const Services = () => {
  useSeo(
    'Choreography Services & Dance Training in Sivakasi | Spark X Dance Studio',
    'Professional dance services in Sivakasi. School/college culturals, wedding choreography, personal training, reels/music video shoots and student batches.',
    'choreography Sivakasi, school dance Sivakasi, wedding choreography Sivakasi, music video dance Sivakasi, personal dance trainer Sivakasi'
  );

  return (
    <div className="services-page">
      {/* ── Hero ── */}
      <section className="services-hero">
        <div className="services-hero-overlay" />
        <div className="container text-center services-hero-content">
          <span className="section-label-light">WHAT WE OFFER</span>
          <h1 className="services-hero-heading">
            MORE THAN JUST A <span className="gold-text">CLASS.</span>
          </h1>
          <p className="services-hero-sub">
            From regular training to choreography for stages and screens — Spark X Dance Studio covers every aspect of dance. Online classes available!
          </p>
        </div>
        <div className="about-breadcrumb">
          <span>HOME</span><span className="bc-sep">/</span>
          <span className="gold-text">SERVICES</span>
        </div>
      </section>

      {/* ── Services List ── */}
      <section className="services-list-section section-padding">
        <div className="container">
          {servicesList.map((svc, i) => (
            <div className={`svc-row ${i % 2 !== 0 ? 'svc-row-reverse' : ''}`} key={svc.id}>
              <div className="svc-row-img">
                <img src={svc.img} alt={svc.name} />
                <div className="svc-row-img-overlay" />
                <span className="svc-number">{svc.number}</span>
              </div>
              <div className="svc-row-content">
                <div className="svc-tags">
                  {svc.tags.map((t) => <span key={t} className="svc-tag">{t}</span>)}
                </div>
                <h2>{svc.name}</h2>
                <p>{svc.tagline}</p>
                <Link to={`/services/${svc.id}`} className="btn btn-outline-dark">
                  LEARN MORE <ArrowRight size={16} weight="bold" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="services-cta dark-section">
        <div className="services-cta-overlay" />
        <div className="container text-center services-cta-content">
          <h2 className="heading-secondary">NOT SURE WHICH SERVICE IS RIGHT FOR YOU?</h2>
          <p>Talk to us and we'll guide you to the perfect option.</p>
          <div className="cta-buttons">
            <button className="btn btn-primary">BOOK A FREE TRIAL</button>
            <Link to="/contact" className="btn btn-outline-gold">CONTACT US <ArrowRight size={18} weight="bold" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;

