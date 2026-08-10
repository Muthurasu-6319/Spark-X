import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChatTeardrop, Notepad, PersonSimpleRun, ChartLineUp, CheckCircle, Star } from '@phosphor-icons/react';
import useSeo from '../../hooks/useSeo';
import '../services/ServicePages.css';

const perfectFor = [
  { label: 'Beginners with no prior dance experience', note: 'Start from zero — no background needed.' },
  { label: 'Individual skill development', note: 'Targeted improvement on your weak areas.' },
  { label: 'Performance preparation', note: 'Get stage-ready for a specific event.' },
  { label: 'Competition preparation', note: 'Sharpen your technique for competitive stages.' },
  { label: 'Reels choreography', note: 'Create sharp, camera-ready content moves.' },
  { label: 'Special event performances', note: 'Weddings, surprises, birthdays and more.' },
  { label: 'Fitness through dance', note: 'Stay active and enjoy the process.' },
];

const process = [
  {
    icon: <ChatTeardrop size={32} weight="duotone" />,
    step: '01', title: 'CONSULTATION',
    desc: 'We start by understanding your goals, your experience level, preferred dance style and available schedule. This ensures your training plan is completely tailored to you.',
  },
  {
    icon: <Notepad size={32} weight="duotone" />,
    step: '02', title: 'PERSONALIZED PLAN',
    desc: 'Based on the consultation, we design a focused training plan — choosing the right style, setting milestones, and scheduling sessions that work for you.',
  },
  {
    icon: <PersonSimpleRun size={32} weight="duotone" />,
    step: '03', title: 'ONE-ON-ONE TRAINING',
    desc: 'Every session is 100% focused on you. Your instructor guides you through technique, rhythm, choreography and performance with full individual attention — no distractions.',
  },
  {
    icon: <ChartLineUp size={32} weight="duotone" />,
    step: '04', title: 'TRACK & GROW',
    desc: 'We monitor your progress across sessions — tracking technique, confidence and performance quality — and adjust the plan as you improve and grow.',
  },
];

const outcomes = [
  { icon: <Star size={28} weight="duotone" />, title: 'Strong Technique', desc: 'Build a solid foundation with correct form, rhythm and body control from day one.' },
  { icon: <PersonSimpleRun size={28} weight="duotone" />, title: 'Stage Confidence', desc: 'Learn to own your movement — perform with energy, presence and confidence.' },
  { icon: <ChartLineUp size={28} weight="duotone" />, title: 'Rapid Progress', desc: 'Personal attention means faster, more focused improvement compared to group classes.' },
];

const styles = ['HIP HOP', 'FREESTYLE', 'WESTERN', 'FOLK', 'CINEMATIC FOLK', 'BREAKING'];

const PersonalTraining = () => {
  useSeo(
    '1-on-1 Personal Dance Training & Coaching | Spark X Dance Studio',
    'Accelerate your dance progress with personalized, private 1-on-1 sessions. Custom training plans available online and offline in Sivakasi.'
  );

  return (
    <div>
    {/* ── Hero ── */}
    <section
      className="svc-hero"
      style={{ backgroundImage: 'url(/images/hero-dancer.png)' }}
    >
      <div className="svc-hero-overlay" />
      <div className="svc-hero-glow" />
      <div className="container text-center svc-hero-content">
        <span className="section-label-light">PERSONAL DANCE TRAINING</span>
        <h1 className="svc-hero-heading">
          ONE-ON-ONE.<br /><span className="gold-text">FOCUSED ON YOU.</span>
        </h1>
        <p className="svc-hero-sub">
          Personalized dance training designed entirely around your goals, your level and your preferred style —
          with complete individual attention every session.
        </p>
      </div>
      <div className="about-breadcrumb">
        <Link to="/" style={{ color: 'inherit' }}>HOME</Link><span className="bc-sep">/</span>
        <Link to="/services" style={{ color: 'inherit' }}>SERVICES</Link><span className="bc-sep">/</span>
        <span className="gold-text">PERSONAL TRAINING</span>
      </div>
    </section>

    {/* ── Perfect For + What's Included ── */}
    <section className="section-padding">
      <div className="container svc-two-col">
        {/* Perfect For */}
        <div>
          <span className="section-label">PERFECT FOR</span>
          <h2 className="heading-secondary" style={{ marginBottom: '2rem' }}>
            IS THIS RIGHT <span className="gold-text">FOR YOU?</span>
          </h2>
          <div className="offer-list">
            {perfectFor.map((item) => (
              <div key={item.label} className="offer-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '0.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div className="offer-dot" />
                  <strong style={{ fontSize: '0.95rem' }}>{item.label}</strong>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-light-gray)', paddingLeft: '1.25rem' }}>{item.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* What's Included */}
        <div>
          <span className="section-label">WHAT'S INCLUDED</span>
          <h2 className="heading-secondary" style={{ marginBottom: '2rem' }}>
            WHAT YOU <span className="gold-text">GET.</span>
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              'Complete individual attention every session',
              'Custom training plan based on your goals',
              'Technique correction and improvement feedback',
              'Choreography created for your level and style',
              'Flexible scheduling to match your availability',
              'Progress tracking across sessions',
              'Performance tips and stage presence coaching',
              'Dance style of your choice',
            ].map((item) => (
              <div key={item} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <CheckCircle size={20} weight="duotone" style={{ color: 'var(--primary-gold)', flexShrink: 0 }} />
                <span style={{ fontSize: '0.95rem', color: 'var(--text-dark-gray)' }}>{item}</span>
              </div>
            ))}
          </div>

          {/* Styles */}
          <div style={{ marginTop: '2rem' }}>
            <p style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '2px', color: 'var(--text-light-gray)', marginBottom: '0.75rem', textTransform: 'uppercase' }}>
              Available Styles
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {styles.map((s) => <span key={s} className="style-tag" style={{ fontSize: '0.72rem', padding: '0.3rem 1rem' }}>{s}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ── How It Works ── */}
    <section className="section-padding bg-light-gray">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-label">THE JOURNEY</span>
          <h2 className="heading-secondary">HOW PERSONAL TRAINING <span className="gold-text">WORKS.</span></h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
          {process.map((p, i) => (
            <div key={p.step} style={{ position: 'relative' }}>
              {i < process.length - 1 && (
                <div style={{
                  position: 'absolute', top: '1.75rem', right: '-0.75rem',
                  color: 'var(--primary-gold)', opacity: 0.4, fontSize: '1.2rem', zIndex: 1
                }}>→</div>
              )}
              <div className="svc-card" style={{ height: '100%' }}>
                <div className="svc-card-icon">{p.icon}</div>
                <p style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '2px', color: 'var(--primary-gold)', marginBottom: '0.4rem' }}>{p.step}</p>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Expected Outcomes ── */}
    <section className="section-padding" style={{ background: 'var(--bg-black)' }}>
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-label-light">RESULTS</span>
          <h2 className="heading-secondary" style={{ color: 'var(--text-white)' }}>
            WHAT YOU'LL <span className="gold-text">ACHIEVE.</span>
          </h2>
          <p style={{ color: '#bbb', marginTop: '1rem', maxWidth: 520, margin: '1rem auto 0' }}>
            Personal training accelerates your progress and delivers results you won't get in a group class setting.
          </p>
        </div>
        <div className="svc-three-col">
          {outcomes.map((o) => (
            <div key={o.title} className="reels-card" style={{ textAlign: 'center' }}>
              <div className="reels-icon">{o.icon}</div>
              <h3>{o.title}</h3>
              <p>{o.desc}</p>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: '3rem',
          background: 'rgba(212,175,55,0.06)',
          border: '1.5px solid rgba(212,175,55,0.2)',
          borderRadius: 'var(--radius-md)',
          padding: '2rem',
          textAlign: 'center',
        }}>
          <p style={{ color: '#ddd', fontSize: '1.1rem', lineHeight: 1.8, fontStyle: 'italic' }}>
            "Personal training at Spark X Dance Studio isn't just about learning steps — it's about understanding your own movement, 
            finding your style, and building the confidence to perform anywhere."
          </p>
          <p style={{ color: 'var(--primary-gold)', fontWeight: 700, marginTop: '1rem', fontSize: '0.85rem', letterSpacing: '1px' }}>
            — ###SPARK X DANCE STUDIOBRANDCAPS###
          </p>
        </div>
      </div>
    </section>

    {/* ── CTA ── */}
    <section className="svc-page-cta" style={{
      backgroundImage: 'linear-gradient(rgba(0,0,0,0.92),rgba(0,0,0,0.92)),url(/images/style-breaking.png)',
      backgroundSize: 'cover',
    }}>
      <div className="svc-page-cta-overlay" />
      <div className="container text-center svc-page-cta-content">
        <h2 className="heading-secondary">READY FOR YOUR OWN <span className="gold-text">TRAINING?</span></h2>
        <p>Get in touch and we'll set up your first personal session — tailored entirely to you.</p>
        <div className="cta-buttons">
          <button className="btn btn-primary">BOOK PERSONAL TRAINING</button>
          <Link to="/contact" className="btn btn-outline-gold">CONTACT US <ArrowRight size={18} weight="bold" /></Link>
        </div>
      </div>
    </section>
    </div>
  );
};

export default PersonalTraining;

