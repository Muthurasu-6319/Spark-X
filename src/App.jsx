import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { X, CheckCircle } from '@phosphor-icons/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Classes from './pages/Classes';
import ClassDetail from './pages/ClassDetail';
import Schedule from './pages/Schedule';
import Services from './pages/Services';
import Instructors from './pages/Instructors';
import InstructorProfile from './pages/InstructorProfile';
import Gallery from './pages/Gallery';
import Events from './pages/Events';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';

// Service sub-pages
import RegularClasses from './pages/services/RegularClasses';
import SchoolChoreography from './pages/services/SchoolChoreography';
import PersonalTraining from './pages/services/PersonalTraining';
import StudentBatch from './pages/services/StudentBatch';
import ReelsAlbum from './pages/services/ReelsAlbum';

function App() {
  const [isTrialOpen, setIsTrialOpen] = useState(false);
  const [trialFormData, setTrialFormData] = useState({
    name: '',
    phone: '',
    batch: 'Teens',
    style: 'HIP HOP',
    mode: 'In-Studio'
  });
  const [trialSubmitted, setTrialSubmitted] = useState(false);

  useEffect(() => {
    const detectStyleFromPath = () => {
      const path = window.location.pathname.toLowerCase();
      if (path.includes('hip-hop')) return 'HIP HOP';
      if (path.includes('freestyle')) return 'FREESTYLE';
      if (path.includes('western')) return 'WESTERN';
      if (path.includes('folk') && !path.includes('cinematic')) return 'FOLK';
      if (path.includes('cinematic')) return 'CINEMATIC FOLK';
      if (path.includes('breaking')) return 'BREAKING';
      return 'HIP HOP';
    };

    const handleGlobalClick = (e) => {
      if (e.target && (e.target.classList.contains('btn') || e.target.closest('.btn'))) {
        const btn = e.target.classList.contains('btn') ? e.target : e.target.closest('.btn');
        if (btn.innerText.toUpperCase().includes('FREE TRIAL')) {
          const defaultStyle = detectStyleFromPath();
          setTrialFormData(prev => ({ ...prev, style: defaultStyle, mode: 'In-Studio' }));
          setIsTrialOpen(true);
        }
      }
    };
    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, []);

  const handleTrialSubmit = (e) => {
    e.preventDefault();
    setTrialSubmitted(true);

    const { name, phone, batch, style, mode } = trialFormData;
    const textMsg = `🔥 *New Free Trial Booking - Spark X Dance Studio* 🔥\n\n👤 *Name:* ${name}\n📞 *Phone:* ${phone}\n👥 *Age Group:* ${batch}\n💃 *Dance Style:* ${style}\n🌐 *Class Mode:* ${mode}`;
    const whatsappUrl = `https://wa.me/919789501288?text=${encodeURIComponent(textMsg)}`;
    
    // Redirect user to WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');

    setTimeout(() => {
      setTrialSubmitted(false);
      setIsTrialOpen(false);
      setTrialFormData({ name: '', phone: '', batch: 'Teens', style: 'HIP HOP', mode: 'In-Studio' });
    }, 3500);
  };

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/classes" element={<Classes />} />
          <Route path="/classes/:classId" element={<ClassDetail />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/regular-classes" element={<RegularClasses />} />
          <Route path="/services/school-choreography" element={<SchoolChoreography />} />
          <Route path="/services/personal-training" element={<PersonalTraining />} />
          <Route path="/services/student-batch" element={<StudentBatch />} />
          <Route path="/services/reels-album" element={<ReelsAlbum />} />
          <Route path="/instructors" element={<Instructors />} />
          <Route path="/instructors/:instructorId" element={<InstructorProfile />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/events" element={<Events />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPost />} />
        </Routes>
      </main>
      <Footer />

      {/* Global Free Trial Modal */}
      {isTrialOpen && (
        <div className="trial-modal-overlay">
          <div className="trial-modal-container glass-panel animate-fade-in">
            <button className="trial-modal-close" onClick={() => setIsTrialOpen(false)}>
              <X size={20} weight="bold" />
            </button>
            
            {trialSubmitted ? (
              <div className="trial-success text-center">
                <CheckCircle size={64} className="gold-text animate-scale-in" weight="fill" />
                <h3 className="heading-secondary mt-3">BOOKING SUCCESSFUL!</h3>
                <p className="mt-2">Thank you, {trialFormData.name}. Your free trial session has been reserved.</p>
                <p className="text-light-gray mt-1">Our instructors Siva/Dinesh will contact you on {trialFormData.phone} shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleTrialSubmit} className="trial-form">
                <h3 className="heading-secondary text-center mb-4">BOOK A FREE TRIAL</h3>
                <p className="text-center text-light-gray mb-4">Fill out the details below to claim your free dance session.</p>
                
                <div className="form-group mb-3">
                  <label>YOUR NAME</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Enter your name" 
                    value={trialFormData.name}
                    onChange={(e) => setTrialFormData({...trialFormData, name: e.target.value})}
                  />
                </div>
                
                <div className="form-group mb-3">
                  <label>PHONE NUMBER</label>
                  <input 
                    type="tel" 
                    required 
                    placeholder="Enter phone number" 
                    value={trialFormData.phone}
                    onChange={(e) => setTrialFormData({...trialFormData, phone: e.target.value})}
                  />
                </div>

                <div className="form-group mb-3">
                  <label>AGE BATCH</label>
                  <select 
                    value={trialFormData.batch}
                    onChange={(e) => setTrialFormData({...trialFormData, batch: e.target.value})}
                  >
                    <option value="Kids">Kids (Ages 5-12)</option>
                    <option value="Teens">Teens (Ages 13-19)</option>
                    <option value="Adults">Adults (Ages 20+)</option>
                  </select>
                </div>

                <div className="form-group mb-4">
                  <label>DANCE STYLE</label>
                  <select 
                    value={trialFormData.style}
                    onChange={(e) => setTrialFormData({...trialFormData, style: e.target.value})}
                  >
                    <option value="HIP HOP">HIP HOP</option>
                    <option value="FREESTYLE">FREESTYLE</option>
                    <option value="WESTERN">WESTERN</option>
                    <option value="FOLK">FOLK</option>
                    <option value="CINEMATIC FOLK">CINEMATIC FOLK</option>
                    <option value="BREAKING">BREAKING</option>
                  </select>
                </div>
                
                 <div className="form-group mb-4">
                  <label>CLASS MODE</label>
                  <select 
                    value={trialFormData.mode}
                    onChange={(e) => setTrialFormData({...trialFormData, mode: e.target.value})}
                  >
                    <option value="In-Studio">In-Studio Class</option>
                    <option value="Online">Online Class</option>
                  </select>
                </div>
                
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>SUBMIT BOOKING</button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default App;

