import React, { useState, useEffect, useRef } from 'react';
import { FaArrowRight, FaPlay, FaWhatsapp } from 'react-icons/fa';
import whatsappService from '../services/whatsappService';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const heroRef = useRef(null);

  const words = ['EXCELLENCE', 'STRENGTH', 'POWER', 'GREATNESS'];

  useEffect(() => {
    let timeout;
    const current = words[wordIndex];
    if (isDeleting) {
      if (typedText.length > 0) {
        timeout = setTimeout(() => setTypedText(typedText.slice(0, -1)), 80);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    } else {
      if (typedText.length < current.length) {
        timeout = setTimeout(() => setTypedText(current.slice(0, typedText.length + 1)), 100);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2000);
      }
    }
    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, wordIndex]);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        heroRef.current.style.transform = `translateY(${window.scrollY * 0.3}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    if (formData.name && formData.email) {
      whatsappService.sendTrialRequest(formData.name, formData.email, formData.phone);
      alert(` Thank you ${formData.name}! Your free trial request has been sent. Our team will contact you on WhatsApp shortly.`);
      setFormData({ name: '', email: '', phone: '' });
    } else {
      alert('Please fill in your name and email');
    }
    
    setIsSubmitting(false);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      background: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920) center/cover fixed',
      paddingTop: '80px',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(135deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.7) 50%, rgba(0,0,0,0.95) 100%)'
      }}></div>

      <div ref={heroRef} className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          {/* Left Content */}
          <div className="shutter-left" style={{ opacity: 0 }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '6px 16px',
              background: 'rgba(181,255,75,0.1)',
              border: '1px solid rgba(181,255,75,0.2)',
              marginBottom: '2rem'
            }}>
              <span style={{ width: '8px', height: '8px', background: '#B5FF4B', borderRadius: '50%' }}></span>
              <span style={{ color: '#B5FF4B', fontSize: '0.75rem', letterSpacing: '2px' }}>PREMIUM FITNESS CLUB</span>
            </div>

            <h1 style={{ marginBottom: '1.5rem', color: 'white' }}>
              SCULPT YOUR
              <br />
              <span style={{ color: '#B5FF4B' }}>LEGACY</span>
            </h1>

            <div style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: '#B5FF4B' }}>
              PURSUIT OF {typedText}
              <span style={{ display: 'inline-block', width: '2px', height: '20px', background: '#B5FF4B', marginLeft: '8px', animation: 'blink 1s infinite', verticalAlign: 'middle' }}></span>
            </div>

            <p style={{ color: '#CCCCCC', lineHeight: '1.7', marginBottom: '2rem' }}>
              Experience Calicut's premier fitness destination. State-of-the-art equipment, world-class trainers, and an atmosphere of excellence.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
              <button className="btn-primary" onClick={() => scrollToSection('membership')}>
                START JOURNEY <FaArrowRight />
              </button>
              <button className="btn-secondary" onClick={() => scrollToSection('gallery')}>
                <FaPlay /> VIRTUAL TOUR
              </button>
            </div>

            <div style={{ display: 'flex', gap: '2rem' }}>
              <div><h3 style={{ fontSize: '1.8rem', color: '#B5FF4B' }}>5000+</h3><p style={{ fontSize: '0.75rem', color: '#888' }}>ACTIVE MEMBERS</p></div>
              <div><h3 style={{ fontSize: '1.8rem', color: '#B5FF4B' }}>30+</h3><p style={{ fontSize: '0.75rem', color: '#888' }}>ELITE TRAINERS</p></div>
              <div><h3 style={{ fontSize: '1.8rem', color: '#B5FF4B' }}>24/7</h3><p style={{ fontSize: '0.75rem', color: '#888' }}>ACCESS</p></div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="shutter-right" style={{ opacity: 0 }}>
            <div className="card-elegant" style={{
              background: 'rgba(0, 0, 0, 0.85)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(181,255,75,0.25)',
              borderRadius: '16px'
            }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', textAlign: 'center', color: 'white' }}>Claim Your Free Trial</h3>
              <div className="divider" style={{ margin: '15px auto', width: '50px', height: '2px', background: '#B5FF4B' }}></div>
              <p style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#aaa', fontSize: '0.85rem' }}>Start your fitness journey today</p>
              <form onSubmit={handleSubmit}>
                <input 
                  type="text" 
                  placeholder="Full Name *" 
                  required 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  style={{ width: '100%', padding: '12px', marginBottom: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(181,255,75,0.15)', borderRadius: '8px', color: 'white', fontSize: '0.9rem' }} 
                />
                <input 
                  type="email" 
                  placeholder="Email Address *" 
                  required 
                  value={formData.email} 
                  onChange={(e) => setFormData({...formData, email: e.target.value})} 
                  style={{ width: '100%', padding: '12px', marginBottom: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(181,255,75,0.15)', borderRadius: '8px', color: 'white', fontSize: '0.9rem' }} 
                />
                <input 
                  type="tel" 
                  placeholder="Phone Number (WhatsApp)" 
                  value={formData.phone} 
                  onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                  style={{ width: '100%', padding: '12px', marginBottom: '1.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(181,255,75,0.15)', borderRadius: '8px', color: 'white', fontSize: '0.9rem' }} 
                />
                <button type="submit" className="btn-primary w-100" style={{ justifyContent: 'center' }} disabled={isSubmitting}>
                  {isSubmitting ? 'SENDING...' : 'BOOK CONSULTATION →'}
                </button>
              </form>
              <p style={{ fontSize: '0.7rem', textAlign: 'center', marginTop: '1rem', color: '#888' }}>
                <FaWhatsapp style={{ display: 'inline', marginRight: '5px', color: '#25D366' }} /> We'll respond on WhatsApp
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }
        @media (max-width: 968px) { #home .container > div { grid-template-columns: 1fr !important; } }
        .shutter-left { animation: shutterLeft 0.6s ease forwards; }
        .shutter-right { animation: shutterRight 0.6s ease forwards; }
        @keyframes shutterLeft { 0% { transform: translateX(-80px); opacity: 0; } 100% { transform: translateX(0); opacity: 1; } }
        @keyframes shutterRight { 0% { transform: translateX(80px); opacity: 0; } 100% { transform: translateX(0); opacity: 1; } }
      `}</style>
    </section>
  );
};

export default Hero;