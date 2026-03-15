import React, { useState, useEffect } from 'react';
import { FaDumbbell, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileMenu(false);
  };

  const navItems = ['Home', 'About', 'Classes', 'Trainers', 'Gallery', 'Membership','Testimonials', 'Contact'];

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      padding: scrolled ? '15px 0' : '25px 0',
      background: scrolled ? 'rgba(0,0,0,0.98)' : 'rgba(0,0,0,0.92)',
      backdropFilter: 'blur(10px)',
      borderBottom: scrolled ? '1px solid rgba(181,255,75,0.15)' : 'none',
      transition: 'all 0.3s ease'
    }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => scrollTo('home')}>
            <FaDumbbell size={28} color="#B5FF4B" />
            <span style={{ fontSize: '1.5rem', fontWeight: '700', letterSpacing: '1px', color: 'white' }}>SHADOW<span style={{ color: '#B5FF4B' }}>GYM</span></span>
          </div>

          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-menu">
            {navItems.map((item) => (
              <button key={item} onClick={() => scrollTo(item.toLowerCase())} style={{
                background: 'none',
                border: 'none',
                color: 'white',
                fontSize: '0.85rem',
                fontWeight: '500',
                letterSpacing: '0.5px',
                cursor: 'pointer',
                transition: 'color 0.3s'
              }} onMouseEnter={(e) => e.target.style.color = '#B5FF4B'} onMouseLeave={(e) => e.target.style.color = 'white'}>
                {item}
              </button>
            ))}
            <button 
              className="btn-primary" 
              style={{ padding: '10px 24px' }} 
              onClick={() => scrollTo('membership')}>
              Join Now
            </button>
          </div>

          <button onClick={() => setMobileMenu(!mobileMenu)} style={{ display: 'none', background: 'none', border: 'none', color: '#B5FF4B', fontSize: '1.5rem', cursor: 'pointer' }} className="mobile-btn">
            {mobileMenu ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {mobileMenu && (
          <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: '#000000', padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px', borderTop: '1px solid rgba(181,255,75,0.1)' }}>
            {navItems.map((item) => (
              <button key={item} onClick={() => scrollTo(item.toLowerCase())} style={{ background: 'none', border: 'none', color: 'white', fontSize: '1rem', padding: '10px', textAlign: 'left', cursor: 'pointer' }}>{item}</button>
            ))}
            <button className="btn-primary" onClick={() => scrollTo('membership')} style={{ width: '100%', textAlign: 'center' }}>Join Now</button>
          </div>
        )}
      </div>

      <style>{`@media (max-width: 968px) { .desktop-menu { display: none !important; } .mobile-btn { display: block !important; } }`}</style>
    </nav>
  );
};

export default Navbar;