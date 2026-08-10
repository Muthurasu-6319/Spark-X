import React from 'react';
import { Link } from 'react-router-dom';
import useSeo from '../hooks/useSeo';
import {
  ArrowRight,
  MapPin,
  Phone,
  InstagramLogo,
  Student,
  PersonSimpleRun,
  UsersThree,
  Star,
  MusicNotes,
  FireSimple,
  Lightning,
  SmileyWink,
  Medal,
  Heart,
  Heartbeat,
} from '@phosphor-icons/react';
import './About.css';

/* ── 1. Hero ─────────────────────────────────────────── */
const AboutHero = () => (
  <section className="about-hero">
    <div className="about-hero-overlay" />
    <div className="about-hero-content container text-center">
      <span className="about-label">ABOUT SPARK X DANCE STUDIO</span>
      <h1 className="about-hero-heading">WHERE PASSION<br />MEETS <span className="gold-text">MOVEMENT.</span></h1>
      <p className="about-hero-sub">
        More than a dance studio. A space to learn, express, perform and grow — with online classes available globally.
      </p>
    </div>
    <div className="about-breadcrumb">
      <span>HOME</span>
      <span className="bc-sep">/</span>
      <span className="gold-text">ABOUT</span>
    </div>
  </section>
);

/* ── 2. Our Story ────────────────────────────────────── */
const OurStory = () => (
  <section className="about-story section-padding">
    <div className="container about-story-grid">
      <div className="about-story-img">
        <img
          src="/images/owner-teaching.png"
          alt="Spark X Dance Studio Owner teaching students"
        />
      </div>
      <div className="about-story-text">
        <span className="section-label">OUR STORY</span>
        <h2 className="heading-secondary">IT STARTS WITH <span className="gold-text">A SPARK.</span></h2>
        <p>
          Spark X Dance Studio is a space created for people who love dance, want to learn, and
          want to express themselves through movement.
        </p>
        <p>
          From beginners taking their first steps to passionate dancers looking to sharpen their
          skills, Spark X Dance Studio welcomes Kids, Teens and Adults across different levels.
        </p>
        <p>
          Our goal is simple — to give every student a structured, energetic and supportive
          environment where they can discover their rhythm and grow as performers.
        </p>
        <button className="btn btn-outline-dark mt-4">
          DISCOVER OUR CLASSES <ArrowRight size={18} weight="bold" />
        </button>
      </div>
    </div>
  </section>
);

/* ── 3. What Spark X Dance Studio Stands For ───────────────────────── */
const StandsFor = () => {
  const values = [
    { icon: <SmileyWink size={36} weight="duotone" />, title: 'CONFIDENCE', desc: 'Express yourself without hesitation.' },
    { icon: <Medal size={36} weight="duotone" />, title: 'DISCIPLINE', desc: 'Build consistency through practice.' },
    { icon: <Lightning size={36} weight="duotone" />, title: 'CREATIVITY', desc: 'Find your own movement and style.' },
    { icon: <Star size={36} weight="duotone" />, title: 'PERFORMANCE', desc: 'Learn to own the stage.' },
    { icon: <Heartbeat size={36} weight="duotone" />, title: 'FITNESS', desc: 'Stay active while doing what you love.' },
  ];

  return (
    <section className="stands-for section-padding dark-section">
      <div className="container text-center">
        <span className="section-label-light">OUR VALUES</span>
        <h2 className="heading-secondary mb-5">MORE THAN JUST <span className="gold-text">DANCE.</span></h2>
        <div className="values-grid">
          {values.map((v, i) => (
            <div className="value-card" key={i}>
              <div className="value-icon">{v.icon}</div>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ── 4. Training Philosophy ──────────────────────────── */
const TrainingPhilosophy = () => {
  const steps = [
    { num: '01', title: 'LEARN', desc: 'Understand the fundamentals and techniques.' },
    { num: '02', title: 'MOVE', desc: 'Develop rhythm, coordination and body control.' },
    { num: '03', title: 'PERFORM', desc: 'Build confidence through performances and choreography.' },
    { num: '04', title: 'GROW', desc: 'Keep improving and discover your unique style.' },
  ];

  return (
    <section className="philosophy section-padding">
      <div className="container text-center">
        <span className="section-label">OUR APPROACH</span>
        <h2 className="heading-secondary mb-5">
          LEARN. MOVE. PERFORM. <span className="gold-text">GROW.</span>
        </h2>
        <div className="timeline">
          {steps.map((step, i) => (
            <React.Fragment key={i}>
              <div className="timeline-step">
                <div className="step-number">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
              {i < steps.length - 1 && <div className="timeline-connector" />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ── 5. Who Can Join ─────────────────────────────────── */
const WhoCanJoin = () => (
  <section className="who-join section-padding dark-section">
    <div className="container text-center">
      <span className="section-label-light">AGE GROUPS</span>
      <h2 className="heading-secondary mb-5">EVERY AGE. <span className="gold-text">EVERY LEVEL.</span></h2>
      <div className="join-grid">
        <div className="join-card">
          <Student size={48} weight="duotone" className="join-icon" />
          <h3>KIDS</h3>
          <p className="join-age">4–12 YEARS</p>
          <p>Fun and engaging dance training designed to develop movement, confidence and creativity.</p>
        </div>
        <div className="join-card">
          <PersonSimpleRun size={48} weight="duotone" className="join-icon" />
          <h3>TEENS</h3>
          <p className="join-age">13–18 YEARS</p>
          <p>Energetic training focused on technique, choreography, performance and self-expression.</p>
        </div>
        <div className="join-card">
          <UsersThree size={48} weight="duotone" className="join-icon" />
          <h3>ADULTS</h3>
          <p className="join-age">18+ YEARS</p>
          <p>Learn new styles, stay active and enjoy the energy of dance.</p>
        </div>
      </div>

      <div className="all-levels-banner">
        <Star size={24} weight="fill" className="gold-text" />
        <span>ALL LEVELS WELCOME</span>
        <Star size={24} weight="fill" className="gold-text" />
        <p>Beginner &bull; Intermediate &bull; Advanced</p>
        <p className="levels-note">You don't need to be a dancer to start. You just need the willingness to move.</p>
      </div>
    </div>
  </section>
);

/* ── 6. Dance Styles ─────────────────────────────────── */
const DanceStyles = () => {
  const styles = ['HIP HOP', 'FREESTYLE', 'WESTERN', 'FOLK', 'CINEMATIC FOLK', 'BREAKING'];
  return (
    <section className="about-styles section-padding">
      <div className="container text-center">
        <span className="section-label">WHAT WE TEACH</span>
        <h2 className="heading-secondary mb-5">FIND YOUR <span className="gold-text">RHYTHM.</span></h2>
        <div className="style-tags">
          {styles.map((s, i) => (
            <span className="style-tag" key={i}>{s}</span>
          ))}
        </div>
        <Link to="/classes" className="btn btn-outline-dark mt-5" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          EXPLORE ALL CLASSES <ArrowRight size={18} weight="bold" />
        </Link>
      </div>
    </section>
  );
};

/* ── 7. Why Choose Spark X Dance Studio ────────────────────────────── */
const WhyChoose = () => {
  const reasons = [
    { icon: <Medal size={28} weight="duotone" />, title: 'Professional Guidance', desc: 'Learn with structured training and proper technique.' },
    { icon: <UsersThree size={28} weight="duotone" />, title: 'Age-Based Batches', desc: 'Training environments designed around different age groups.' },
    { icon: <Star size={28} weight="duotone" />, title: 'Performance Opportunities', desc: 'Get opportunities to showcase what you learn.' },
    { icon: <Heart size={28} weight="duotone" />, title: 'Personal Growth', desc: 'Build confidence, discipline and creativity through dance.' },
    { icon: <MusicNotes size={28} weight="duotone" />, title: 'Multiple Dance Styles', desc: 'Explore different styles and discover what fits you.' },
    { icon: <FireSimple size={28} weight="duotone" />, title: 'Supportive Environment', desc: 'A welcoming space for beginners and experienced dancers.' },
  ];

  return (
    <section className="why-choose section-padding bg-light-gray">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-label">WHY SPARK X DANCE STUDIO</span>
          <h2 className="heading-secondary">TRAINING THAT <span className="gold-text">MOVES WITH YOU.</span></h2>
        </div>
        <div className="why-choose-grid">
          {reasons.map((r, i) => (
            <div className="why-choose-card" key={i}>
              <div className="why-choose-icon">{r.icon}</div>
              <div>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ── 8. Performance & Opportunities ──────────────────── */
const Performances = () => (
  <section className="perf-section dark-section">
    <div className="perf-bg">
      <div className="perf-overlay" />
      <div className="container perf-content text-center">
        <span className="section-label-light">OPPORTUNITIES</span>
        <h2 className="heading-secondary mb-5">FROM PRACTICE TO <span className="gold-text">PERFORMANCE.</span></h2>
        <p className="perf-intro">Spark X Dance Studio students can get opportunities through:</p>
        <ul className="perf-list">
          {[
            'Stage performances',
            'School & college programs',
            'Special events & showcases',
            'Choreography projects',
            'Reels & creative projects',
            'Album choreography',
          ].map((item, i) => (
            <li key={i}><span className="perf-bullet">✦</span>{item}</li>
          ))}
        </ul>
        <Link to="/services" className="btn btn-outline-gold mt-5" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          EXPLORE OUR SERVICES <ArrowRight size={18} weight="bold" />
        </Link>
      </div>
    </div>
  </section>
);

/* ── 9. Studio Experience ────────────────────────────── */
const StudioExperience = () => (
  <section className="studio-exp section-padding">
    <div className="container text-center">
      <span className="section-label">THE EXPERIENCE</span>
      <h2 className="heading-secondary mb-5">THE SPARK X DANCE STUDIO <span className="gold-text">EXPERIENCE.</span></h2>
      <div className="exp-grid">
        {[
          { title: 'TRAIN', desc: 'Dance classes & practice sessions.', img: '/images/owner-teaching.png' },
          { title: 'CREATE', desc: 'Choreography & creative projects.', img: '/images/style-freestyle.png' },
          { title: 'PERFORM', desc: 'Stage and performance opportunities.', img: '/images/hero-dancer.png' },
        ].map((card, i) => (
          <div className="exp-card" key={i}>
            <div className="exp-img" style={{ backgroundImage: `url(${card.img})` }} />
            <div className="exp-info">
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ── 10. Strong CTA ──────────────────────────────────── */
const AboutCTA = () => (
  <section className="about-cta dark-section">
    <div className="about-cta-overlay" />
    <div className="container text-center about-cta-content">
      <h2 className="cta-big-heading">YOUR JOURNEY STARTS WITH <span className="gold-text">ONE STEP.</span></h2>
      <p>Ready to discover your rhythm?</p>
      <div className="cta-buttons">
        <button className="btn btn-primary">BOOK A FREE TRIAL</button>
        <Link to="/schedule" className="btn btn-outline-gold" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          VIEW CLASS SCHEDULE <ArrowRight size={18} weight="bold" />
        </Link>
      </div>
    </div>
  </section>
);

/* ── 11. Mini Location ───────────────────────────────── */
const AboutLocation = () => (
  <section className="about-location section-padding bg-light-gray">
    <div className="container text-center">
      <h3 className="location-title-sm">###SPARK X DANCE STUDIOBRANDCAPS###</h3>
      <div className="about-contact-row">
        <span><MapPin size={20} className="gold-text" weight="fill" /> Gnana Giri Road, Opposite to Jaycees Play School, Near Palaniandavar Theatre, Sivakasi.</span>
        <span><Phone size={20} className="gold-text" weight="fill" /> 97895 01288</span>
        <span><InstagramLogo size={20} className="gold-text" weight="fill" /> @sparkx_dancestudio</span>
      </div>
      <a
        href="https://maps.google.com/?q=Spark X Dance Studio+Dance+Studio+Gnana+Giri+Road+Sivakasi"
        target="_blank"
        rel="noreferrer"
        className="btn btn-outline-dark mt-4"
        style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
      >
        GET DIRECTIONS <ArrowRight size={18} weight="bold" />
      </a>
    </div>
  </section>
);

/* ── Page Assembly ───────────────────────────────────── */
const About = () => {
  useSeo(
    'About Our Dance Studio & Trainers in Sivakasi',
    'Discover the story behind Spark X Dance Studio – the best dance studio in Sivakasi. Professional trainers, structured batches for Kids, Teens & Adults.',
    'dance studio Sivakasi, dance trainer Sivakasi, best dance school Sivakasi, Spark X Dance Studio about'
  );

  return (
    <div className="about-page">
      <AboutHero />
      <OurStory />
      <StandsFor />
      <TrainingPhilosophy />
      <WhoCanJoin />
      <DanceStyles />
      <WhyChoose />
      <Performances />
      <StudioExperience />
      <AboutCTA />
      <AboutLocation />
    </div>
  );
};

export default About;

