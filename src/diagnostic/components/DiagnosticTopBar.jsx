import React from 'react';
import { ShieldCheck, Lock, CheckCircle2, Sparkles, Building2 } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function DiagnosticTopBar() {
  const { diagnosticCenter, language, t } = useEcosystem();
  const isEn = language === 'en';

  return (
    <div 
      style={{
        background: 'linear-gradient(90deg, #0f172a 0%, #1e1b4b 60%, #0369a1 100%)',
        color: '#ffffff',
        padding: '0.35rem 1.5rem',
        fontSize: '0.75rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '0.5rem',
        zIndex: 920,
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
      }}
    >
      {/* Left Title & Tagline */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <Building2 size={13} color="#38bdf8" />
          <span style={{ fontWeight: '800', letterSpacing: '0.04em', color: '#f8fafc' }}>
            MEDICAL ECOSYSTEM
          </span>
        </div>
        <span style={{ color: '#94a3b8' }}>|</span>
        <span style={{ color: '#cbd5e1', fontWeight: '500' }}>
          {isEn ? 'Bangladesh Interconnected Healthcare Network (Diagnostic Lab Hub)' : 'বাংলাদেশের সংযুক্ত ডিজিটাল স্বাস্থ্যসেবা প্ল্যাটফর্ম (Diagnostic Hub)'}
        </span>
      </div>

      {/* Right Compliance & Security Badges */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#a7f3d0' }}>
          <Lock size={12} />
          <span style={{ fontWeight: '700' }}>Secure • 256-bit Encrypted</span>
        </div>
        <span style={{ color: '#64748b' }}>•</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#38bdf8' }}>
          <ShieldCheck size={13} />
          <span style={{ fontWeight: '800' }}>{diagnosticCenter?.licenseNo || 'DGHS-LAB-PENDING'}</span>
          <span style={{ background: diagnosticCenter?.verificationStatus === 'VERIFIED' ? 'rgba(16, 185, 129, 0.25)' : 'rgba(245, 158, 11, 0.25)', color: diagnosticCenter?.verificationStatus === 'VERIFIED' ? '#6ee7b7' : '#fde68a', padding: '0.05rem 0.35rem', borderRadius: '4px', fontSize: '0.65rem', fontWeight: '800' }}>
            {diagnosticCenter?.verificationStatus === 'VERIFIED' ? 'DGHS VERIFIED' : 'PENDING VERIFICATION'}
          </span>
        </div>
      </div>
    </div>
  );
}
