import React, { useState } from 'react';
import { FlaskConical, Plus, CheckCircle2, ShieldCheck, Clock, Send, Eye, AlertTriangle, Check, Sparkles, Building2, User } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function TestAdviceManager({ patient: propPatient, selectedPatient }) {
  const { patient: contextPatient, doctor, advisePatientTest, patientTestAdvices = [], language, t } = useEcosystem();
  const isEn = language === 'en';

  const activePatient = propPatient || selectedPatient || contextPatient || {
    name: 'মোঃ আরিফুল ইসলাম',
    healthcareId: 'ME-BD-99482110',
    bloodGroup: 'B+',
    phone: '01711000001'
  };

  const isDoctorApproved = !doctor || (doctor.is_verified === true || doctor.verification_status === 'APPROVED' || doctor.verificationStatus === 'VERIFIED') && (doctor.clinical_access === true || doctor.clinical_access === undefined);

  const [selectedTests, setSelectedTests] = useState([]);
  const [instructions, setInstructions] = useState('');
  const [customTestInput, setCustomTestInput] = useState('');
  const [orderedSuccess, setOrderedSuccess] = useState(false);

  const commonTests = [
    'Complete Blood Count (CBC)',
    '12-Lead Electrocardiogram (ECG)',
    'Fasting Lipid Profile',
    'Serum Creatinine & eGFR',
    'Echocardiography (2D & Color Doppler)',
    'Chest X-Ray (P/A View)',
    'HbA1c (Glycated Hemoglobin)',
    'Serum Electrolytes (Na+, K+, Cl-)',
    'Thyroid Stimulating Hormone (TSH)',
    'Ultrasonography of Whole Abdomen (USG)',
    'Urine Routine Examination (R/M/E)',
    'Serum Bilirubin (Total & Direct)'
  ];

  const handleToggleTest = (test) => {
    if (!isDoctorApproved) return;
    if (selectedTests.includes(test)) {
      setSelectedTests(selectedTests.filter(t => t !== test));
    } else {
      setSelectedTests([...selectedTests, test]);
    }
  };

  const handleAddCustomTest = (e) => {
    if (e) e.preventDefault();
    if (!customTestInput.trim()) return;
    if (!selectedTests.includes(customTestInput.trim())) {
      setSelectedTests([...selectedTests, customTestInput.trim()]);
    }
    setCustomTestInput('');
  };

  const handleAdviceSubmit = (e) => {
    e.preventDefault();

    if (!isDoctorApproved) {
      alert(isEn ? "Doctor Verification Required: Your BMDC credential is under review." : "BMDC ভেরিফিকেশন প্রয়োজন:\nআপনার অ্যাকাউন্ট এখনো BMDC/Admin দ্বারা যাচাই ও অনুমোদন করা হয়নি। অনুমোদন সম্পন্ন হওয়ার পর ডায়াগনস্টিক টেস্ট পরামর্শ দিতে পারবেন।");
      return;
    }

    if (selectedTests.length === 0) {
      alert(isEn ? 'Please select at least one test.' : 'দয়া করে অন্তত একটি টেস্ট নির্বাচন করুন।');
      return;
    }

    const res = advisePatientTest({
      patientHealthcareId: activePatient?.healthcareId || 'ME-BD-99482110',
      patientName: activePatient?.name || 'রোগী',
      testNames: selectedTests,
      instructions: instructions || (isEn ? 'Follow standard diagnostic lab protocols.' : 'ল্যাবরেটরি প্রোটোকল অনুযায়ী নমুনা প্রদান করুন।'),
      priority: 'Routine'
    });

    if (res?.success) {
      setOrderedSuccess(true);
      setSelectedTests([]);
      setInstructions('');
      setTimeout(() => setOrderedSuccess(false), 4000);
    }
  };

  // Filter test advices for the active patient
  const patientAdvices = (patientTestAdvices || []).filter(a => 
    a.patientHealthcareId === activePatient?.healthcareId || 
    a.patientName === activePatient?.name
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case 'AVAILABLE_FOR_TEST':
        return <span style={{ background: '#ecfdf5', color: '#059669', padding: '0.2rem 0.55rem', borderRadius: '8px', fontSize: '0.72rem', fontWeight: '800', border: '1px solid #a7f3d0' }}>AVAILABLE FOR TEST ✓</span>;
      case 'PENDING_CENTER_RESPONSE':
        return <span style={{ background: '#fffbeb', color: '#d97706', padding: '0.2rem 0.55rem', borderRadius: '8px', fontSize: '0.72rem', fontWeight: '800', border: '1px solid #fde68a' }}>PENDING CENTER</span>;
      case 'ACCEPTED':
        return <span style={{ background: '#eff6ff', color: '#2563eb', padding: '0.2rem 0.55rem', borderRadius: '8px', fontSize: '0.72rem', fontWeight: '800', border: '1px solid #bfdbfe' }}>ACCEPTED BY LAB</span>;
      case 'SAMPLE_COLLECTED':
        return <span style={{ background: '#fee2e2', color: '#dc2626', padding: '0.2rem 0.55rem', borderRadius: '8px', fontSize: '0.72rem', fontWeight: '800' }}>SAMPLE COLLECTED</span>;
      case 'PROCESSING':
        return <span style={{ background: '#f3e8ff', color: '#7928ca', padding: '0.2rem 0.55rem', borderRadius: '8px', fontSize: '0.72rem', fontWeight: '800' }}>PROCESSING ⚙</span>;
      case 'AWAITING_VERIFICATION':
        return <span style={{ background: '#fef3c7', color: '#b45309', padding: '0.2rem 0.55rem', borderRadius: '8px', fontSize: '0.72rem', fontWeight: '800' }}>AWAITING VERIFICATION</span>;
      case 'REPORT_PUBLISHED':
        return <span style={{ background: '#d1fae5', color: '#065f46', padding: '0.2rem 0.55rem', borderRadius: '8px', fontSize: '0.72rem', fontWeight: '800' }}>REPORT PUBLISHED ✓</span>;
      default:
        return <span style={{ background: '#f1f5f9', color: '#475569', padding: '0.2rem 0.55rem', borderRadius: '8px', fontSize: '0.72rem', fontWeight: '700' }}>{status}</span>;
    }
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
                🔒 {isEn ? 'Test Advice Locked (BMDC Verification Pending)' : 'টেস্ট অ্যাডভাইস লকড (BMDC ভেরিফিকেশন অপেক্ষমাণ)'}
              </div>
              <div style={{ fontSize: '0.84rem', color: '#b45309', marginTop: '0.2rem', lineHeight: 1.4 }}>
                {isEn ? 'Your doctor account is not yet verified. Clinical test advice is unlocked once BMDC verification is approved.' : 'আপনার অ্যাকাউন্ট এখনো BMDC/Admin দ্বারা যাচাই করা হয়নি। অ্যাডমিন অনুমোদনের পর টেস্ট অ্যাডভাইস সুবিধাটি চালু হবে।'}
              </div>
            </div>
          </div>

          <span style={{ background: '#f59e0b', color: '#ffffff', padding: '0.4rem 1rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: '800' }}>
            Verification Required
          </span>
        </div>
      )}

      {/* Header */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #0284c7, #0369a1)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FlaskConical size={20} />
          </div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
            {isEn ? 'Clinical Diagnostic Test Advice Manager' : 'ডায়াগনস্টিক টেস্ট পরামর্শ ও ল্যাব অর্ডার (Test Advice)'}
          </h2>
        </div>
        <p style={{ fontSize: '0.9rem', color: '#64748b', margin: 0 }}>
          {isEn ? (
            <>Patient: <strong>{activePatient?.name || 'Patient'}</strong> ({activePatient?.healthcareId || 'ME-BD-99482110'}) • Advised tests are saved to the patient record with <strong>AVAILABLE_FOR_TEST</strong>. The patient is free to choose any registered Diagnostic Center.</>
          ) : (
            <>রোগী: <strong>{activePatient?.name || 'রোগী'}</strong> ({activePatient?.healthcareId || 'ME-BD-99482110'}) • চিকিৎসকের পরামর্শ রোগীর হেলথ রেকর্ডে সংরক্ষিত হবে। রোগী তার পছন্দের <strong>যেকোনো অনুমোদিত ডায়াগনস্টিক সেন্টারে</strong> গিয়ে টেস্টটি করাতে পারবেন।</>
          )}
        </p>
      </div>

      {/* Patient Freedom Rule Banner */}
      <div 
        style={{
          background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
          border: '1.5px solid #86efac',
          borderRadius: '16px',
          padding: '0.85rem 1.25rem',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          color: '#166534',
          fontSize: '0.86rem',
          fontWeight: '700'
        }}
      >
        <ShieldCheck size={20} color="#15803d" style={{ flexShrink: 0 }} />
        <div>
          {isEn 
            ? 'Patient-Choice Freedom: Test advice belongs to the patient and is NOT locked to any specific Diagnostic Center. The patient chooses their preferred center upon arrival.' 
            : 'রোগীর স্বাধীনতা নীতি: টেস্ট পরামর্শ রোগীর ডিজিটাল হেলথ ফাইলে যুক্ত হয় এবং কোনো নির্দিষ্ট ল্যাবের সাথে লক করা থাকে না। রোগী যেকোনো নিবন্ধিত ডায়াগনস্টিক সেন্টারে গিয়ে এটি সম্পন্ন করতে পারবেন।'
          }
        </div>
      </div>

      {orderedSuccess && (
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
          <span>{isEn ? 'Test advice successfully saved to patient record with status AVAILABLE_FOR_TEST! ✓' : 'ডায়াগনস্টিক টেস্ট পরামর্শ রোগীর রেকর্ডে সফলভাবে সংরক্ষিত হয়েছে (Status: AVAILABLE_FOR_TEST)! ✓'}</span>
        </div>
      )}

      {/* Main Container */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: '1.3fr 0.9fr',
          gap: '1.5rem',
          alignItems: 'flex-start'
        }}
        className="test-order-grid"
      >
        {/* Test Selector */}
        <div 
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '1.75rem',
            border: '1.5px solid #bae6fd',
            boxShadow: '0 4px 15px rgba(0,0,0,0.02)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
              {isEn ? 'Select Advised Tests' : 'প্রয়োজনীয় টেস্টসমূহ নির্বাচন করুন'}
            </h3>
            {selectedTests.length > 0 && (
              <span style={{ fontSize: '0.8rem', background: '#0284c7', color: '#ffffff', padding: '0.2rem 0.65rem', borderRadius: '999px', fontWeight: '800' }}>
                {selectedTests.length} Selected
              </span>
            )}
          </div>

          {/* Preset common tests grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.65rem', marginBottom: '1.25rem' }}>
            {commonTests.map((t, idx) => {
              const isChecked = selectedTests.includes(t);
              return (
                <div
                  key={idx}
                  onClick={() => handleToggleTest(t)}
                  style={{
                    background: isChecked ? '#e0f2fe' : '#f8fafc',
                    border: isChecked ? '1.5px solid #0284c7' : '1px solid #e2e8f0',
                    borderRadius: '12px',
                    padding: '0.75rem 0.9rem',
                    cursor: isDoctorApproved ? 'pointer' : 'not-allowed',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    transition: 'all 0.2s'
                  }}
                >
                  <input type="checkbox" checked={isChecked} readOnly style={{ cursor: 'pointer' }} />
                  <span style={{ fontSize: '0.84rem', fontWeight: isChecked ? '800' : '600', color: isChecked ? '#0369a1' : '#334155' }}>
                    {t}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Add custom test */}
          <form onSubmit={handleAddCustomTest} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <input 
              type="text" 
              placeholder={isEn ? "Add custom test name (e.g. Serum Ferritin, Troponin-I)..." : "অন্যান্য টেস্টের নাম লিখুন (যেমন: Serum Ferritin, Troponin-I)..."}
              value={customTestInput}
              onChange={(e) => setCustomTestInput(e.target.value)}
              style={{ flex: 1, padding: '0.65rem 0.85rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.86rem', outline: 'none' }}
            />
            <button 
              type="submit" 
              style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '10px', padding: '0.65rem 1rem', fontSize: '0.85rem', fontWeight: '800', color: '#0369a1', cursor: 'pointer' }}
            >
              + {isEn ? 'Add' : 'যুক্ত করুন'}
            </button>
          </form>

          {/* Selected Summary Pills */}
          {selectedTests.length > 0 && (
            <div style={{ background: '#f8fafc', padding: '0.85rem', borderRadius: '14px', border: '1px dashed #38bdf8', marginBottom: '1.25rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: '800', color: '#0284c7', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
                {isEn ? 'Selected for Advice:' : 'নির্বাচিত টেস্টসমূহ:'}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {selectedTests.map((tName, i) => (
                  <span key={i} style={{ background: '#0284c7', color: '#ffffff', fontSize: '0.78rem', fontWeight: '700', padding: '0.25rem 0.65rem', borderRadius: '999px', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span>{tName}</span>
                    <button onClick={(e) => { e.stopPropagation(); handleToggleTest(tName); }} style={{ background: 'none', border: 'none', color: '#ffffff', cursor: 'pointer', padding: 0, fontWeight: '900' }}>×</button>
                  </span>
                ))}
              </div>
            </div>
          )}

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
              {isEn ? 'Instructions / Preparation for Patient (e.g. Fasting 8-12 hrs, Morning sample):' : 'রোগীর জন্য টেস্ট প্রস্তুতি ও নির্দেশনা (যেমন: ৮-১২ ঘণ্টা ফাস্টিং, সকালের নমুনা):'}
            </label>
            <input 
              type="text" 
              value={instructions} 
              onChange={(e) => setInstructions(e.target.value)} 
              placeholder={isEn ? "e.g. 8-12 hours fasting required before sample collection" : "যেমন: ১২ ঘণ্টা খালি পেটে নমুনা প্রদান করতে হবে..."}
              style={{ width: '100%', padding: '0.75rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', marginBottom: '1.25rem', outline: 'none' }} 
            />

            <button
              onClick={handleAdviceSubmit}
              disabled={selectedTests.length === 0}
              style={{
                background: selectedTests.length > 0 ? 'linear-gradient(135deg, #0284c7, #0369a1)' : '#cbd5e1',
                color: '#ffffff',
                border: 'none',
                borderRadius: '14px',
                padding: '0.85rem 1.75rem',
                fontSize: '0.92rem',
                fontWeight: '800',
                cursor: selectedTests.length > 0 ? 'pointer' : 'not-allowed',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: selectedTests.length > 0 ? '0 4px 15px rgba(2, 132, 199, 0.35)' : 'none'
              }}
            >
              <Send size={16} />
              <span>{isEn ? 'Save Test Advice to Patient Record' : 'রোগীর ফাইলে টেস্ট পরামর্শ সেভ করুন (Save Advice)'}</span>
            </button>
          </div>
        </div>

        {/* Existing Active Test Advices for this Patient */}
        <div 
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '1.75rem',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 15px rgba(0,0,0,0.02)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
              {isEn ? 'Patient Test Advices' : 'রোগীর টেস্ট পরামর্শ রেকর্ডস'} ({patientAdvices.length})
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {patientAdvices.length === 0 ? (
              <div style={{ padding: '2rem 1rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.85rem', background: '#f8fafc', borderRadius: '16px', border: '1px dashed #cbd5e1' }}>
                <FlaskConical size={28} color="#94a3b8" style={{ margin: '0 auto 0.5rem auto' }} />
                <div>{isEn ? 'No test advices found for this patient.' : 'এই রোগীর জন্য কোনো পূর্ববর্তী টেস্ট পরামর্শ নেই।'}</div>
              </div>
            ) : (
              patientAdvices.map((adv) => (
                <div
                  key={adv.id}
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '14px',
                    padding: '0.85rem 1rem'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.35rem' }}>
                    <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#1e1b4b' }}>{adv.testName}</div>
                    {getStatusBadge(adv.status)}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#64748b' }}>
                    {isEn ? 'Advised by:' : 'পরামর্শক:'} <strong style={{ color: '#334155' }}>{adv.advisingDoctorName}</strong> • {adv.adviceDate}
                  </div>
                  {adv.assignedCenterName && (
                    <div style={{ fontSize: '0.74rem', color: '#0369a1', marginTop: '0.2rem', fontWeight: '600' }}>
                      🏥 {isEn ? 'Selected Center:' : 'নির্বাচিত ল্যাব:'} {adv.assignedCenterName}
                    </div>
                  )}
                  {adv.instructions && (
                    <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '0.2rem', fontStyle: 'italic' }}>
                      "{adv.instructions}"
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 840px) {
          .test-order-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

