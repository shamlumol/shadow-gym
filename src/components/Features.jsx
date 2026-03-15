import React from 'react';

const Features = () => {
  const features = [
    { icon: '💪', title: 'Premium Equipment', desc: 'Latest Technogym equipment for optimal results' },
    { icon: '🎯', title: 'Personalized Programs', desc: 'Tailored plans for your unique goals' },
    { icon: '👥', title: 'Expert Trainers', desc: 'Certified professionals to guide you' },
    { icon: '🏆', title: 'Results Driven', desc: 'Proven track record of success stories' }
  ];

  return (
    <section className="section" style={{ background: '#0A0A0A' }}>
      <div className="container">
        <div className="features-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem'
        }}>
          {features.map((feature, index) => (
            <div key={index} className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{feature.icon}</div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>{feature.title}</h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)', lineHeight: '1.6' }}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;