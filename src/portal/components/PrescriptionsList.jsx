import React, { useMemo } from 'react';
import { Pill, User, Calendar, FileText, Download, Eye, Printer, Stethoscope, AlertCircle, FlaskConical } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function PrescriptionsList({ onOpenPrescriptionModal }) {
  const { prescriptions = [], patient, currentUser } = useEcosystem();

  const currentPid = (currentUser?.role === 'patient' ? (currentUser?.healthcareId || currentUser?.healthcare_id) : patient?.healthcareId) || patient?.healthcareId;

  // Aggregate prescriptions from ecosystem state AND patient's profile history
  const allPrescriptions = useMemo(() => {
    const list = [];
    const seen = new Set();

    // 1. From patient object
    const pHistory = patient?.prescriptionHistory || currentUser?.prescriptionHistory;
    if (Array.isArray(pHistory)) {
      pHistory.forEach(rx => {
        if (rx && !seen.has(rx.id || rx.date)) {
          seen.add(rx.id || rx.date);
          list.push(rx);
        }
      });
    }

    // 2. From global prescriptions state
    (prescriptions || []).forEach(rx => {
      if (rx && !seen.has(rx.id || rx.date)) {
        const rxPid = rx.patientHealthcareId || rx.patientId;
        if (!currentPid || !rxPid || rxPid === currentPid || rxPid.toLowerCase() === currentPid.toLowerCase()) {
          seen.add(rx.id || rx.date);
          list.push(rx);
        }
      }
    });

    return list;
  }, [prescriptions, patient, currentUser, currentPid]);

  const handlePrint = (rx) => {
    if (onOpenPrescriptionModal) {
      onOpenPrescriptionModal(rx);
      setTimeout(() => {
        window.print();
      }, 300);
    } else {
      window.print();
    }
  };

  return (
    <div 
      className="glass-card"
      style={{
        background: '#ffffff',
        borderRadius: '24px',
        padding: '1.75rem 2rem',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 15px rgba(0,0,0,0.02)',
        margin: '1.75rem 0'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.85rem' }}>
        <div>
          <div style={{ fontSize: '0.78rem', fontWeight: '800', color: '#7928ca', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            DIGITAL E-PRESCRIPTION ARCHIVE
          </div>
          <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: '#1e1b4b', margin: '0.2rem 0 0 0' }}>
            Recent Prescriptions <span style={{ fontSize: '0.95rem', color: '#64748b', fontWeight: '600' }}>(সাম্প্রতিক প্রেসক্রিপশন)</span>
          </h3>
        </div>

        <span style={{ background: '#f5f3ff', color: '#7928ca', padding: '0.3rem 0.75rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: '800', border: '1px solid #ddd6fe' }}>
          মোট: {allPrescriptions.length} টি
        </span>
      </div>

      {allPrescriptions.length === 0 ? (
        <div 
          className="py-8 text-center text-slate-400 text-xs"
          style={{ 
            textAlign: 'center', 
            padding: '2.5rem 1.5rem', 
            background: '#faf5ff', 
            borderRadius: '20px', 
            border: '1.5px dashed #d8b4fe',
            color: '#6b21a8'
          }}
        >
          <div 
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: '#f3e8ff',
              color: '#9333ea',
              margin: '0 auto 0.75rem auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.4rem'
            }}
          >
            💊
          </div>
          <div style={{ fontWeight: '800', fontSize: '0.95rem', marginBottom: '0.25rem', color: '#3b0764' }}>
            আপনার কোনো ডিজিটাল প্রেসক্রিপশন সংরক্ষিত নেই।
          </div>
          <div style={{ color: '#6b21a8', fontSize: '0.8rem' }}>
            ডাক্তারের পরামর্শের পর ডিজিটাল প্রেসক্রিপশন এখানে যুক্ত হবে।
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {allPrescriptions.map((rx) => (
            <div
              key={rx.id}
              style={{
                background: '#f8fafc',
                borderRadius: '18px',
                padding: '1.25rem 1.4rem',
                border: '1px solid #e2e8f0',
                display: 'grid',
                gridTemplateColumns: '1.2fr 1fr auto',
                gap: '1rem',
                alignItems: 'center'
              }}
              className="rx-card-row"
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                  <Pill size={18} color="#7928ca" />
                  <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
                    {rx.doctorName}
                  </h4>
                </div>
                <div style={{ fontSize: '0.78rem', color: '#7928ca', fontWeight: '700' }}>
                  {rx.doctorSpecialty} • {rx.doctorDegree || 'MBBS'}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                  {rx.hospital}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>ইস্যুর তারিখ:</div>
                <div style={{ fontSize: '0.88rem', fontWeight: '700', color: '#1e1b4b' }}>{rx.date}</div>
                <div style={{ fontSize: '0.75rem', color: '#059669', fontWeight: '700', marginTop: '0.2rem' }}>
                  ✓ {rx.medicines?.length || 0} টি ওষুধ ব্যবস্থাপত্রে অন্তর্ভুক্ত
                </div>
                {Array.isArray(rx.tests) && rx.tests.length > 0 && (
                  <div style={{ fontSize: '0.74rem', color: '#0891b2', fontWeight: '800', marginTop: '0.15rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <FlaskConical size={12} color="#0891b2" />
                    <span>🔬 {rx.tests.length} টি ডায়াগনস্টিক টেস্ট পরামর্শ</span>
                  </div>
                )}
              </div>

              <div style={{ textAlign: 'right', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <button
                  onClick={() => handlePrint(rx)}
                  title="প্রিন্ট বা PDF ডাউনলোড করুন"
                  style={{
                    background: '#f1f5f9',
                    color: '#334155',
                    border: '1px solid #cbd5e1',
                    borderRadius: '10px',
                    padding: '0.5rem 0.85rem',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}
                >
                  <Printer size={14} />
                  <span>প্রিন্ট / PDF</span>
                </button>

                <button
                  onClick={() => onOpenPrescriptionModal(rx)}
                  style={{
                    background: 'linear-gradient(135deg, #7928ca, #9333ea)',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '0.5rem 0.95rem',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    boxShadow: '0 3px 10px rgba(121, 40, 202, 0.25)'
                  }}
                >
                  <Eye size={14} />
                  <span>দেখুন</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .rx-card-row {
            grid-template-columns: 1fr !important;
            align-items: flex-start !important;
          }
        }
      `}</style>
    </div>
  );
}
