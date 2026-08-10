import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Users } from '@phosphor-icons/react';
import useSeo from '../hooks/useSeo';
import './Schedule.css';

const weekdayBatches = [
  {
    group: 'KIDS',
    age: '4–12 YEARS',
    time: '6:00 PM – 7:00 PM',
    days: 'Mon • Wed • Fri',
    styles: ['Western', 'Folk'],
    available: true,
  },
  {
    group: 'TEENS',
    age: '13–18 YEARS',
    time: '7:00 PM – 8:00 PM',
    days: 'Mon • Wed • Fri',
    styles: ['Hip Hop', 'Freestyle', 'Breaking'],
    available: true,
  },
  {
    group: 'ADULTS',
    age: '18+ YEARS',
    time: 'Timing to be announced',
    days: 'Mon • Wed • Fri',
    styles: ['All Styles'],
    available: false,
  },
];

const weekendBatches = [
  {
    group: 'KIDS',
    age: '4–12 YEARS',
    time: '4:30 PM – 6:00 PM',
    days: 'Sat • Sun',
    styles: ['Western', 'Folk', 'Cinematic Folk'],
    available: true,
  },
  {
    group: 'TEENS',
    age: '13–18 YEARS',
    time: '6:00 PM – 7:30 PM',
    days: 'Sat • Sun',
    styles: ['Hip Hop', 'Freestyle', 'Western'],
    available: true,
  },
  {
    group: 'ADULTS',
    age: '18+ YEARS',
    time: 'Timing to be announced',
    days: 'Sat • Sun',
    styles: ['All Styles'],
    available: false,
  },
];

const ageFilters = ['ALL', 'KIDS', 'TEENS', 'ADULTS'];

const BatchCard = ({ batch }) => (
  <div className={`batch-card ${!batch.available ? 'tba' : ''}`}>
    <div className="batch-group-tag">{batch.group}</div>
    <div className="batch-body">
      <p className="batch-age">{batch.age}</p>
      <div className={`batch-time ${!batch.available ? 'tba-text' : ''}`}>
        <Clock size={20} weight="duotone" />
        <span>{batch.time}</span>
      </div>
      <div className="batch-days">
        <Users size={16} weight="fill" />
        <span>{batch.days}</span>
      </div>
      <div className="batch-styles">
        {batch.styles.map((s) => (
          <span key={s} className="batch-style-chip">{s}</span>
        ))}
      </div>
      {batch.available ? (
        <button className="btn btn-primary batch-btn">BOOK A FREE TRIAL</button>
      ) : (
        <button className="btn btn-outline-dark batch-btn" disabled>COMING SOON</button>
      )}
    </div>
  </div>
);

const Schedule = () => {
  useSeo(
    'Dance Class Schedule & Timings | Spark X Dance Studio',
    'Check out our weekly dance class schedule for Kids, Teens, and Adults. Find weekday and weekend batches for Hip Hop, Western, and Folk dance.'
  );

  const [ageFilter, setAgeFilter] = useState('ALL');

  const filterBatches = (batches) =>
    batches.filter(
      (b) => ageFilter === 'ALL' || b.group === ageFilter
    );

  return (
    <div className="schedule-page">
      {/* ── Hero ── */}
      <section className="schedule-hero">
        <div className="schedule-hero-overlay" />
        <div className="container text-center schedule-hero-content">
          <span className="section-label-light">CLASS SCHEDULE</span>
          <h1 className="schedule-hero-heading">
            FIND YOUR PERFECT <span className="gold-text">BATCH.</span>
          </h1>
          <p className="schedule-hero-sub">
            Choose a schedule that fits your routine and start your dance journey.
          </p>
        </div>
        <div className="about-breadcrumb">
          <span>HOME</span><span className="bc-sep">/</span>
          <span>CLASSES</span><span className="bc-sep">/</span>
          <span className="gold-text">SCHEDULE</span>
        </div>
      </section>

      {/* ── Filter ── */}
      <div className="schedule-filter-bar">
        <div className="container">
          <span className="filter-label">Filter by Age Group</span>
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

      {/* ── Weekday Batch ── */}
      <section className="batch-section section-padding">
        <div className="container">
          <div className="batch-section-header">
            <div>
              <span className="section-label">WEEKDAY BATCH</span>
              <h2 className="heading-secondary">MONDAY &bull; WEDNESDAY &bull; FRIDAY</h2>
            </div>
            <div className="batch-day-badge">MON / WED / FRI</div>
          </div>
          <div className="batch-grid">
            {filterBatches(weekdayBatches).map((b) => (
              <BatchCard key={b.group + 'wd'} batch={b} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="schedule-divider">
        <span>✦ WEEKEND BATCH ✦</span>
      </div>

      {/* ── Weekend Batch ── */}
      <section className="batch-section section-padding bg-light-gray">
        <div className="container">
          <div className="batch-section-header">
            <div>
              <span className="section-label">WEEKEND BATCH</span>
              <h2 className="heading-secondary">SATURDAY &bull; SUNDAY</h2>
            </div>
            <div className="batch-day-badge">SAT / SUN</div>
          </div>
          <div className="batch-grid">
            {filterBatches(weekendBatches).map((b) => (
              <BatchCard key={b.group + 'we'} batch={b} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Note ── */}
      <div className="schedule-note container">
        <p>
          ✦ Timings are subject to change. Contact us for the latest updates.
          Adults batch timings will be announced shortly.
        </p>
      </div>

      {/* ── CTA ── */}
      <section className="schedule-cta dark-section">
        <div className="schedule-cta-overlay" />
        <div className="container text-center schedule-cta-content">
          <h2 className="heading-secondary">READY TO JOIN?</h2>
          <p>Pick your batch and take your first step with Spark X Dance Studio.</p>
          <div className="cta-buttons">
            <button className="btn btn-primary">BOOK A FREE TRIAL</button>
            <Link to="/contact" className="btn btn-outline-gold">
              CONTACT US <ArrowRight size={18} weight="bold" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Schedule;

