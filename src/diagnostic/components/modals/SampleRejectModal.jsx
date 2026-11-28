import React, { useState } from 'react';
import { X, AlertTriangle, ShieldAlert } from 'lucide-react';
import { useEcosystem } from '../../../context/EcosystemContext';

export default function SampleRejectModal({ sample, isOpen, onClose }) {
  const { rejectSample } = useEcosystem();
  const [reason, setReason] = useState('Hemolyzed sample (নমুনা হিমোলাইজড হয়েছে)');
  const [customNote, setCustomNote] = useState('');

  const rejectionReasons = [
    'Hemolyzed sample (নমুনা হিমোলাইজড হয়েছে)',
    'Clotted blood in EDTA tube (রক্ত জমাট বেঁধেছে)',
    'Insufficient sample volume (অপর্যাপ্ত নমুনার পরিমাণ)',
    'Incorrect tube / container used (ভুল টিউব ব্যবহার)',
    'Mislabeled / unlabeled specimen (ভুল বা অনুপস্থিত লেবেল)',
    'Sample contaminated / delayed transport (দূষিত বা দেরিতে পৌঁছানো)',
    'Other reason'
  ];

  const handleConfirmReject = (e) => {
    e.preventDefault();
    const finalReason = reason === 'Other reason' ? (customNote || 'অন্যান্য ল্যাবরেটরি কারণ') : `${reason} ${customNote ? `(${customNote})` : ''}`;
    rejectSample(sample.id, finalReason);
    onClose();
  };

  if (!isOpen || !sample) return null;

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
          borderRadius: '24px',
          padding: '2rem',
          maxWidth: '480px',
          width: '100%',
          boxShadow: '0 20px 45px rgba(0,0,0,0.2)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#dc2626' }}>
            <AlertTriangle size={22} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e1b4b' }}>
              নমুনা প্রত্যাখ্যান কারণ (Sample Rejection)
            </h3>
          </div>

          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer' }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ background: '#fef2f2', padding: '0.85rem', borderRadius: '12px', marginBottom: '1.25rem', fontSize: '0.82rem', color: '#991b1b' }}>
          স্যাম্পল আইডি: <strong>{sample.sampleId}</strong> • রোগী: <strong>{sample.patientName}</strong> ({sample.testName})
        </div>

        <form onSubmit={handleConfirmReject}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.4rem' }}>
              প্রত্যাখ্যানের সুনির্দিষ্ট কারণ (Mandatory Reason):
            </label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.85rem' }}
            >
              {rejectionReasons.map((r, idx) => (
                <option key={idx} value={r}>{r}</option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.4rem' }}>
              অতিরিক্ত মন্তব্য বা নির্দেশিকা:
            </label>
            <textarea
              rows={3}
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="পুনরায় নমুনা সংগ্রহের জন্য ফ্লেবোটোমিস্টকে প্রয়োজনীয় নির্দেশনা দিন..."
              style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
            <button type="button" onClick={onClose} style={{ background: '#f1f5f9', border: 'none', borderRadius: '10px', padding: '0.65rem 1.25rem', fontWeight: '700', cursor: 'pointer', color: '#64748b' }}>
              বাতিল
            </button>
            <button type="submit" style={{ background: '#dc2626', color: '#ffffff', border: 'none', borderRadius: '10px', padding: '0.65rem 1.5rem', fontWeight: '800', cursor: 'pointer' }}>
              প্রত্যাখ্যান নিশ্চিত করুন
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
