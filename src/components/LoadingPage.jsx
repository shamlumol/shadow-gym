import React, { useState, useEffect } from 'react';
import { FaDumbbell, FaHeartbeat, FaRunning, FaBicycle, FaMedal, FaFire } from 'react-icons/fa';

const LoadingPage = () => {
  const [currentIcon, setCurrentIcon] = useState(0);

  const icons = [
    { icon: <FaDumbbell />, name: 'STRENGTH' },
    { icon: <FaHeartbeat />, name: 'CARDIO' },
    { icon: <FaRunning />, name: 'SPEED' },
    { icon: <FaBicycle />, name: 'POWER' },
    { icon: <FaMedal />, name: 'ELITE' },
    { icon: <FaFire />, name: 'BURN' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIcon((prev) => (prev + 1) % icons.length);
    }, 1000);
    return () => clearInterval(timer);
  }, [icons.length]);

  const icon = icons[currentIcon];

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: '#000000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
    }}>
      <div style={{ textAlign: 'center' }}>
        
        {/* Logo */}
        <h2 style={{
          fontSize: '1.8rem',
          fontWeight: '600',
          letterSpacing: '2px',
          marginBottom: '40px',
          color: '#ffffff'
        }}>
          SHADOW<span style={{ color: '#B5FF4B' }}>GYM</span>
        </h2>
        
        {/* Icon Circle */}
        <div style={{
          width: '80px',
          height: '80px',
          margin: '0 auto 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '2px solid #B5FF4B',
          borderRadius: '50%',
          animation: 'rotate 1s linear infinite'
        }}>
          <div style={{
            fontSize: '2rem',
            color: '#B5FF4B',
            animation: 'fade 0.3s ease'
          }}>
            {icon.icon}
          </div>
        </div>

        {/* Name */}
        <p style={{
          fontSize: '0.8rem',
          letterSpacing: '2px',
          color: '#B5FF4B'
        }}>
          {icon.name}
        </p>
      </div>

      <style>{`
        @keyframes rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes fade {
          0% { opacity: 0; transform: scale(0.8); }
          100% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default LoadingPage;