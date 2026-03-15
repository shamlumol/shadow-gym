import React, { useState, useEffect } from 'react';

const SuccessStories = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const stories = [
    { name: 'Rahul Menon', before: '95kg', after: '75kg', duration: '6 months', quote: 'Lost 20kg and gained confidence!', image: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { name: 'Priya Nair', before: '80kg', after: '62kg', duration: '8 months', quote: 'Transformed my life completely!', image: 'https://randomuser.me/api/portraits/women/44.jpg' },
    { name: 'Akhil Das', before: '110kg', after: '85kg', duration: '12 months', quote: 'From obese to fit in one year!', image: 'https://randomuser.me/api/portraits/men/45.jpg' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stories.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [stories.length]);

  return (
    <section id="success-stories" style={{ padding: '100px 0', background: '#000000' }}>
      <div className="container">
        <div className="text-center">
          <span className="shutter-bottom" style={{ display: 'inline-block', padding: '5px 15px', background: 'rgba(181,255,75,0.1)', borderRadius: '50px', fontSize: '0.8rem', marginBottom: '1rem' }}>SUCCESS STORIES</span>
          <h2 className="section-title">Real People, <span>Real Results</span></h2>
          <p className="section-subtitle">See how we've transformed lives</p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card-premium text-center">
              <div style={{ width: '120px', height: '120px', margin: '0 auto 1rem', borderRadius: '50%', overflow: 'hidden', border: '3px solid #B5FF4B' }}>
                <img src={stories[activeIndex].image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <h3>{stories[activeIndex].name}</h3>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', margin: '1rem 0' }}>
                <div><strong style={{ color: '#B5FF4B' }}>Before:</strong> {stories[activeIndex].before}</div>
                <div><strong style={{ color: '#B5FF4B' }}>After:</strong> {stories[activeIndex].after}</div>
                <div><strong style={{ color: '#B5FF4B' }}>Duration:</strong> {stories[activeIndex].duration}</div>
              </div>
              <p style={{ fontSize: '1.1rem', fontStyle: 'italic' }}>"{stories[activeIndex].quote}"</p>
              
              <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '2rem' }}>
                {stories.map((_, i) => (
                  <button key={i} onClick={() => setActiveIndex(i)} style={{
                    width: i === activeIndex ? '30px' : '8px',
                    height: '8px',
                    borderRadius: '4px',
                    background: i === activeIndex ? '#B5FF4B' : 'rgba(255,255,255,0.3)',
                    border: 'none',
                    cursor: 'pointer'
                  }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;