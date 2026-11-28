import React, { useState } from 'react';
import { 
  Video, 
  Mic, 
  MicOff, 
  VideoOff, 
  PhoneOff, 
  Share2, 
  MessageSquare, 
  FileText, 
  ShieldCheck, 
  User,
  Heart
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function TelemedicineView() {
  const { patient, doctor } = useEcosystem();

  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isScreenShared, setIsScreenShared] = useState(false);
  const [callDuration, setCallDuration] = useState('08:42');

  return (
    <div style={{ padding: '0.5rem 0' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.3rem' }}>
          টেলিমেডিসিন ভিডিও রুম (Telemedicine Consultation)
        </h2>
        <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
          নিরাপদ এনক্রিপ্টেড এইচডি ভিডিও কনসালটেশন ও লাইভ পেশেন্ট নোটস।
        </p>
      </div>

      {/* Telemedicine Dual-Pane Interface */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: '1.5fr 1fr',
          gap: '1.5rem',
          alignItems: 'flex-start'
        }}
        className="telemed-grid"
      >
        {/* Left: Video Screen & Controls */}
        <div 
          className="glass-card"
          style={{
            background: '#0f172a',
            borderRadius: '24px',
            padding: '1.5rem',
            color: '#ffffff',
            boxShadow: '0 15px 35px rgba(15, 23, 42, 0.3)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minHeight: '480px',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Top Status Bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(0,0,0,0.5)', padding: '0.3rem 0.8rem', borderRadius: '999px', backdropFilter: 'blur(10px)' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }} className="animate-radar" />
              <span style={{ fontSize: '0.78rem', fontWeight: '800' }}>LIVE REC ({callDuration})</span>
            </div>

            <div style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.15)', padding: '0.25rem 0.6rem', borderRadius: '6px' }}>
              🔒 256-bit Encrypted
            </div>
          </div>

          {/* Main Simulated Patient Feed */}
          <div style={{ textAlign: 'center', margin: 'auto', padding: '2rem 0' }}>
            <div 
              style={{
                width: '130px',
                height: '130px',
                borderRadius: '50%',
                margin: '0 auto 1rem auto',
                border: '4px solid #38bdf8',
                overflow: 'hidden',
                boxShadow: '0 0 30px rgba(56, 189, 248, 0.4)'
              }}
            >
              {patient?.avatar ? (
                <img 
                  src={patient.avatar} 
                  alt={patient?.name || 'Patient'} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(patient?.name || 'P')}`;
                  }}
                />
              ) : (
                <div style={{ width: '100%', height: '100%', background: '#0284c7', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '3rem' }}>
                  {(patient?.name || 'P').charAt(0)}
                </div>
              )}
            </div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: '800' }}>{patient?.name || 'রোগী'} {patient?.nameEn ? `(${patient.nameEn})` : ''}</h3>
            <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Healthcare ID: {patient?.healthcareId || 'ME-BD-XXXX'}</div>
          </div>

          {/* Floating Self Doctor Video Preview */}
          <div 
            style={{
              position: 'absolute',
              bottom: '90px',
              right: '20px',
              width: '120px',
              height: '90px',
              borderRadius: '14px',
              border: '2px solid #ffffff',
              overflow: 'hidden',
              background: '#1e293b',
              boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
              zIndex: 10
            }}
          >
            {doctor?.avatar ? (
              <img 
                src={doctor.avatar} 
                alt={doctor?.name || 'Doctor'} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(doctor?.name || 'D')}`;
                }}
              />
            ) : (
              <div style={{ width: '100%', height: '100%', background: '#3b82f6', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '1.8rem' }}>
                {(doctor?.name || 'D').charAt(0)}
              </div>
            )}
          </div>

          {/* Bottom Call Control Buttons */}
          <div 
            style={{
              background: 'rgba(30, 41, 59, 0.8)',
              backdropFilter: 'blur(15px)',
              borderRadius: '20px',
              padding: '0.75rem 1.25rem',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '1rem',
              zIndex: 10
            }}
          >
            <button
              onClick={() => setIsMicOn(!isMicOn)}
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                background: isMicOn ? 'rgba(255,255,255,0.2)' : '#ef4444',
                border: 'none',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              {isMicOn ? <Mic size={20} /> : <MicOff size={20} />}
            </button>

            <button
              onClick={() => setIsVideoOn(!isVideoOn)}
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                background: isVideoOn ? 'rgba(255,255,255,0.2)' : '#ef4444',
                border: 'none',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              {isVideoOn ? <Video size={20} /> : <VideoOff size={20} />}
            </button>

            <button
              onClick={() => setIsScreenShared(!isScreenShared)}
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                background: isScreenShared ? '#0284c7' : 'rgba(255,255,255,0.2)',
                border: 'none',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <Share2 size={20} />
            </button>

            <button
              onClick={() => alert('ভিডিও কল সমাপ্ত করা হয়েছে।')}
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                background: '#dc2626',
                border: 'none',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(220, 38, 38, 0.4)'
              }}
            >
              <PhoneOff size={20} />
            </button>
          </div>
        </div>

        {/* Right: Live Patient Medical Notes Sidebar */}
        <div 
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '1.75rem',
            border: '1px solid #e2e8f0',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <FileText size={20} color="#0284c7" />
            <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#1e1b4b' }}>
              লাইভ কনসালটেশন নোটস (Live Notes)
            </h3>
          </div>

          <div style={{ background: '#f8fafc', padding: '0.9rem', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '0.78rem', color: '#64748b' }}>রোগীর অভিযোগ:</div>
            <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#1e1b4b' }}>
              বুকে মৃদু অস্বস্তি ও ৩ দিন ধরে ক্লান্তি
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
              ভিডিও সেশন নোটস (Live Clinical Observations):
            </label>
            <textarea 
              rows="6"
              placeholder="ভিডিও চলাকালীন গুরুত্বপূর্ণ লক্ষণ ও রোগীর দেওয়া তথ্য নোট করুন..."
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '12px',
                border: '1px solid #cbd5e1',
                fontSize: '0.88rem',
                fontFamily: 'inherit',
                lineHeight: 1.5
              }}
              defaultValue="Patient appears alert and oriented. Denies resting chest pain. Advised to stay hydrated and follow up after completing blood profile."
            />
          </div>

          <button
            onClick={() => alert('সেশন নোটস সফলভাবে সংরক্ষিত হয়েছে!')}
            className="btn-primary-gradient"
            style={{ width: '100%', padding: '0.75rem', background: 'linear-gradient(135deg, #0284c7, #0369a1)' }}
          >
            <span>নোটস সংরক্ষণ করুন</span>
          </button>
        </div>

      </div>

      <style>{`
        @media (max-width: 840px) {
          .telemed-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
