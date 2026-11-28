import React from 'react';
import { 
  Flame, 
  AlertTriangle, 
  X, 
  Heart, 
  Droplet, 
  Activity, 
  ShieldAlert, 
  Stethoscope 
} from 'lucide-react';

export default function EmergencyAIOverlay({
  isOpen,
  onClose,
  patient,
  bloodRequests = []
}) {
  if (!isOpen) return null;

  const urgentReq = bloodRequests.find(r => r.urgency?.includes('STAT')) || bloodRequests[0];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '680px',
          padding: '2rem',
          borderRadius: '24px',
          border: '2px solid #ef4444',
          background: '#ffffff',
          boxShadow: '0 25px 60px -10px rgba(239, 68, 68, 0.4)'
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #fee2e2', paddingBottom: '1rem', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '14px', background: '#ef4444', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Flame size={24} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                  🚨 STAT এমার্জেন্সি এআই ডিসিশন সাপোর্ট
                </h3>
                <span style={{ background: '#fee2e2', color: '#dc2626', padding: '0.15rem 0.5rem', borderRadius: '999px', fontSize: '0.68rem', fontWeight: '800' }}>
                  STAT RED ALERT
                </span>
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.15rem' }}>
                জরুরি মুহূর্তে রোগীর সংকটকালীন ভাইটালস, মারাত্মক অ্যালার্জি ও রক্ত সমন্বয়
              </div>
            </div>
          </div>

          <button onClick={onClose} style={{ background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <X size={16} color="#64748b" />
          </button>
        </div>

        {/* Critical Information Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          {/* Patient ID & Critical Allergies Banner */}
          <div style={{ background: '#fff1f2', border: '1px solid #fecdd3', borderRadius: '14px', padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div>
              <div style={{ fontSize: '0.72rem', color: '#be123c', fontWeight: '800' }}>রোগীর পরিচিতি & জরুরি অ্যালার্জি সতর্কতা</div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '900', color: '#9f1239', margin: '0.2rem 0' }}>
                {patient?.name} ({patient?.healthcareId})
              </h4>
              <div style={{ fontSize: '0.78rem', color: '#be123c', fontWeight: '700' }}>
                ⚠️ নথিভুক্ত অ্যালার্জি: <strong>{patient?.allergies?.join(', ') || 'পেনিসিলিন (Penicillin)'}</strong>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.7rem', color: '#be123c' }}>রক্তের গ্রুপ:</div>
              <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#ef4444' }}>{patient?.bloodGroup || 'O-'}</div>
            </div>
          </div>

          {/* Vitals Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
            <div style={{ background: '#f8fafc', padding: '0.85rem', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
              <div style={{ fontSize: '0.7rem', color: '#64748b' }}>রক্তচাপ (BP)</div>
              <div style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', marginTop: '0.2rem' }}>১২৪/৮০ mmHg</div>
            </div>

            <div style={{ background: '#f8fafc', padding: '0.85rem', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
              <div style={{ fontSize: '0.7rem', color: '#64748b' }}>হার্ট রেট (HR)</div>
              <div style={{ fontSize: '1.15rem', fontWeight: '900', color: '#059669', marginTop: '0.2rem' }}>৭৪ bpm</div>
            </div>

            <div style={{ background: '#f8fafc', padding: '0.85rem', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
              <div style={{ fontSize: '0.7rem', color: '#64748b' }}>অক্সিজেন (SpO2)</div>
              <div style={{ fontSize: '1.15rem', fontWeight: '900', color: '#0284c7', marginTop: '0.2rem' }}>৯৮ %</div>
            </div>
          </div>

          {/* Blood Requirement Status */}
          {urgentReq && (
            <div style={{ background: '#fef2f2', padding: '1rem', borderRadius: '12px', border: '1px solid #fecaca', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.76rem', fontWeight: '800', color: '#dc2626' }}>জরুরি রক্তের চাহিদা (Emergency Blood Need):</div>
                <div style={{ fontSize: '0.82rem', color: '#1e1b4b', marginTop: '0.15rem' }}>
                  {urgentReq.bloodGroup} — {urgentReq.unitsNeeded} ব্যাগ প্রয়োজন ({urgentReq.hospital})
                </div>
              </div>
              <span style={{ background: '#fee2e2', color: '#dc2626', padding: '0.25rem 0.65rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800' }}>
                {urgentReq.status}
              </span>
            </div>
          )}

          {/* Safety Disclaimer */}
          <div style={{ background: '#fffbeb', padding: '0.75rem 1rem', borderRadius: '10px', border: '1px solid #fde68a', fontSize: '0.74rem', color: '#92400e', lineHeight: 1.45 }}>
            <AlertTriangle size={14} color="#d97706" style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
            <strong>নীতিমালা:</strong> "Emergency AI is decision support only. Do not allow autonomous treatment decisions. জরুরি চিকিৎসার দায়িত্ব কর্তব্যরত বিশেষজ্ঞ চিকিৎসকের।"
          </div>

        </div>
      </div>
    </div>
  );
}
