import React, { useState } from 'react';
import { X, AlertTriangle, Phone, MapPin, Ambulance, Heart, CheckCircle2, ShieldAlert, Navigation } from 'lucide-react';
import { useEcosystem } from '../../../context/EcosystemContext';

export default function EmergencySOSModal({ isOpen, onClose }) {
  const { patient, addTimelineEvent } = useEcosystem();
  const [dispatchStatus, setDispatchStatus] = useState(null); // 'dispatching', 'confirmed'
  const [alertSent, setAlertSent] = useState(false);

  if (!isOpen) return null;

  const nearestHospitals = [
    { name: 'ঢাকা মেডিকেল কলেজ হাসপাতাল (DMCH)', dist: '১.৮ কিমি', eta: '৮ মিনিট', phone: '02-55165001' },
    { name: 'বারডেম জেনারেল হাসপাতাল', dist: '২.৩ কিমি', eta: '১০ মিনিট', phone: '02-9661551' },
    { name: 'স্কয়ার হাসপাতাল লিঃ', dist: '৩.৫ কিমি', eta: '১৪ মিনিট', phone: '10616' },
    { name: 'ইউনাইটেড হাসপাতাল ঢাকা', dist: '৫.১ কিমি', eta: '২০ মিনিট', phone: '10666' }
  ];

  const handleDispatchAmbulance = () => {
    setDispatchStatus('dispatching');
    addTimelineEvent('জরুরি SOS অ্যালার্ট সক্রিয়', 'Emergency SOS Hub', `অ্যাম্বুলেন্স ডিসপ্যাচ ও জরুরি যোগাযোগের এসএমএস পাঠানো হয়েছে (${patient.emergencyContact?.phone})।`);

    setTimeout(() => {
      setDispatchStatus('confirmed');
      setAlertSent(true);
    }, 2500);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '620px', padding: '2rem', border: '2px solid #ef4444' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div 
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: '#fee2e2',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <AlertTriangle size={24} color="#dc2626" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: '#dc2626', lineHeight: 1.1 }}>
                EMERGENCY SOS HUB
              </h3>
              <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                জরুরি অ্যাম্বুলেন্স, পুলিশ ৯৯৯ ও হাসপাতাল যোগাযোগ
              </div>
            </div>
          </div>

          <button 
            onClick={onClose}
            style={{ width: '34px', height: '34px', borderRadius: '50%', background: '#f1f5f9', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <X size={18} color="#64748b" />
          </button>
        </div>

        {/* Patient Status Strip */}
        <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '16px', padding: '1rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div>
            <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#991b1b' }}>{patient?.name || 'রোগী'} ({patient?.healthcareId || 'ME-BD-XXXXXX'})</div>
            <div style={{ fontSize: '0.75rem', color: '#b91c1c' }}>ব্লাড গ্রুপ: {patient?.bloodGroup || 'O+'} • এলার্জি: {Array.isArray(patient?.allergies) ? patient.allergies.join(', ') : (patient?.allergies || 'নেই')}</div>
          </div>
          <div style={{ fontSize: '0.75rem', color: '#dc2626', fontWeight: '700' }}>
            জরুরি ফোন: {patient?.emergencyContact?.phone || patient?.emergencyPhone || 'যোগ করা হয়নি'}
          </div>
        </div>

        {/* Live Dispatch Feedback */}
        {dispatchStatus === 'dispatching' && (
          <div style={{ background: '#fffbeb', border: '1px solid #fef3c7', padding: '1.25rem', borderRadius: '16px', textAlign: 'center', marginBottom: '1.5rem' }}>
            <div style={{ fontSize: '1rem', fontWeight: '800', color: '#b45309', marginBottom: '0.3rem' }}>
              নিকটস্থ অ্যাম্বুলেন্সের সাথে যোগাযোগ করা হচ্ছে... 🚑
            </div>
            <div style={{ fontSize: '0.8rem', color: '#78350f' }}>লাইভ জিপিএস লোকেশন ব্রডকাস্ট হচ্ছে...</div>
          </div>
        )}

        {dispatchStatus === 'confirmed' && (
          <div style={{ background: '#ecfdf5', border: '1.5px solid #10b981', padding: '1.25rem', borderRadius: '16px', textAlign: 'center', marginBottom: '1.5rem' }}>
            <CheckCircle2 size={32} color="#059669" style={{ margin: '0 auto 0.5rem auto' }} />
            <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#065f46', marginBottom: '0.2rem' }}>
              জরুরি অ্যাম্বুলেন্স ডিসপ্যাচ নিশ্চিত হয়েছে! ✓
            </div>
            <div style={{ fontSize: '0.82rem', color: '#047857' }}>
              আনুমানিক পৌঁছানোর সময়: <strong>৮ মিনিট</strong> • ড্রাইভার ফোন: 01711-009988
            </div>
          </div>
        )}

        {/* Primary Action Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.9rem', marginBottom: '1.5rem' }}>
          <button
            onClick={handleDispatchAmbulance}
            style={{
              background: 'linear-gradient(135deg, #ef4444, #dc2626)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '16px',
              padding: '1rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem',
              cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(239, 68, 68, 0.4)'
            }}
          >
            <Ambulance size={28} />
            <span style={{ fontSize: '0.95rem', fontWeight: '800' }}>অ্যাম্বুলেন্স ডাকুন</span>
            <span style={{ fontSize: '0.72rem', opacity: 0.9 }}>1-Click GPS Dispatch</span>
          </button>

          <a
            href="tel:999"
            style={{
              background: '#1e1b4b',
              color: '#ffffff',
              borderRadius: '16px',
              padding: '1rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem',
              textDecoration: 'none',
              boxShadow: '0 8px 20px rgba(30, 27, 75, 0.3)'
            }}
          >
            <Phone size={28} color="#f43f5e" />
            <span style={{ fontSize: '0.95rem', fontWeight: '800' }}>জাতীয় জরুরি সেবা ৯৯৯</span>
            <span style={{ fontSize: '0.72rem', opacity: 0.8 }}>Call 999 Hotline</span>
          </a>
        </div>

        {/* Nearest Hospitals List */}
        <div>
          <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Navigation size={15} color="#7928ca" />
            <span>নিকটস্থ জরুরি হাসপাতালসমূহ (Nearest Emergency Hospitals)</span>
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', maxHeight: '180px', overflowY: 'auto' }}>
            {nearestHospitals.map((hosp, idx) => (
              <div
                key={idx}
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '0.7rem 0.9rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#1e1b4b' }}>{hosp.name}</div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>দূরত্ব: {hosp.dist} • আনুমানিক সময়: {hosp.eta}</div>
                </div>

                <a 
                  href={`tel:${hosp.phone}`}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    padding: '0.35rem 0.65rem',
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    color: '#0284c7',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}
                >
                  <Phone size={12} />
                  <span>কল করুন</span>
                </a>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
