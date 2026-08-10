import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User } from '@phosphor-icons/react';
import { blogPosts } from './BlogData';
import './BlogPost.css';

const BlogPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const post = blogPosts.find(p => p.id === id);

  useEffect(() => {
    if (post) {
      document.title = `${post.seoTitle} | Spark X Dance Studio`;
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', post.seoDescription);
      }
    }
    window.scrollTo(0, 0);
  }, [post, id]);

  if (!post) {
    return (
      <div className="blog-post-page container text-center section-padding" style={{ paddingTop: '120px' }}>
        <h2>Article Not Found</h2>
        <p>The blog post you are looking for does not exist or has been moved.</p>
        <Link to="/blog" className="btn btn-primary mt-4">BACK TO BLOG</Link>
      </div>
    );
  }

  // Recommendations: 3 random other articles
  const recommendations = blogPosts
    .filter(p => p.id !== post.id)
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  return (
    <div className="blog-post-page">
      {/* ── Header Spacer ── */}
      <div className="nav-spacer" style={{ height: '80px', backgroundColor: 'var(--bg-black)' }} />

      {/* ── Article Content ── */}
      <section className="blog-post-section section-padding">
        <div className="container blog-post-container">
          {/* Back button */}
          <Link to="/blog" className="back-link mb-4">
            <ArrowLeft size={16} weight="bold" /> BACK TO ALL ARTICLES
          </Link>

          {/* Category & Title */}
          <div className="post-header mb-4">
            <span className="post-category-tag">{post.category}</span>
            <h1 className="post-title heading-secondary mt-2">{post.title}</h1>
            
            <div className="post-meta mt-3">
              <span><User size={16} /> By Spark X Dance Studio Editorial</span>
              <span><Calendar size={16} /> {post.date}</span>
              <span><Clock size={16} /> {post.readTime}</span>
            </div>
          </div>

          {/* Main Cover Image */}
          <div 
            className="post-cover-image mb-5" 
            style={{ backgroundImage: `url(${post.img})` }}
          />

          {/* Article Text */}
          <div className="post-content-wrapper glass-panel">
            <article 
              className="post-body-content"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
        </div>
      </section>

      {/* ── More Articles / Recommendations ── */}
      <section className="blog-recommendations section-padding border-top bg-light">
        <div className="container">
          <h2 className="heading-secondary text-center mb-5">RECOMMENDED ARTICLES</h2>
          
          <div className="recommendations-grid">
            {recommendations.map(rec => (
              <div className="rec-card glass-panel" key={rec.id}>
                <div 
                  className="rec-card-img" 
                  style={{ backgroundImage: `url(${rec.img})` }}
                />
                <div className="rec-card-body">
                  <span className="rec-category">{rec.category}</span>
                  <h3><Link to={`/blog/${rec.id}`}>{rec.title}</Link></h3>
                  <Link to={`/blog/${rec.id}`} className="rec-link mt-3">
                    READ ARTICLE <ArrowLeft size={14} style={{ transform: 'rotate(180deg)' }} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPost;

