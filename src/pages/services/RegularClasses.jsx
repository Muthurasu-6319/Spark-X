import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Flame, MusicNote, UsersThree, ChartLineUp, Star } from '@phosphor-icons/react';
import useSeo from '../../hooks/useSeo';
import '../services/ServicePages.css';

const offers = [
  'Regular weekly classes (3 days weekday / 2 days weekend)',
  'Multiple dance styles to choose from',
  'Age-based batches — Kids, Teens, Adults',
  'Beginner-friendly and structured training',
  'Technique, rhythm and body control',
  'Choreography and group performances',
  'Performance-oriented practice sessions',
  'Supportive and energetic environment',
];

const styles = ['HIP HOP', 'FREESTYLE', 'WESTERN', 'FOLK', 'CINEMATIC FOLK', 'BREAKING'];

const classStructure = [
  { icon: <Flame size={28} weight="duotone" />, title: 'WARM UP', desc: 'Start with energetic warm-up exercises to prepare the body and mind for movement.' },
  { icon: <MusicNote size={28} weight="duotone" />, title: 'TECHNIQUE', desc: 'Learn and refine the core steps, rhythms and movements specific to the style.' },
  { icon: <Star size={28} weight="duotone" />, title: 'CHOREOGRAPHY', desc: 'Put technique into practice through group or individual choreography sequences.' },
  { icon: <ChartLineUp size={28} weight="duotone" />, title: 'COOL DOWN', desc: 'End the session with stretches, feedback and reflection on the progress made.' },
];

const whyJoin = [
  { title: 'Structured Learning', desc: 'Every class follows a clear progression — from foundation to performance-level choreography.' },
  { title: 'Expert Instruction', desc: 'Learn from passionate instructors with professional training and performance experience.' },
  { title: 'Community & Energy', desc: 'Join a group of students who share the same passion for movement, music and performance.' },
  { title: 'Performance Opportunities', desc: 'Regular classes lead to performance opportunities through events, showcases and choreography projects.' },
  { title: 'Flexible Timing', desc: 'Choose between weekday or weekend batches to fit your schedule.' },
  { title: 'All Levels Welcome', desc: 'Whether it\'s your first class or you\'ve been dancing for years — everyone has a place here.' },
];

const RegularClasses = () => {
  useSeo(
    'Regular Dance Batches & Monthly Training | Spark X Dance Studio',
    'Build technique, synchronization, and confidence with regular monthly dance training classes for all ages at Spark X Dance Studio.'
  );

  return (
    <div>
    {/* ── Hero ── */}
    <section
      className="svc-hero"
      style={{ backgroundImage: 'url(/images/owner-teaching.png)' }}
    >
      <div className="svc-hero-overlay" />
      <div className="svc-hero-glow" />
      <div className="container text-center svc-hero-content">
        <span className="section-label-light">REGULAR DANCE CLASSES</span>
        <h1 className="svc-hero-heading">
          FIND YOUR RHYTHM.<br />
          <span className="gold-text">BUILD YOUR SKILLS.</span>
        </h1>
        <p className="svc-hero-sub">
          Structured dance training for Kids, Teens and Adults at every level — 
          from your very first step to confident stage performance.
        </p>
      </div>
      <div className="about-breadcrumb">
        <Link to="/" style={{ color: 'inherit' }}>HOME</Link><span className="bc-sep">/</span>
        <Link to="/services" style={{ color: 'inherit' }}>SERVICES</Link><span className="bc-sep">/</span>
        <span className="gold-text">REGULAR CLASSES</span>
      </div>
    </section>

    {/* ── What We Offer + Styles ── */}
    <section className="section-padding">
      <div className="container svc-two-col">
        <div>
          <span className="section-label">WHAT WE OFFER</span>
          <h2 className="heading-secondary" style={{ marginBottom: '2rem' }}>
            EVERYTHING YOU NEED TO <span className="gold-text">GROW.</span>
          </h2>
          <div className="offer-list">
            {offers.map((item) => (
              <div className="offer-item" key={item}>
                <div className="offer-dot" />{item}
              </div>
            ))}
          </div>
        </div>
        <div>
          <span className="section-label">DANCE STYLES</span>
          <h2 className="heading-secondary" style={{ marginBottom: '1rem' }}>
            6 STYLES TO <span className="gold-text">EXPLORE.</span>
          </h2>
          <p style={{ color: 'var(--text-light-gray)', marginBottom: '1.5rem', lineHeight: 1.7 }}>
            Spark X Dance Studio offers training across a wide range of dance styles. 
            Whether you're drawn to the energy of Hip Hop, the cultural depth of Folk, 
            or the cinematic power of Cinematic Folk — there's a style for every personality.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {styles.map((s) => <span key={s} className="style-tag">{s}</span>)}
          </div>
          <div style={{
            marginTop: '2rem',
            background: 'var(--primary-gold-light)',
            border: '1.5px solid var(--border-gold)',
            borderRadius: 'var(--radius-md)',
            padding: '1.5rem',
          }}>
            <p style={{ fontWeight: 700, marginBottom: '0.4rem', fontSize: '0.95rem' }}>
              Not sure which style to pick?
            </p>
            <p style={{ color: 'var(--text-light-gray)', fontSize: '0.88rem', lineHeight: 1.6 }}>
              Book a free trial class and our instructors will help you find the style that feels right for you.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* ── Class Structure ── */}
    <section className="section-padding bg-light-gray">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-label">CLASS EXPERIENCE</span>
          <h2 className="heading-secondary">WHAT HAPPENS IN <span className="gold-text">A CLASS?</span></h2>
          <p style={{ color: 'var(--text-light-gray)', marginTop: '1rem', maxWidth: 520, margin: '1rem auto 0' }}>
            Every Spark X Dance Studio class is structured to take you from warm-up to performance energy in a single session.
          </p>
        </div>
        <div className="svc-two-col-eq" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
          {classStructure.map((item, i) => (
            <div key={item.title} style={{ textAlign: 'center', position: 'relative' }}>
              {i < classStructure.length - 1 && (
                <div style={{
                  position: 'absolute', top: '1.75rem', right: '-0.75rem',
                  fontSize: '1.2rem', color: 'var(--primary-gold)', opacity: 0.4, zIndex: 1,
                }}>→</div>
              )}
              <div className="svc-card" style={{ textAlign: 'center' }}>
                <div className="svc-card-icon" style={{ margin: '0 auto 1.2rem' }}>{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Batches ── */}
    <section className="section-padding">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-label">AVAILABLE BATCHES</span>
          <h2 className="heading-secondary">CHOOSE YOUR <span className="gold-text">TIMING.</span></h2>
          <p style={{ color: 'var(--text-light-gray)', marginTop: '1rem' }}>
            We offer flexible batch timings for all age groups across weekdays and weekends.
          </p>
        </div>
        <div className="batch-preview-grid">
          <div className="batch-preview-card">
            <div className="batch-preview-header">⏰  WEEKDAY BATCH — MON • WED • FRI</div>
            <div className="batch-preview-body">
              {[
                { group: 'KIDS', age: '4–12 yrs', time: '6:00 PM – 7:00 PM', tba: false },
                { group: 'TEENS', age: '13–18 yrs', time: '7:00 PM – 8:00 PM', tba: false },
                { group: 'ADULTS', age: '18+ yrs', time: 'Coming Soon', tba: true },
              ].map((b) => (
                <div className="batch-preview-row" key={b.group}>
                  <div>
                    <strong>{b.group}</strong>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-light-gray)' }}>{b.age}</span>
                  </div>
                  <span className={b.tba ? 'batch-tba' : ''}>{b.time}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="batch-preview-card">
            <div className="batch-preview-header">📅  WEEKEND BATCH — SAT • SUN</div>
            <div className="batch-preview-body">
              {[
                { group: 'KIDS', age: '4–12 yrs', time: '4:30 PM – 6:00 PM', tba: false },
                { group: 'TEENS', age: '13–18 yrs', time: '6:00 PM – 7:30 PM', tba: false },
                { group: 'ADULTS', age: '18+ yrs', time: 'Coming Soon', tba: true },
              ].map((b) => (
                <div className="batch-preview-row" key={b.group}>
                  <div>
                    <strong>{b.group}</strong>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-light-gray)' }}>{b.age}</span>
                  </div>
                  <span className={b.tba ? 'batch-tba' : ''}>{b.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link to="/schedule" className="btn btn-outline-dark">
            VIEW FULL SCHEDULE <ArrowRight size={16} weight="bold" />
          </Link>
        </div>
      </div>
    </section>

    {/* ── Why Join ── */}
    <section className="section-padding" style={{ background: 'var(--bg-black)' }}>
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-label-light">WHY REGULAR CLASSES?</span>
          <h2 className="heading-secondary" style={{ color: 'var(--text-white)' }}>
            6 REASONS TO <span className="gold-text">JOIN.</span>
          </h2>
        </div>
        <div className="svc-three-col">
          {whyJoin.map((item, i) => (
            <div key={item.title} className="reels-card" style={{ textAlign: 'left' }}>
              <div style={{
                width: 36, height: 36, background: 'rgba(212,175,55,0.15)',
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--primary-gold)', fontWeight: 900, fontSize: '0.85rem',
                marginBottom: '1rem',
              }}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 style={{ textAlign: 'left' }}>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── CTA ── */}
    <section className="svc-page-cta" style={{
      backgroundImage: 'linear-gradient(rgba(0,0,0,0.92),rgba(0,0,0,0.92)),url(/images/style-hiphop.png)',
      backgroundSize: 'cover',
    }}>
      <div className="svc-page-cta-overlay" />
      <div className="container text-center svc-page-cta-content">
        <h2 className="heading-secondary">READY TO START <span className="gold-text">DANCING?</span></h2>
        <p>Book a free trial and experience your first Spark X Dance Studio class — no experience needed.</p>
        <div className="cta-buttons">
          <button className="btn btn-primary">BOOK A FREE TRIAL</button>
          <Link to="/contact" className="btn btn-outline-gold">CONTACT US <ArrowRight size={18} weight="bold" /></Link>
        </div>
      </div>
    </section>
    </div>
  );
};

export default RegularClasses;

