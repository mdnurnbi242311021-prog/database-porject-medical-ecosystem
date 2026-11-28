import React from 'react';
import { 
  Building2, 
  ShieldCheck, 
  Lock, 
  Home, 
  User, 
  Stethoscope, 
  FlaskConical, 
  Pill, 
  Flame, 
  AlertTriangle 
} from 'lucide-react';

export default function HospitalTopBar({ 
  hospitalProfile,
  onSwitchToHome,
  onSwitchToPatient,
  onSwitchToDoctor,
  onSwitchToDiagnostic,
  onSwitchToPharmacy
}) {
  return (
    <div 
      style={{
        background: 'linear-gradient(90deg, #1e1b4b 0%, #312e81 100%)',
        color: '#ffffff',
        padding: '0.35rem 1.25rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '0.74rem',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        zIndex: 50
      }}
    >
      {/* Left: Ecosystem Brand & License */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '800', letterSpacing: '0.02em' }}>
          <Building2 size={15} color="#38bdf8" />
          <span>MEDICAL ECOSYSTEM</span>
          <span style={{ opacity: 0.6 }}>|</span>
          <span style={{ color: '#bae6fd', fontWeight: '700' }}>হাসপাতাল তথ্য ও জরুরি ব্যবস্থাপনা সিস্টেম (HIS)</span>
        </div>

        <span 
          style={{
            background: 'rgba(56, 189, 248, 0.15)',
            border: '1px solid rgba(56, 189, 248, 0.35)',
            color: '#38bdf8',
            padding: '0.15rem 0.5rem',
            borderRadius: '999px',
            fontSize: '0.68rem',
            fontWeight: '800',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem'
          }}
        >
          <ShieldCheck size={12} />
          <span>DGHS রেজি: {hospitalProfile?.licenseNo || 'DGHS-HOSP-5401'}</span>
        </span>

        <span 
          style={{
            background: 'rgba(239, 68, 68, 0.2)',
            border: '1px solid rgba(239, 68, 68, 0.4)',
            color: '#f87171',
            padding: '0.15rem 0.5rem',
            borderRadius: '999px',
            fontSize: '0.68rem',
            fontWeight: '800',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem'
          }}
        >
          <Flame size={12} />
          <span>24/7 Red Alert Emergency Active</span>
        </span>
      </div>

      {/* Right: Quick Cross-Portal Switcher */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ opacity: 0.7, fontSize: '0.7rem' }}>সুইচ করুন:</span>

        <button
          onClick={onSwitchToHome}
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            color: '#ffffff',
            borderRadius: '6px',
            padding: '0.2rem 0.5rem',
            fontSize: '0.68rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem'
          }}
        >
          <Home size={12} />
          <span>হোম</span>
        </button>

        <button
          onClick={onSwitchToPatient}
          style={{
            background: 'rgba(121, 40, 202, 0.25)',
            border: '1px solid rgba(121, 40, 202, 0.4)',
            color: '#e9d5ff',
            borderRadius: '6px',
            padding: '0.2rem 0.5rem',
            fontSize: '0.68rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem'
          }}
        >
          <User size={12} />
          <span>রোগী</span>
        </button>

        <button
          onClick={onSwitchToDoctor}
          style={{
            background: 'rgba(2, 132, 199, 0.25)',
            border: '1px solid rgba(2, 132, 199, 0.4)',
            color: '#bae6fd',
            borderRadius: '6px',
            padding: '0.2rem 0.5rem',
            fontSize: '0.68rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem'
          }}
        >
          <Stethoscope size={12} />
          <span>ডাক্তার</span>
        </button>

        <button
          onClick={onSwitchToDiagnostic}
          style={{
            background: 'rgba(8, 145, 178, 0.25)',
            border: '1px solid rgba(8, 145, 178, 0.4)',
            color: '#a5f3fc',
            borderRadius: '6px',
            padding: '0.2rem 0.5rem',
            fontSize: '0.68rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem'
          }}
        >
          <FlaskConical size={12} />
          <span>ল্যাব</span>
        </button>

        <button
          onClick={onSwitchToPharmacy}
          style={{
            background: 'rgba(16, 185, 129, 0.25)',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            color: '#a7f3d0',
            borderRadius: '6px',
            padding: '0.2rem 0.5rem',
            fontSize: '0.68rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem'
          }}
        >
          <Pill size={12} />
          <span>ফার্মেসি</span>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginLeft: '0.4rem', opacity: 0.8 }}>
          <Lock size={11} color="#34d399" />
          <span style={{ fontSize: '0.65rem', color: '#34d399' }}>256-Bit</span>
        </div>
      </div>
    </div>
  );
}
