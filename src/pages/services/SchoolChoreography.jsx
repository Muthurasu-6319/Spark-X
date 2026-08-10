import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Megaphone, Buildings, Trophy, Users, Star, Confetti, CheckCircle } from '@phosphor-icons/react';
import useSeo from '../../hooks/useSeo';
import '../services/ServicePages.css';

const services = [
  {
    icon: <Confetti size={28} weight="duotone" />,
    title: 'Annual Day Choreography',
    desc: 'High-energy group choreography crafted specifically for school or college annual day celebrations. We design performances that suit the stage, the theme and the team.',
  },
  {
    icon: <Buildings size={28} weight="duotone" />,
    title: 'College Cultural Events',
    desc: 'Creative and competitive choreography for college fests and culturals. We work with student groups to deliver powerful, synchronized performances that stand out.',
  },
  {
    icon: <Trophy size={28} weight="duotone" />,
    title: 'Dance Competitions',
    desc: 'Stage-ready choreography built to win. We focus on technique, formation, timing and high-impact moments — everything a competition demands.',
  },
  {
    icon: <Users size={28} weight="duotone" />,
    title: 'Group Performances',
    desc: 'Whether it\'s 10 students or 100, we coordinate large groups into clean formations with synchronized movement and impactful stage presence.',
  },
  {
    icon: <Star size={28} weight="duotone" />,
    title: 'Special Events',
    desc: 'Independence Day, Republic Day, farewell programs, felicitation ceremonies and more — we handle choreography for every occasion with purpose and energy.',
  },
  {
    icon: <Megaphone size={28} weight="duotone" />,
    title: 'Custom Programs',
    desc: 'Have a unique event or theme? We create custom choreography tailored exactly to your brief, team size and performance goals.',
  },
];

const process = [
  { step: '01', title: 'DISCUSS', desc: 'We start with a detailed conversation about your event — the theme, the number of students, the stage and the goal.' },
  { step: '02', title: 'SELECT SONG', desc: 'We help you pick the right music that fits the energy, theme and audience of your performance.' },
  { step: '03', title: 'CHOREOGRAPHY', desc: 'Our instructors design a complete, stage-ready choreography — formations, synchronization and key moments.' },
  { step: '04', title: 'PRACTICE', desc: 'We run dedicated rehearsal sessions with the team, refining timing, energy and stage presence.' },
  { step: '05', title: 'FINAL PERFORMANCE', desc: 'Your team takes the stage with full confidence, preparation and performance-ready energy.' },
];

const whyChoose = [
  { title: 'Experience with All Group Sizes', desc: 'From small trios to large school-wide groups — we have experience managing and choreographing for any team size.' },
  { title: 'Stage-Ready Results', desc: 'Every choreography is designed not just to look good in practice but to land powerfully on stage.' },
  { title: 'Student-Friendly Approach', desc: 'We teach in a way that students enjoy — energetic, clear and encouraging from first rehearsal to final performance.' },
  { title: 'Flexible Scheduling', desc: 'We work around your school or college schedule and event deadlines — no conflicts, no stress.' },
];

const eventTypes = [
  'Annual Day', 'College Culturals', 'Dance Competitions', 'Independence Day',
  'Republic Day', 'Farewell Programs', 'Flash Mobs', 'Felicitation Events',
  'Welcome Programs', 'Sports Day', 'Special Assemblies', 'Custom Events',
];

const SchoolChoreography = () => {
  useSeo(
    'School & College Event Choreography | Spark X Dance Studio',
    'Get winning stages for your school annual day, college cultural fests, and group dance competitions with our professional choreographer coaching.'
  );

  return (
    <div>
    {/* ── Hero ── */}
    <section
      className="svc-hero"
      style={{ backgroundImage: 'url(/images/style-cinematic-folk.png)' }}
    >
      <div className="svc-hero-overlay" />
      <div className="svc-hero-glow" />
      <div className="container text-center svc-hero-content">
        <span className="section-label-light">SCHOOL & COLLEGE CHOREOGRAPHY</span>
        <h1 className="svc-hero-heading">
          TURN YOUR TEAM<br />INTO A <span className="gold-text">PERFORMANCE.</span>
        </h1>
        <p className="svc-hero-sub">
          Professional choreography for school and college events, culturals and competitions —
          crafted to make your team stand out on any stage.
        </p>
      </div>
      <div className="about-breadcrumb">
        <Link to="/" style={{ color: 'inherit' }}>HOME</Link><span className="bc-sep">/</span>
        <Link to="/services" style={{ color: 'inherit' }}>SERVICES</Link><span className="bc-sep">/</span>
        <span className="gold-text">SCHOOL & COLLEGE CHOREOGRAPHY</span>
      </div>
    </section>

    {/* ── Services Grid ── */}
    <section className="section-padding">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-label">WHAT WE DO</span>
          <h2 className="heading-secondary">SERVICES WE <span className="gold-text">OFFER.</span></h2>
          <p style={{ color: 'var(--text-light-gray)', marginTop: '1rem', maxWidth: 580, margin: '1rem auto 0' }}>
            From annual day performances to national-level competition choreography — Spark X Dance Studio covers every type of school and college event.
          </p>
        </div>
        <div className="svc-three-col">
          {services.map((s) => (
            <div className="svc-card" key={s.title}>
              <div className="svc-card-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Events We Handle ── */}
    <section className="section-padding bg-light-gray">
      <div className="container text-center">
        <span className="section-label">EVENT TYPES</span>
        <h2 className="heading-secondary mb-5">EVENTS WE'VE <span className="gold-text">HANDLED.</span></h2>
        <div className="style-tag-row">
          {eventTypes.map((e) => (
            <span key={e} className="style-tag">{e}</span>
          ))}
        </div>
      </div>
    </section>

    {/* ── Process ── */}
    <section className="section-padding">
      <div className="container text-center">
        <span className="section-label">HOW WE WORK</span>
        <h2 className="heading-secondary mb-5">OUR <span className="gold-text">PROCESS.</span></h2>
        <div className="process-flow">
          {process.map((p, i) => (
            <React.Fragment key={p.step}>
              <div className="process-step">
                <div className="process-step-num">{p.step}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
              {i < process.length - 1 && <div className="process-arrow">→</div>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>

    {/* ── Why Choose ── */}
    <section className="section-padding" style={{ background: 'var(--bg-black)' }}>
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-label-light">WHY SPARK X DANCE STUDIO?</span>
          <h2 className="heading-secondary" style={{ color: 'var(--text-white)' }}>
            WHY SCHOOLS CHOOSE <span className="gold-text">SPARK X DANCE STUDIO.</span>
          </h2>
        </div>
        <div className="svc-two-col-eq">
          {whyChoose.map((w) => (
            <div key={w.title} className="reels-card" style={{ textAlign: 'left', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <CheckCircle size={28} weight="duotone" style={{ color: 'var(--primary-gold)', flexShrink: 0, marginTop: '0.2rem' }} />
              <div>
                <h3 style={{ textAlign: 'left', marginBottom: '0.4rem' }}>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick info bar */}
        <div style={{
          marginTop: '3rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1.5rem',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          paddingTop: '3rem',
        }}>
          {[
            { num: 'Any Size', label: 'Group sizes handled' },
            { num: 'All Events', label: 'School & college programs' },
            { num: 'Sivakasi', label: 'Based in Sivakasi, TN' },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--primary-gold)', marginBottom: '0.4rem' }}>{stat.num}</div>
              <div style={{ fontSize: '0.85rem', color: '#aaa', letterSpacing: '1px', textTransform: 'uppercase' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── CTA ── */}
    <section className="svc-page-cta" style={{
      backgroundImage: 'linear-gradient(rgba(0,0,0,0.92),rgba(0,0,0,0.92)),url(/images/style-freestyle.png)',
      backgroundSize: 'cover',
    }}>
      <div className="svc-page-cta-overlay" />
      <div className="container text-center svc-page-cta-content">
        <h2 className="heading-secondary">PLAN YOUR NEXT <span className="gold-text">PERFORMANCE.</span></h2>
        <p>Tell us about your event and we'll take your team from rehearsal to a standing ovation.</p>
        <div className="cta-buttons">
          <button className="btn btn-primary">ENQUIRE NOW</button>
          <Link to="/contact" className="btn btn-outline-gold">CONTACT US <ArrowRight size={18} weight="bold" /></Link>
        </div>
      </div>
    </section>
    </div>
  );
};

export default SchoolChoreography;

