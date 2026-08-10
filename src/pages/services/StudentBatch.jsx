import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Student, GraduationCap, Users, Star, CheckCircle, Lightning } from '@phosphor-icons/react';
import useSeo from '../../hooks/useSeo';
import '../services/ServicePages.css';

const benefits = [
  { title: 'Focused Choreography Training', desc: 'Each session is structured around building performance-level choreography step by step.' },
  { title: 'Group Synchronization', desc: 'We train the entire group to move as one — timing, formations and synchronized movement.' },
  { title: 'Stage Preparation', desc: 'Students are prepared for real stage conditions — lights, audience and performance pressure.' },
  { title: 'Performance Techniques', desc: 'Learn how to project energy, hold formations and deliver impact on stage.' },
  { title: 'Advanced Choreography', desc: 'For experienced groups, we push the choreography further with advanced sequences and formations.' },
  { title: 'Regular Practice Sessions', desc: 'Dedicated session schedule to build habit, consistency and performance readiness.' },
  { title: 'Team-Based Learning', desc: 'Train as a unit — build trust, communication and collective energy as a dance team.' },
];

const suitableFor = [
  { icon: <Student size={36} weight="duotone" />, title: 'School Students', desc: 'Dance training designed for young students preparing for school events, competitions and programs.' },
  { icon: <GraduationCap size={36} weight="duotone" />, title: 'College Students', desc: 'Choreography and performance training for college groups, fests and cultural events.' },
  { icon: <Users size={36} weight="duotone" />, title: 'Dance Teams', desc: 'Structured group training to elevate existing dance teams to the next level.' },
  { icon: <Star size={36} weight="duotone" />, title: 'Performance Groups', desc: 'Preparing organized groups for competitive stages, showcases and special events.' },
];

const pillars = ['TEAM WORK', 'DISCIPLINE', 'TECHNIQUE', 'PERFORMANCE'];

const howItWorks = [
  { step: '01', title: 'GROUP ASSESSMENT', desc: 'We assess the group\'s current skill level, age range, and goals before designing the batch structure.' },
  { step: '02', title: 'BATCH DESIGN', desc: 'A focused training plan is designed for the group — choreography style, session frequency and performance targets.' },
  { step: '03', title: 'REGULAR SESSIONS', desc: 'The batch trains consistently with structured sessions — technique, choreography and stage preparation.' },
  { step: '04', title: 'PERFORMANCE READY', desc: 'The group exits the batch as confident, synchronized and stage-ready performers.' },
];

const StudentBatch = () => {
  useSeo(
    'Special Student Batches & Group Training | Spark X Dance Studio',
    'Organized group classes and specialized team choreography training to get your group synchronized and performance-ready.'
  );

  return (
    <div>
    {/* ── Hero ── */}
    <section
      className="svc-hero"
      style={{ backgroundImage: 'url(/images/style-freestyle.png)' }}
    >
      <div className="svc-hero-overlay" />
      <div className="svc-hero-glow" />
      <div className="container text-center svc-hero-content">
        <span className="section-label-light">STUDENT SPECIAL BATCH</span>
        <h1 className="svc-hero-heading">
          TRAIN TOGETHER.<br /><span className="gold-text">PERFORM TOGETHER.</span>
        </h1>
        <p className="svc-hero-sub">
          Specially designed batches for students, school groups and dance teams looking to improve their skills, 
          build synchronization and perform with confidence.
        </p>
      </div>
      <div className="about-breadcrumb">
        <Link to="/" style={{ color: 'inherit' }}>HOME</Link><span className="bc-sep">/</span>
        <Link to="/services" style={{ color: 'inherit' }}>SERVICES</Link><span className="bc-sep">/</span>
        <span className="gold-text">STUDENT SPECIAL BATCH</span>
      </div>
    </section>

    {/* ── Benefits + Pillars ── */}
    <section className="section-padding">
      <div className="container svc-two-col">
        {/* Benefits */}
        <div>
          <span className="section-label">WHAT STUDENTS GET</span>
          <h2 className="heading-secondary" style={{ marginBottom: '2rem' }}>
            BUILT FOR <span className="gold-text">STUDENTS.</span>
          </h2>
          <div className="offer-list">
            {benefits.map((b) => (
              <div key={b.title} className="offer-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '0.2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div className="offer-dot" />
                  <strong style={{ fontSize: '0.95rem' }}>{b.title}</strong>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-light-gray)', paddingLeft: '1.25rem' }}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pillars + Formula */}
        <div>
          <span className="section-label">THE FORMULA</span>
          <h2 className="heading-secondary" style={{ marginBottom: '2rem' }}>
            HOW WE BUILD <span className="gold-text">PERFORMERS.</span>
          </h2>
          <div className="pillars-flow">
            {pillars.map((p, i) => (
              <React.Fragment key={p}>
                <div className="pillar-item">{p}</div>
                {i < pillars.length - 1 && <div className="pillar-plus">+</div>}
              </React.Fragment>
            ))}
            <div className="pillar-arrow">↓</div>
            <div className="pillar-result">CONFIDENT DANCERS</div>
          </div>

          <div style={{
            marginTop: '2rem',
            background: 'var(--primary-gold-light)',
            border: '1.5px solid var(--border-gold)',
            borderRadius: 'var(--radius-md)',
            padding: '1.5rem',
          }}>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-dark-gray)', lineHeight: 1.7 }}>
              <strong>Student Special Batches</strong> go beyond regular classes — every session is 
              designed to push the group forward as a unit, with consistent practice and focused coaching 
              to develop real stage-ready performers.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* ── How It Works ── */}
    <section className="section-padding bg-light-gray">
      <div className="container text-center">
        <span className="section-label">PROCESS</span>
        <h2 className="heading-secondary mb-5">HOW THE BATCH <span className="gold-text">WORKS.</span></h2>
        <div className="process-flow">
          {howItWorks.map((h, i) => (
            <React.Fragment key={h.step}>
              <div className="process-step">
                <div className="process-step-num">{h.step}</div>
                <h3>{h.title}</h3>
                <p>{h.desc}</p>
              </div>
              {i < howItWorks.length - 1 && <div className="process-arrow">→</div>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>

    {/* ── Suitable For ── */}
    <section className="section-padding">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-label">WHO CAN JOIN</span>
          <h2 className="heading-secondary">SUITABLE <span className="gold-text">FOR.</span></h2>
        </div>
        <div className="suit-grid">
          {suitableFor.map((s) => (
            <div key={s.title} className="suit-card">
              <div className="svc-card-icon" style={{ margin: '0 auto 1.2rem' }}>{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── What Makes It Different ── */}
    <section className="section-padding" style={{ background: 'var(--bg-black)' }}>
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-label-light">WHAT MAKES IT DIFFERENT</span>
          <h2 className="heading-secondary" style={{ color: 'var(--text-white)' }}>
            NOT JUST A CLASS. <span className="gold-text">A TEAM.</span>
          </h2>
        </div>
        <div className="svc-three-col">
          {[
            { icon: <Lightning size={28} weight="duotone" />, title: 'High Energy Sessions', desc: 'Every session is designed to push the group — building stamina, focus and collective energy.' },
            { icon: <CheckCircle size={28} weight="duotone" />, title: 'Consistent Monitoring', desc: 'Progress is tracked across every session. We identify and fix individual and group weaknesses early.' },
            { icon: <Star size={28} weight="duotone" />, title: 'Performance Opportunities', desc: 'Batches are trained towards real performance goals — stage shows, events or competitions.' },
          ].map((item) => (
            <div key={item.title} className="reels-card">
              <div className="reels-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── CTA ── */}
    <section className="svc-page-cta" style={{
      backgroundImage: 'linear-gradient(rgba(0,0,0,0.92),rgba(0,0,0,0.92)),url(/images/style-folk.png)',
      backgroundSize: 'cover',
    }}>
      <div className="svc-page-cta-overlay" />
      <div className="container text-center svc-page-cta-content">
        <h2 className="heading-secondary">INTERESTED IN A <span className="gold-text">SPECIAL BATCH?</span></h2>
        <p>Contact us with your group details and we'll design the perfect training batch for you.</p>
        <div className="cta-buttons">
          <button className="btn btn-primary">ENQUIRE NOW</button>
          <Link to="/contact" className="btn btn-outline-gold">CONTACT US <ArrowRight size={18} weight="bold" /></Link>
        </div>
      </div>
    </section>
    </div>
  );
};

export default StudentBatch;
