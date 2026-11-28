import React, { useState } from 'react';
import { X, Phone, Mail, Send, CheckCircle2, Stethoscope, AlertTriangle } from 'lucide-react';
import { useEcosystem } from '../../../context/EcosystemContext';

export default function ContactDoctorModal({ isOpen, onClose }) {
  const { doctor } = useEcosystem();
  const [message, setMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSend = (e) => {
    e.preventDefault();
    setSentSuccess(true);
    setTimeout(() => {
      setSentSuccess(false);
      onClose();
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.6)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '1rem'
      }}
    >
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          padding: '2rem',
          maxWidth: '480px',
          width: '100%',
          boxShadow: '0 20px 45px rgba(0,0,0,0.2)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Stethoscope size={22} color="#0891b2" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e1b4b' }}>
              রেফারকারী চিকিৎসকের সাথে যোগাযোগ
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer' }}>
            <X size={18} />
          </button>
        </div>

        {/* Doctor Info Card */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: '#f8fafc', padding: '1rem', borderRadius: '16px', border: '1px solid #e2e8f0', marginBottom: '1.25rem' }}>
          {doctor?.avatar ? (
            <img 
              src={doctor.avatar} 
              alt={doctor?.name || 'Doctor'} 
              style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }} 
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(doctor?.name || 'Doctor')}`;
              }}
            />
          ) : (
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#f3e8ff', color: '#7928ca', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '1.2rem' }}>
              {(doctor?.name || 'D').charAt(0)}
            </div>
          )}
          <div>
            <div style={{ fontSize: '0.98rem', fontWeight: '800', color: '#1e1b4b' }}>{doctor?.name || 'চিকিৎসক'}</div>
            <div style={{ fontSize: '0.75rem', color: '#7928ca', fontWeight: '700' }}>{doctor?.specialty || 'স্পেশালিটি'} • {doctor?.bmdcReg || ''}</div>
            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{doctor?.hospital || ''}</div>
          </div>
        </div>

        {sentSuccess ? (
          <div style={{ background: '#ecfdf5', border: '1.5px solid #10b981', borderRadius: '14px', padding: '1rem', textAlign: 'center', color: '#065f46', fontWeight: '800' }}>
            <CheckCircle2 size={24} color="#059669" style={{ margin: '0 auto 0.4rem auto' }} />
            <span>বার্তাটি সরাসরি ডাক্তারের ক্লিনিক্যাল ওয়ার্কস্পেসে পাঠানো হয়েছে! ✓</span>
          </div>
        ) : (
          <form onSubmit={handleSend}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                জরুরি ল্যাব বার্তা / ক্রিটিক্যাল ভ্যালু নোটিফিকেশন:
              </label>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="রোগীর জরুরি টেস্টের ফলাফল, ক্রিটিক্যাল ফ্ল্যাগ বা নমুনার কোনো বিষয় উল্লেখ করুন..."
                style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
              <button type="button" onClick={onClose} style={{ background: '#f1f5f9', border: 'none', borderRadius: '10px', padding: '0.6rem 1.2rem', fontWeight: '700', cursor: 'pointer', color: '#64748b' }}>
                বাতিল
              </button>
              <button type="submit" className="btn-primary-gradient" style={{ padding: '0.6rem 1.4rem', fontSize: '0.85rem' }}>
                <span>বার্তা পাঠান</span>
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
