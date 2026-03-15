import React, { useEffect, useState } from 'react';

const WhyChooseUs = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.2 });
    const section = document.getElementById('why-choose-us');
    if (section) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const reasons = [
    { icon: '🏆', title: 'Award Winning', desc: 'Recognized as best gym in Calicut 2023' },
    { icon: '💪', title: 'Expert Trainers', desc: 'Certified professionals with years of experience' },
    { icon: '🏋️', title: 'Premium Equipment', desc: 'Latest Technogym machines' },
    { icon: '🕐', title: '24/7 Access', desc: 'Train anytime, day or night' },
    { icon: '📊', title: 'Track Progress', desc: 'Advanced analytics and tracking' },
    { icon: '👥', title: 'Community', desc: 'Supportive and motivating environment' }
  ];

  return (
    <section id="why-choose-us" style={{ padding: '100px 0', background: '#050505' }}>
      <div className="container">
        <div className="text-center">
          <span className="shutter-top" style={{ display: 'inline-block', padding: '5px 15px', background: 'rgba(181,255,75,0.1)', borderRadius: '50px', fontSize: '0.8rem', marginBottom: '1rem' }}>WHY CHOOSE US</span>
          <h2 className="section-title">What Makes Us <span>Different</span></h2>
          <p className="section-subtitle">We provide the best fitness experience in the city</p>
        </div>

        <div className="row g-4">
          {reasons.map((reason, index) => (
            <div key={index} className="col-lg-4 col-md-6">
              <div className={`card-premium text-center ${isVisible ? 'shutter-zoom' : ''}`} style={{ opacity: 0, transitionDelay: `${index * 0.1}s` }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{reason.icon}</div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>{reason.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.6)' }}>{reason.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;