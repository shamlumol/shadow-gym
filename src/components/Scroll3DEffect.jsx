import React, { useEffect, useRef } from 'react';

const Scroll3DEffect = ({ children, className = '' }) => {
  const sectionRef = useRef(null);
  
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const centerPoint = rect.top + rect.height / 2;
      const distanceFromCenter = centerPoint - windowHeight / 2;
      const maxDistance = windowHeight / 2;
      const intensity = Math.max(-0.8, Math.min(0.8, -distanceFromCenter / maxDistance));
      
      // Smooth 3D transforms based on scroll position
      const rotateX = intensity * 6;
      const rotateY = intensity * 2;
      const translateZ = Math.abs(intensity) * 30;
      const scale = 1 + (Math.abs(intensity) * 0.02);
      const opacity = 1 - Math.abs(intensity) * 0.1;
      
      sectionRef.current.style.transform = `perspective(1000px) translateZ(${translateZ}px) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      sectionRef.current.style.opacity = opacity;
      sectionRef.current.style.transition = 'transform 0.08s cubic-bezier(0.34, 1.2, 0.64, 1), opacity 0.08s ease';
      
      if (Math.abs(intensity) > 0.6) {
        sectionRef.current.classList.add('active');
      } else {
        sectionRef.current.classList.remove('active');
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <div ref={sectionRef} className={`scroll-3d-section ${className}`} style={{
      transformStyle: 'preserve-3d',
      transition: 'transform 0.08s cubic-bezier(0.34, 1.2, 0.64, 1)'
    }}>
      {children}
    </div>
  );
};

export default Scroll3DEffect;