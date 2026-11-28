import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  FileText, 
  Activity, 
  Calendar, 
  Clock, 
  AlertTriangle, 
  Pill, 
  FlaskConical, 
  Plus, 
  Printer, 
  Download, 
  Phone, 
  Heart, 
  CheckCircle2, 
  UserCheck,
  Stethoscope,
  ExternalLink,
  ChevronRight,
  Eye,
  FileCheck2,
  Paperclip
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import DiagnosticLabReportModal from './DiagnosticLabReportModal';

export default function ClinicalEMRViewerModal({ 
  isOpen, 
  onClose, 
  patient, 
  onWritePrescription, 
  onOrderLabTests,
  onStartTelemedicine
}) {
  const { uploadedDocuments = [], testRequests = [] } = useEcosystem();
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'lab_reports' | 'patient_uploads' | 'history'
  const [previewDoc, setPreviewDoc] = useState(null);
  const [selectedLabReportForModal, setSelectedLabReportForModal] = useState(null);

  if (!isOpen || !patient) return null;

  const patientName = patient?.name || patient?.patientName || 'মোঃ আরিফুল ইসলাম';
  const patientNameEn = patient?.nameEn || 'Md. Ariful Islam';
  const healthcareId = patient?.healthcareId || patient?.id || 'ME-BD-99482110';
  const bloodGroup = patient?.bloodGroup || 'B+';
  const age = patient?.age || '৩২ বছর';
  const gender = patient?.gender || 'পুরুষ (Male)';
  const phone = patient?.phone || '০১৭XXXXXXXX';
  const district = patient?.district || patient?.address || 'ধানমন্ডি, ঢাকা';
  const avatar = patient?.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(patientName)}`;

  // Clinical Vitals
  const vitals = patient?.vitals || {
    bp: '120/80 mmHg',
    pulse: '74 bpm',
    spo2: '98%',
    temp: '98.4 °F',
    weight: '68 kg',
    height: '5 ft 8 in',
    bmi: '22.8 kg/m²',
    fbs: '6.2 mmol/L'
  };

  const isDemoAriful = (patient?.healthcareId === 'ME-BD-99482110' && patient?.name === 'মোঃ আরিফুল ইসলাম');

  // Allergies & Warnings
  const allergies = (patient?.allergies && Array.isArray(patient.allergies) && patient.allergies.length > 0)
    ? patient.allergies 
    : (isDemoAriful ? ['Penicillin (পেনিসিলিন অ্যালার্জি)', 'NSAIDs সংবেদনশীলতা'] : ['কোনো পরিচিত ওষুধে অ্যালার্জি রেকর্ড করা হয়নি']);

  // Chronic Conditions
  const chronicDiseases = (patient?.chronicDiseases && Array.isArray(patient.chronicDiseases))
    ? patient.chronicDiseases
    : (patient?.chronicConditions && Array.isArray(patient.chronicConditions)
      ? patient.chronicConditions
      : (isDemoAriful ? [
          { name: 'Primary Hypertension (উচ্চ রক্তচাপ)', duration: '২ বছর', status: 'Controlled with Meds' },
          { name: 'Type 2 Diabetes Mellitus', duration: '১.৫ বছর', status: 'Diet & Oral Hypoglycemic' }
        ] : []));

  // Prescription History
  const pastPrescriptions = (patient?.prescriptionHistory && Array.isArray(patient.prescriptionHistory))
    ? patient.prescriptionHistory
    : (patient?.prescriptions && Array.isArray(patient.prescriptions)
      ? patient.prescriptions
      : (isDemoAriful ? [
          {
            id: 'rx-2026-0810',
            date: '১০ আগস্ট ২০২৬',
            doctor: 'ডাঃ তানভীর আহমেদ',
            bmdc: 'BMDC-88412',
            specialty: 'কার্ডিওলজি ও ইন্টারনাল মেডিসিন',
            diagnosis: 'Essential Hypertension, Mild Dyspepsia',
            medicines: [
              { name: 'Tab. Bisoprolol 2.5mg', dose: '১+০+০ (সকালে)', duration: '৩০ দিন' },
              { name: 'Cap. Seclo 20mg (Omeprazole)', dose: '১+০+১ (খাওয়ার ৩০ মি. পূর্বে)', duration: '১৪ দিন' }
            ],
            advice: 'লবণ কম খাওয়া, প্রতিদিন ৩০ মিনিট হাঁটা এবং রক্তচাপ মনিটরিং।'
          }
        ] : []));

  // Diagnostic Lab Vault
  const labReports = (patient?.labReports && Array.isArray(patient.labReports))
    ? patient.labReports
    : (patient?.reports && Array.isArray(patient.reports)
      ? patient.reports
      : (isDemoAriful ? [
          {
            id: 'lab-9021',
            testName: 'Complete Blood Count (CBC) with ESR',
            date: '১২ আগস্ট ২০২৬',
            lab: 'ন্যাশনাল হেলথকেয়ার ডায়াগনস্টিক ল্যাব',
            status: 'Verified ✓',
            findings: 'Hemoglobin: 14.2 g/dL (Normal), ESR: 12 mm/hr, Total WBC: 7,800 /cumm, Platelets: 240,000 /cumm',
            isAbnormal: false
          },
          {
            id: 'lab-9022',
            testName: 'HbA1c (Glycated Hemoglobin)',
            date: '১০ আগস্ট ২০২৬',
            lab: 'আইসিডিডিআর,বি ডায়াগনস্টিক সার্ভিস',
            status: 'Verified ✓',
            findings: 'Result: 6.8% (Target < 7.0% for controlled T2DM)',
            isAbnormal: false
          }
        ] : []));

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 1400 }}>
      <div 
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '960px',
          width: '95%',
          background: '#ffffff',
          borderRadius: '24px',
          padding: '2.2rem',
          border: '1.5px solid rgba(2, 132, 199, 0.25)',
          boxShadow: '0 25px 60px -15px rgba(12, 74, 110, 0.3)',
          color: '#0f172a',
          maxHeight: '90vh',
          overflowY: 'auto'
        }}
      >
        {/* Top Clinical Header & Access Badge */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #e2e8f0', paddingBottom: '1.25rem', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div 
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 6px 18px rgba(2, 132, 199, 0.35)'
              }}
            >
              <Stethoscope size={28} />
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span style={{ background: '#e0f2fe', color: '#0369a1', fontSize: '0.74rem', fontWeight: '800', padding: '0.15rem 0.6rem', borderRadius: '999px', border: '1px solid #bae6fd' }}>
                  CLINICAL EMR CONSOLE • BMDC VERIFIED
                </span>
                <span style={{ background: '#ecfdf5', color: '#059669', fontSize: '0.74rem', fontWeight: '800', padding: '0.15rem 0.6rem', borderRadius: '999px', border: '1px solid #a7f3d0', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <ShieldCheck size={13} /> ডিজিটাল সম্মতি সক্রিয় (Consent Active)
                </span>
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '900', color: '#0f172a', margin: '0.3rem 0 0 0' }}>
                রোগীর সম্পূর্ণ ক্লিনিক্যাল স্বাস্থ্য রেকর্ড (EMR)
              </h3>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <button
              onClick={handlePrint}
              style={{
                background: '#f8fafc',
                border: '1.5px solid #cbd5e1',
                color: '#475569',
                borderRadius: '12px',
                padding: '0.55rem 0.95rem',
                fontSize: '0.82rem',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <Printer size={15} />
              <span>প্রিন্ট EMR</span>
            </button>

            <button 
              onClick={onClose}
              style={{
                background: '#f1f5f9',
                border: 'none',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#64748b'
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Patient Profile Header Card */}
        <div 
          style={{
            background: 'linear-gradient(135deg, #f8fafc 0%, #f0f9ff 100%)',
            border: '1.5px solid #bae6fd',
            borderRadius: '18px',
            padding: '1.25rem 1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '1.5rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.15rem' }}>
            <img 
              src={avatar} 
              alt={patientName} 
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(patientName)}`;
              }}
              style={{ width: '64px', height: '64px', borderRadius: '16px', objectFit: 'cover', border: '3px solid #0284c7' }} 
            />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <h4 style={{ fontSize: '1.3rem', fontWeight: '900', color: '#0f172a', margin: 0 }}>
                  {patientName}
                </h4>
                <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '700' }}>({patientNameEn})</span>
                <span style={{ background: '#dc2626', color: '#ffffff', fontSize: '0.74rem', fontWeight: '900', padding: '0.15rem 0.5rem', borderRadius: '6px' }}>
                  {bloodGroup}
                </span>
              </div>
              <div style={{ fontSize: '0.85rem', color: '#0284c7', fontWeight: '800', fontFamily: 'monospace', marginTop: '0.2rem' }}>
                ID: {healthcareId} • {phone} • {district}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => {
                onClose();
                if (onWritePrescription) onWritePrescription(patient);
              }}
              style={{
                background: 'linear-gradient(135deg, #0284c7, #0369a1)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '10px',
                padding: '0.55rem 1rem',
                fontSize: '0.82rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <Plus size={14} />
              <span>প্রেসক্রিপশন দিন</span>
            </button>
            <button
              onClick={() => {
                onClose();
                if (onOrderLabTests) onOrderLabTests(patient);
              }}
              style={{
                background: '#f3e8ff',
                color: '#7928ca',
                border: '1.5px solid rgba(121, 40, 202, 0.3)',
                borderRadius: '10px',
                padding: '0.55rem 1rem',
                fontSize: '0.82rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <FlaskConical size={14} />
              <span>ল্যাব অর্ডার</span>
            </button>
          </div>
        </div>

        {/* Clinical Vitals Strip */}
        <div style={{ background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: '16px', padding: '1rem 1.25rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#0284c7', fontWeight: '800', fontSize: '0.85rem', marginBottom: '0.65rem' }}>
            <Activity size={16} />
            <span>সর্বশেষ ভাইটাল সাইনস (Latest Clinical Vitals)</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem' }}>
            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.75rem', textAlign: 'center' }}>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>ব্লাড প্রেশার (BP)</div>
              <div style={{ fontSize: '1.05rem', fontWeight: '900', color: '#0f172a' }}>{vitals.bp}</div>
            </div>
            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.75rem', textAlign: 'center' }}>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>হার্ট রেট / Pulse</div>
              <div style={{ fontSize: '1.05rem', fontWeight: '900', color: '#059669' }}>{vitals.pulse}</div>
            </div>
            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.75rem', textAlign: 'center' }}>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>অক্সিজেন SpO2</div>
              <div style={{ fontSize: '1.05rem', fontWeight: '900', color: '#0284c7' }}>{vitals.spo2}</div>
            </div>
            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.75rem', textAlign: 'center' }}>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>গ্লুকোজ (FBS)</div>
              <div style={{ fontSize: '1.05rem', fontWeight: '900', color: '#d97706' }}>{vitals.fbs}</div>
            </div>
            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.75rem', textAlign: 'center' }}>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>ওজন ও BMI</div>
              <div style={{ fontSize: '1rem', fontWeight: '900', color: '#0f172a' }}>{vitals.weight} ({vitals.bmi})</div>
            </div>
          </div>
        </div>

        {/* Section Navigation Tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '2px solid #f1f5f9', paddingBottom: '0.5rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveTab('overview')}
            style={{
              background: activeTab === 'overview' ? '#0284c7' : 'transparent',
              color: activeTab === 'overview' ? '#ffffff' : '#64748b',
              border: 'none',
              borderRadius: '8px',
              padding: '0.45rem 1rem',
              fontSize: '0.85rem',
              fontWeight: '800',
              cursor: 'pointer'
            }}
          >
            📋 প্রেসক্রিপশন হিস্ট্রি ({pastPrescriptions.length})
          </button>

          <button
            onClick={() => setActiveTab('lab_reports')}
            style={{
              background: activeTab === 'lab_reports' ? '#0284c7' : 'transparent',
              color: activeTab === 'lab_reports' ? '#ffffff' : '#64748b',
              border: 'none',
              borderRadius: '8px',
              padding: '0.45rem 1rem',
              fontSize: '0.85rem',
              fontWeight: '800',
              cursor: 'pointer'
            }}
          >
            🧪 ডায়াগনস্টিক ল্যাব রিপোর্টস ({labReports.length + (testRequests || []).length})
          </button>

          <button
            onClick={() => setActiveTab('patient_uploads')}
            style={{
              background: activeTab === 'patient_uploads' ? '#0284c7' : 'transparent',
              color: activeTab === 'patient_uploads' ? '#ffffff' : '#64748b',
              border: 'none',
              borderRadius: '8px',
              padding: '0.45rem 1rem',
              fontSize: '0.85rem',
              fontWeight: '800',
              cursor: 'pointer'
            }}
          >
            📄 রোগীর আপলোডকৃত ডকুমেন্টস ({uploadedDocuments.length})
          </button>
        </div>

        {/* TAB 1: Prescription History */}
        {activeTab === 'overview' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {pastPrescriptions.map((rx) => (
              <div 
                key={rx.id}
                style={{
                  background: '#f8fafc',
                  border: '1.5px solid #e2e8f0',
                  borderRadius: '16px',
                  padding: '1.25rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px dashed #cbd5e1', paddingBottom: '0.75rem', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <h5 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
                      {rx.doctor}
                    </h5>
                    <div style={{ fontSize: '0.78rem', color: '#0284c7', fontWeight: '700' }}>
                      {rx.specialty} • {rx.bmdc}
                    </div>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '700' }}>
                    তারিখ: {rx.date}
                  </span>
                </div>

                <div style={{ marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: '800', color: '#475569' }}>রোগ নির্ণয়: </span>
                  <span style={{ fontSize: '0.85rem', fontWeight: '800', color: '#0f172a' }}>{rx.diagnosis}</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '0.75rem' }}>
                  {rx.medicines?.map((med, mIdx) => (
                    <div key={mIdx} style={{ background: '#ffffff', border: '1px solid #f1f5f9', borderRadius: '8px', padding: '0.4rem 0.65rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                      <span style={{ fontWeight: '700', color: '#1e1b4b' }}>💊 {med.name}</span>
                      <span style={{ color: '#0284c7', fontWeight: '700' }}>{med.dose} ({med.duration})</span>
                    </div>
                  ))}
                </div>

                <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                  💡 পরামর্শ: {rx.advice}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: Diagnostic Lab Vault */}
        {activeTab === 'lab_reports' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {labReports.map((lab) => (
              <div 
                key={lab.id}
                style={{
                  background: lab.isAbnormal ? '#fffbeb' : '#f8fafc',
                  border: `1.5px solid ${lab.isAbnormal ? '#fde68a' : '#bae6fd'}`,
                  borderRadius: '16px',
                  padding: '1.2rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
                }}
              >
                <div style={{ flex: 1, minWidth: '240px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
                    <FlaskConical size={18} color="#0284c7" />
                    <h5 style={{ fontSize: '1rem', fontWeight: '900', color: '#0f172a', margin: 0 }}>
                      {lab.testName}
                    </h5>
                    {lab.isAbnormal && (
                      <span style={{ background: '#fef3c7', color: '#b45309', fontSize: '0.68rem', fontWeight: '800', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>
                        ATTENTION REQUIRED
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: '0.5rem' }}>
                    ল্যাব: {lab.lab} • তারিখ: {lab.date}
                  </div>
                  
                  {/* Written Findings Box */}
                  <div style={{ background: '#ffffff', padding: '0.65rem 0.85rem', borderRadius: '10px', fontSize: '0.82rem', color: '#1e293b', border: '1px solid #f1f5f9', fontWeight: '600', marginBottom: '0.45rem' }}>
                    <span style={{ color: '#64748b', fontSize: '0.72rem', fontWeight: '800', display: 'block', marginBottom: '2px' }}>📝 লিখিত ক্লিনিক্যাল ফাইন্ডিংস:</span>
                    {lab.findings}
                  </div>

                  {/* Visual Image / Radiology Scan Available Badge */}
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#e0f2fe', color: '#0369a1', padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.72rem', fontWeight: '800' }}>
                    <span>🖼️ ডিজিটাল রেডিওলজি ও ল্যাব ইমেজ স্ক্যান ভিউয়ার সংযুক্ত</span>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span style={{ background: '#ecfdf5', color: '#059669', fontSize: '0.72rem', fontWeight: '800', padding: '0.15rem 0.55rem', borderRadius: '999px', border: '1px solid #a7f3d0', display: 'inline-block', marginBottom: '0.5rem' }}>
                    {lab.status}
                  </span>
                  <div>
                    <button
                      onClick={() => setSelectedLabReportForModal({
                        id: lab.id,
                        name: lab.testName,
                        findings: lab.findings,
                        sourceLabel: lab.lab,
                        date: lab.date,
                        status: lab.status,
                        isAbnormal: lab.isAbnormal
                      })}
                      style={{
                        background: 'linear-gradient(135deg, #0284c7, #0369a1)',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '0.45rem 0.85rem',
                        fontSize: '0.78rem',
                        fontWeight: '800',
                        color: '#ffffff',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        boxShadow: '0 2px 8px rgba(2, 132, 199, 0.25)'
                      }}
                    >
                      <Eye size={14} />
                      <span>রিপোর্ট ও স্ক্যান দেখুন →</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: Patient Uploaded Documents */}
        {activeTab === 'patient_uploads' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {uploadedDocuments.length > 0 ? (
              uploadedDocuments.map((doc) => (
                <div 
                  key={doc.id}
                  style={{
                    background: '#f0fdf4',
                    border: '1.5px solid #bbf7d0',
                    borderRadius: '16px',
                    padding: '1.2rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <FileCheck2 size={20} color="#16a34a" />
                    </div>
                    <div>
                      <h5 style={{ fontSize: '0.98rem', fontWeight: '800', color: '#166534', margin: 0 }}>
                        {doc.name}
                      </h5>
                      <div style={{ fontSize: '0.78rem', color: '#15803d', marginTop: '0.15rem' }}>
                        টাইপ: {doc.type || 'ডকুমেন্ট'} • সাইজ: {doc.size || '1.2 MB'} • তারিখ: {doc.date}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setPreviewDoc(doc)}
                    style={{
                      background: 'linear-gradient(135deg, #16a34a, #15803d)',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '0.4rem 0.9rem',
                      fontSize: '0.8rem',
                      fontWeight: '800',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem'
                    }}
                  >
                    <Eye size={14} />
                    <span>ডকুমেন্ট দেখুন</span>
                  </button>
                </div>
              ))
            ) : (
              <div style={{ background: '#f8fafc', borderRadius: '16px', padding: '2.5rem', textAlign: 'center', border: '1px dashed #cbd5e1' }}>
                <Paperclip size={32} color="#94a3b8" style={{ margin: '0 auto 0.5rem auto' }} />
                <div style={{ fontWeight: '800', color: '#1e1b4b' }}>রোগী এখনো কোনো ফাইল আপলোড করেননি</div>
                <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.2rem' }}>রোগী তার পোর্টাল থেকে প্রেসক্রিপশন বা রিপোর্ট আপলোড করলে এখানে তাৎক্ষণিক প্রদর্শিত হবে।</div>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Internal Document Preview Modal */}
      {previewDoc && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1600,
            background: 'rgba(15, 23, 42, 0.88)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
          onClick={() => setPreviewDoc(null)}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: '24px',
              width: '100%',
              maxWidth: '650px',
              padding: '2rem',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setPreviewDoc(null)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: '#f1f5f9',
                border: 'none',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#64748b'
              }}
            >
              <X size={18} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FileCheck2 size={24} color="#0284c7" />
              </div>
              <div>
                <h4 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                  {previewDoc.name}
                </h4>
                <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                  {previewDoc.type || previewDoc.source || 'মেডিকেল রিপোর্ট'} • {previewDoc.date || 'আজ'}
                </div>
              </div>
            </div>

            <div style={{ background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: '16px', padding: '1.25rem', marginBottom: '1.5rem', minHeight: '180px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
              {(previewDoc.dataUrl || previewDoc.fileDataUrl || previewDoc.fileUrl) ? (
                <img 
                  src={previewDoc.dataUrl || previewDoc.fileDataUrl || previewDoc.fileUrl} 
                  alt={previewDoc.name} 
                  style={{ maxWidth: '100%', maxHeight: '360px', objectFit: 'contain', borderRadius: '10px', boxShadow: '0 4px 14px rgba(0,0,0,0.1)' }} 
                />
              ) : (
                <div style={{ width: '100%', background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '1.25rem', textAlign: 'left' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #0284c7', paddingBottom: '0.5rem', marginBottom: '0.75rem' }}>
                    <div>
                      <div style={{ fontWeight: '900', color: '#0369a1', fontSize: '1rem' }}>{previewDoc.source || 'ন্যাশনাল সেন্ট্রাল ডায়াগনস্টিক ল্যাবরেটরি'}</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>ডিজিটাল প্যাথলজি ও বায়োকেমিস্ট্রি রিপোর্ট</div>
                    </div>
                    <span style={{ fontSize: '0.72rem', background: '#dcfce7', color: '#15803d', padding: '0.2rem 0.5rem', borderRadius: '6px', fontWeight: '800', height: 'fit-content' }}>
                      VERIFIED ✓
                    </span>
                  </div>

                  <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.4rem' }}>
                    টেস্ট নাম: {previewDoc.name || previewDoc.testName}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#334155', lineHeight: 1.5, background: '#f8fafc', padding: '0.75rem', borderRadius: '8px', border: '1px solid #e2e8f0', marginBottom: '0.75rem' }}>
                    {previewDoc.findings || previewDoc.details || 'সমস্ত প্যারামিটার স্বাভাবিক পরিসরে রয়েছে (Normal Biological Reference Intervals)।'}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: '#64748b' }}>
                    <span>রোগীর আইডি: <strong>{healthcareId}</strong></span>
                    <span>স্বাক্ষর: <strong>চিফ কনসালট্যান্ট প্যাথলজিস্ট</strong></span>
                  </div>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setPreviewDoc(null)}
                style={{
                  background: 'linear-gradient(135deg, #0284c7, #0369a1)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '0.6rem 1.4rem',
                  fontSize: '0.88rem',
                  fontWeight: '800',
                  cursor: 'pointer'
                }}
              >
                ঠিক আছে
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DUAL-PANE DIAGNOSTIC LAB & HIGH-RES MEDICAL SCAN / RADIOLOGY MODAL */}
      {selectedLabReportForModal && (
        <DiagnosticLabReportModal
          isOpen={!!selectedLabReportForModal}
          onClose={() => setSelectedLabReportForModal(null)}
          report={selectedLabReportForModal}
          patient={patient}
          onAttachToRx={onWritePrescription ? () => {
            setSelectedLabReportForModal(null);
            onWritePrescription();
          } : null}
        />
      )}

    </div>
  );
}
