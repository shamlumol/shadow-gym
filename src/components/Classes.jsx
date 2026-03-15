import React, { useEffect, useState } from 'react';
import { FaFire, FaPrayingHands, FaWeightHanging, FaFistRaised, FaBicycle, FaStopwatch, FaClock, FaCalendarAlt } from 'react-icons/fa';

const Classes = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.1 });
    const section = document.getElementById('classes');
    if (section) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const classes = [
    { icon: <FaFire />, name: 'HIIT ELITE', time: 'Mon, Wed, Fri • 7:00 AM', duration: '45 min', level: 'Advanced', desc: 'High-intensity interval training' },
    { icon: <FaPrayingHands />, name: 'POWER YOGA', time: 'Tue, Thu • 8:00 AM', duration: '60 min', level: 'All Levels', desc: 'Dynamic flow for strength' },
    { icon: <FaWeightHanging />, name: 'STRENGTH', time: 'Mon, Wed, Fri • 6:00 PM', duration: '60 min', level: 'Intermediate', desc: 'Build functional strength' },
    { icon: <FaFistRaised />, name: 'BOXING PRO', time: 'Tue, Thu • 7:00 PM', duration: '50 min', level: 'All Levels', desc: 'Professional boxing techniques' },
    { icon: <FaBicycle />, name: 'SPIN CYCLE', time: 'Mon, Wed, Fri • 5:30 PM', duration: '45 min', level: 'Intermediate', desc: 'High-energy cycling' },
    { icon: <FaStopwatch />, name: 'CROSSFIT', time: 'Sat, Sun • 9:00 AM', duration: '60 min', level: 'Advanced', desc: 'Functional fitness at its peak' }
  ];

  const handleBooking = (name) => alert(`✨ Booked ${name}! We'll confirm shortly.`);

  return (
    <section id="classes" className="section section-dark">
      <div className="container">
        <div className="text-center">
          <span style={{ color: '#B5FF4B', letterSpacing: '2px', fontSize: '0.75rem' }}>SIGNATURE PROGRAMS</span>
          <h2 className="section-title" style={{ marginTop: '1rem', color: 'white' }}>Featured <span>Classes</span></h2>
          <div className="divider"></div>
          <p className="section-subtitle">Curated workouts for every fitness level</p>
        </div>

        <div className="row g-4">
          {classes.map((c, i) => (
            <div key={i} className="col-lg-4 col-md-6">
              <div 
                className="card-elegant hover-rotate-3d" 
                onMouseEnter={() => setHoveredCard(i)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{ 
                  opacity: isVisible ? 1 : 0, 
                  transform: isVisible ? 'translateY(0)' : 'translateY(50px) rotateX(-15deg)', 
                  transition: `all 0.6s cubic-bezier(0.23, 1, 0.32, 1) ${i * 0.1}s`,
                  transformStyle: 'preserve-3d'
                }}>
                <div style={{ 
                  fontSize: '2rem', 
                  color: '#B5FF4B', 
                  marginBottom: '1rem',
                  transform: hoveredCard === i ? 'scale(1.2) rotateY(10deg)' : 'scale(1)',
                  transition: 'all 0.3s ease',
                  display: 'inline-block'
                }}>{c.icon}</div>
                <h3 style={{ marginBottom: '0.5rem', color: 'white' }}>{c.name}</h3>
                <p style={{ color: '#888', marginBottom: '1rem', fontSize: '0.85rem' }}>{c.desc}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(181,255,75,0.1)' }}>
                  <span style={{ color: '#B5FF4B', fontSize: '0.8rem' }}>{c.level}</span>
                  <span style={{ fontSize: '0.8rem', color: '#888' }}><FaClock style={{ marginRight: '5px' }} /> {c.duration}</span>
                </div>
                <p style={{ marginBottom: '1.5rem', color: '#666', fontSize: '0.8rem' }}><FaCalendarAlt style={{ marginRight: '5px' }} /> {c.time}</p>
                <button className="btn-secondary w-100" onClick={() => handleBooking(c.name)}>BOOK NOW →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Classes;