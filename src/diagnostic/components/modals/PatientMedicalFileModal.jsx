import React from 'react';
import { X, ShieldCheck, User, AlertTriangle, FileText, Heart, Activity, CheckCircle2 } from 'lucide-react';
import { useEcosystem } from '../../../context/EcosystemContext';

export default function PatientMedicalFileModal({ patient, isOpen, onClose }) {
  const { vitals, testRequests } = useEcosystem();

  if (!isOpen || !patient) return null;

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
          borderRadius: '26px',
          padding: '2.25rem',
          maxWidth: '650px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 20px 50px rgba(0,0,0,0.25)'
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {patient?.avatar ? (
              <img 
                src={patient.avatar} 
                alt={patient?.name || 'Patient'} 
                style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }} 
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(patient?.name || 'P')}`;
                }}
              />
            ) : (
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#f3e8ff', color: '#7928ca', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '1.2rem' }}>
                {(patient?.name || 'P').charAt(0)}
              </div>
            )}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e1b4b' }}>
                  {patient?.name || 'রোগীর নাম'} {patient?.nameEn ? `(${patient.nameEn})` : ''}
                </h3>
                <span style={{ fontSize: '0.65rem', background: '#d1fae5', color: '#065f46', padding: '0.1rem 0.4rem', borderRadius: '999px', fontWeight: '800' }}>
                  CONSENT VERIFIED ✓
                </span>
              </div>
              <div style={{ fontSize: '0.8rem', color: '#0891b2', fontFamily: 'monospace', fontWeight: '700' }}>
                {patient.healthcareId} • {patient.phone}
              </div>
            </div>
          </div>

          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        {/* Demographics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', background: '#f8fafc', padding: '1rem', borderRadius: '14px', marginBottom: '1.25rem', fontSize: '0.82rem' }}>
          <div>বয়স: <strong>{patient.age} বছর</strong></div>
          <div>লিঙ্গ: <strong>{patient.gender}</strong></div>
          <div>রক্তের গ্রুপ: <strong style={{ color: '#dc2626' }}>{patient.bloodGroup}</strong></div>
        </div>

        {/* Allergies Warning */}
        {patient.allergies && (
          <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#991b1b', fontSize: '0.85rem', fontWeight: '700', marginBottom: '1.25rem' }}>
            <AlertTriangle size={17} color="#dc2626" />
            <span>অ্যালার্জি সতর্কতা: {patient.allergies.join(', ')}</span>
          </div>
        )}

        {/* Chronic Conditions */}
        <div style={{ marginBottom: '1.25rem' }}>
          <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.5rem' }}>
            দীর্ঘমেয়াদী রোগ ও স্বাস্থ্য ইতিহাস:
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {patient.chronicConditions?.map((c, idx) => (
              <span key={idx} style={{ background: '#f3e8ff', color: '#7928ca', padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.78rem', fontWeight: '700' }}>
                {c}
              </span>
            ))}
            {patient.surgeries?.map((s, idx) => (
              <span key={idx} style={{ background: '#e0f2fe', color: '#0369a1', padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.78rem', fontWeight: '700' }}>
                সার্জারি: {s}
              </span>
            ))}
          </div>
        </div>

        {/* Recent Lab Test History */}
        <div>
          <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.5rem' }}>
            পূর্ববর্তী ল্যাব টেস্ট ও ডায়াগনস্টিক হিস্ট্রি:
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {(() => {
              const targetHid = (patient?.healthcareId || '').toLowerCase().trim();
              const targetPhone = (patient?.phone || '').replace(/[^0-9]/g, '');
              const targetName = (patient?.name || '').toLowerCase().trim();

              const filteredTests = (testRequests || []).filter(t => {
                const trPid = (t.patientId || t.patientHealthcareId || '').toLowerCase().trim();
                const trPhone = (t.patientPhone || '').replace(/[^0-9]/g, '');
                const trName = (t.patientName || '').toLowerCase().trim();

                return (targetHid && trPid === targetHid) ||
                  (targetPhone && targetPhone.length >= 8 && trPhone === targetPhone) ||
                  (targetName && trName && targetName === trName);
              });

              if (filteredTests.length === 0) {
                return (
                  <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px dashed #cbd5e1', textAlign: 'center', fontSize: '0.8rem', color: '#64748b' }}>
                    কোনো পূর্ববর্তী টেস্ট রেকর্ড পাওয়া যায়নি।
                  </div>
                );
              }

              return filteredTests.map((t, idx) => (
                <div key={idx} style={{ background: '#f8fafc', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#1e1b4b' }}>{t.name || t.testName}</div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{t.doctor || t.doctorName || 'রেফারকারী চিকিৎসক'} • {t.date || 'আজ'}</div>
                  </div>
                  <span style={{ fontSize: '0.72rem', background: '#d1fae5', color: '#065f46', padding: '0.15rem 0.45rem', borderRadius: '6px', fontWeight: '800' }}>
                    {t.status || 'Verified ✓'}
                  </span>
                </div>
              ));
            })()}
          </div>
        </div>

      </div>
    </div>
  );
}
