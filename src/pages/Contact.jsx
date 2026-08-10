import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, InstagramLogo, Envelope, Clock, PaperPlaneRight } from '@phosphor-icons/react';
import useSeo from '../hooks/useSeo';
import './Contact.css';

const Contact = () => {
  useSeo(
    'Contact Spark X Dance Studio | Address, Phone & Location in Sivakasi',
    'Visit or contact Spark X Dance Studio in Sivakasi. Get our address, WhatsApp number, map directions & book a free trial class today!',
    'dance studio address Sivakasi, Spark X Dance Studio contact, dance class phone number Sivakasi, dance studio location Sivakasi'
  );

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'Regular Classes',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    const { name, email, phone, interest, message } = formData;
    const textMsg = `🔥 *New Contact Inquiry - Spark X Dance Studio* 🔥\n\n👤 *Name:* ${name}\n📧 *Email:* ${email}\n📞 *Phone:* ${phone}\n💡 *Interested In:* ${interest}\n💬 *Message:* ${message}`;
    const whatsappUrl = `https://wa.me/919789501288?text=${encodeURIComponent(textMsg)}`;
    
    // Redirect user to WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');

    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', interest: 'Regular Classes', message: '' });
    }, 4000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="contact-page">
      {/* ── Hero ── */}
      <section className="contact-hero">
        <div className="contact-hero-overlay" />
        <div className="container text-center contact-hero-content">
          <span className="section-label-light">GET IN TOUCH</span>
          <h1 className="contact-hero-heading">
            START YOUR <span className="gold-text">JOURNEY.</span>
          </h1>
          <p className="contact-hero-sub">
            Have questions about batches, pricing, or choreography? We'd love to hear from you.
          </p>
        </div>
        <div className="about-breadcrumb">
          <span>HOME</span><span className="bc-sep">/</span>
          <span className="gold-text">CONTACT</span>
        </div>
      </section>

      {/* ── Contact Section ── */}
      <section className="contact-section section-padding">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Details */}
            <div className="contact-info">
              <span className="section-label">CONTACT INFO</span>
              <h2 className="heading-secondary mb-4">WE ARE HERE TO <span className="gold-text">HELP.</span></h2>
              <p className="contact-desc mb-5">
                Drop by our studio, give us a call, or send us a message. We'll get back to you as soon as possible to help you take your first step.
              </p>

              <div className="info-cards-list">
                <div className="info-detail-card">
                  <div className="info-icon-wrap">
                    <MapPin size={24} weight="duotone" />
                  </div>
                  <div>
                    <h3>STUDIO ADDRESS</h3>
                    <p>Gnana Giri Road, opposite to Jaycees Play School,</p>
                    <p>Near Palaniandavar Theatre, Sivakasi.</p>
                  </div>
                </div>

                <div className="info-detail-card">
                  <div className="info-icon-wrap">
                    <Phone size={24} weight="duotone" />
                  </div>
                  <div>
                    <h3>CALL US</h3>
                    <p className="highlight-text">+91 97895 01288</p>
                  </div>
                </div>

                <div className="info-detail-card">
                  <div className="info-icon-wrap">
                    <InstagramLogo size={24} weight="duotone" />
                  </div>
                  <div>
                    <h3>FOLLOW INSTAGRAM</h3>
                    <a href="https://instagram.com/sparkx_dancestudio" target="_blank" rel="noreferrer" className="link-hover">
                      @sparkx_dancestudio
                    </a>
                  </div>
                </div>

                <div className="info-detail-card">
                  <div className="info-icon-wrap">
                    <Clock size={24} weight="duotone" />
                  </div>
                  <div>
                    <h3>STUDIO HOURS</h3>
                    <p>Weekdays: 5:30 PM – 8:30 PM</p>
                    <p>Weekends: 4:00 PM – 8:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-container">
              <span className="section-label">SEND A MESSAGE</span>
              <h2 className="heading-secondary mb-4">BOOK A FREE <span className="gold-text">TRIAL.</span></h2>
              
              {submitted ? (
                <div className="success-message">
                  <span className="success-icon">✓</span>
                  <h3>Thank you for reaching out!</h3>
                  <p>Your message has been received. We will get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address (Optional)</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email address"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="interest">I'm interested in</label>
                    <select
                      id="interest"
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                    >
                      <option value="Regular Classes (In-Studio)">Regular Classes (In-Studio)</option>
                      <option value="Online Regular Classes">Online Regular Classes</option>
                      <option value="School/College/Group Choreography">School & College Choreography</option>
                      <option value="Personal Training (Online/In-Studio)">Personal Dance Training (Online / In-Studio)</option>
                      <option value="Special Student Batch">Student Special Batch</option>
                      <option value="Reels/Album Choreography">Reels & Album Choreography</option>
                      <option value="Free Trial Class">Book a Free Trial</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Your Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about yourself or ask a question"
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary w-100 mt-2 form-submit-btn">
                    SEND MESSAGE <PaperPlaneRight size={18} weight="bold" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Interactive Map Section ── */}
      <section className="map-section">
        <div className="map-container">
          {/* Embedded Google Maps showing Spark X Dance Studio */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15742.433716914937!2d77.78641315541995!3d9.455691600000007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06cfff995e3d5f%3A0xa67065a2ac33f905!2sSpark%20X%20Dance%20Studio!5e0!3m2!1sen!2sin!4v1786386447842!5m2!1sen!2sin"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Spark X Dance Studio Location Map"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Contact;

