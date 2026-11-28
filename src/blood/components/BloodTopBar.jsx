import React from 'react';
import { 
  ShieldCheck, 
  PhoneCall, 
  Lock, 
  ExternalLink, 
  Droplet,
  Heart
} from 'lucide-react';

export default function BloodTopBar({
  onSwitchToHome,
  onSwitchToPatient,
  onSwitchToDoctor,
  onSwitchToDiagnostic,
  onSwitchToPharmacy,
  onSwitchToHospital
}) {
  return (
    <div 
      className="blood-topbar"
      style={{
        background: '#0f172a',
        color: '#94a3b8',
        fontSize: '0.72rem',
        padding: '0.3rem 1.25rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        zIndex: 40,
        gap: '0.5rem',
        maxWidth: '100vw',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}
    >
      {/* Left: Accreditation & National Registry */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', minWidth: 0, overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#ef4444', display: 'inline-block', flexShrink: 0 }} />
          <span style={{ fontWeight: '800', color: '#f8fafc', fontSize: '0.7rem', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            জাতীয় ব্লাড নেটওয়ার্ক
          </span>
          <span className="hide-mobile-item" style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#fca5a5', padding: '0.08rem 0.35rem', borderRadius: '4px', fontSize: '0.6rem', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
            DGHS Verified
          </span>
        </div>
      </div>

      {/* Right: Emergency Hotline & Cross-Portal Switcher */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#fca5a5', fontSize: '0.68rem', whiteSpace: 'nowrap' }}>
          <PhoneCall size={11} color="#ef4444" />
          <span>হটলাইন: <strong style={{ color: '#ffffff' }}>10678</strong></span>
        </div>

        <div className="hide-mobile-item" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', borderLeft: '1px solid rgba(255,255,255,0.15)', paddingLeft: '0.5rem' }}>
          <button 
            onClick={onSwitchToHome} 
            style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '0.68rem', padding: '0 0.15rem' }}
          >
            হোম
          </button>
          <span>•</span>
          <button 
            onClick={onSwitchToPatient} 
            style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '0.68rem', padding: '0 0.15rem' }}
          >
            রোগী
          </button>
          <span>•</span>
          <button 
            onClick={onSwitchToDoctor} 
            style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '0.68rem', padding: '0 0.15rem' }}
          >
            ডাক্তার
          </button>
        </div>
      </div>
    </div>
  );
}
