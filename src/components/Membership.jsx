import React, { useState } from 'react';
import { FaCheckCircle, FaWhatsapp } from 'react-icons/fa';
import whatsappService from '../services/whatsappService';

const Membership = () => {
  const [billing, setBilling] = useState('monthly');
  const [showModal, setShowModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('');
  const [userDetails, setUserDetails] = useState({ name: '', email: '', phone: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const openModal = (plan) => {
    setSelectedPlan(plan);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setUserDetails({ name: '', email: '', phone: '' });
  };

  const handleInquiry = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    if (userDetails.name && userDetails.email) {
      whatsappService.sendMembershipInquiry(
        userDetails.name, 
        userDetails.email, 
        userDetails.phone, 
        selectedPlan
      );
      alert(`✅ Thank you ${userDetails.name}! Your ${selectedPlan} plan inquiry has been sent. We'll contact you on WhatsApp shortly.`);
      closeModal();
    } else {
      alert('Please fill in your name and email');
    }
    
    setIsSubmitting(false);
  };

  const plans = [
    { name: 'ESSENTIAL', price: { monthly: 99, yearly: 79 }, features: ['Gym Access', 'Locker Room', '5 Classes/month', 'Free Wi-Fi'] },
    { name: 'PREMIER', price: { monthly: 199, yearly: 159 }, features: ['24/7 Access', 'Unlimited Classes', 'Premium Locker', '2 Guest Passes', '2 PT Sessions'], popular: true },
    { name: 'ELITE', price: { monthly: 299, yearly: 239 }, features: ['VIP Access', 'All Classes', 'Private Locker', '4 Guest Passes', '4 PT Sessions', 'Recovery Suite', 'Nutrition Plan'] }
  ];

  return (
    <>
      <section id="membership" className="section section-gray">
        <div className="container">
          <div className="text-center">
            <span style={{ color: '#B5FF4B', letterSpacing: '2px', fontSize: '0.75rem' }}>MEMBERSHIP</span>
            <h2 className="section-title" style={{ marginTop: '1rem', color: 'white' }}>Choose Your <span style={{ color: '#B5FF4B' }}>Plan</span></h2>
            <div className="divider"></div>
            <p className="section-subtitle">Flexible options for every lifestyle</p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem' }}>
            <button onClick={() => setBilling('monthly')} style={{ padding: '10px 28px', background: billing === 'monthly' ? '#B5FF4B' : 'transparent', border: billing === 'monthly' ? 'none' : '1.5px solid #B5FF4B', color: billing === 'monthly' ? '#000' : '#B5FF4B', fontWeight: '600', cursor: 'pointer', transition: 'all 0.3s' }}>Monthly</button>
            <button onClick={() => setBilling('yearly')} style={{ padding: '10px 28px', background: billing === 'yearly' ? '#B5FF4B' : 'transparent', border: billing === 'yearly' ? 'none' : '1.5px solid #B5FF4B', color: billing === 'yearly' ? '#000' : '#B5FF4B', fontWeight: '600', cursor: 'pointer', transition: 'all 0.3s' }}>Yearly (Save 20%)</button>
          </div>

          <div className="row g-4">
            {plans.map((p, i) => (
              <div key={i} className="col-lg-4">
                <div className="card-elegant text-center" style={{ border: p.popular ? '1.5px solid #B5FF4B' : '1px solid rgba(181,255,75,0.1)', position: 'relative' }}>
                  {p.popular && <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: '#B5FF4B', color: '#000', padding: '4px 16px', fontSize: '0.7rem', fontWeight: 'bold' }}>MOST POPULAR</div>}
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'white' }}>{p.name}</h3>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#B5FF4B' }}>${billing === 'monthly' ? p.price.monthly : p.price.yearly}</span>
                    <span style={{ color: '#888' }}>/{billing === 'monthly' ? 'mo' : 'yr'}</span>
                  </div>
                  <ul style={{ listStyle: 'none', textAlign: 'left', marginBottom: '2rem' }}>
                    {p.features.map((f, idx) => (
                      <li key={idx} style={{ marginBottom: '0.8rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '10px', color: '#CCCCCC' }}>
                        <FaCheckCircle style={{ color: '#B5FF4B', fontSize: '0.8rem' }} /> {f}
                      </li>
                    ))}
                  </ul>
                  <button className={p.popular ? 'btn-primary w-100' : 'btn-secondary w-100'} onClick={() => openModal(p.name)}>GET STARTED →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.95)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(5px)' }} onClick={closeModal}>
          <div className="card-elegant" style={{ maxWidth: '500px', width: '90%', position: 'relative', background: '#0A0A0A' }} onClick={(e) => e.stopPropagation()}>
            <button onClick={closeModal} style={{ position: 'absolute', top: '15px', right: '15px', background: 'none', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer' }}>✕</button>
            <h3 style={{ marginBottom: '1rem', color: '#B5FF4B' }}>Inquiry for {selectedPlan} Plan</h3>
            <p style={{ marginBottom: '1.5rem', color: '#aaa', fontSize: '0.85rem' }}>Fill your details to get started</p>
            <form onSubmit={handleInquiry}>
              <input type="text" placeholder="Full Name *" required value={userDetails.name} onChange={(e) => setUserDetails({...userDetails, name: e.target.value})} style={{ width: '100%', padding: '12px', marginBottom: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(181,255,75,0.15)', borderRadius: '8px', color: 'white' }} />
              <input type="email" placeholder="Email Address *" required value={userDetails.email} onChange={(e) => setUserDetails({...userDetails, email: e.target.value})} style={{ width: '100%', padding: '12px', marginBottom: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(181,255,75,0.15)', borderRadius: '8px', color: 'white' }} />
              <input type="tel" placeholder="Phone Number (WhatsApp)" value={userDetails.phone} onChange={(e) => setUserDetails({...userDetails, phone: e.target.value})} style={{ width: '100%', padding: '12px', marginBottom: '1.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(181,255,75,0.15)', borderRadius: '8px', color: 'white' }} />
              <button type="submit" className="btn-primary w-100" disabled={isSubmitting}>
                {isSubmitting ? 'SENDING...' : 'SEND INQUIRY VIA WHATSAPP →'}
              </button>
            </form>
            <p style={{ fontSize: '0.7rem', textAlign: 'center', marginTop: '1rem', color: '#888' }}>
              <FaWhatsapp style={{ display: 'inline', marginRight: '5px', color: '#25D366' }} /> We'll respond on WhatsApp
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Membership;