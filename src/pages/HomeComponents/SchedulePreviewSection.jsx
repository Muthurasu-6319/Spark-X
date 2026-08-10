import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';

const SchedulePreviewSection = () => {
  const [activeTab, setActiveTab] = useState('weekday');

  return (
    <section className="schedule-section section-padding">
      <div className="container text-center">
        <h2 className="heading-secondary mb-5">FIND YOUR PERFECT BATCH</h2>
        
        <div className="schedule-tabs">
          <button 
            className={`tab-btn ${activeTab === 'weekday' ? 'active' : ''}`}
            onClick={() => setActiveTab('weekday')}
          >
            WEEKDAY BATCH
          </button>
          <button 
            className={`tab-btn ${activeTab === 'weekend' ? 'active' : ''}`}
            onClick={() => setActiveTab('weekend')}
          >
            WEEKEND BATCH
          </button>
        </div>

        <div className="schedule-content">
          {activeTab === 'weekday' ? (
            <div className="schedule-panel animate-fade-in">
              <p className="schedule-days">Monday &bull; Wednesday &bull; Friday</p>
              <div className="schedule-grid">
                <div className="schedule-item">
                  <h4>6:00 – 7:00 PM</h4>
                  <p>KIDS</p>
                </div>
                <div className="schedule-item">
                  <h4>7:00 – 8:00 PM</h4>
                  <p>TEENS</p>
                </div>
                <div className="schedule-item">
                  <h4>ADULTS</h4>
                  <p className="timing-tba">Timing to be announced</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="schedule-panel animate-fade-in">
              <p className="schedule-days">Saturday &bull; Sunday</p>
              <div className="schedule-grid">
                <div className="schedule-item">
                  <h4>4:30 – 6:00 PM</h4>
                  <p>KIDS</p>
                </div>
                <div className="schedule-item">
                  <h4>6:00 – 7:30 PM</h4>
                  <p>TEENS</p>
                </div>
                <div className="schedule-item">
                  <h4>ADULTS</h4>
                  <p className="timing-tba">Timing to be announced</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <Link to="/schedule" className="btn btn-outline-dark mt-5" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          VIEW FULL SCHEDULE <ArrowRight size={20} weight="bold" />
        </Link>
      </div>
    </section>
  );
};

export default SchedulePreviewSection;
