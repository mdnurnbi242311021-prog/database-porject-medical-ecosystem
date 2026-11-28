import React, { useState, useEffect } from 'react';
import { 
  X, 
  QrCode, 
  Camera, 
  CheckCircle2, 
  UserCheck, 
  BedDouble, 
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { useEcosystem } from '../../../context/EcosystemContext';

export default function HospitalQRScanModal({ isOpen, onClose, onScanSuccess }) {
  const { patient, hospitalBeds = [] } = useEcosystem();
  const [scanning, setScanning] = useState(true);
  const [detectedData, setDetectedData] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setScanning(true);
      setDetectedData(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const simulateScan = (type) => {
    setScanning(false);
    if (type === 'PATIENT' && patient) {
      setDetectedData({
        type: 'HEALTHCARE_ID',
        id: patient.healthcareId || 'ME-BD-PENDING',
        name: patient.name || 'নিবন্ধিত রোগী',
        age: patient.age || '--',
        bloodGroup: patient.bloodGroup || '--',
        allergies: patient.allergies && patient.allergies.length > 0 ? patient.allergies.join(', ') : 'কোনো অ্যালার্জি নেই'
      });
    } else {
      const activeBed = hospitalBeds.find(b => b.status === 'OCCUPIED') || hospitalBeds[0] || { bedNo: 'BED-01', ward: 'General Ward' };
      setDetectedData({
        type: 'BED',
        bedNo: activeBed.bedNo || 'BED-01',
        ward: activeBed.ward || 'General Ward',
        patientName: activeBed.patientName || patient?.name || 'রোগী',
        status: activeBed.status || 'AVAILABLE'
      });
    }
  };

  const handleProceed = () => {
    if (onScanSuccess) {
      onScanSuccess(detectedData);
    }
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '480px', padding: '2rem', textAlign: 'center' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <QrCode size={20} color="#0284c7" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              হাসপাতাল কিউআর ও বারকোড স্ক্যানার
            </h3>
          </div>
          <button onClick={onClose} style={{ background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <X size={16} color="#64748b" />
          </button>
        </div>

        {/* Viewfinder Simulation */}
        <div 
          style={{
            width: '100%',
            height: '240px',
            background: '#0f172a',
            borderRadius: '16px',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            marginBottom: '1.25rem',
            border: '2px solid #334155'
          }}
        >
          <div style={{ position: 'absolute', width: '160px', height: '160px', border: '2px solid rgba(56, 189, 248, 0.6)', borderRadius: '12px' }}>
            <div 
              style={{
                width: '100%',
                height: '2px',
                background: 'linear-gradient(90deg, transparent, #38bdf8, transparent)',
                boxShadow: '0 0 10px #38bdf8',
                animation: 'scanLaserHosp 2s infinite ease-in-out'
              }}
            />
          </div>

          <div style={{ color: '#94a3b8', fontSize: '0.78rem', zIndex: 10, position: 'absolute', bottom: '15px' }}>
            রোগীর হেলথকেয়ার স্মার্ট কার্ড বা বেড বারকোড স্ক্যানারের সামনে ধরুন
          </div>
        </div>

        {/* Detected Info */}
        {detectedData ? (
          <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', padding: '1rem', borderRadius: '12px', textAlign: 'left', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#059669', fontWeight: '800', fontSize: '0.85rem' }}>
              <CheckCircle2 size={16} />
              <span>শনাক্তকরণ সফল হয়েছে!</span>
            </div>
            <div style={{ fontSize: '0.82rem', color: '#1e1b4b', fontWeight: '800', marginTop: '0.4rem' }}>
              {detectedData.type === 'HEALTHCARE_ID' ? `রোগী: ${detectedData.name} (${detectedData.id})` : `বেড: ${detectedData.bedNo} (${detectedData.ward})`}
            </div>

            <button
              onClick={handleProceed}
              className="btn-primary-gradient"
              style={{ width: '100%', padding: '0.65rem', marginTop: '0.85rem', fontSize: '0.85rem', fontWeight: '800' }}
            >
              রেকর্ডে প্রবেশ করুন →
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: '700' }}>ডেমো স্ক্যান পরীক্ষা করুন:</span>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={() => simulateScan('PATIENT')}
                style={{
                  padding: '0.6rem',
                  borderRadius: '10px',
                  border: '1px solid #cbd5e1',
                  background: '#f8fafc',
                  color: '#1e1b4b',
                  fontSize: '0.78rem',
                  fontWeight: '800',
                  cursor: 'pointer'
                }}
              >
                👤 {patient?.name || 'নিবন্ধিত রোগী'}
              </button>
              <button
                type="button"
                onClick={() => simulateScan('BED')}
                style={{
                  padding: '0.6rem',
                  borderRadius: '10px',
                  border: '1px solid #cbd5e1',
                  background: '#f8fafc',
                  color: '#1e1b4b',
                  fontSize: '0.78rem',
                  fontWeight: '800',
                  cursor: 'pointer'
                }}
              >
                🛏️ হাসপাতাল বেড Barcode
              </button>
            </div>
          </div>
        )}

        <style>{`
          @keyframes scanLaserHosp {
            0% { transform: translateY(0px); }
            50% { transform: translateY(150px); }
            100% { transform: translateY(0px); }
          }
        `}</style>
      </div>
    </div>
  );
}
