import React, { useEffect, useRef, useState } from 'react';
import { FaDumbbell, FaChalkboardTeacher, FaChartLine, FaUsers, FaCheckCircle } from 'react-icons/fa';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const ref = useRef(null);
  const parallaxRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.2 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translateY(${window.scrollY * 0.2}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    { icon: <FaDumbbell />, title: 'Premium Equipment', desc: 'Latest Technogym machines with cutting-edge technology' },
    { icon: <FaChalkboardTeacher />, title: 'Expert Coaches', desc: 'Certified professionals with years of experience' },
    { icon: <FaChartLine />, title: 'Track Progress', desc: 'Advanced analytics and performance tracking' },
    { icon: <FaUsers />, title: 'Elite Community', desc: 'Supportive environment of like-minded individuals' }
  ];

  return (
    <section id="about" className="section section-gray" ref={ref} style={{ position: 'relative', overflow: 'hidden' }}>
      <div ref={parallaxRef} style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(circle at 70% 50%, rgba(181,255,75,0.03) 0%, transparent 70%)',
        transition: 'transform 0.1s ease-out'
      }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="text-center">
          <span style={{ color: '#B5FF4B', letterSpacing: '2px', fontSize: '0.75rem' }}>ABOUT US</span>
          <h2 className="section-title" style={{ marginTop: '1rem', color: 'white' }}>Redefining <span style={{ color: '#B5FF4B' }}>Fitness Excellence</span></h2>
          <div className="divider"></div>
          <p className="section-subtitle">Discover what makes Shadow Gym the premier fitness destination</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          {/* CARDS ON LEFT SIDE */}
          <div className="row g-4">
            {features.map((f, i) => (
              <div key={i} className="col-sm-6">
                <div className="card-elegant hover-rotate-3d" style={{ 
                  opacity: isVisible ? 1 : 0, 
                  transform: isVisible ? 'translateY(0)' : 'translateY(30px)', 
                  transition: `all 0.6s cubic-bezier(0.23, 1, 0.32, 1) ${i * 0.1}s`,
                  transformStyle: 'preserve-3d'
                }}>
                  <div style={{ fontSize: '2rem', color: '#B5FF4B', marginBottom: '1rem' }}>{f.icon}</div>
                  <h4 style={{ marginBottom: '0.5rem', color: 'white' }}>{f.title}</h4>
                  <p style={{ color: '#888', fontSize: '0.85rem', lineHeight: '1.5' }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CONTENT ON RIGHT SIDE */}
          <div className={isVisible ? 'shutter-right' : ''} style={{ opacity: 0 }}>
            <div className="about-content">
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#B5FF4B' }}>Your Journey to Greatness Starts Here</h3>
              <div style={{ width: '60px', height: '2px', background: '#B5FF4B', marginBottom: '1.5rem' }}></div>
              <p style={{ color: '#CCCCCC', lineHeight: '1.8', marginBottom: '1.5rem', fontSize: '1rem' }}>
                Shadow Fitness is Calicut's premier fitness destination, designed for those who demand excellence. 
                Our state-of-the-art facility spans over 10,000 sq ft and features premium equipment from top brands.
              </p>
              <p style={{ color: '#888', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                Whether you're a beginner taking your first step or an elite athlete pushing your limits, 
                our personalized programs and expert guidance will help you achieve your goals.
              </p>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FaCheckCircle style={{ color: '#B5FF4B' }} />
                  <span style={{ color: '#888' }}>10,000+ sq ft</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FaCheckCircle style={{ color: '#B5FF4B' }} />
                  <span style={{ color: '#888' }}>50+ Machines</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FaCheckCircle style={{ color: '#B5FF4B' }} />
                  <span style={{ color: '#888' }}>24/7 Access</span>
                </div>
              </div>
              <button className="btn-primary" onClick={() => document.getElementById('membership')?.scrollIntoView({ behavior: 'smooth' })}>
                JOIN OUR COMMUNITY →
              </button>
            </div>
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 968px) { #about .container > div { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
};

export default About;