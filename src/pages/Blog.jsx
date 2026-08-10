import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, Funnel } from '@phosphor-icons/react';
import { blogPosts } from './BlogData';
import './Blog.css';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  useEffect(() => {
    document.title = 'Spark X Dance Studio Dance Blog | Expert Dance Tips, Training & Culture';
    // Add meta description for SEO
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Explore our dance studio blog for tips on choosing styles, building stage confidence, choreography guides, and the health benefits of Hip Hop and Western dance.');
    }
    window.scrollTo(0, 0);
  }, []);

  const categories = ['ALL', ...new Set(blogPosts.map(post => post.category))];

  const filteredPosts = selectedCategory === 'ALL'
    ? blogPosts
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="blog-page">
      {/* ── Hero ── */}
      <section className="blog-hero">
        <div className="blog-hero-overlay" />
        <div className="blog-hero-content container text-center">
          <span className="hero-tag">SPARK X DANCE STUDIO DANCE INSIGHTS</span>
          <h1 className="heading-primary">OUR BLOG</h1>
          <p className="hero-sub text-light-gray">
            Expert dance tips, training techniques, performance guides, and updates from the Spark X Dance Studio studio.
          </p>
        </div>
      </section>

      {/* ── Listing Section ── */}
      <section className="blog-main section-padding">
        <div className="container">
          {/* Category Filter Bar */}
          <div className="blog-filter-bar glass-panel mb-5">
            <span className="filter-title"><Funnel size={18} weight="bold" /> FILTER ARTICLES:</span>
            <div className="filter-buttons">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Layout */}
          <div className="blog-grid">
            {filteredPosts.map((post) => (
              <article className="blog-card glass-panel" key={post.id}>
                <div className="blog-card-img-wrapper">
                  <div
                    className="blog-card-img"
                    style={{ backgroundImage: `url(${post.img})` }}
                  />
                  <span className="blog-card-category">{post.category}</span>
                </div>
                
                <div className="blog-card-body">
                  <div className="blog-card-meta">
                    <span><Calendar size={15} /> {post.date}</span>
                    <span><Clock size={15} /> {post.readTime}</span>
                  </div>
                  
                  <h2 className="blog-card-title">
                    <Link to={`/blog/${post.id}`}>{post.title}</Link>
                  </h2>
                  
                  <p className="blog-card-excerpt">{post.excerpt}</p>
                  
                  <Link to={`/blog/${post.id}`} className="blog-card-link">
                    READ ARTICLE <ArrowRight size={16} weight="bold" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;

