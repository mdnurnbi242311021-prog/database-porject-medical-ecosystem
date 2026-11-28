import React from 'react';
import { ShieldCheck, Lock, Activity, Sparkles, Building2, CheckCircle2, LogOut } from 'lucide-react';

export default function PharmacyTopBar({ 
  pharmacyProfile, 
  onSwitchToHome, 
  onSwitchToPatient, 
  onSwitchToDoctor, 
  onSwitchToDiagnostic,
  onLogout 
}) {
  return (
    <div 
      style={{
        background: 'linear-gradient(90deg, #1e1b4b 0%, #311042 50%, #064e3b 100%)',
        color: '#ffffff',
        padding: '0.45rem 1.5rem',
        fontSize: '0.78rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.75rem',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        zIndex: 100
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '800', letterSpacing: '0.04em' }}>
          <span style={{ 
            background: 'linear-gradient(135deg, #a855f7, #ec4899)', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent',
            fontWeight: '900' 
          }}>
            MEDICAL ECOSYSTEM
          </span>
          <span style={{ color: '#94a3b8' }}>|</span>
          <span style={{ color: '#e2e8f0', fontWeight: '600' }}>
            বাংলাদেশের সংযুক্ত ডিজিটাল স্বাস্থ্যসেবা প্ল্যাটফর্ম (Pharmacy Hub)
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#34d399', fontSize: '0.72rem', background: 'rgba(52, 211, 153, 0.12)', padding: '0.15rem 0.5rem', borderRadius: '999px' }}>
          <Lock size={11} />
          <span>Secure • 256-bit Encrypted</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: pharmacyProfile?.verificationStatus === 'VERIFIED' ? '#34d399' : '#fbbf24', fontSize: '0.72rem', background: pharmacyProfile?.verificationStatus === 'VERIFIED' ? 'rgba(52, 211, 153, 0.12)' : 'rgba(251, 191, 36, 0.12)', padding: '0.15rem 0.5rem', borderRadius: '999px' }}>
          <ShieldCheck size={12} />
          <span>{pharmacyProfile?.drugLicenseNo || 'DGDA-DL-PENDING'} ({pharmacyProfile?.verificationStatus === 'VERIFIED' ? 'DGDA VERIFIED' : 'PENDING VERIFICATION'})</span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
        <span style={{ color: '#94a3b8', fontSize: '0.74rem' }}>ইকোসিস্টেম হাব:</span>
        <button
          onClick={onSwitchToHome}
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            border: 'none',
            color: '#ffffff',
            borderRadius: '6px',
            padding: '0.2rem 0.6rem',
            fontSize: '0.72rem',
            cursor: 'pointer',
            fontWeight: '600',
            transition: 'all 0.2s'
          }}
        >
          🌐 হোমপেজ
        </button>
        <button
          onClick={onSwitchToPatient}
          style={{
            background: 'rgba(168, 85, 247, 0.2)',
            border: '1px solid rgba(168, 85, 247, 0.4)',
            color: '#e9d5ff',
            borderRadius: '6px',
            padding: '0.2rem 0.6rem',
            fontSize: '0.72rem',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          🏥 রোগী পোর্টাল
        </button>
        <button
          onClick={onSwitchToDoctor}
          style={{
            background: 'rgba(14, 165, 233, 0.2)',
            border: '1px solid rgba(14, 165, 233, 0.4)',
            color: '#bae6fd',
            borderRadius: '6px',
            padding: '0.2rem 0.6rem',
            fontSize: '0.72rem',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          🩺 ডাক্তার EMR
        </button>
        <button
          onClick={onSwitchToDiagnostic}
          style={{
            background: 'rgba(6, 182, 212, 0.2)',
            border: '1px solid rgba(6, 182, 212, 0.4)',
            color: '#a5f3fc',
            borderRadius: '6px',
            padding: '0.2rem 0.6rem',
            fontSize: '0.72rem',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          🔬 ডায়াগনস্টিক ল্যাব
        </button>

        {onLogout && (
          <button
            onClick={onLogout}
            style={{
              background: '#ef4444',
              border: 'none',
              color: '#ffffff',
              borderRadius: '6px',
              padding: '0.2rem 0.6rem',
              fontSize: '0.72rem',
              cursor: 'pointer',
              fontWeight: '800',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem'
            }}
            title="ফার্মেসি সেশন লগআউট করুন"
          >
            <LogOut size={11} />
            <span>লগআউট</span>
          </button>
        )}
      </div>
    </div>
  );
}
