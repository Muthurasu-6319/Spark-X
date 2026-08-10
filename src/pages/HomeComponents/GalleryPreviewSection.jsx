import React from 'react';
import { PlayCircle } from '@phosphor-icons/react';

const GalleryPreviewSection = () => {
  return (
    <section className="gallery-preview-section section-padding">
      <div className="container">
        <h2 className="heading-secondary mb-5">FEEL THE SPARK</h2>
        
        <div className="gallery-grid">
          <div className="gallery-item large video">
            <div className="gallery-bg" style={{ backgroundImage: 'url(/images/owner-teaching.png)' }}></div>
            <div className="play-btn"><PlayCircle size={64} weight="fill" /></div>
            <div className="gallery-overlay">WATCH OUR JOURNEY &rarr;</div>
          </div>
          <div className="gallery-item small">
            <div className="gallery-bg" style={{ backgroundImage: 'url(/images/style-hiphop.png)' }}></div>
          </div>
          <div className="gallery-item small">
            <div className="gallery-bg" style={{ backgroundImage: 'url(/images/style-freestyle.png)' }}></div>
          </div>
          <div className="gallery-item small">
            <div className="gallery-bg" style={{ backgroundImage: 'url(/images/style-western.png)' }}></div>
          </div>
          <div className="gallery-item small">
            <div className="gallery-bg" style={{ backgroundImage: 'url(/images/style-breaking.png)' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GalleryPreviewSection;
