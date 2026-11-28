import React from 'react';
import { X, Pill, Download, Printer, ShieldCheck, Calendar, User, Heart, FlaskConical } from 'lucide-react';

export default function PrescriptionModal({ isOpen, onClose, prescription }) {
  if (!isOpen || !prescription) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '750px', padding: '2.5rem' }}
      >
        {/* Actions Top Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span className="demo-tag">ভেরিফায়েড ই-প্রেসক্রিপশন</span>
            <span style={{ fontSize: '0.78rem', color: '#7928ca', fontWeight: '700' }}>✓ BMDC ভেরিফায়েড প্রোভাইডার</span>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <button
              onClick={() => window.print()}
              style={{
                background: '#f1f5f9',
                border: 'none',
                borderRadius: '8px',
                padding: '0.4rem 0.8rem',
                fontSize: '0.8rem',
                fontWeight: '700',
                color: '#334155',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}
            >
              <Printer size={14} />
              <span>প্রিন্ট</span>
            </button>

            <button 
              onClick={onClose}
              style={{ width: '34px', height: '34px', borderRadius: '50%', background: '#f1f5f9', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <X size={18} color="#64748b" />
            </button>
          </div>
        </div>

        {/* Prescription Paper Pad Container */}
        <div 
          style={{
            background: '#ffffff',
            border: '2px solid #e2e8f0',
            borderRadius: '20px',
            padding: '2rem',
            boxShadow: '0 8px 24px rgba(0,0,0,0.04)'
          }}
        >
          {/* Doctor Header Banner */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px solid #7928ca', paddingBottom: '1.25rem', marginBottom: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: '#1e1b4b' }}>
                {prescription.doctorName}
              </h3>
              <div style={{ fontSize: '0.85rem', color: '#7928ca', fontWeight: '700' }}>
                {prescription.doctorDegree}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                {prescription.doctorSpecialty}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                {prescription.hospital}
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', justifyContent: 'flex-end', color: '#7928ca', fontWeight: '800', fontSize: '0.9rem' }}>
                <Heart size={16} fill="#7928ca" />
                <span>MEDICAL ECOSYSTEM</span>
              </div>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                ইস্যু তারিখ: <strong>{prescription.date}</strong>
              </div>
            </div>
          </div>

          {/* Patient Details Bar */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem', background: '#f8fafc', padding: '0.75rem 1rem', borderRadius: '12px', marginBottom: '1.5rem', fontSize: '0.82rem' }}>
            <div>রোগীর নাম: <strong style={{ color: '#1e1b4b' }}>{prescription.patientName}</strong></div>
            <div>Healthcare ID: <strong style={{ color: '#7928ca', fontFamily: 'monospace' }}>{prescription.patientId}</strong></div>
            <div>রোগের বিবরণ: <strong style={{ color: '#1e1b4b' }}>{prescription.diagnosis || 'General Checkup'}</strong></div>
          </div>

          {/* Rx Symbol & Medicines List */}
          <div style={{ marginBottom: '1.75rem' }}>
            <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#7928ca', fontFamily: 'serif', marginBottom: '0.75rem' }}>
              ℞
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {prescription.medicines?.map((med, idx) => (
                <div key={idx} style={{ paddingBottom: '0.75rem', borderBottom: '1px dashed #e2e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <div style={{ fontSize: '1rem', fontWeight: '800', color: '#1e1b4b' }}>
                      {idx + 1}. {med.name}
                    </div>
                    <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#7928ca' }}>
                      {med.dose}
                    </div>
                  </div>
                  {med.generic && (
                    <div style={{ fontSize: '0.75rem', color: '#64748b', fontStyle: 'italic' }}>
                      ({med.generic})
                    </div>
                  )}
                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.78rem', color: '#475569', marginTop: '0.2rem' }}>
                    <span>নিয়ম: <strong>{med.when}</strong></span>
                    <span>মেয়াদ: <strong>{med.duration}</strong></span>
                    {med.notes && <span style={{ color: '#059669' }}>{med.notes}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ADVISED DIAGNOSTIC LAB TESTS */}
          {Array.isArray(prescription.tests) && prescription.tests.length > 0 && (
            <div style={{ background: '#f0fdf4', padding: '1rem 1.25rem', borderRadius: '14px', border: '1.5px solid #bbf7d0', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.88rem', fontWeight: '800', color: '#166534', marginBottom: '0.5rem' }}>
                <FlaskConical size={16} color="#16a34a" />
                <span>প্রয়োজনীয় ল্যাব টেস্ট পরামর্শ (Advised Diagnostic Tests):</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {prescription.tests.map((test, tIdx) => (
                  <span
                    key={tIdx}
                    style={{
                      background: '#ffffff',
                      border: '1px solid #86efac',
                      color: '#15803d',
                      padding: '0.35rem 0.75rem',
                      borderRadius: '8px',
                      fontSize: '0.82rem',
                      fontWeight: '800',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem'
                    }}
                  >
                    🔬 {typeof test === 'string' ? test : (test.name || test.testName || 'Lab Test')}
                  </span>
                ))}
              </div>
              <div style={{ fontSize: '0.74rem', color: '#166534', marginTop: '0.5rem' }}>
                ℹ️ এই টেস্টগুলো যেকোনো অনুমোদিত ডায়াগনস্টিক সেন্টারে গিয়ে আপনার Healthcare ID দেখালেই করানো যাবে।
              </div>
            </div>
          )}

          {/* Advice & Follow up */}
          {prescription.advice && (
            <div style={{ background: '#fcfaff', padding: '1rem', borderRadius: '12px', border: '1px solid #f1edfa', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: '800', color: '#581c87', marginBottom: '0.2rem' }}>
                পরামর্শ ও নির্দেশনাবলী (Advice):
              </div>
              <p style={{ fontSize: '0.85rem', color: '#475569', lineHeight: 1.5 }}>
                {prescription.advice}
              </p>
              {prescription.followUp && (
                <div style={{ fontSize: '0.8rem', color: '#dc2626', fontWeight: '700', marginTop: '0.5rem' }}>
                  পরবর্তী ফলো-আপ তারিখ: {prescription.followUp}
                </div>
              )}
            </div>
          )}

          {/* Signature & Seal Footer */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingTop: '1.25rem', borderTop: '1px solid #f1f5f9', marginTop: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', color: '#059669', fontWeight: '800', marginBottom: '0.35rem' }}>
                <ShieldCheck size={16} />
                <span>স্বয়ংক্রিয় ডিজিটাল স্বাক্ষর ও সিল সংযুক্ত</span>
              </div>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                ভেরিফিকেশন ট্র্যাকিং: <strong style={{ fontFamily: 'monospace' }}>{prescription.digitalVerificationCode || 'DGHS-SIG-VERIFIED'}</strong>
              </div>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>
                ইস্যুকৃত তারিখ ও সময়: {prescription.signedTimestamp || prescription.date}
              </div>
            </div>

            {/* Doctor Signature & Stamp */}
            <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              {/* Signature Image */}
              {prescription.signatureImage ? (
                <div style={{ marginBottom: '0.35rem', background: 'transparent' }}>
                  <img 
                    src={prescription.signatureImage} 
                    alt="Doctor Signature" 
                    style={{ maxHeight: '48px', maxWidth: '180px', objectFit: 'contain' }} 
                  />
                </div>
              ) : (
                <div style={{ fontFamily: 'cursive, serif', fontSize: '1.2rem', color: '#1e3a8a', fontStyle: 'italic', fontWeight: 'bold', marginBottom: '0.2rem' }}>
                  {prescription.doctorName}
                </div>
              )}

              {/* Seal Image if available */}
              {prescription.sealImage && (
                <img 
                  src={prescription.sealImage} 
                  alt="Doctor Chamber Seal" 
                  style={{ maxHeight: '42px', maxWidth: '140px', objectFit: 'contain', opacity: 0.85, marginBottom: '0.25rem' }} 
                />
              )}

              <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#1e1b4b', borderTop: '1.5px solid #cbd5e1', paddingTop: '0.25rem', minWidth: '180px' }}>
                {prescription.doctorName}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#7928ca', fontWeight: '700' }}>
                {prescription.doctorDegree || 'MBBS, FCPS'} ({prescription.doctorBmdc || 'BMDC Verified'})
              </div>
              <div style={{ fontSize: '0.7rem', color: '#059669', fontWeight: '800' }}>
                ✓ BMDC Registered Digital Practitioner
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
