import React, { useEffect, useRef } from 'react';
import { FaStar, FaQuoteLeft, FaInstagram, FaTwitter } from 'react-icons/fa';

const Testimonials = () => {
  const parallaxRef = useRef(null);
  const blurRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translateY(${currentScrollY * 0.5}px) scale(1.05)`;
      }
      
      if (blurRef.current) {
        const blurAmount = Math.min(20, 8 + currentScrollY * 0.02);
        blurRef.current.style.backdropFilter = `blur(${blurAmount}px)`;
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const testimonials = [
    {
      name: 'Rahul Menon',
      role: 'Member since 2022',
      text: 'The trainers here are exceptional! They pushed me beyond my limits.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      achievement: 'Weight Loss',
      transformation: '95kg → 75kg'
    },
    {
      name: 'Priya Nair',
      role: 'Member since 2021',
      text: 'Best gym in Calicut! State-of-the-art equipment and motivating environment.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      achievement: 'Wellness',
      transformation: 'Yoga Expert'
    },
    {
      name: 'Akhil Das',
      role: 'Member since 2023',
      text: 'Shadow Fitness transformed my lifestyle. The results are incredible!',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/45.jpg',
      achievement: 'Muscle Gain',
      transformation: '65kg → 75kg'
    },
    {
      name: 'Meera Nambiar',
      role: 'Member since 2022',
      text: 'Amazing facility with top-notch equipment and knowledgeable trainers.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/68.jpg',
      achievement: 'Strength',
      transformation: '+50% Strength'
    },
    {
      name: 'Vikram Sharma',
      role: 'Member since 2023',
      text: 'The HIIT classes are intense and effective. Highly recommended!',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/75.jpg',
      achievement: 'Endurance',
      transformation: '+70% Stamina'
    }
  ];

  return (
    <section className="section section-dark" id='testimonials' style={{ 
      position: 'relative', 
      overflow: 'hidden',
      padding: '100px 0'
    }}>
      {/* Parallax Background */}
      <div 
        ref={parallaxRef}
        style={{
          position: 'absolute',
          top: '-20%',
          left: '-10%',
          right: '-10%',
          bottom: '-20%',
          backgroundImage: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          transition: 'transform 0.08s ease-out',
          zIndex: 0
        }}
      ></div>

      {/* Dark Overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.85)',
        zIndex: 1
      }}></div>

      {/* Blur Effect Layer */}
      <div 
        ref={blurRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backdropFilter: 'blur(10px)',
          background: 'radial-gradient(circle at 50% 50%, rgba(181,255,75,0.08) 0%, transparent 80%)',
          transition: 'backdropFilter 0.08s ease-out',
          zIndex: 1,
          pointerEvents: 'none'
        }}
      ></div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="text-center">
          <span style={{ color: '#B5FF4B', letterSpacing: '2px', fontSize: '0.75rem', background: 'rgba(0,0,0,0.7)', padding: '8px 20px', borderRadius: '50px', display: 'inline-block', border: '1px solid rgba(181,255,75,0.3)' }}>TESTIMONIALS</span>
          <h2 className="section-title" style={{ marginTop: '1.5rem', color: 'white' }}>What Our <span style={{ color: '#B5FF4B' }}>Members Say</span></h2>
          <div className="divider"></div>
          <p className="section-subtitle">Real stories, real transformations from our community</p>
        </div>

        {/* One Row - 5 Cards - Proper sizing using custom width */}
        <div style={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          gap: '1rem',
          justifyContent: 'center'
        }}>
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              style={{ 
                flex: '0 0 calc(20% - 0.8rem)',
                minWidth: '200px',
                maxWidth: '250px'
              }}
            >
              <div 
                className="testimonial-card" 
                style={{
                  background: 'rgba(0, 0, 0, 0.6)',
                  backdropFilter: 'blur(15px)',
                  borderRadius: '12px',
                  padding: '1rem',
                  border: '1px solid rgba(181,255,75,0.2)',
                  transition: 'all 0.3s ease',
                  textAlign: 'center',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  style={{
                    width: '55px',
                    height: '55px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid #B5FF4B',
                    marginBottom: '0.75rem',
                    alignSelf: 'center'
                  }}
                />
                <div style={{ display: 'flex', justifyContent: 'center', gap: '3px', marginBottom: '0.4rem' }}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} style={{ color: '#B5FF4B', fontSize: '0.65rem' }} />
                  ))}
                </div>
                <FaQuoteLeft size={14} color="#B5FF4B" style={{ opacity: 0.5, marginBottom: '0.5rem', alignSelf: 'center' }} />
                <p style={{ fontSize: '0.7rem', color: '#DDD', lineHeight: '1.4', marginBottom: '0.8rem', flex: 1 }}>
                  "{testimonial.text.substring(0, 70)}..."
                </p>
                <h6 style={{ fontWeight: '600', marginBottom: '0.2rem', color: 'white', fontSize: '0.8rem' }}>{testimonial.name}</h6>
                <p style={{ fontSize: '0.6rem', color: '#B5FF4B', marginBottom: '0.5rem' }}>{testimonial.role}</p>
                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '0.3rem' }}>
                  <span style={{ background: 'rgba(181,255,75,0.15)', color: '#B5FF4B', padding: '2px 6px', borderRadius: '12px', fontSize: '0.55rem', fontWeight: '500' }}>
                    🏆 {testimonial.achievement}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.8rem', marginTop: '0.6rem' }}>
                  <FaInstagram style={{ color: '#B5FF4B', fontSize: '0.75rem', cursor: 'pointer', opacity: 0.7 }} />
                  <FaTwitter style={{ color: '#B5FF4B', fontSize: '0.75rem', cursor: 'pointer', opacity: 0.7 }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .testimonial-card:hover {
          transform: translateY(-5px);
          border-color: #B5FF4B !important;
          box-shadow: 0 10px 25px rgba(181,255,75,0.15);
        }
        .divider {
          width: 60px;
          height: 2px;
          background: #B5FF4B;
          margin: 20px auto;
        }
        @media (max-width: 1200px) {
          div[style*="flex: 0 0 calc(20% - 0.8rem)"] {
            flex: 0 0 calc(33.33% - 0.8rem) !important;
          }
        }
        @media (max-width: 768px) {
          div[style*="flex: 0 0 calc(20% - 0.8rem)"] {
            flex: 0 0 calc(50% - 0.8rem) !important;
          }
        }
        @media (max-width: 480px) {
          div[style*="flex: 0 0 calc(20% - 0.8rem)"] {
            flex: 0 0 100% !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Testimonials;