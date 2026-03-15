import React, { useEffect, useState } from 'react';
import { FaInstagram, FaLinkedin, FaUserCircle, FaWhatsapp, FaStar, FaArrowRight } from 'react-icons/fa';

const Trainers = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [flippedCard, setFlippedCard] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [selectedTrainer, setSelectedTrainer] = useState('');
  const [userDetails, setUserDetails] = useState({ name: '', email: '', phone: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hoveredIcon, setHoveredIcon] = useState(null);
  const [pulseCard, setPulseCard] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.1 });
    const section = document.getElementById('trainers');
    if (section) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto pulse animation on cards
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseCard((prev) => (prev + 1) % 4);
      setTimeout(() => setPulseCard(null), 500);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const openBookingModal = (trainerName) => {
    setSelectedTrainer(trainerName);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setUserDetails({ name: '', email: '', phone: '' });
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    if (userDetails.name && userDetails.email) {
      const message = `NEW TRAINER SESSION BOOKING!\n\n Trainer: ${selectedTrainer}\n👤 Name: ${userDetails.name}\n📧 Email: ${userDetails.email}\n📞 Phone: ${userDetails.phone || 'Not provided'}\n⏰ Time: ${new Date().toLocaleString()}\n\nPlease schedule this session.`;
      
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/919876543210?text=${encodedMessage}`;
      window.open(whatsappUrl, '_blank');
      
      alert(`✅ Session request sent to ${selectedTrainer}! We'll contact you on WhatsApp shortly.`);
      closeModal();
    } else {
      alert('Please fill in your name and email');
    }
    
    setIsSubmitting(false);
  };

  const openInstagram = (trainerName) => {
    window.open('https://instagram.com', '_blank');
  };

  const openLinkedin = (trainerName) => {
    window.open('https://linkedin.com', '_blank');
  };

  const trainers = [
    { 
      name: 'Alexander Morgan', 
      title: 'Head of Performance', 
      specialty: 'Strength & Conditioning', 
      experience: '15+ years',
      bio: 'Former Olympic trainer with 15+ years of experience in elite strength conditioning.',
      certifications: ['NSCA-CSCS', 'EXOS', 'NASM'],
      rating: 5,
      instagram: 'https://instagram.com/alexander.morgan',
      linkedin: 'https://linkedin.com/in/alexander-morgan'
    },
    { 
      name: 'Victoria Chen', 
      title: 'Wellness Director', 
      specialty: 'Holistic Fitness', 
      experience: '12+ years',
      bio: 'Holistic wellness expert specializing in mind-body connection and functional movement.',
      certifications: ['RYT-500', 'Yoga Alliance', 'Meditation Master'],
      rating: 5,
      instagram: 'https://instagram.com/victoria.chen',
      linkedin: 'https://linkedin.com/in/victoria-chen'
    },
    { 
      name: 'Marcus Thompson', 
      title: 'Elite Coach', 
      specialty: 'Combat Training', 
      experience: '10+ years',
      bio: 'Professional combat athlete turned coach, specializing in boxing and martial arts.',
      certifications: ['USA Boxing', 'BJJ Black Belt', 'Krav Maga'],
      rating: 5,
      instagram: 'https://instagram.com/marcus.thompson',
      linkedin: 'https://linkedin.com/in/marcus-thompson'
    },
    { 
      name: 'Isabella Rossi', 
      title: 'Master Trainer', 
      specialty: 'Functional Fitness', 
      experience: '8+ years',
      bio: 'Functional fitness expert helping clients achieve real-world strength and mobility.',
      certifications: ['ACE', 'TRX', 'Precision Nutrition'],
      rating: 5,
      instagram: 'https://instagram.com/isabella.rossi',
      linkedin: 'https://linkedin.com/in/isabella-rossi'
    }
  ];

  return (
    <>
      <section id="trainers" className="section section-gray" style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Animated Background Particles */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 70% 30%, rgba(181,255,75,0.03) 0%, transparent 70%)',
          transform: `translateY(${scrollY * 0.1}px)`,
          transition: 'transform 0.1s ease-out'
        }}></div>
        
        {/* Floating animated circles */}
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          background: 'rgba(181,255,75,0.05)',
          animation: 'float 8s ease-in-out infinite'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '15%',
          right: '8%',
          width: '150px',
          height: '150px',
          borderRadius: '50%',
          background: 'rgba(181,255,75,0.03)',
          animation: 'float 6s ease-in-out infinite reverse'
        }}></div>
        <div style={{
          position: 'absolute',
          top: '40%',
          right: '15%',
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: 'rgba(181,255,75,0.04)',
          animation: 'pulseCircle 3s ease-in-out infinite'
        }}></div>

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="text-center">
            <span style={{ 
              color: '#B5FF4B', 
              letterSpacing: '2px', 
              fontSize: '0.75rem',
              display: 'inline-block',
              animation: 'glowPulse 2s ease-in-out infinite'
            }}>ELITE TEAM</span>
            <h2 className="section-title" style={{ marginTop: '1rem', color: 'white' }}>World-Class <span>Trainers</span></h2>
            <div className="divider" style={{ animation: 'expandWidth 1s ease-out' }}></div>
            <p className="section-subtitle">Learn from the best in the industry</p>
          </div>

          <div className="row g-4">
            {trainers.map((t, i) => (
              <div key={i} className="col-lg-3 col-md-6">
                <div 
                  className={`hover-3d ${pulseCard === i ? 'pulse-animation' : ''}`}
                  style={{ 
                    opacity: isVisible ? 1 : 0, 
                    transform: isVisible ? 'translateY(0)' : 'translateY(50px)', 
                    transition: `all 0.6s cubic-bezier(0.23, 1, 0.32, 1) ${i * 0.15}s`,
                    transformStyle: 'preserve-3d',
                    perspective: '1000px',
                    animation: isVisible ? `slideInUp 0.6s ease ${i * 0.1}s` : 'none'
                  }}
                  onMouseEnter={() => setFlippedCard(i)}
                  onMouseLeave={() => setFlippedCard(null)}
                >
                  <div className="card-elegant text-center" style={{
                    transformStyle: 'preserve-3d',
                    transition: 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)',
                    transform: flippedCard === i ? 'rotateY(180deg)' : 'rotateY(0deg)',
                    minHeight: '420px',
                    position: 'relative'
                  }}>
                    {/* Shine effect on hover */}
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: '-100%',
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
                      transition: 'left 0.5s ease',
                      pointerEvents: 'none',
                      zIndex: 10
                    }} className="shine-effect"></div>
                    
                    {/* Front of Card - Reduced bottom spacing */}
                    <div style={{
                      backfaceVisibility: 'hidden',
                      position: flippedCard === i ? 'hidden' : 'visible'
                    }}>
                      <div style={{
                        animation: flippedCard === i ? 'none' : 'floatIcon 3s ease-in-out infinite',
                        display: 'inline-block'
                      }}>
                        <FaUserCircle size={80} color="#B5FF4B" style={{ marginBottom: '0.8rem', transition: 'all 0.3s ease' }} />
                      </div>
                      <h4 style={{ marginBottom: '0.2rem', color: 'white' }}>{t.name}</h4>
                      <p style={{ color: '#B5FF4B', fontSize: '0.8rem', marginBottom: '0.3rem' }}>{t.title}</p>
                      <p style={{ fontSize: '0.85rem', color: '#888', marginBottom: '0.3rem' }}>{t.specialty}</p>
                      <p style={{ fontSize: '0.75rem', color: '#666', marginBottom: '0.5rem' }}>{t.experience} experience</p>
                      <div style={{ display: 'flex', justifyContent: 'center', gap: '3px', marginBottom: '0.5rem' }}>
                        {[...Array(t.rating)].map((_, idx) => (
                          <FaStar key={idx} style={{ color: '#B5FF4B', fontSize: '0.7rem', animation: `starPulse ${idx * 0.2}s ease-out` }} />
                        ))}
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', justifyContent: 'center', marginTop: '0.3rem' }}>
                        {t.certifications.map((cert, idx) => (
                          <span key={idx} style={{ 
                            background: 'rgba(181,255,75,0.1)', 
                            color: '#B5FF4B', 
                            padding: '2px 8px', 
                            fontSize: '0.6rem', 
                            borderRadius: '20px',
                            transition: 'all 0.3s ease',
                            cursor: 'pointer',
                            animation: `fadeInScale 0.3s ease ${idx * 0.1}s`
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.transform = 'scale(1.05)';
                            e.target.style.background = 'rgba(181,255,75,0.2)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.transform = 'scale(1)';
                            e.target.style.background = 'rgba(181,255,75,0.1)';
                          }}>
                            {cert}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Back of Card (flipped) */}
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                      background: '#0A0A0A',
                      padding: '1.5rem',
                      borderRadius: '8px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'center'
                    }}>
                      <FaUserCircle size={60} color="#B5FF4B" style={{ marginBottom: '1rem', animation: 'floatIcon 3s ease-in-out infinite' }} />
                      <h4 style={{ color: '#B5FF4B', textAlign: 'center', marginBottom: '0.5rem' }}>{t.name}</h4>
                      <p style={{ fontSize: '0.8rem', color: '#CCC', textAlign: 'center', marginBottom: '1rem' }}>{t.bio}</p>
                      <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '1rem' }}>
                        <FaInstagram 
                          style={{ 
                            color: hoveredIcon === `ig-${i}` ? '#E4405F' : '#B5FF4B', 
                            fontSize: '1.3rem', 
                            cursor: 'pointer', 
                            transition: 'all 0.3s ease',
                            transform: hoveredIcon === `ig-${i}` ? 'scale(1.3) rotate(10deg)' : 'scale(1)'
                          }} 
                          onClick={() => openInstagram(t.name)}
                          onMouseEnter={() => setHoveredIcon(`ig-${i}`)}
                          onMouseLeave={() => setHoveredIcon(null)}
                        />
                        <FaLinkedin 
                          style={{ 
                            color: hoveredIcon === `li-${i}` ? '#0077B5' : '#B5FF4B', 
                            fontSize: '1.3rem', 
                            cursor: 'pointer', 
                            transition: 'all 0.3s ease',
                            transform: hoveredIcon === `li-${i}` ? 'scale(1.3) rotate(-10deg)' : 'scale(1)'
                          }} 
                          onClick={() => openLinkedin(t.name)}
                          onMouseEnter={() => setHoveredIcon(`li-${i}`)}
                          onMouseLeave={() => setHoveredIcon(null)}
                        />
                        <FaWhatsapp 
                          style={{ 
                            color: hoveredIcon === `wa-${i}` ? '#25D366' : '#B5FF4B', 
                            fontSize: '1.3rem', 
                            cursor: 'pointer', 
                            transition: 'all 0.3s ease',
                            transform: hoveredIcon === `wa-${i}` ? 'scale(1.3)' : 'scale(1)'
                          }} 
                          onClick={() => openBookingModal(t.name)}
                          onMouseEnter={() => setHoveredIcon(`wa-${i}`)}
                          onMouseLeave={() => setHoveredIcon(null)}
                        />
                      </div>
                      <button 
                        className="btn-secondary w-100 mt-2" 
                        onClick={() => openBookingModal(t.name)}
                        style={{ 
                          cursor: 'pointer', 
                          transition: 'all 0.3s ease',
                          position: 'relative',
                          overflow: 'hidden'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = 'translateY(-3px)';
                          e.target.style.boxShadow = '0 5px 20px rgba(181,255,75,0.3)';
                          e.target.style.letterSpacing = '2px';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = 'translateY(0)';
                          e.target.style.boxShadow = 'none';
                          e.target.style.letterSpacing = '1px';
                        }}
                      >
                        BOOK SESSION <FaArrowRight style={{ fontSize: '0.8rem', marginLeft: '5px', transition: 'transform 0.3s ease' }} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Modal with Enhanced Animation */}
      {showModal && (
        <div style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          right: 0, 
          bottom: 0, 
          background: 'rgba(0,0,0,0.95)', 
          zIndex: 2000, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          backdropFilter: 'blur(5px)',
          animation: 'fadeIn 0.3s ease'
        }} onClick={closeModal}>
          <div className="card-elegant" style={{ 
            maxWidth: '500px', 
            width: '90%', 
            position: 'relative',
            background: '#0A0A0A',
            borderRadius: '16px',
            padding: '2rem',
            animation: 'slideUp 0.4s cubic-bezier(0.23, 1, 0.32, 1)'
          }} onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={closeModal} 
              style={{ 
                position: 'absolute', 
                top: '15px', 
                right: '15px', 
                background: 'none', 
                border: 'none', 
                color: 'white', 
                fontSize: '1.5rem', 
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.2) rotate(90deg)';
                e.currentTarget.style.color = '#B5FF4B';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1) rotate(0)';
                e.currentTarget.style.color = 'white';
              }}
            >
              ✕
            </button>
            
            <h3 style={{ marginBottom: '0.5rem', color: '#B5FF4B', animation: 'slideInRight 0.5s ease' }}>Book Session with {selectedTrainer}</h3>
            <p style={{ marginBottom: '1.5rem', color: '#aaa', fontSize: '0.85rem', animation: 'slideInLeft 0.5s ease 0.1s both' }}>We'll confirm your session on WhatsApp</p>
            
            <form onSubmit={handleBooking}>
              <input 
                type="text" 
                placeholder="Full Name *" 
                required 
                value={userDetails.name} 
                onChange={(e) => setUserDetails({...userDetails, name: e.target.value})} 
                style={{ width: '100%', padding: '12px', marginBottom: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(181,255,75,0.15)', borderRadius: '8px', color: 'white', transition: 'all 0.3s ease' }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#B5FF4B';
                  e.target.style.transform = 'scale(1.02)';
                  e.target.style.boxShadow = '0 0 10px rgba(181,255,75,0.2)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(181,255,75,0.15)';
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <input 
                type="email" 
                placeholder="Email Address *" 
                required 
                value={userDetails.email} 
                onChange={(e) => setUserDetails({...userDetails, email: e.target.value})} 
                style={{ width: '100%', padding: '12px', marginBottom: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(181,255,75,0.15)', borderRadius: '8px', color: 'white', transition: 'all 0.3s ease' }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#B5FF4B';
                  e.target.style.transform = 'scale(1.02)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(181,255,75,0.15)';
                  e.target.style.transform = 'scale(1)';
                }}
              />
              <input 
                type="tel" 
                placeholder="Phone Number (WhatsApp) *" 
                required 
                value={userDetails.phone} 
                onChange={(e) => setUserDetails({...userDetails, phone: e.target.value})} 
                style={{ width: '100%', padding: '12px', marginBottom: '1.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(181,255,75,0.15)', borderRadius: '8px', color: 'white', transition: 'all 0.3s ease' }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#B5FF4B';
                  e.target.style.transform = 'scale(1.02)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(181,255,75,0.15)';
                  e.target.style.transform = 'scale(1)';
                }}
              />
              <button 
                type="submit" 
                className="btn-primary w-100" 
                style={{ 
                  justifyContent: 'center', 
                  cursor: 'pointer', 
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                disabled={isSubmitting}
                onMouseEnter={(e) => {
                  if (!isSubmitting) {
                    e.target.style.transform = 'translateY(-3px)';
                    e.target.style.boxShadow = '0 10px 25px rgba(181,255,75,0.3)';
                    e.target.style.letterSpacing = '2px';
                  }
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                  e.target.style.letterSpacing = '1px';
                }}
              >
                {isSubmitting ? (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                    <span className="spinner"></span> SENDING...
                  </span>
                ) : 'CONFIRM SESSION →'}
              </button>
            </form>
            
            <p style={{ fontSize: '0.7rem', textAlign: 'center', marginTop: '1rem', color: '#888' }}>
              <FaWhatsapp style={{ display: 'inline', marginRight: '5px', color: '#25D366', animation: 'pulse 2s infinite' }} /> We'll send confirmation on WhatsApp
            </p>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(10px); }
          75% { transform: translateY(10px) translateX(-10px); }
        }
        
        @keyframes floatIcon {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        
        @keyframes pulseCircle {
          0%, 100% { transform: scale(1); opacity: 0.04; }
          50% { transform: scale(1.2); opacity: 0.08; }
        }
        
        @keyframes glowPulse {
          0%, 100% { text-shadow: 0 0 5px rgba(181,255,75,0.3); }
          50% { text-shadow: 0 0 20px rgba(181,255,75,0.6); }
        }
        
        @keyframes expandWidth {
          from { width: 0; }
          to { width: 60px; }
        }
        
        @keyframes starPulse {
          0% { transform: scale(0); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.7; }
          50% { opacity: 1; }
        }
        
        .pulse-animation {
          animation: pulseCard 0.5s ease-in-out;
        }
        
        @keyframes pulseCard {
          0% { transform: scale(1); }
          50% { transform: scale(1.03); box-shadow: 0 0 20px rgba(181,255,75,0.3); }
          100% { transform: scale(1); }
        }
        
        .card-elegant:hover .shine-effect {
          left: 100%;
        }
        
        .spinner {
          width: 16px;
          height: 16px;
          border: 2px solid #000;
          border-top-color: #B5FF4B;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
          display: inline-block;
        }
        
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        
        .btn-secondary:hover .FaArrowRight {
          transform: translateX(5px);
        }
      `}</style>
    </>
  );
};

export default Trainers;