import React from 'react';
import { FaDumbbell, FaInstagram, FaFacebook, FaTwitter, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer style={{ background: '#000000', padding: '60px 0 30px', borderTop: '1px solid rgba(181,255,75,0.1)' }}>
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-4">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
              <FaDumbbell size={30} color="#B5FF4B" />
              <h3 style={{ margin: 0, color: 'white' }}>Shadow<span style={{ color: '#B5FF4B' }}>GYM</span></h3>
            </div>
            <p style={{ color: '#888', lineHeight: '1.6' }}>Calicut's premier fitness destination. Elevate your lifestyle with us.</p>
          </div>
          <div className="col-lg-2 col-md-4">
            <h4 style={{ color: '#B5FF4B', marginBottom: '1rem', fontSize: '1rem' }}>QUICK LINKS</h4>
            <ul style={{ listStyle: 'none' }}>
              <li style={{ marginBottom: '0.5rem' }}><a href="#home" style={{ color: '#888', textDecoration: 'none' }}>Home</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#about" style={{ color: '#888', textDecoration: 'none' }}>About</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#classes" style={{ color: '#888', textDecoration: 'none' }}>Classes</a></li>
              <li><a href="#membership" style={{ color: '#888', textDecoration: 'none' }}>Membership</a></li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-4">
            <h4 style={{ color: '#B5FF4B', marginBottom: '1rem', fontSize: '1rem' }}>HOURS</h4>
            <ul style={{ listStyle: 'none', color: '#888' }}>
              <li style={{ marginBottom: '0.5rem' }}>Monday - Friday: 24/7</li>
              <li style={{ marginBottom: '0.5rem' }}>Saturday: 6AM - 10PM</li>
              <li>Sunday: 8AM - 8PM</li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-4">
            <h4 style={{ color: '#B5FF4B', marginBottom: '1rem', fontSize: '1rem' }}>FOLLOW US</h4>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <FaInstagram style={{ color: '#B5FF4B', fontSize: '1.2rem', cursor: 'pointer' }} />
              <FaFacebook style={{ color: '#B5FF4B', fontSize: '1.2rem', cursor: 'pointer' }} />
              <FaTwitter style={{ color: '#B5FF4B', fontSize: '1.2rem', cursor: 'pointer' }} />
              <FaYoutube style={{ color: '#B5FF4B', fontSize: '1.2rem', cursor: 'pointer' }} />
            </div>
          </div>
        </div>
        <hr style={{ margin: '2rem 0', borderColor: 'rgba(181,255,75,0.1)' }} />
        <div className="text-center">
          <p style={{ color: '#666', fontSize: '0.8rem' }}>&copy; 2024 Shadow Gym. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;