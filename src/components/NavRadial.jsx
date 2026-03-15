import React, { useState } from 'react';

const NavRadial = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const navItems = [
    { name: '00_HOME', href: '#home' },
    { name: '01_ABOUT', href: '#about' },
    { name: '02_CLASSES', href: '#classes' },
    { name: '03_TRAINERS', href: '#trainers' },
    { name: '04_SCHEDULE', href: '#schedule' },
    { name: '05_MEMBERSHIP', href: '#membership' },
    { name: '06_CONTACT', href: '#contact' }
  ];
  
  return (
    <>
      {/* Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: '#B5FF4B',
          border: 'none',
          zIndex: 1000,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.3s ease',
          boxShadow: '0 0 20px rgba(181,255,75,0.3)'
        }}
      >
        <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'}`} style={{ fontSize: '1.5rem', color: '#000' }}></i>
      </button>
      
      {/* Radial Menu */}
      <div style={{
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        zIndex: 999,
        pointerEvents: isOpen ? 'auto' : 'none'
      }}>
        {navItems.map((item, index) => {
          const angle = (index * 45) - 90;
          const radius = 120;
          const x = Math.cos(angle * Math.PI / 180) * radius;
          const y = Math.sin(angle * Math.PI / 180) * radius;
          
          return (
            <a
              key={index}
              href={item.href}
              onClick={() => setIsOpen(false)}
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                transform: isOpen ? `translate(${x}px, ${y}px)` : 'translate(0, 0)',
                opacity: isOpen ? 1 : 0,
                transition: `all 0.3s cubic-bezier(0.34, 1.2, 0.64, 1) ${index * 0.05}s`,
                width: '100px',
                height: '100px',
                background: 'rgba(0,0,0,0.9)',
                backdropFilter: 'blur(10px)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                color: '#B5FF4B',
                fontSize: '0.7rem',
                fontWeight: 'bold',
                textAlign: 'center',
                border: '1px solid rgba(181,255,75,0.3)',
                pointerEvents: isOpen ? 'auto' : 'none'
              }}
            >
              {item.name}
            </a>
          );
        })}
      </div>
    </>
  );
};

export default NavRadial;