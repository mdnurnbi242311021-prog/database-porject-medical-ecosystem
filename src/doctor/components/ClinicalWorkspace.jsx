import React, { useState, useMemo } from 'react';
import { 
  Stethoscope, 
  ShieldAlert, 
  Activity, 
  Heart, 
  FileText, 
  Pill, 
  FlaskConical, 
  Bot, 
  CheckCircle2, 
  Save, 
  Sparkles, 
  Clock, 
  User,
  AlertTriangle,
  Eye,
  Paperclip,
  Printer,
  Calendar,
  X,
  FileCheck2
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import DiagnosticLabReportModal from './DiagnosticLabReportModal';

export default function ClinicalWorkspace({ 
  onOpenRxBuilder, 
  onOpenTestOrders, 
  onOpenAICopilot,
  onCompleteConsultation,
  patient: propPatient
}) {
  const { 
    patient: globalPatient, 
    activeConsultationPatient, 
    doctor, 
    vitals: contextVitals = [], 
    prescriptions = [], 
    uploadedDocuments = [],
    testRequests = [],
    logAuditAction, 
    addTimelineEvent 
  } = useEcosystem();

  const patient = propPatient || activeConsultationPatient || globalPatient || {
    name: 'মোঃ আরিফুল ইসলাম',
    nameEn: 'Md. Ariful Islam',
    healthcareId: 'ME-BD-99482110',
    age: '৩২ বছর',
    gender: 'পুরুষ (Male)',
    bloodGroup: 'B+',
    district: 'ধানমন্ডি, ঢাকা',
    allergies: ['Penicillin (পেনিসিলিন অ্যালার্জি)', 'NSAIDs সংবেদনশীলতা'],
    chronicDiseases: [
      { name: 'Primary Hypertension (উচ্চ রক্তচাপ)', duration: '২ বছর', status: 'Controlled' },
      { name: 'Type 2 Diabetes Mellitus', duration: '১.৫ বছর', status: 'On Metformin' }
    ]
  };

  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState('soap'); // 'soap' | 'chronic' | 'past_rx' | 'lab_reports' | 'uploaded_docs'
  const [selectedDocPreview, setSelectedDocPreview] = useState(null);
  const [selectedLabReportModal, setSelectedLabReportModal] = useState(null);

  const [soapNotes, setSoapNotes] = useState({
    chiefComplaint: 'জ্বর ও গলা ব্যথায় ৩ দিন ধরে আক্রান্ত। সামান্য কাশি রয়েছে।',
    hpi: 'রোগীর ৩ দিন ধরে মৃদু জ্বর (১০০.২ °F) এবং শুকনো কাশি রয়েছে। কোনো শ্বাসকষ্ট নেই।',
    examination: 'বিপি: ১২৫/৮২ mmHg, পালস: ৭৬ bpm, SpO2: ৯৮%, ফুসফুস ক্লিয়ার (B/L vesicular breath sounds present, no rhonchi).',
    assessment: 'Acute Upper Respiratory Tract Infection (URTI) with Pharyngitis.',
    plan: 'অ্যান্টিহিস্টামিন, প্যারাসিটামল এবং গার্গল করার পরামর্শ। ৩ দিন পর ফলো-আপ।'
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  // Aggregate Patient Past Prescriptions - STRICTLY FILTERED BY PATIENT
  const patientPrescriptions = useMemo(() => {
    if (!patient) return [];
    const list = [];
    const targetHid = (patient.healthcareId || '').toLowerCase().trim();
    const targetPhone = (patient.phone || '').replace(/[^0-9]/g, '');
    const targetName = (patient.name || '').toLowerCase().trim();

    if (patient.prescriptionHistory && Array.isArray(patient.prescriptionHistory)) {
      list.push(...patient.prescriptionHistory);
    }
    
    let liveRx = prescriptions || [];
    try {
      const saved = localStorage.getItem('me_prescriptions');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) liveRx = [...liveRx, ...parsed];
      }
    } catch {}

    const uniqueLive = Array.from(new Map(liveRx.map(i => [i.id, i])).values());
    uniqueLive.forEach(rx => {
      const rxPid = (rx.patientId || rx.patientHealthcareId || '').toLowerCase().trim();
      const rxPhone = (rx.patientPhone || '').replace(/[^0-9]/g, '');
      const rxName = (rx.patientName || '').toLowerCase().trim();

      const isForThisPatient = 
        (targetHid && rxPid === targetHid) ||
        (targetPhone && targetPhone.length >= 8 && rxPhone === targetPhone) ||
        (targetName && rxName && targetName === rxName);

      if (isForThisPatient && !list.some(item => item.id === rx.id)) {
        list.unshift(rx);
      }
    });

    return list;
  }, [patient, prescriptions]);

  // Aggregate Patient Lab Reports - STRICTLY FILTERED BY PATIENT
  const patientLabReports = useMemo(() => {
    if (!patient) return [];
    const list = [];
    const targetHid = (patient.healthcareId || '').toLowerCase().trim();
    const targetPhone = (patient.phone || '').replace(/[^0-9]/g, '');
    const targetName = (patient.name || '').toLowerCase().trim();

    if (patient.labReports && Array.isArray(patient.labReports)) {
      list.push(...patient.labReports);
    }

    let liveTests = testRequests || [];
    try {
      const saved = localStorage.getItem('me_test_requests');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) liveTests = [...liveTests, ...parsed];
      }
    } catch {}

    const uniqueTests = Array.from(new Map(liveTests.map(i => [i.id || i.name, i])).values());
    uniqueTests.forEach(tr => {
      const trPid = (tr.patientId || tr.patientHealthcareId || '').toLowerCase().trim();
      const trPhone = (tr.patientPhone || '').replace(/[^0-9]/g, '');
      const trName = (tr.patientName || '').toLowerCase().trim();

      const isForThisPatient = 
        (targetHid && trPid === targetHid) ||
        (targetPhone && targetPhone.length >= 8 && trPhone === targetPhone) ||
        (targetName && trName && targetName === trName);

      if (isForThisPatient && !list.some(item => item.id === tr.id)) {
        list.push({
          id: tr.id,
          testName: tr.name || tr.testName,
          lab: tr.center || tr.sourceLabel || 'মেডিকেল ইকোসিস্টেম ডায়াগনস্টিক ল্যাব',
          date: tr.date || 'আজ',
          findings: tr.findings || tr.conclusion || 'ল্যাবরেটরি রেজাল্ট প্রস্তুত। রিপোর্ট ভেরিফায়েড।',
          status: 'Verified ✓'
        });
      }
    });

    return list;
  }, [patient, testRequests]);

  // Aggregate Patient Uploaded Documents - STRICTLY FILTERED BY PATIENT
  const patientUploadedDocs = useMemo(() => {
    if (!patient) return [];
    const list = [];
    const targetHid = (patient.healthcareId || '').toLowerCase().trim();
    const targetPhone = (patient.phone || '').replace(/[^0-9]/g, '');
    const targetName = (patient.name || '').toLowerCase().trim();

    if (patient.documents && Array.isArray(patient.documents)) {
      list.push(...patient.documents);
    }

    let storedDocs = uploadedDocuments || [];
    try {
      const saved = localStorage.getItem('me_uploaded_docs');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) storedDocs = [...storedDocs, ...parsed];
      }
    } catch {}

    storedDocs.forEach(doc => {
      const docPid = (doc.patientId || doc.patientHealthcareId || '').toLowerCase().trim();
      const docPhone = (doc.patientPhone || '').replace(/[^0-9]/g, '');
      const docName = (doc.patientName || '').toLowerCase().trim();

      const isThisPatientDoc = 
        (targetHid && (docPid === targetHid || docPid === (patient.id || '').toLowerCase())) ||
        (targetPhone && targetPhone.length >= 8 && docPhone === targetPhone) ||
        (targetName && docName && targetName === docName);

      if (isThisPatientDoc && !list.some(d => d.id === doc.id)) {
        list.push(doc);
      }
    });

    // Only if it's the demo baseline patient ME-BD-99482110 (Md. Ariful Islam) AND has 0 docs, show demo sample docs
    if (list.length === 0 && patient.healthcareId === 'ME-BD-99482110' && patient.name === 'মোঃ আরিফুল ইসলাম') {
      return [
        {
          id: 'doc-01',
          name: 'পূর্ববর্তী স্পেশালিস্ট প্রেসক্রিপশন ও ফলোআপ ফাইল.pdf',
          category: 'Prescription (প্রেসক্রিপশন)',
          date: '০৫ আগস্ট ২০২৬',
          notes: 'পূর্বে গৃহীত কার্ডিওলজি প্রেসক্রিপশন ও ইসিজি ট্রেসিং ডকুমেন্টস।',
          dataUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800'
        },
        {
          id: 'doc-02',
          name: 'হসপিটাল অ্যাডমিশন ও ডিসচার্জ সামারি স্ক্যান.pdf',
          category: 'Discharge Paper (হাসপাতাল ছাড়পত্র)',
          date: '২২ মে ২০২৬',
          notes: 'মেডিকেল ইকোসিস্টেম সেন্ট্রাল হাসপাতাল ডিসচার্জ সার্টিফিকেট।',
          dataUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800'
        }
      ];
    }

    return Array.from(new Map(list.map(i => [i.id || i.name, i])).values());
  }, [patient, uploadedDocuments]);

  const handleSaveNotes = () => {
    setSavedSuccess(true);
    if (logAuditAction) logAuditAction('SOAP_NOTES_SAVED', `রোগী ${patient.name} (${patient.healthcareId}) এর জন্য ক্লিনিক্যাল SOAP নোটস সংরক্ষিত হয়েছে।`);
    if (addTimelineEvent) addTimelineEvent('ক্লিনিক্যাল কনসালটেশন সম্পন্ন', doctor?.name || 'ডাঃ তানভীর আহমেদ', `ডায়াগনোসিস: ${soapNotes.assessment || 'পরামর্শ প্রদান'}`);
    
    setTimeout(() => {
      setSavedSuccess(false);
    }, 2500);
  };

  return (
    <div style={{ padding: '0.5rem 0' }}>
      
      {/* Top Patient Bar */}
      <div 
        className="glass-card"
        style={{
          background: 'linear-gradient(135deg, #1e1b4b 0%, #2e1065 100%)',
          color: '#ffffff',
          borderRadius: '24px',
          padding: '1.5rem 1.75rem',
          boxShadow: '0 12px 30px rgba(30, 27, 75, 0.25)',
          marginBottom: '1.25rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <img 
            src={patient?.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(patient?.name || 'P')}`} 
            alt={patient?.name || 'Patient'} 
            style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #38bdf8' }} 
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(patient?.name || 'P')}`;
            }}
          />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: '800', color: '#ffffff', margin: 0 }}>
                {patient?.name || 'রোগীর প্রোফাইল'}
              </h2>
              <span style={{ fontSize: '0.68rem', background: '#38bdf8', color: '#0f172a', padding: '0.15rem 0.45rem', borderRadius: '6px', fontWeight: '900' }}>
                ACTIVE PATIENT
              </span>
            </div>
            <div style={{ fontSize: '0.82rem', color: '#93c5fd', fontFamily: 'monospace', marginTop: '0.2rem' }}>
              Healthcare ID: <strong>{patient.healthcareId || 'ME-BD-99482110'}</strong> • {patient.age || '৩২ বছর'}, {patient.gender || 'পুরুষ'} • Blood: <strong style={{ color: '#fca5a5' }}>{patient.bloodGroup || 'B+'}</strong>
            </div>
          </div>
        </div>

        {/* Action Shortcuts */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => onOpenRxBuilder && onOpenRxBuilder(patient)}
            style={{
              background: 'linear-gradient(135deg, #7928ca, #9333ea)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '10px',
              padding: '0.55rem 1.1rem',
              fontSize: '0.82rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              boxShadow: '0 4px 12px rgba(121, 40, 202, 0.3)'
            }}
          >
            <Pill size={15} />
            <span>+ প্রেসক্রিপশন তৈরি (Rx)</span>
          </button>

          <button
            onClick={() => onOpenTestOrders && onOpenTestOrders(patient)}
            style={{
              background: '#0284c7',
              color: '#ffffff',
              border: 'none',
              borderRadius: '10px',
              padding: '0.55rem 1.1rem',
              fontSize: '0.82rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            <FlaskConical size={15} />
            <span>+ ল্যাব টেস্ট অর্ডার</span>
          </button>

          <button
            onClick={onOpenAICopilot}
            style={{
              background: 'linear-gradient(135deg, #ec4899, #d946ef)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '10px',
              padding: '0.55rem 1.1rem',
              fontSize: '0.82rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            <Sparkles size={15} />
            <span>AI কোপাইলট</span>
          </button>
        </div>
      </div>

      {/* ALLERGY CRITICAL WARNING BANNER */}
      {patient.allergies && patient.allergies.length > 0 && (
        <div 
          style={{
            background: '#fee2e2',
            border: '2px solid #ef4444',
            borderRadius: '16px',
            padding: '0.85rem 1.25rem',
            marginBottom: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            color: '#991b1b',
            boxShadow: '0 4px 12px rgba(239, 68, 68, 0.1)'
          }}
        >
          <ShieldAlert size={22} color="#dc2626" />
          <div style={{ fontSize: '0.88rem', fontWeight: '800' }}>
            ⚠ CRITICAL ALLERGY ALERT: রোগীর রেজিস্ট্রিকৃত অ্যালার্জি: <span style={{ textDecoration: 'underline', color: '#b91c1c' }}>{patient.allergies.join(', ')}</span>। চিকিৎসা চলাকালীন সংশ্লিষ্ট ওষুধ প্রেসক্রাইব করা নিষিদ্ধ।
          </div>
        </div>
      )}

      {/* Live Vitals Strip */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '16px',
          padding: '0.85rem 1.25rem',
          border: '1px solid #e2e8f0',
          marginBottom: '1.25rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: '0.65rem'
        }}
      >
        <div style={{ background: '#f8fafc', padding: '0.55rem 0.75rem', borderRadius: '10px', textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700' }}>ব্লাড প্রেশার (BP)</div>
          <div style={{ fontSize: '1.05rem', fontWeight: '900', color: '#0f172a' }}>{patient.vitals?.bp || '125/82'}</div>
        </div>
        <div style={{ background: '#f8fafc', padding: '0.55rem 0.75rem', borderRadius: '10px', textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700' }}>পালস (Pulse)</div>
          <div style={{ fontSize: '1.05rem', fontWeight: '900', color: '#0284c7' }}>{patient.vitals?.pulse || '76 bpm'}</div>
        </div>
        <div style={{ background: '#f8fafc', padding: '0.55rem 0.75rem', borderRadius: '10px', textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700' }}>SpO2</div>
          <div style={{ fontSize: '1.05rem', fontWeight: '900', color: '#059669' }}>{patient.vitals?.spo2 || '98%'}</div>
        </div>
        <div style={{ background: '#f8fafc', padding: '0.55rem 0.75rem', borderRadius: '10px', textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700' }}>গ্লুকোজ (FBS)</div>
          <div style={{ fontSize: '1.05rem', fontWeight: '900', color: '#d97706' }}>{patient.vitals?.fbs || '6.2 mmol/L'}</div>
        </div>
        <div style={{ background: '#f8fafc', padding: '0.55rem 0.75rem', borderRadius: '10px', textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700' }}>ওজন ও BMI</div>
          <div style={{ fontSize: '1.05rem', fontWeight: '900', color: '#475569' }}>{patient.vitals?.weight || '68 kg'} • {patient.vitals?.bmi || '22.8'}</div>
        </div>
      </div>

      {/* WORKSPACE NAVIGATION TABS (SOAP vs Chronic vs Past Rx vs Lab Reports vs Uploaded Docs) */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', flexWrap: 'wrap' }}>
        {[
          { id: 'soap', label: '📝 SOAP কনসালটেশন নোটস', count: null },
          { id: 'chronic', label: '🩺 পূর্ববর্তী রোগ ও ক্রনিক হিস্ট্রি', count: (patient.chronicDiseases || []).length },
          { id: 'past_rx', label: '💊 পূর্বের প্রেসক্রিপশন সমূহ', count: patientPrescriptions.length },
          { id: 'lab_reports', label: '🔬 ল্যাব টেস্ট ও প্যাথলজি', count: patientLabReports.length },
          { id: 'uploaded_docs', label: '📁 রোগীর আপলোডকৃত স্ক্যান ও ফাইল', count: patientUploadedDocs.length }
        ].map(tab => {
          const isActive = activeWorkspaceTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveWorkspaceTab(tab.id)}
              style={{
                padding: '0.6rem 1.1rem',
                borderRadius: '12px',
                border: 'none',
                background: isActive ? 'linear-gradient(135deg, #0284c7, #0369a1)' : '#f8fafc',
                color: isActive ? '#ffffff' : '#475569',
                fontSize: '0.84rem',
                fontWeight: '800',
                cursor: 'pointer',
                transition: 'all 0.15s',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                boxShadow: isActive ? '0 4px 12px rgba(2, 132, 199, 0.25)' : 'none'
              }}
            >
              <span>{tab.label}</span>
              {tab.count !== null && (
                <span style={{ fontSize: '0.7rem', padding: '0.1rem 0.4rem', borderRadius: '999px', background: isActive ? 'rgba(255,255,255,0.25)' : '#e2e8f0', color: isActive ? '#ffffff' : '#334155' }}>
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: SOAP CLINICAL NOTES */}
      {activeWorkspaceTab === 'soap' && (
        <div 
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '1.75rem',
            border: '1px solid #e2e8f0',
            boxShadow: '0 8px 24px rgba(0,0,0,0.02)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: '800', color: '#0284c7', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                CLINICAL CONSULTATION NOTES
              </div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#1e1b4b', margin: '0.2rem 0 0 0' }}>
                SOAP Medical Consultation Documentation
              </h3>
            </div>

            <button
              onClick={handleSaveNotes}
              style={{
                background: '#059669',
                color: '#ffffff',
                border: 'none',
                borderRadius: '10px',
                padding: '0.55rem 1.25rem',
                fontSize: '0.85rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                boxShadow: '0 4px 12px rgba(5, 150, 105, 0.3)'
              }}
            >
              <Save size={15} />
              <span>নোটস সংরক্ষণ করুন (Save SOAP)</span>
            </button>
          </div>

          {savedSuccess && (
            <div style={{ background: '#ecfdf5', border: '1.5px solid #10b981', borderRadius: '12px', padding: '0.75rem 1rem', color: '#065f46', fontWeight: '700', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <CheckCircle2 size={18} color="#059669" />
              <span>SOAP ক্লিনিক্যাল নোটস সফলভাবে সংরক্ষিত হয়েছে! ✓</span>
            </div>
          )}

          {/* S - Subjective */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '800', color: '#0284c7', marginBottom: '0.3rem' }}>
              [S] Subjective — Chief Complaint & History of Present Illness (HPI):
            </label>
            <textarea
              rows="2"
              value={soapNotes.chiefComplaint}
              onChange={(e) => setSoapNotes({ ...soapNotes, chiefComplaint: e.target.value })}
              style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem', fontFamily: 'inherit', lineHeight: 1.45, background: '#f8fafc' }}
            />
          </div>

          {/* O - Objective */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '800', color: '#7928ca', marginBottom: '0.3rem' }}>
              [O] Objective — Physical Examination & Clinical Observations:
            </label>
            <textarea
              rows="2"
              value={soapNotes.examination}
              onChange={(e) => setSoapNotes({ ...soapNotes, examination: e.target.value })}
              style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem', fontFamily: 'inherit', lineHeight: 1.45, background: '#f8fafc' }}
            />
          </div>

          {/* A - Assessment */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '800', color: '#d97706', marginBottom: '0.3rem' }}>
              [A] Assessment — Working Clinical Diagnosis:
            </label>
            <input
              type="text"
              value={soapNotes.assessment}
              onChange={(e) => setSoapNotes({ ...soapNotes, assessment: e.target.value })}
              style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '700', color: '#0f172a', background: '#f8fafc' }}
            />
          </div>

          {/* P - Plan */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '800', color: '#059669', marginBottom: '0.3rem' }}>
              [P] Plan — Management & Patient Instructions:
            </label>
            <textarea
              rows="2"
              value={soapNotes.plan}
              onChange={(e) => setSoapNotes({ ...soapNotes, plan: e.target.value })}
              style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem', fontFamily: 'inherit', lineHeight: 1.45, background: '#f8fafc' }}
            />
          </div>
        </div>
      )}

      {/* TAB 2: CHRONIC DISEASES */}
      {activeWorkspaceTab === 'chronic' && (
        <div className="glass-card" style={{ background: '#ffffff', borderRadius: '24px', padding: '1.75rem', border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={20} color="#b45309" />
            পূর্ববর্তী রোগ ও দীর্ঘমেয়াদি স্বাস্থ্য ইতিহাস (Chronic Diseases & History)
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
            {(patient.chronicDiseases || [
              { name: 'Primary Hypertension (উচ্চ রক্তচাপ)', duration: '২ বছর', status: 'Controlled' },
              { name: 'Type 2 Diabetes Mellitus', duration: '১.৫ বছর', status: 'On Medication' }
            ]).map((d, idx) => (
              <div key={idx} style={{ background: '#fffbeb', border: '1.5px solid #fde68a', borderRadius: '14px', padding: '1rem' }}>
                <div style={{ fontSize: '1rem', fontWeight: '800', color: '#78350f', marginBottom: '0.3rem' }}>
                  {d.name}
                </div>
                <div style={{ fontSize: '0.82rem', color: '#92400e' }}>
                  আক্রান্তের সময়কাল: <strong>{d.duration}</strong>
                </div>
                <div style={{ fontSize: '0.82rem', color: '#92400e', marginTop: '0.2rem' }}>
                  বর্তমান অবস্থা: <strong>{d.status || 'Under Treatment'}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: PAST PRESCRIPTIONS */}
      {activeWorkspaceTab === 'past_rx' && (
        <div className="glass-card" style={{ background: '#ffffff', borderRadius: '24px', padding: '1.75rem', border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Pill size={20} color="#7928ca" />
            পূর্ববর্তী প্রেসক্রিপশন হিস্ট্রি ({patientPrescriptions.length} টি রেকর্ড)
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
            {patientPrescriptions.map((rx, idx) => (
              <div key={idx} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.74rem', background: '#f3e8ff', color: '#7928ca', padding: '0.15rem 0.5rem', borderRadius: '6px', fontWeight: '800' }}>
                      Rx #{rx.id}
                    </span>
                    <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: '700' }}>{rx.date}</span>
                  </div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#1e1b4b' }}>{rx.doctorName || rx.doctor || 'ডাঃ তানভীর আহমেদ'}</div>
                  <div style={{ fontSize: '0.76rem', color: '#7928ca', fontWeight: '700', marginBottom: '0.5rem' }}>{rx.diagnosis || 'ক্লিনিক্যাল পরামর্শ'}</div>
                  
                  <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.6rem', marginBottom: '0.6rem' }}>
                    <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: '800' }}>ওষুধসমূহ:</div>
                    {(rx.medicines || []).map((m, mIdx) => (
                      <div key={mIdx} style={{ fontSize: '0.78rem', color: '#1e1b4b', marginTop: '0.15rem' }}>
                        • {typeof m === 'object' ? `${m.name} (${m.dose || ''})` : m}
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenRxBuilder && onOpenRxBuilder(patient, rx)}
                  style={{ background: '#7928ca', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '0.4rem 0.8rem', fontSize: '0.76rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem' }}
                >
                  <Pill size={13} />
                  <span>বর্তমান প্রেসক্রিপশনে লোড করুন</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: DIAGNOSTIC LAB REPORTS */}
      {activeWorkspaceTab === 'lab_reports' && (
        <div className="glass-card" style={{ background: '#ffffff', borderRadius: '24px', padding: '1.75rem', border: '1.5px solid #bae6fd' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FlaskConical size={20} color="#0284c7" />
            ডায়াগনস্টিক ল্যাব ও টেস্ট রিপোর্টস ({patientLabReports.length} টি রিপোর্ট)
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
            {patientLabReports.map((r, idx) => (
              <div 
                key={idx} 
                style={{ 
                  background: '#f8fafc', 
                  border: '1.5px solid #e2e8f0', 
                  borderRadius: '16px', 
                  padding: '1.2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <span style={{ fontSize: '0.72rem', background: '#e0f2fe', color: '#0369a1', padding: '0.15rem 0.5rem', borderRadius: '6px', fontWeight: '800' }}>
                      {r.lab}
                    </span>
                    <span style={{ fontSize: '0.7rem', color: '#64748b' }}>{r.date}</span>
                  </div>
                  <div style={{ fontSize: '1rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.35rem' }}>{r.testName}</div>
                  
                  {/* Written Findings */}
                  <div style={{ fontSize: '0.78rem', color: '#334155', background: '#ffffff', padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid #e2e8f0', marginBottom: '0.6rem', lineHeight: 1.4 }}>
                    <span style={{ color: '#64748b', fontSize: '0.7rem', fontWeight: '800', display: 'block', marginBottom: '2px' }}>📝 লিখিত রিপোর্ট:</span>
                    {r.findings}
                  </div>

                  {/* Scan Badge */}
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', background: '#0c4a6e', color: '#38bdf8', padding: '0.2rem 0.55rem', borderRadius: '6px', fontSize: '0.72rem', fontWeight: '800', marginBottom: '0.75rem' }}>
                    <span>🖼️ ডিজিটাল রেডিওলজি / ইমেজ ফিল্ম উপলব্ধ</span>
                  </div>
                </div>

                <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '0.65rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.72rem', color: '#059669', fontWeight: '800' }}>
                    ✓ LIMS Verified
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedLabReportModal({
                      id: r.id,
                      name: r.testName,
                      findings: r.findings,
                      sourceLabel: r.lab,
                      date: r.date,
                      status: r.status
                    })}
                    style={{
                      background: 'linear-gradient(135deg, #0284c7, #0369a1)',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '0.4rem 0.85rem',
                      fontSize: '0.78rem',
                      fontWeight: '800',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      boxShadow: '0 2px 8px rgba(2, 132, 199, 0.25)'
                    }}
                  >
                    <Eye size={13} />
                    <span>রিপোর্ট ও স্ক্যান দেখুন →</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: PATIENT UPLOADED SCANS & FILES */}
      {activeWorkspaceTab === 'uploaded_docs' && (
        <div className="glass-card" style={{ background: '#ffffff', borderRadius: '24px', padding: '1.75rem', border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Paperclip size={20} color="#059669" />
            রোগী কর্তৃক আপলোডকৃত ফাইল ও স্ক্যান কপি ({patientUploadedDocs.length} টি ফাইল)
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
            {patientUploadedDocs.map((doc, idx) => (
              <div key={idx} style={{ background: '#f8fafc', border: '1.5px solid #bae6fd', borderRadius: '16px', padding: '1rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <span style={{ fontSize: '0.72rem', background: '#f0fdf4', color: '#166534', padding: '0.15rem 0.5rem', borderRadius: '6px', fontWeight: '800' }}>
                      {doc.category || 'ডকুমেন্ট'}
                    </span>
                    <span style={{ fontSize: '0.7rem', color: '#64748b' }}>{doc.date || 'আজ'}</span>
                  </div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.35rem' }}>{doc.name}</div>
                  <div style={{ fontSize: '0.76rem', color: '#475569', background: '#ffffff', padding: '0.5rem', borderRadius: '8px', border: '1px solid #e2e8f0', marginBottom: '0.5rem' }}>
                    {doc.notes || 'রোগী কর্তৃক সংরক্ষিত ফাইল।'}
                  </div>

                  {doc.dataUrl && (
                    <div style={{ height: '90px', borderRadius: '8px', overflow: 'hidden', marginBottom: '0.5rem', border: '1px solid #cbd5e1' }}>
                      <img src={doc.dataUrl} alt={doc.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedDocPreview(doc)}
                  style={{ background: '#0284c7', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '0.4rem 0.8rem', fontSize: '0.76rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem' }}
                >
                  <Eye size={13} />
                  <span>সম্পূর্ণ প্রিভিউ দেখুন</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* QUICK DOCUMENT MODAL PREVIEW */}
      {selectedDocPreview && (
        <div className="modal-overlay" onClick={() => setSelectedDocPreview(null)} style={{ zIndex: 1500 }}>
          <div 
            className="modal-content" 
            onClick={(e) => e.stopPropagation()} 
            style={{ maxWidth: '650px', width: '92%', background: '#ffffff', borderRadius: '20px', padding: '1.75rem', border: '1.5px solid #bae6fd' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem' }}>
              <h4 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
                {selectedDocPreview.name}
              </h4>
              <button onClick={() => setSelectedDocPreview(null)} style={{ background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <X size={16} />
              </button>
            </div>

            <div style={{ fontSize: '0.82rem', color: '#64748b', marginBottom: '1rem' }}>
              ক্যাটাগরি: <strong>{selectedDocPreview.category}</strong> • তারিখ: <strong>{selectedDocPreview.date || 'আজ'}</strong>
            </div>

            {selectedDocPreview.dataUrl && (
              <div style={{ maxHeight: '350px', overflow: 'hidden', borderRadius: '12px', border: '1px solid #cbd5e1', background: '#0f172a', textAlign: 'center', marginBottom: '1.25rem' }}>
                <img src={selectedDocPreview.dataUrl} alt={selectedDocPreview.name} style={{ maxWidth: '100%', maxHeight: '350px', objectFit: 'contain' }} />
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
              <button 
                type="button" 
                onClick={() => setSelectedDocPreview(null)} 
                style={{ background: '#0284c7', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '0.5rem 1.2rem', fontWeight: '800', fontSize: '0.82rem', cursor: 'pointer' }}
              >
                ঠিক আছে
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DUAL-PANE DIAGNOSTIC LAB & HIGH-RES MEDICAL SCAN / RADIOLOGY MODAL */}
      {selectedLabReportModal && (
        <DiagnosticLabReportModal
          isOpen={!!selectedLabReportModal}
          onClose={() => setSelectedLabReportModal(null)}
          report={selectedLabReportModal}
          patient={patient}
          onAttachToRx={(rep) => {
            setSoapNotes(prev => ({
              ...prev,
              plan: `${prev.plan ? prev.plan + '\n' : ''}• ল্যাব ইনভেস্টিগেশন রেফারেন্স: ${rep.name || rep.testName} (${rep.date || 'আজ'}) - ফাইন্ডিংস সমন্বয় করা হলো।`
            }));
          }}
        />
      )}

    </div>
  );
}
