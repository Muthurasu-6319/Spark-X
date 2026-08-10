import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, Users, ChartBar, Clock, ArrowLeft } from '@phosphor-icons/react';
import useSeo from '../hooks/useSeo';
import './DetailPages.css';

const classData = {
  'hip-hop': {
    name: 'HIP HOP',
    tags: ['Urban', 'Energetic', 'Powerful'],
    overview: 'Hip Hop at Spark X Dance Studio is a high-energy urban dance class covering grooves, foundation moves, freestyle and choreography. Students develop rhythm, confidence and body control through structured sessions.',
    learn: ['Basic grooves and body movement', 'Hip hop foundation techniques', 'Freestyle and improv skills', 'Group choreography', 'Stage presence and performance'],
    suitable: 'Teens & Adults',
    level: 'Beginner → Advanced',
    img: '/images/style-hiphop.png',
    batches: [
      { batch: 'Weekday – Teens', time: '7:00 PM – 8:00 PM', days: 'Mon / Wed / Fri' },
    ],
  },
  'freestyle': {
    name: 'FREESTYLE',
    tags: ['Creative', 'Expressive', 'Dynamic'],
    overview: 'Freestyle at Spark X Dance Studio helps you develop your personal movement vocabulary. This class focuses on creative self-expression, musicality and individual style development.',
    learn: ['Movement exploration', 'Musicality and timing', 'Improv techniques', 'Personal style development', 'Freestyle battle fundamentals'],
    suitable: 'Teens & Adults',
    level: 'All Levels',
    img: '/images/style-freestyle.png',
    batches: [
      { batch: 'Weekday – Teens', time: '7:00 PM – 8:00 PM', days: 'Mon / Wed / Fri' },
    ],
  },
  'western': {
    name: 'WESTERN',
    tags: ['Modern', 'Stylish', 'High Energy'],
    overview: 'Western dance at Spark X Dance Studio combines contemporary movement styles with modern choreography. Students learn popular dance forms performed in music videos and stage productions.',
    learn: ['Contemporary movement basics', 'Western choreography', 'Stage performance techniques', 'Group synchronization', 'Music video style choreography'],
    suitable: 'Kids, Teens & Adults',
    level: 'Beginner → Advanced',
    img: '/images/style-western.png',
    batches: [
      { batch: 'Weekday – Kids', time: '6:00 PM – 7:00 PM', days: 'Mon / Wed / Fri' },
      { batch: 'Weekend – Kids', time: '4:30 PM – 6:00 PM', days: 'Sat / Sun' },
    ],
  },
  'folk': {
    name: 'FOLK',
    tags: ['Traditional', 'Powerful', 'Cultural'],
    overview: 'Folk dance at Spark X Dance Studio celebrates traditional movement forms with high energy and cultural pride. Students develop strength, coordination and a deep connection to traditional art.',
    learn: ['Traditional folk footwork', 'Energetic group formations', 'Cultural expression', 'Costume and performance prep', 'Competition choreography'],
    suitable: 'Kids, Teens & Adults',
    level: 'Beginner → Advanced',
    img: '/images/style-folk.png',
    batches: [
      { batch: 'Weekend – Kids', time: '4:30 PM – 6:00 PM', days: 'Sat / Sun' },
    ],
  },
  'cinematic-folk': {
    name: 'CINEMATIC FOLK',
    tags: ['Folk', 'Cinema', 'Performance'],
    overview: 'Cinematic Folk at Spark X Dance Studio fuses traditional folk energy with cinematic choreography. A unique style that creates powerful performance pieces ideal for stage and screen.',
    learn: ['Folk foundation movements', 'Cinematic storytelling through dance', 'Advanced formations', 'Stage lighting awareness', 'High-impact performance choreography'],
    suitable: 'Teens & Adults',
    level: 'Intermediate → Advanced',
    img: '/images/style-cinematic-folk.png',
    batches: [
      { batch: 'Weekend – Teens', time: '6:00 PM – 7:30 PM', days: 'Sat / Sun' },
    ],
  },
  'breaking': {
    name: 'BREAKING',
    tags: ['Power', 'Footwork', 'Control'],
    overview: 'Breaking at Spark X Dance Studio introduces students to the foundational elements of breakdancing including toprock, footwork, freezes and power moves in a safe, structured environment.',
    learn: ['Toprock basics', 'Footwork patterns', 'Downrock techniques', 'Basic freezes', 'Power move introduction'],
    suitable: 'Teens & Adults',
    level: 'Beginner → Advanced',
    img: '/images/style-breaking.png',
    batches: [
      { batch: 'Weekday – Teens', time: '7:00 PM – 8:00 PM', days: 'Mon / Wed / Fri' },
    ],
  },
};

const ClassDetail = () => {
  const { classId } = useParams();
  const cls = classData[classId];

  useSeo(
    cls ? `${cls.name} Dance Classes in Sivakasi` : 'Dance Class Details',
    cls ? `Join our high-energy ${cls.name} dance classes in Sivakasi at Spark X Dance Studio. Learn ${cls.learn.join(', ')} with professional trainers.` : 'Spark X Dance Studio class details.'
  );

  if (!cls) return (
    <div style={{ padding: '8rem 2rem', textAlign: 'center' }}>
      <h2>Class not found.</h2>
      <Link to="/classes" className="btn btn-outline-dark" style={{ marginTop: '2rem', display: 'inline-flex' }}>
        <ArrowLeft size={18} /> BACK TO CLASSES
      </Link>
    </div>
  );

  return (
    <div className="class-detail-page">
      {/* Hero */}
      <section className="class-detail-hero" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.7),rgba(0,0,0,0.7)), url(${cls.img})` }}>
        <div className="class-detail-hero-overlay" />
        <div className="container class-detail-hero-content">
          <Link to="/classes" className="back-link"><ArrowLeft size={18} /> ALL CLASSES</Link>
          <div className="class-detail-tags">
            {cls.tags.map((t) => <span key={t} className="class-tag">{t}</span>)}
          </div>
          <h1 className="class-detail-name">{cls.name}</h1>
          <div className="class-detail-meta">
            <span><Users size={16} weight="fill" /> {cls.suitable}</span>
            <span><ChartBar size={16} weight="fill" /> {cls.level}</span>
          </div>
          <div className="detail-breadcrumb">
            <span>HOME</span><span className="bc-sep">/</span>
            <Link to="/classes" style={{ color: 'inherit' }}>CLASSES</Link>
            <span className="bc-sep">/</span>
            <span className="gold-text">{cls.name}</span>
          </div>
        </div>
      </section>

      <div className="class-detail-body container section-padding">
        <div className="class-detail-grid">
          <div className="class-detail-main">
            {/* Overview */}
            <div className="detail-block">
              <span className="section-label">CLASS OVERVIEW</span>
              <p className="detail-overview">{cls.overview}</p>
            </div>
            {/* What You'll Learn */}
            <div className="detail-block">
              <span className="section-label">WHAT YOU'LL LEARN</span>
              <ul className="learn-list">
                {cls.learn.map((item, i) => (
                  <li key={i}><span className="learn-bullet">✦</span>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="class-detail-sidebar">
            {/* Batches */}
            <div className="sidebar-card">
              <h3>AVAILABLE BATCHES</h3>
              {cls.batches.map((b, i) => (
                <div className="sidebar-batch" key={i}>
                  <p className="sidebar-batch-name">{b.batch}</p>
                  <p className="sidebar-batch-time"><Clock size={14} /> {b.time}</p>
                  <p className="sidebar-batch-days">{b.days}</p>
                </div>
              ))}
            </div>
            {/* CTA */}
            <div className="sidebar-cta">
              <button className="btn btn-primary" style={{ width: '100%' }}>BOOK A FREE TRIAL</button>
              <Link to="/schedule" className="btn btn-outline-dark" style={{ width: '100%', marginTop: '0.75rem', display: 'inline-flex' }}>
                VIEW FULL SCHEDULE <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassDetail;

