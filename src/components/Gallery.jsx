import React, { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight, FaTimes, FaExpand, FaPlay, FaPause } from 'react-icons/fa';

const Gallery = () => {
  const [activeImage, setActiveImage] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [hoveredThumb, setHoveredThumb] = useState(null);
  const [direction, setDirection] = useState('right');

  // Move images BEFORE any useEffect that uses it
  const images = [
    { url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800', title: 'Premium Equipment Zone', desc: 'State-of-the-art machines with the latest technology' },
    { url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800', title: 'Free Weight Area', desc: 'Complete dumbbell set up to 50kg' },
    { url: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800', title: 'Cardio Theater', desc: 'Modern cardio machines with entertainment' },
    { url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800', title: 'Functional Training', desc: 'TRX, battle ropes, kettlebells' },
    { url: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800', title: 'Yoga Studio', desc: 'Peaceful environment for mindfulness' },
    { url: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800', title: 'Luxury Locker Room', desc: 'Premium amenities and comfort' }
  ];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-play slideshow
  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setDirection('right');
        setActiveImage((prev) => (prev + 1) % images.length);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, images.length]);

  const nextImage = () => {
    setDirection('right');
    setActiveImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setDirection('left');
    setActiveImage((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToImage = (index) => {
    setDirection(index > activeImage ? 'right' : 'left');
    setActiveImage(index);
  };

  return (
    <>
      <section id="gallery" className="section section-dark" style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Animated Background Elements */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 80%, rgba(181,255,75,0.03) 0%, transparent 70%)',
          transform: `translateY(${scrollY * 0.15}px)`,
          transition: 'transform 0.1s ease-out'
        }}></div>

        {/* Floating animated particles */}
        <div style={{
          position: 'absolute',
          top: '15%',
          left: '10%',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(181,255,75,0.05) 0%, transparent 70%)',
          animation: 'floatParticle 8s ease-in-out infinite'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '20%',
          right: '5%',
          width: '150px',
          height: '150px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(181,255,75,0.04) 0%, transparent 70%)',
          animation: 'floatParticle 6s ease-in-out infinite reverse'
        }}></div>

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="text-center">
            <span style={{ 
              color: '#B5FF4B', 
              letterSpacing: '2px', 
              fontSize: '0.75rem',
              display: 'inline-block',
              animation: 'glowText 2s ease-in-out infinite'
            }}>VISUAL TOUR</span>
            <h2 className="section-title" style={{ marginTop: '1rem', color: 'white' }}>Explore Our <span>Facility</span></h2>
            <div className="divider" style={{ animation: 'expandWidth 0.8s ease-out' }}></div>
          </div>

          {/* Main Image Carousel */}
          <div style={{ position: 'relative', marginBottom: '2rem' }}>
            <div 
              className="gallery-carousel"
              style={{ 
                cursor: 'pointer', 
                position: 'relative', 
                overflow: 'hidden',
                borderRadius: '16px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
              }} 
              onClick={() => setIsModalOpen(true)}
            >
              <img 
                src={images[activeImage].url} 
                alt={images[activeImage].title} 
                style={{ 
                  width: '100%', 
                  height: '500px', 
                  objectFit: 'cover',
                  animation: `slideIn ${direction === 'right' ? '0.5s' : '0.5s'} ease-out`
                }} 
              />
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'linear-gradient(90deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 50%, transparent 100%)',
                padding: '30px',
                textAlign: 'left',
                animation: 'fadeInUp 0.5s ease-out'
              }}>
                <h3 style={{ color: '#B5FF4B', marginBottom: '5px', fontSize: '1.5rem' }}>{images[activeImage].title}</h3>
                <p style={{ color: '#CCCCCC', margin: 0 }}>{images[activeImage].desc}</p>
              </div>
              
              {/* Image counter badge */}
              <div style={{
                position: 'absolute',
                top: '20px',
                left: '20px',
                background: 'rgba(0,0,0,0.6)',
                padding: '5px 12px',
                borderRadius: '20px',
                fontSize: '0.8rem',
                backdropFilter: 'blur(5px)',
                zIndex: 5
              }}>
                {activeImage + 1} / {images.length}
              </div>
              
              {/* Auto-play indicator */}
              <button 
                className="auto-play-btn"
                onClick={(e) => { e.stopPropagation(); setIsAutoPlaying(!isAutoPlaying); }}
                style={{
                  position: 'absolute',
                  bottom: '20px',
                  right: '20px',
                  background: 'rgba(0,0,0,0.6)',
                  border: 'none',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  color: '#B5FF4B',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backdropFilter: 'blur(5px)',
                  zIndex: 5,
                  transition: 'all 0.3s ease'
                }}
              >
                {isAutoPlaying ? <FaPause /> : <FaPlay />}
              </button>
              
              <button 
                className="fullscreen-btn"
                style={{ 
                  position: 'absolute', 
                  top: '20px', 
                  right: '20px', 
                  padding: '10px', 
                  background: 'rgba(0,0,0,0.6)',
                  border: 'none',
                  borderRadius: '50%',
                  color: '#B5FF4B',
                  cursor: 'pointer',
                  backdropFilter: 'blur(5px)',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease',
                  zIndex: 5
                }} 
                onClick={(e) => { e.stopPropagation(); setIsModalOpen(true); }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'scale(1.1)';
                  e.target.style.background = 'rgba(181,255,75,0.2)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.background = 'rgba(0,0,0,0.6)';
                }}
              >
                <FaExpand />
              </button>
            </div>

            {/* Navigation Arrows with animations */}
            <button 
              onClick={prevImage} 
              className="nav-arrow prev-arrow"
              style={{
                position: 'absolute',
                left: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(0,0,0,0.5)',
                border: 'none',
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                color: 'white',
                cursor: 'pointer',
                zIndex: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(5px)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-50%) scale(1.1)';
                e.target.style.background = 'rgba(181,255,75,0.3)';
                e.target.style.color = '#B5FF4B';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(-50%) scale(1)';
                e.target.style.background = 'rgba(0,0,0,0.5)';
                e.target.style.color = 'white';
              }}
            >
              <FaChevronLeft size={24} />
            </button>

            <button 
              onClick={nextImage} 
              className="nav-arrow next-arrow"
              style={{
                position: 'absolute',
                right: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(0,0,0,0.5)',
                border: 'none',
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                color: 'white',
                cursor: 'pointer',
                zIndex: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(5px)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-50%) scale(1.1)';
                e.target.style.background = 'rgba(181,255,75,0.3)';
                e.target.style.color = '#B5FF4B';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(-50%) scale(1)';
                e.target.style.background = 'rgba(0,0,0,0.5)';
                e.target.style.color = 'white';
              }}
            >
              <FaChevronRight size={24} />
            </button>
          </div>

          {/* Progress Bar */}
          <div style={{
            width: '100%',
            height: '3px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '2px',
            marginBottom: '2rem',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${((activeImage + 1) / images.length) * 100}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #B5FF4B, #8CC63F)',
              transition: 'width 0.5s ease',
              borderRadius: '2px'
            }}></div>
          </div>

          {/* Thumbnail Gallery with animations */}
          <div className="row g-2">
            {images.map((img, index) => (
              <div key={index} className="col-lg-2 col-md-3 col-4">
                <div 
                  className={`thumbnail-wrapper ${activeImage === index ? 'active' : ''}`}
                  onClick={() => goToImage(index)} 
                  onMouseEnter={() => setHoveredThumb(index)}
                  onMouseLeave={() => setHoveredThumb(null)}
                  style={{
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                    borderRadius: '8px',
                    border: activeImage === index ? '2px solid #B5FF4B' : '1px solid rgba(181,255,75,0.2)',
                    transition: 'all 0.3s ease',
                    transform: hoveredThumb === index ? 'scale(1.05)' : 'scale(1)',
                    boxShadow: activeImage === index ? '0 0 20px rgba(181,255,75,0.3)' : 'none'
                  }}
                >
                  <img 
                    src={img.url} 
                    alt={img.title} 
                    style={{ 
                      width: '100%', 
                      height: '80px', 
                      objectFit: 'cover', 
                      transition: 'transform 0.5s ease',
                      transform: hoveredThumb === index ? 'scale(1.1)' : 'scale(1)'
                    }} 
                  />
                  {activeImage === index && (
                    <div style={{ 
                      position: 'absolute', 
                      bottom: 0, 
                      left: 0, 
                      right: 0, 
                      background: '#B5FF4B', 
                      height: '3px',
                      animation: 'slideInLeft 0.3s ease'
                    }}></div>
                  )}
                  {/* Overlay on hover */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.5)',
                    opacity: hoveredThumb === index ? 1 : 0,
                    transition: 'opacity 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <span style={{ color: '#B5FF4B', fontSize: '0.7rem' }}>View</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal with enhanced animations */}
      {isModalOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.98)',
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          animation: 'fadeIn 0.3s ease'
        }} onClick={() => setIsModalOpen(false)}>
          <div style={{ 
            maxWidth: '90vw', 
            maxHeight: '90vh', 
            position: 'relative',
            animation: 'zoomIn 0.4s cubic-bezier(0.23, 1, 0.32, 1)'
          }} onClick={(e) => e.stopPropagation()}>
            <img 
              src={images[activeImage].url} 
              alt={images[activeImage].title} 
              style={{ maxWidth: '100%', maxHeight: '85vh', borderRadius: '8px' }} 
            />
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              background: 'linear-gradient(90deg, rgba(0,0,0,0.9) 0%, transparent 100%)',
              padding: '20px',
              borderRadius: '0 0 8px 8px',
              animation: 'slideUp 0.3s ease'
            }}>
              <h3 style={{ color: '#B5FF4B', marginBottom: '5px' }}>{images[activeImage].title}</h3>
              <p style={{ color: '#CCCCCC' }}>{images[activeImage].desc}</p>
            </div>
            <button 
              onClick={() => setIsModalOpen(false)} 
              style={{
                position: 'absolute',
                top: '-40px',
                right: '-40px',
                background: 'rgba(0,0,0,0.6)',
                border: 'none',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                color: '#B5FF4B',
                fontSize: '1.2rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'scale(1.1) rotate(90deg)';
                e.target.style.background = 'rgba(181,255,75,0.2)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1) rotate(0)';
                e.target.style.background = 'rgba(0,0,0,0.6)';
              }}
            >
              <FaTimes />
            </button>
            
            {/* Modal navigation */}
            <button 
              onClick={prevImage}
              style={{
                position: 'absolute',
                left: '-60px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(0,0,0,0.6)',
                border: 'none',
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                color: '#B5FF4B',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-50%) scale(1.1)';
                e.target.style.background = 'rgba(181,255,75,0.2)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(-50%) scale(1)';
                e.target.style.background = 'rgba(0,0,0,0.6)';
              }}
            >
              <FaChevronLeft size={24} />
            </button>
            
            <button 
              onClick={nextImage}
              style={{
                position: 'absolute',
                right: '-60px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(0,0,0,0.6)',
                border: 'none',
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                color: '#B5FF4B',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-50%) scale(1.1)';
                e.target.style.background = 'rgba(181,255,75,0.2)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(-50%) scale(1)';
                e.target.style.background = 'rgba(0,0,0,0.6)';
              }}
            >
              <FaChevronRight size={24} />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideOut {
          from {
            opacity: 1;
            transform: translateX(0);
          }
          to {
            opacity: 0;
            transform: translateX(-50px);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInLeft {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(0);
          }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes zoomIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes floatParticle {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(30px, -20px); }
          75% { transform: translate(-20px, 30px); }
        }
        
        @keyframes glowText {
          0%, 100% { text-shadow: 0 0 5px rgba(181,255,75,0.3); }
          50% { text-shadow: 0 0 15px rgba(181,255,75,0.6); }
        }
        
        @keyframes expandWidth {
          from { width: 0; }
          to { width: 60px; }
        }
        
        .gallery-carousel {
          transition: all 0.3s ease;
        }
        
        .gallery-carousel:hover {
          transform: scale(1.01);
          box-shadow: 0 25px 50px rgba(0,0,0,0.5);
        }
        
        .nav-arrow {
          transition: all 0.3s ease;
        }
        
        .thumbnail-wrapper {
          transition: all 0.3s cubic-bezier(0.23, 1, 0.32, 1);
        }
        
        .thumbnail-wrapper.active {
          border-color: #B5FF4B;
          box-shadow: 0 0 20px rgba(181,255,75,0.3);
        }
        
        .auto-play-btn:hover, .fullscreen-btn:hover {
          transform: scale(1.1);
          background: rgba(181,255,75,0.2) !important;
        }
        
        .divider {
          width: 60px;
          height: 2px;
          background: #B5FF4B;
          margin: 20px auto;
        }
      `}</style>
    </>
  );
};

export default Gallery;