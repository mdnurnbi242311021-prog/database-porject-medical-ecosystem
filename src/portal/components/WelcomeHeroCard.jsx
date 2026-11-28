import React from 'react';
import { ShieldCheck, Sparkles, Activity, QrCode, Heart, Bot } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function WelcomeHeroCard({ onOpenID, onOpenAI }) {
  const { patient } = useEcosystem();

  return (
    <div 
      className="glass-card"
      style={{
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(243, 232, 255, 0.85) 60%, rgba(253, 242, 248, 0.85) 100%)',
        borderRadius: '26px',
        padding: '2rem 2.25rem',
        border: '1px solid rgba(255, 255, 255, 0.95)',
        boxShadow: '0 15px 35px -10px rgba(121, 40, 202, 0.15)',
        display: 'grid',
        gridTemplateColumns: '1.4fr 1fr',
        gap: '2rem',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background Radial Glow */}
      <div 
        style={{
          position: 'absolute',
          top: '-20%',
          right: '10%',
          width: '240px',
          height: '240px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.18) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} 
      />

      {/* Left Content */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
          <span 
            style={{
              fontSize: '0.72rem',
              fontWeight: '800',
              padding: '0.2rem 0.6rem',
              background: '#d1fae5',
              color: '#065f46',
              borderRadius: '999px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }} className="animate-radar" />
            Active Connected Profile
          </span>

          <span style={{ fontSize: '0.78rem', color: '#7928ca', fontWeight: '700' }}>
            ID: {patient?.healthcareId || 'ME-BD-XXXXXXXX'}
          </span>
        </div>

        <h2 style={{ fontSize: '1.85rem', fontWeight: '800', color: '#1e1b4b', lineHeight: 1.2, marginBottom: '0.5rem' }}>
          স্বাগতম, {patient?.name || 'রোগী'} 👋
        </h2>

        <p style={{ fontSize: '0.98rem', color: '#475569', lineHeight: 1.6, marginBottom: '1.4rem', maxWidth: '480px' }}>
          আপনার স্বাস্থ্য আজ কেমন? Your health journey, organized in one secure connected ecosystem.
        </p>

        {/* Action Badges */}
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            onClick={onOpenID}
            style={{
              background: 'linear-gradient(135deg, #7928ca, #9333ea)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '999px',
              padding: '0.55rem 1.2rem',
              fontSize: '0.85rem',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              boxShadow: '0 6px 16px rgba(121, 40, 202, 0.3)'
            }}
          >
            <QrCode size={16} />
            <span>Healthcare ID কার্ড দেখুন</span>
          </button>

          <button
            onClick={onOpenAI}
            style={{
              background: 'rgba(255, 255, 255, 0.9)',
              color: '#581c87',
              border: '1.5px solid rgba(168, 85, 247, 0.3)',
              borderRadius: '999px',
              padding: '0.55rem 1.2rem',
              fontSize: '0.85rem',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <Sparkles size={16} color="#d946ef" />
            <span>AI স্বাস্থ্য সহকারী</span>
          </button>
        </div>
      </div>

      {/* Right 3D Visual Micro-Card */}
      <div 
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative'
        }}
      >
        <div 
          style={{
            background: 'linear-gradient(135deg, #7928ca 0%, #d946ef 50%, #06b6d4 100%)',
            borderRadius: '22px',
            padding: '1.25rem 1.5rem',
            color: '#ffffff',
            boxShadow: '0 15px 30px rgba(121, 40, 202, 0.35)',
            width: '100%',
            maxWidth: '260px',
            position: 'relative'
          }}
          className="animate-float-slow"
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <ShieldCheck size={22} color="#ffffff" />
            <span style={{ fontSize: '0.65rem', background: 'rgba(255,255,255,0.25)', padding: '0.15rem 0.45rem', borderRadius: '999px', fontWeight: '800' }}>
              SECURE
            </span>
          </div>

          <div style={{ fontSize: '1.05rem', fontWeight: '800', marginBottom: '0.2rem' }}>
            {patient?.nameEn || patient?.name || 'Patient'}
          </div>
          <div style={{ fontSize: '0.75rem', fontFamily: 'monospace', opacity: 0.9, marginBottom: '0.6rem' }}>
            {patient?.healthcareId || 'ME-BD-XXXXXXXX'}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', borderTop: '1px solid rgba(255,255,255,0.25)', paddingTop: '0.5rem' }}>
            <span>ব্লাড গ্রুপ: <strong>{patient?.bloodGroup || 'O+'}</strong></span>
            <span style={{ color: '#a7f3d0' }}>অনলাইন সিঙ্কড ✓</span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .glass-card {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
