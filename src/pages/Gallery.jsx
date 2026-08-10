import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, ArrowRight } from '@phosphor-icons/react';
import useSeo from '../hooks/useSeo';
import './Gallery.css';

const galleryItems = [
  {
    id: 1,
    title: 'Stage Performance',
    category: 'PERFORMANCES',
    img: '/images/gallery/image.png',
    position: 'center top'
  },
  {
    id: 2,
    title: 'Hip Hop Class Session',
    category: 'CLASSES',
    img: '/images/gallery/image_copy.png'
  },
  {
    id: 3,
    title: 'Warm-up Rehearsals',
    category: 'PRACTICE',
    img: '/images/gallery/image_copy_2.png'
  },
  {
    id: 4,
    title: 'Studio Interior Vibes',
    category: 'STUDIO',
    img: '/images/gallery/image_copy_3.png'
  },
  {
    id: 5,
    title: 'Cinematic Folk Group',
    category: 'PERFORMANCES',
    img: '/images/gallery/image_copy_4.png'
  },
  {
    id: 6,
    title: 'Breaking Practice',
    category: 'CLASSES',
    img: '/images/gallery/image_copy_5.png'
  },
  {
    id: 7,
    title: 'Kids Batch Presentation',
    category: 'PERFORMANCES',
    img: '/images/gallery/image_copy_6.png'
  },
  {
    id: 8,
    title: 'Synchronization Training',
    category: 'PRACTICE',
    img: '/images/gallery/image_copy_7.png'
  },
  {
    id: 9,
    title: 'Spark X Dance Studio Modern Floor',
    category: 'STUDIO',
    img: '/images/gallery/image_copy_8.png'
  }
];

const Gallery = () => {
  useSeo(
    'Dance Studio Photos, Videos & Showcase | Spark X Dance Studio',
    'Browse photos and videos of our modern dance floor, showcase performances, events, and student practice sessions at Spark X Dance Studio.'
  );

  const [filter, setFilter] = useState('ALL');
  const [lightboxImg, setLightboxImg] = useState(null);

  const filteredItems = filter === 'ALL' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <div className="gallery-page">
      {/* ── Hero ── */}
      <section className="gallery-hero">
        <div className="gallery-hero-overlay" />
        <div className="container text-center gallery-hero-content">
          <span className="section-label-light">SPARK X DANCE STUDIO GALLERY</span>
          <h1 className="gallery-hero-heading">
            FEEL THE <span className="gold-text">SPARK.</span>
          </h1>
          <p className="gallery-hero-sub">
            A visual showcase of our dance studio, performance stages, intensive practices, and regular class energy.
          </p>
        </div>
        <div className="about-breadcrumb">
          <span>HOME</span><span className="bc-sep">/</span>
          <span className="gold-text">GALLERY</span>
        </div>
      </section>

      {/* ── Gallery Grid ── */}
      <section className="gallery-grid-section section-padding">
        <div className="container">
          <div className="gallery-grid">
            {galleryItems.map((item) => (
              <div 
                className="gallery-grid-card" 
                key={item.id}
                onClick={() => setLightboxImg(item.img)}
              >
                <div 
                  className="gallery-card-img" 
                  style={{ 
                    backgroundImage: `url(${item.img})`,
                    backgroundPosition: item.position || 'center'
                  }}
                >
                  <div className="gallery-card-overlay">
                    <div className="gallery-card-text">
                      <span className="gallery-card-category">{item.category}</span>
                      <h3>{item.title}</h3>
                    </div>
                    <div className="gallery-zoom-icon">
                      <Eye size={24} weight="bold" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Lightbox Modal ── */}
      {lightboxImg && (
        <div className="lightbox-modal" onClick={() => setLightboxImg(null)}>
          <span className="lightbox-close">&times;</span>
          <img src={lightboxImg} alt="Enlarged Spark X Dance Studio gallery item" />
        </div>
      )}

      {/* ── Bottom CTA ── */}
      <section className="gallery-cta section-padding bg-white border-top">
        <div className="container text-center">
          <h2 className="heading-secondary text-black mb-3">WANT TO BE PART OF OUR STORY?</h2>
          <p className="subheading mb-5">Book a free trial class today, learn new styles, and perform on our stages.</p>
          <div className="cta-buttons">
            <button className="btn btn-primary">BOOK A FREE TRIAL</button>
            <Link to="/contact" className="btn btn-outline-dark">CONTACT US <ArrowRight size={18} weight="bold" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;

