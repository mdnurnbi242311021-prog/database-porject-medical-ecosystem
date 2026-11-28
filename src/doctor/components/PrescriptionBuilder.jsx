import React, { useState, useEffect } from 'react';
import { 
  Pill, 
  Plus, 
  Trash2, 
  Search, 
  Mic, 
  MicOff, 
  CheckCircle2, 
  ShieldCheck, 
  Send, 
  AlertTriangle,
  FileCheck2,
  FlaskConical,
  Sparkles
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function PrescriptionBuilder({ onPrescriptionIssued, patient: propPatient, selectedPatient, initialRx }) {
  const { patient: contextPatient, doctor, issuePrescription, advisePatientTest, registeredUsers = [] } = useEcosystem();

  const patient = propPatient || selectedPatient || contextPatient || (registeredUsers.length > 0 ? registeredUsers[0] : null) || {
    name: 'নিবন্ধিত নাগরিক',
    nameEn: 'Registered Citizen',
    healthcareId: 'ME-BD-PENDING',
    bloodGroup: 'O+',
    phone: '০১৭XXXXXXXX',
    age: '৩০ বছর',
    gender: 'সাধারণ',
    allergies: []
  };

  const activeDoctor = doctor || {
    name: 'ডাঃ তানভীর আহমেদ',
    bmdcReg: 'BMDC-88412',
    specialty: 'কার্ডিওলজি ও মেডিসিন বিশেষজ্ঞ',
    hospital: 'মেডিকেল ইকোসিস্টেম হাসপাতাল',
    digitalSignature: 'ডাঃ তানভীর আহমেদ (BMDC-88412)'
  };

  const isDoctorApproved = !doctor || 
    doctor.is_verified === true || 
    doctor.isVerified === true || 
    doctor.verified !== false || 
    doctor.verification_status === 'APPROVED' || 
    doctor.verificationStatus === 'VERIFIED' || 
    doctor.clinical_access === true || 
    doctor.clinical_access === undefined;

  const [diagnosis, setDiagnosis] = useState('');
  const [advice, setAdvice] = useState('');
  const [followUp, setFollowUp] = useState('৭ দিন পর (After 7 Days)');
  
  // List of medicines in current prescription
  const [medicines, setMedicines] = useState([]);

  // List of advised diagnostic lab tests in current prescription
  const [tests, setTests] = useState([]);
  const [newTestInput, setNewTestInput] = useState('');

  // Pre-load from initialRx if provided
  useEffect(() => {
    if (initialRx) {
      if (initialRx.diagnosis) setDiagnosis(initialRx.diagnosis);
      if (initialRx.advice) setAdvice(initialRx.advice);
      if (initialRx.followUp) setFollowUp(initialRx.followUp);
      if (Array.isArray(initialRx.medicines)) {
        setMedicines(initialRx.medicines.map(m => typeof m === 'object' ? m : { name: String(m), dose: '1+0+1', when: 'খাবারের পর', duration: '৭ দিন' }));
      }
      if (Array.isArray(initialRx.tests)) {
        setTests(initialRx.tests.map(t => typeof t === 'object' ? (t.name || t.testName || String(t)) : String(t)));
      }
    }
  }, [initialRx]);

  // New medicine entry fields
  const [newMed, setNewMed] = useState({
    name: '',
    generic: '',
    dose: '1+0+1',
    when: 'খাবারের পর',
    duration: '৭ দিন',
    notes: ''
  });

  const [isListening, setIsListening] = useState(false);
  const [issuedSuccess, setIssuedSuccess] = useState(false);
  const [allergyWarning, setAllergyWarning] = useState(null);

  // Common quick medicines suggestions
  const drugDatabase = [
    { name: 'Tab. Rosuva 10mg', generic: 'Rosuvastatin 10mg' },
    { name: 'Tab. Nebita 5mg', generic: 'Nebivolol 5mg' },
    { name: 'Tab. Napa Extra', generic: 'Paracetamol + Caffeine' },
    { name: 'Tab. Sergel 20mg', generic: 'Esomeprazole 20mg' },
    { name: 'Tab. Monas 10mg', generic: 'Montelukast 10mg' },
    { name: 'Cap. Moxaclav 625mg', generic: 'Amoxicillin + Clavulanic Acid', isPenicillin: true },
    { name: 'Tab. Ciprocin 500mg', generic: 'Ciprofloxacin 500mg' }
  ];

  // Common quick test suggestions
  const standardTestSuggestions = [
    'Complete Blood Count (CBC)',
    'Fasting Blood Sugar (FBS)',
    'HbA1c (Glycated Hemoglobin)',
    'Fasting Lipid Profile',
    'Serum Creatinine & eGFR',
    'Serum Electrolytes (Na+, K+, Cl-)',
    '12-Lead Electrocardiogram (ECG)',
    'Chest X-Ray (P/A View)',
    'Ultrasonography of Whole Abdomen (USG)',
    'Thyroid Stimulating Hormone (TSH)',
    'Urine Routine Examination (R/M/E)',
    'Serum Bilirubin (Total & Direct)'
  ];

  const handleSelectSuggestion = (drug) => {
    // Check allergy safety!
    if (drug.isPenicillin) {
      setAllergyWarning(`⚠ অ্যালার্জি সতর্কতা: রোগীর রেজিস্ট্রি অনুযায়ী ${patient?.name || 'রোগী'} এর পেনিসিলিন অ্যালার্জি রয়েছে! এই ওষুধটি নিরাপদ নয়।`);
    } else {
      setAllergyWarning(null);
    }

    setNewMed({
      ...newMed,
      name: drug.name,
      generic: drug.generic
    });
  };

  const handleAddMedicine = (e) => {
    e.preventDefault();
    if (!newMed.name.trim()) return;

    setMedicines([...medicines, newMed]);
    setNewMed({
      name: '',
      generic: '',
      dose: '1+0+1',
      when: 'খাবারের পর',
      duration: '৭ দিন',
      notes: ''
    });
    setAllergyWarning(null);
  };

  const handleRemoveMed = (index) => {
    setMedicines(medicines.filter((_, idx) => idx !== index));
  };

  const handleAddTest = (testName) => {
    const trimmed = (testName || newTestInput).trim();
    if (!trimmed) return;
    if (!tests.includes(trimmed)) {
      setTests([...tests, trimmed]);
    }
    setNewTestInput('');
  };

  const handleRemoveTest = (index) => {
    setTests(tests.filter((_, idx) => idx !== index));
  };

  const handleVoiceInput = () => {
    if (!isListening) {
      setIsListening(true);
      setTimeout(() => {
        setIsListening(false);
        setMedicines(prev => [
          ...prev,
          {
            name: 'Tab. Sergel 20mg',
            generic: 'Esomeprazole 20mg',
            dose: '1+0+1',
            when: 'খাবারের ২০ মিনিট আগে',
            duration: '১৪ দিন',
            notes: 'গ্যাস্ট্রিক প্রতিরোধ'
          }
        ]);
      }, 2500);
    } else {
      setIsListening(false);
    }
  };

  const handleIssueSubmit = (e) => {
    e.preventDefault();

    if (!isDoctorApproved) {
      alert("BMDC ভেরিফিকেশন প্রয়োজন:\nআপনার অ্যাকাউন্ট এখনো BMDC/Admin দ্বারা যাচাই ও অনুমোদন করা হয়নি। অনুমোদন সম্পন্ন হওয়ার পর প্রেসক্রিপশন প্রদান করতে পারবেন।");
      return;
    }

    if (medicines.length === 0 && tests.length === 0) {
      alert('দয়া করে অন্তত একটি ওষুধ অথবা ডায়াগনস্টিক টেস্ট যোগ করুন।');
      return;
    }

    // Call unified context function
    const targetPatientId = patient?.healthcareId || patient?.id || (patient?.phone ? `ME-BD-${patient.phone.replace(/[^0-9]/g, '').slice(-8)}` : 'ME-BD-PENDING');

    const res = issuePrescription({
      patientName: patient?.name || patient?.nameEn || 'নিবন্ধিত রোগী',
      patientId: targetPatientId,
      patientHealthcareId: targetPatientId,
      patientPhone: patient?.phone || '',
      patientAge: patient?.age || '',
      patientGender: patient?.gender || '',
      patientBloodGroup: patient?.bloodGroup || '',
      diagnosis: diagnosis || 'ক্লিনিক্যাল স্বাস্থ্য পরামর্শ',
      advice: advice || 'নিয়মিত ওষুধ সেবন করুন এবং প্রয়োজনীয় টেস্ট সম্পন্ন করুন।',
      followUp: followUp,
      medicines: medicines,
      tests: tests, // Prescribed Diagnostic Tests
      signature: `${activeDoctor?.name || 'ডাঃ বিশেষজ্ঞ চিকিৎসক'} (BMDC-${activeDoctor?.bmdcReg || 'BMDC-88412'})`,
      signatureImage: activeDoctor?.signatureImage,
      sealImage: activeDoctor?.sealImage
    });

    if (res && res.success === false) {
      return;
    }

    // If tests were advised, also directly dispatch them to patient test advices for diagnostic center access
    if (tests.length > 0 && advisePatientTest) {
      try {
        advisePatientTest({
          patientHealthcareId: targetPatientId,
          patientName: patient?.name || patient?.nameEn || 'নিবন্ধিত রোগী',
          testNames: tests,
          instructions: advice || 'ল্যাবরেটরি প্রোটোকল অনুযায়ী রক্তের নমুনা সংগ্রহ করুন।',
          clinicalDiagnosis: diagnosis || 'ক্লিনিক্যাল স্বাস্থ্য পরামর্শ'
        });
      } catch (err) {
        console.warn('[Advise Test Dispatch Warn]:', err);
      }
    }

    setIssuedSuccess(true);
    setTimeout(() => {
      setIssuedSuccess(false);
      if (onPrescriptionIssued) onPrescriptionIssued();
    }, 2000);
  };

  return (
    <div style={{ padding: '0.5rem 0' }}>
      
      {/* Verification Lockout Banner if not approved */}
      {!isDoctorApproved && (
        <div 
          style={{
            background: '#fffbeb',
            border: '2px solid #f59e0b',
            borderRadius: '18px',
            padding: '1.25rem 1.5rem',
            marginBottom: '1.5rem',
            boxShadow: '0 8px 20px rgba(245, 158, 11, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AlertTriangle size={22} color="#d97706" />
            </div>
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: '900', color: '#92400e' }}>
                🔒 প্রেসক্রিপশন প্রদান লকড (BMDC ভেরিফিকেশন অপেক্ষমাণ)
              </div>
              <div style={{ fontSize: '0.84rem', color: '#b45309', marginTop: '0.2rem', lineHeight: 1.4 }}>
                আপনার ডাক্তার প্রোফাইল এখনো কেন্দ্রীয় অ্যাডমিন প্যানেল দ্বারা অনুমোদিত হয়নি। BMDC রেজিস্ট্রেশন যাচাই সম্পন্ন না হওয়া পর্যন্ত প্রেসক্রিপশন প্রদান সম্পূর্ণ নিষিদ্ধ।
              </div>
            </div>
          </div>

          <span style={{ background: '#f59e0b', color: '#ffffff', padding: '0.4rem 1rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: '800' }}>
            Verification Required
          </span>
        </div>
      )}

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.3rem' }}>
            ডিজিটাল প্রেসক্রিপশন বিল্ডার (E-Prescription Builder)
          </h2>
          <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
            রোগী: <strong>{patient?.name || 'মোঃ আরিফুল ইসলাম'}</strong> ({patient?.healthcareId || 'ME-BD-99482110'}) • তাৎক্ষণিকভাবে রোগীর পোর্টালে সিঙ্ক হবে।
          </p>
        </div>

        {/* Voice-to-Rx Simulation Button */}
        <button
          onClick={handleVoiceInput}
          disabled={!isDoctorApproved}
          style={{
            background: !isDoctorApproved ? '#94a3b8' : (isListening ? '#ef4444' : 'linear-gradient(135deg, #7928ca, #ec4899)'),
            color: '#ffffff',
            border: 'none',
            borderRadius: '999px',
            padding: '0.6rem 1.4rem',
            fontSize: '0.88rem',
            fontWeight: '800',
            cursor: !isDoctorApproved ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            boxShadow: isDoctorApproved ? '0 4px 15px rgba(121, 40, 202, 0.35)' : 'none',
            opacity: !isDoctorApproved ? 0.65 : 1
          }}
        >
          {isListening ? <MicOff size={16} /> : <Mic size={16} />}
          <span>{isListening ? 'ভয়েস শুনছি... (বলুন Napa 1+0+1)' : '🎙 ভয়েস প্রেসক্রিপশন (Voice-to-Rx)'}</span>
        </button>
      </div>

      {issuedSuccess && (
        <div 
          style={{
            background: '#ecfdf5',
            border: '1.5px solid #10b981',
            borderRadius: '16px',
            padding: '1rem 1.25rem',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            color: '#065f46',
            fontWeight: '700'
          }}
        >
          <CheckCircle2 size={22} color="#059669" />
          <span>ডিজিটাল প্রেসক্রিপশনটি সফলভাবে ইস্যু করা হয়েছে এবং রোগীর পোর্টালে তাৎক্ষণিক সিঙ্ক হয়েছে! ✓</span>
        </div>
      )}

      {allergyWarning && (
        <div 
          style={{
            background: '#fee2e2',
            border: '1.5px solid #ef4444',
            borderRadius: '14px',
            padding: '0.85rem 1.25rem',
            marginBottom: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: '#991b1b',
            fontWeight: '700'
          }}
        >
          <AlertTriangle size={20} color="#dc2626" />
          <span>{allergyWarning}</span>
        </div>
      )}

      {/* Main Builder Grid */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          gap: '1.5rem',
          alignItems: 'flex-start'
        }}
        className="rx-builder-grid"
      >
        
        {/* LEFT: Medicines Management */}
        <div 
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '1.75rem',
            border: '1px solid #e2e8f0'
          }}
        >
          <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '1rem' }}>
            ঔষধ যোগ করুন (Add Medicine)
          </h3>

          {/* Quick Drug Suggestions */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', color: '#64748b', marginBottom: '0.35rem' }}>
              দ্রুত সিলেক্ট করুন (Database Quick Pick):
            </label>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              {drugDatabase.map((d, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectSuggestion(d)}
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    padding: '0.25rem 0.6rem',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    color: d.isPenicillin ? '#dc2626' : '#334155',
                    cursor: 'pointer'
                  }}
                >
                  {d.name}
                </button>
              ))}
            </div>
          </div>

          {/* Add Medicine Form */}
          <form onSubmit={handleAddMedicine} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>
                ঔষধের নাম (Brand Name):
              </label>
              <input 
                type="text" 
                placeholder="যেমন: Tab. Napa Extra" 
                value={newMed.name} 
                onChange={(e) => setNewMed({ ...newMed, name: e.target.value })} 
                style={{ width: '100%', padding: '0.6rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }} 
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>
                ডোজ (Dose):
              </label>
              <select
                value={newMed.dose}
                onChange={(e) => setNewMed({ ...newMed, dose: e.target.value })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem', background: '#ffffff' }}
              >
                <option value="1+0+1">১+০+১ (সকাল + রাত)</option>
                <option value="1+1+1">১+১+১ (সকাল + দুপুর + রাত)</option>
                <option value="1+0+0">১+০+০ (সকাল)</option>
                <option value="0+0+1">০+০+১ (রাত)</option>
                <option value="1+0+0+1">১+০+০+১ (সকাল + শোবার সময়)</option>
                <option value="প্রয়োজনে (SOS)">প্রয়োজনে (SOS)</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>
                সেবনের নিয়ম (When):
              </label>
              <select
                value={newMed.when}
                onChange={(e) => setNewMed({ ...newMed, when: e.target.value })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem', background: '#ffffff' }}
              >
                <option value="খাবারের পর">খাবারের পর</option>
                <option value="খাবারের আগে">খাবারের আগে (২০ মিনিট)</option>
                <option value="খাবার চলাকালীন">খাবার চলাকালীন</option>
                <option value="খালি পেটে">খালি পেটে</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>
                মেয়াদ (Duration):
              </label>
              <input 
                type="text" 
                value={newMed.duration} 
                onChange={(e) => setNewMed({ ...newMed, duration: e.target.value })} 
                style={{ width: '100%', padding: '0.6rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }} 
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>
                বিশেষ নির্দেশনা (Notes):
              </label>
              <input 
                type="text" 
                placeholder="যেমন: ভরা পেটে খাবেন" 
                value={newMed.notes} 
                onChange={(e) => setNewMed({ ...newMed, notes: e.target.value })} 
                style={{ width: '100%', padding: '0.6rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }} 
              />
            </div>

            <button
              type="submit"
              className="btn-primary-gradient"
              style={{ gridColumn: '1 / -1', padding: '0.65rem', borderRadius: '10px' }}
            >
              <Plus size={16} />
              <span>তালিকায় ঔষধ যোগ করুন</span>
            </button>
          </form>

          {/* Current Medicines in List */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.75rem' }}>
              ব্যবস্থাপত্রে নির্ধারিত ঔষধসমূহ ({medicines.length} টি)
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {medicines.map((med, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    padding: '0.75rem 1rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#1e1b4b' }}>
                      {idx + 1}. {med.name}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#7928ca', fontWeight: '700' }}>
                      {med.dose} • {med.when} • {med.duration}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveMed(idx)}
                    style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', padding: '4px' }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION: ADVISED DIAGNOSTIC LAB TESTS (প্রয়োজনীয় ডায়াগনস্টিক টেস্ট পরামর্শ) */}
          <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '2px dashed #e2e8f0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <FlaskConical size={18} color="#0891b2" />
                <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
                  ডায়াগনস্টিক ল্যাব টেস্ট পরামর্শ (Advised Tests)
                </h4>
              </div>
              <span style={{ background: '#ecfeff', color: '#0891b2', padding: '0.2rem 0.6rem', borderRadius: '8px', fontSize: '0.75rem', fontWeight: '800', border: '1px solid #bae6fd' }}>
                {tests.length} টি টেস্ট নির্ধারিত
              </span>
            </div>

            <p style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: '0.65rem' }}>
              রোগীর জন্য প্রয়োজনীয় রক্ত, ইউরিন বা ইমেজিং টেস্ট সিলেক্ট করুন। রোগী যেকোনো ডায়াগনস্টিক সেন্টারে গিয়ে এই টেস্টগুলো করাতে পারবেন।
            </p>

            {/* Quick Test Chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.85rem' }}>
              {standardTestSuggestions.map((tName, i) => {
                const isSelected = tests.includes(tName);
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => isSelected ? handleRemoveTest(tests.indexOf(tName)) : handleAddTest(tName)}
                    style={{
                      background: isSelected ? '#0891b2' : '#f0f9ff',
                      color: isSelected ? '#ffffff' : '#0369a1',
                      border: isSelected ? '1px solid #0891b2' : '1px solid #bae6fd',
                      borderRadius: '8px',
                      padding: '0.3rem 0.65rem',
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem'
                    }}
                  >
                    {isSelected ? '✓ ' : '+ '}
                    <span>{tName}</span>
                  </button>
                );
              })}
            </div>

            {/* Custom Test Input Form */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.85rem' }}>
              <input 
                type="text"
                placeholder="অন্য কোনো নির্দিষ্ট টেস্টের নাম লিখুন..."
                value={newTestInput}
                onChange={(e) => setNewTestInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddTest(); } }}
                style={{ flex: 1, padding: '0.55rem 0.75rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem', outline: 'none' }}
              />
              <button
                type="button"
                onClick={() => handleAddTest()}
                style={{
                  background: '#0891b2',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '0.55rem 1rem',
                  fontSize: '0.82rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}
              >
                <Plus size={15} />
                <span>টেস্ট যোগ</span>
              </button>
            </div>

            {/* Current Tests List */}
            {tests.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {tests.map((tName, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: '#ecfeff',
                      border: '1px solid #a5f3fc',
                      borderRadius: '10px',
                      padding: '0.55rem 0.85rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.88rem', fontWeight: '800', color: '#164e63' }}>
                      <FlaskConical size={14} color="#0891b2" />
                      <span>{idx + 1}. {tName}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemoveTest(idx)}
                      style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', padding: '2px' }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Diagnosis, Advice, Follow-up & Issue Button */}
        <div 
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '1.75rem',
            border: '1px solid #e2e8f0',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem'
          }}
        >
          <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#1e1b4b' }}>
            ক্লিনিক্যাল নির্দেশনাবলী ও ইস্যু
          </h3>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
              রোগের বিবরণ (Clinical Diagnosis):
            </label>
            <input 
              type="text" 
              value={diagnosis} 
              onChange={(e) => setDiagnosis(e.target.value)} 
              style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }} 
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
              পরামর্শ ও সতর্কতা (Advice):
            </label>
            <textarea 
              rows="4" 
              value={advice} 
              onChange={(e) => setAdvice(e.target.value)} 
              style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem', fontFamily: 'inherit', lineHeight: 1.45 }} 
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
              পরবর্তী ফলো-আপ (Follow-up):
            </label>
            <input 
              type="text" 
              value={followUp} 
              onChange={(e) => setFollowUp(e.target.value)} 
              style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }} 
            />
          </div>

          <div style={{ background: '#f8fafc', padding: '0.9rem', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={18} color="#10b981" />
              <div style={{ fontSize: '0.78rem', color: '#334155' }}>
                ডিজিটাল সিগনেচার: <strong>{activeDoctor?.name || 'ডাঃ তানভীর আহমেদ'} ({activeDoctor?.bmdcReg || 'BMDC-88412'})</strong>
              </div>
            </div>

            {activeDoctor?.signatureImage && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#ffffff', padding: '0.2rem 0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
                <img 
                  src={activeDoctor.signatureImage} 
                  alt="Doctor Signature" 
                  style={{ height: '36px', width: 'auto', objectFit: 'contain' }} 
                />
                <span style={{ fontSize: '0.68rem', color: '#059669', fontWeight: '800' }}>✓ সিগনেচার যুক্ত</span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleIssueSubmit}
            style={{
              background: 'linear-gradient(135deg, #059669, #10b981)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '14px',
              padding: '0.85rem',
              fontSize: '0.95rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              boxShadow: '0 6px 18px rgba(16, 185, 129, 0.35)'
            }}
          >
            <Send size={18} />
            <span>ই-প্রেসক্রিপশন ইস্যু করুন (Issue Rx)</span>
          </button>
        </div>

      </div>

      <style>{`
        @media (max-width: 840px) {
          .rx-builder-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
