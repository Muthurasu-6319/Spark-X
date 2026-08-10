import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Clock, ArrowRight, Sparkle } from '@phosphor-icons/react';
import useSeo from '../hooks/useSeo';
import './Events.css';

const upcomingEvents = [
  {
    id: 'event-1',
    title: 'Spark X Dance Studio Annual Dance Showcase 2024',
    date: 'December 15, 2024',
    time: '6:00 PM onwards',
    location: 'Palaniandavar Theatre Grounds, Sivakasi',
    desc: 'The grandest stage of the year. Our students across all age groups and levels perform choreographed routines live on stage in front of families, friends, and special guests.',
    img: '/images/hero-dancer.png',
    tag: 'ANNUAL SHOWCASE'
  },
  {
    id: 'event-2',
    title: 'Hip Hop & Urban Style Workshop',
    date: 'November 10, 2024',
    time: '4:00 PM – 7:00 PM',
    location: 'Spark X Dance Studio Main Studio, Sivakasi',
    desc: 'A 3-hour intensive workshop covering grooves, foundations, and a custom urban routine. Open to intermediate level dancers looking to level up their performance skills.',
    img: '/images/style-hiphop.png',
    tag: 'WORKSHOP'
  }
];

const pastEvents = [
  {
    title: 'Summer Dance Camp 2024',
    date: 'May 1 – May 25, 2024',
    desc: 'A month-long intensive camp for Kids and Teens, concluding with a mini showcase. Focus was on Western, Hip Hop, and Cinematic Folk styles.',
    img: '/images/style-freestyle.png'
  },
  {
    title: 'World Dance Day Celebration',
    date: 'April 29, 2024',
    desc: 'An open-floor event celebrating the joy of movement, featuring special performances by our instructors and guest choreographers.',
    img: '/images/owner-teaching.png'
  },
  {
    title: 'Freestyle Dance Battle vol.1',
    date: 'January 14, 2024',
    desc: 'Our first indoor studio battle. Students challenged each other in 1v1 freestyle rounds, judged by our guest trainers.',
    img: '/images/style-breaking.png'
  }
];

const Events = () => {
  useSeo(
    'Upcoming Dance Events, Battles & Workshops | Spark X Dance Studio',
    'Stay updated on our annual showcase, dance battle volumes, workshops, and intensive camps happening at Spark X Dance Studio in Sivakasi.'
  );

  return (
    <div className="events-page">
      {/* ── Hero ── */}
      <section className="events-hero">
        <div className="events-hero-overlay" />
        <div className="container text-center events-hero-content">
          <span className="section-label-light">SPARK X DANCE STUDIO EVENTS</span>
          <h1 className="events-hero-heading">
            FEEL THE <span className="gold-text">ENERGY.</span>
          </h1>
          <p className="events-hero-sub">
            From annual showcases and dance battles to intensives and workshops — see what's happening at Spark X Dance Studio.
          </p>
        </div>
        <div className="about-breadcrumb">
          <span>HOME</span><span className="bc-sep">/</span>
          <span className="gold-text">EVENTS</span>
        </div>
      </section>

      {/* ── Upcoming Events ── */}
      <section className="upcoming-events-section section-padding">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label">UPCOMING EVENTS</span>
            <h2 className="heading-secondary">JOIN THE <span className="gold-text">SPARK.</span></h2>
          </div>

          <div className="events-list-wrapper">
            {upcomingEvents.map((evt) => (
              <div className="upcoming-event-row" key={evt.id}>
                <div className="event-img-box">
                  <img src={evt.img} alt={evt.title} />
                  <span className="event-tag-badge">{evt.tag}</span>
                </div>
                <div className="event-content-box">
                  <h3 className="event-title-main">{evt.title}</h3>
                  <p className="event-desc-main">{evt.desc}</p>
                  
                  <div className="event-meta-grid">
                    <div className="meta-item-box">
                      <Calendar size={18} className="gold-text" />
                      <span>{evt.date}</span>
                    </div>
                    <div className="meta-item-box">
                      <Clock size={18} className="gold-text" />
                      <span>{evt.time}</span>
                    </div>
                    <div className="meta-item-box">
                      <MapPin size={18} className="gold-text" />
                      <span>{evt.location}</span>
                    </div>
                  </div>

                  <div className="event-action-row">
                    <Link to="/contact" className="btn btn-primary">
                      REGISTER / ENQUIRE
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Highlight Section ── */}
      <section className="events-highlight dark-section section-padding">
        <div className="container text-center">
          <Sparkle size={48} weight="duotone" className="highlight-icon mb-4" />
          <h2 className="heading-secondary mb-4">WANT TO HOST A WORKSHOP?</h2>
          <p className="highlight-sub mb-5">
            We regularly collaborate with guest choreographers, dancers, and institutions to bring high-quality workshops to Sivakasi. Contact us if you are looking to host an event.
          </p>
          <Link to="/contact" className="btn btn-outline-gold">
            GET IN TOUCH <ArrowRight size={18} weight="bold" />
          </Link>
        </div>
      </section>

      {/* ── Past Events ── */}
      <section className="past-events-section section-padding">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label">PAST EVENTS</span>
            <h2 className="heading-secondary">MEMORIES IN <span className="gold-text">MOTION.</span></h2>
          </div>

          <div className="past-events-grid">
            {pastEvents.map((evt, idx) => (
              <div className="past-event-card" key={idx}>
                <div className="past-event-img" style={{ backgroundImage: `url(${evt.img})` }}>
                  <div className="past-event-overlay-gradient" />
                </div>
                <div className="past-event-info">
                  <span className="past-event-date">{evt.date}</span>
                  <h3>{evt.title}</h3>
                  <p>{evt.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;

