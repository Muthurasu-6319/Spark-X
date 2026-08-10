import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, InstagramLogo, YoutubeLogo, MusicNote, PlayCircle, Microphone, VideoCamera, CheckCircle, Lightning, Star } from '@phosphor-icons/react';
import useSeo from '../../hooks/useSeo';
import '../services/ServicePages.css';

const services = [
  {
    icon: <InstagramLogo size={30} weight="duotone" />,
    title: 'Instagram Reels',
    desc: 'Short-form, high-impact choreography crafted for Instagram Reels — clean moves, on-beat timing and visually engaging sequences designed to stop the scroll.',
  },
  {
    icon: <YoutubeLogo size={30} weight="duotone" />,
    title: 'YouTube Shorts & Social Content',
    desc: 'Choreography built for YouTube Shorts and cross-platform social media content — fast, punchy and optimized for maximum engagement.',
  },
  {
    icon: <MusicNote size={30} weight="duotone" />,
    title: 'Music Album Choreography',
    desc: 'Professional choreography for full music video and album projects — story-driven, cinematic and performance-polished for the camera.',
  },
  {
    icon: <VideoCamera size={30} weight="duotone" />,
    title: 'Promotional Videos',
    desc: 'Dance-based promotional content for brands, businesses and product launches — choreography that communicates your message through movement.',
  },
  {
    icon: <Microphone size={30} weight="duotone" />,
    title: 'Artist & Singer Projects',
    desc: 'Customized choreography for singers, artists and performers — built to match the mood, energy and vision of the music and the artist\'s identity.',
  },
  {
    icon: <PlayCircle size={30} weight="duotone" />,
    title: 'Creative Collaborations',
    desc: 'Open to any creative project — concept videos, short films, dance challenges, covers and experimental content. Bring your idea and we\'ll make it move.',
  },
];

const process = [
  { step: '01', title: 'CONCEPT', desc: 'We discuss your idea, the song, the mood, the platform and the creative vision. No idea is too big or too small.' },
  { step: '02', title: 'MUSIC SELECTION', desc: 'If the track isn\'t finalized, we help identify the right music — choosing moments, drops and beats that the choreography will hit on.' },
  { step: '03', title: 'CHOREOGRAPHY', desc: 'We design choreography that\'s built for the camera — sharp moves, clean transitions and visual moments that pop on screen.' },
  { step: '04', title: 'PRACTICE', desc: 'Dedicated rehearsal sessions to get the choreography sharp, polished and camera-ready — every frame matters.' },
  { step: '05', title: 'SHOOT', desc: 'You\'re ready. The choreography is locked. The movement is tight. Time to press record and create content that moves.' },
];

const whySparkX = [
  { title: 'Camera-First Choreography', desc: 'Every move is designed to look powerful on screen — angles, timing and visual impact are always considered.' },
  { title: 'Style Versatility', desc: 'We choreograph across all styles — Hip Hop, Freestyle, Folk, Cinematic and more — to match any song or creative direction.' },
  { title: 'Solo & Group Content', desc: 'Whether it\'s a solo reel or a full group video production, we scale the choreography to your team size and needs.' },
  { title: 'Quick Turnaround', desc: 'Content creators need speed. We work efficiently to get your choreography locked before your shoot date.' },
];

const contentTypes = [
  'Instagram Reels', 'YouTube Shorts', 'Music Videos', 'Album Projects',
  'Brand Promotions', 'Artist Collaborations', 'Dance Challenges', 'Short Films',
  'Wedding Surprises', 'Concept Videos', 'Flash Mob Videos', 'Cover Videos',
];

const ReelsAlbum = () => {
  useSeo(
    'Reels & Music Video Dance Choreography | Spark X Dance Studio',
    'Level up your social media presence. Camera-first choreography and video assistance for Instagram Reels, YouTube Shorts, and music albums.'
  );

  return (
    <div>
    {/* ── Cinematic Hero ── */}
    <section
      className="svc-hero"
      style={{
        backgroundImage: 'url(/images/style-hiphop.png)',
        minHeight: '78vh',
      }}
    >
      <div className="svc-hero-overlay" />
      <div className="svc-hero-glow" />
      <div className="container text-center svc-hero-content">
        <span className="section-label-light">REELS & ALBUM CHOREOGRAPHY</span>
        <h1 className="svc-hero-heading" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}>
          CREATE.<br />MOVE.<br /><span className="gold-text">GO VIRAL.</span>
        </h1>
        <p className="svc-hero-sub">
          Creative choreography designed for social media content, music videos and professional projects —
          built for the camera, crafted for impact.
        </p>
      </div>
      <div className="about-breadcrumb">
        <Link to="/" style={{ color: 'inherit' }}>HOME</Link><span className="bc-sep">/</span>
        <Link to="/services" style={{ color: 'inherit' }}>SERVICES</Link><span className="bc-sep">/</span>
        <span className="gold-text">REELS & ALBUM CHOREOGRAPHY</span>
      </div>
    </section>

    {/* ── Services — Dark Section ── */}
    <section className="reels-dark-section">
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="text-center mb-5">
          <span className="section-label-light">WHAT WE DO</span>
          <h2 className="heading-secondary" style={{ color: 'var(--text-white)' }}>
            CONTENT THAT <span className="gold-text">MOVES.</span>
          </h2>
          <p style={{ color: '#bbb', marginTop: '1rem', maxWidth: 560, margin: '1rem auto 0' }}>
            From quick Reels to full music video productions — Spark X Dance Studio creates choreography that works on screen, 
            not just on stage.
          </p>
        </div>
        <div className="svc-three-col">
          {services.map((s) => (
            <div className="reels-card" key={s.title}>
              <div className="reels-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Content Types Tag Cloud ── */}
    <section className="section-padding bg-light-gray">
      <div className="container text-center">
        <span className="section-label">CONTENT WE CREATE</span>
        <h2 className="heading-secondary mb-5">WHAT KIND OF <span className="gold-text">CONTENT?</span></h2>
        <div className="style-tag-row">
          {contentTypes.map((c) => <span key={c} className="style-tag">{c}</span>)}
        </div>
      </div>
    </section>

    {/* ── Process — Light ── */}
    <section className="section-padding">
      <div className="container text-center">
        <span className="section-label">THE WORKFLOW</span>
        <h2 className="heading-secondary mb-5">FROM IDEA TO <span className="gold-text">CAMERA.</span></h2>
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

    {/* ── Why Spark X Dance Studio for Content ── */}
    <section className="section-padding" style={{ background: 'var(--bg-black)' }}>
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-label-light">WHY SPARK X DANCE STUDIO?</span>
          <h2 className="heading-secondary" style={{ color: 'var(--text-white)' }}>
            WHY CREATORS CHOOSE <span className="gold-text">SPARK X DANCE STUDIO.</span>
          </h2>
        </div>
        <div className="svc-two-col-eq">
          {whySparkX.map((w) => (
            <div key={w.title} className="reels-card" style={{ textAlign: 'left', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <CheckCircle size={28} weight="duotone" style={{ color: 'var(--primary-gold)', flexShrink: 0, marginTop: '0.15rem' }} />
              <div>
                <h3 style={{ textAlign: 'left', marginBottom: '0.4rem' }}>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div style={{
          marginTop: '3rem',
          background: 'rgba(212,175,55,0.06)',
          border: '1.5px solid rgba(212,175,55,0.2)',
          borderRadius: 'var(--radius-md)',
          padding: '2.5rem',
          textAlign: 'center',
        }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            {[
              { icon: <InstagramLogo size={22} weight="fill" />, label: 'Instagram Reels' },
              { icon: <YoutubeLogo size={22} weight="fill" />, label: 'YouTube Shorts' },
              { icon: <MusicNote size={22} weight="fill" />, label: 'Music Videos' },
              { icon: <VideoCamera size={22} weight="fill" />, label: 'Brand Content' },
            ].map((item) => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-gold)', fontSize: '0.85rem', fontWeight: 700 }}>
                {item.icon} {item.label}
              </div>
            ))}
          </div>
          <p style={{ color: '#ddd', fontSize: '1.05rem', lineHeight: 1.8, fontStyle: 'italic', maxWidth: 640, margin: '0 auto' }}>
            "Good choreography on camera isn't just about the moves — it's about timing, framing and understanding 
            what the music demands. That's what Spark X Dance Studio brings to every content project."
          </p>
          <p style={{ color: 'var(--primary-gold)', fontWeight: 700, marginTop: '1rem', fontSize: '0.85rem', letterSpacing: '1px' }}>
            — ###SPARK X DANCE STUDIOBRANDCAPS###
          </p>
        </div>
      </div>
    </section>

    {/* ── CTA ── */}
    <section className="svc-page-cta" style={{
      backgroundImage: 'linear-gradient(rgba(0,0,0,0.95),rgba(0,0,0,0.95)),url(/images/style-western.png)',
      backgroundSize: 'cover',
    }}>
      <div className="svc-page-cta-overlay" />
      <div className="container text-center svc-page-cta-content">
        <h2 className="heading-secondary">HAVE A SONG OR <span className="gold-text">PROJECT?</span></h2>
        <p>Tell us your idea — the song, the platform, the vision — and let's make it move.</p>
        <div className="cta-buttons">
          <button className="btn btn-primary">TALK TO SPARK X DANCE STUDIO</button>
          <Link to="/contact" className="btn btn-outline-gold">CONTACT US <ArrowRight size={18} weight="bold" /></Link>
        </div>
      </div>
    </section>
    </div>
  );
};

export default ReelsAlbum;

