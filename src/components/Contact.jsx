import React, { useState } from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaWhatsapp, FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa';
import whatsappService from '../services/whatsappService';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '', interest: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    if (formData.name && formData.email) {
      whatsappService.sendContactMessage(
        formData.name, 
        formData.email, 
        formData.phone, 
        formData.interest, 
        formData.message
      );
      alert(`✅ Thank you ${formData.name}! Your message has been sent. We'll contact you on WhatsApp within 24 hours.`);
      setFormData({ name: '', email: '', phone: '', message: '', interest: '' });
    } else {
      alert('Please fill in your name and email');
    }
    
    setIsSubmitting(false);
  };

  const openWhatsApp = () => {
    whatsappService.sendMessage('Hello! I am interested in learning more about Evolve Gym.');
  };

  return (
    <section id="contact" className="section section-gray" style={{ padding: '100px 0' }}>
      <div className="container">
        <div className="text-center">
          <span style={{ color: '#B5FF4B', letterSpacing: '2px', fontSize: '0.75rem', background: 'rgba(0,0,0,0.5)', padding: '5px 15px', borderRadius: '50px', display: 'inline-block' }}>GET IN TOUCH</span>
          <h2 className="section-title" style={{ marginTop: '1rem', color: 'white' }}>Start Your <span style={{ color: '#B5FF4B' }}>Journey</span></h2>
          <div className="divider" style={{ width: '60px', height: '2px', background: '#B5FF4B', margin: '20px auto' }}></div>
          <p className="section-subtitle">Book a tour or consultation today</p>
        </div>

        <div className="row g-5">
          {/* Contact Info Card */}
          <div className="col-lg-5">
            <div className="card-elegant" style={{
              background: 'rgba(0, 0, 0, 0.85)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(181,255,75,0.2)',
              borderRadius: '16px',
              padding: '2rem'
            }}>
              <h3 style={{ marginBottom: '1.5rem', fontSize: '1.3rem', color: 'white' }}>Visit Our Studio</h3>
              <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <FaMapMarkerAlt style={{ color: '#B5FF4B' }} />
                <p style={{ margin: 0, color: '#CCCCCC' }}>Calicut City, Kerala, India</p>
              </div>
              <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <FaPhoneAlt style={{ color: '#B5FF4B' }} />
                <p style={{ margin: 0, color: '#CCCCCC' }}>+91 12345 67890</p>
              </div>
              <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <FaEnvelope style={{ color: '#B5FF4B' }} />
                <p style={{ margin: 0, color: '#CCCCCC' }}>info@evolvefitness.com</p>
              </div>
              <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <FaClock style={{ color: '#B5FF4B' }} />
                <p style={{ margin: 0, color: '#CCCCCC' }}>Mon-Sat: 6AM-10PM | Sun: 8AM-8PM</p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1.5rem' }}>
                <FaInstagram style={{ color: '#B5FF4B', fontSize: '1.2rem', cursor: 'pointer' }} />
                <FaFacebook style={{ color: '#B5FF4B', fontSize: '1.2rem', cursor: 'pointer' }} />
                <FaTwitter style={{ color: '#B5FF4B', fontSize: '1.2rem', cursor: 'pointer' }} />
              </div>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="col-lg-7">
            <div className="card-elegant" style={{
              background: 'rgba(0, 0, 0, 0.85)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(181,255,75,0.2)',
              borderRadius: '16px',
              padding: '2rem'
            }}>
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <input 
                      type="text" 
                      placeholder="Full Name *" 
                      required 
                      value={formData.name} 
                      onChange={(e) => setFormData({...formData, name: e.target.value})} 
                      style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(181,255,75,0.15)', borderRadius: '8px', color: 'white' }} 
                    />
                  </div>
                  <div className="col-md-6">
                    <input 
                      type="email" 
                      placeholder="Email Address *" 
                      required 
                      value={formData.email} 
                      onChange={(e) => setFormData({...formData, email: e.target.value})} 
                      style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(181,255,75,0.15)', borderRadius: '8px', color: 'white' }} 
                    />
                  </div>
                  <div className="col-md-6">
                    <input 
                      type="tel" 
                      placeholder="Phone Number (WhatsApp)" 
                      value={formData.phone} 
                      onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                      style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(181,255,75,0.15)', borderRadius: '8px', color: 'white' }} 
                    />
                  </div>
                  <div className="col-md-6">
                    <select 
                      value={formData.interest} 
                      onChange={(e) => setFormData({...formData, interest: e.target.value})} 
                      style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(181,255,75,0.15)', borderRadius: '8px', color: 'white' }}
                    >
                      <option value="">Select Interest</option>
                      <option value="Membership">Membership</option>
                      <option value="Personal Training">Personal Training</option>
                      <option value="Group Classes">Group Classes</option>
                      <option value="Studio Tour">Studio Tour</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <textarea 
                      rows="4" 
                      placeholder="Your Message" 
                      value={formData.message} 
                      onChange={(e) => setFormData({...formData, message: e.target.value})} 
                      style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(181,255,75,0.15)', borderRadius: '8px', color: 'white', resize: 'vertical' }} 
                    />
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn-primary w-100" disabled={isSubmitting}>
                      {isSubmitting ? 'SENDING...' : 'SEND MESSEGE →'}
                    </button>
                  </div>
                </div>
              </form>
              <p style={{ fontSize: '0.7rem', textAlign: 'center', marginTop: '1rem', color: '#888' }}>
                <FaWhatsapp style={{ display: 'inline', marginRight: '5px', color: '#25D366' }} /> Messages are sent directly to our WhatsApp
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;