import React, { useState } from 'react';
import { 
  FlaskConical, 
  Plus, 
  CheckCircle2, 
  Clock, 
  Activity, 
  FileText, 
  Search, 
  User, 
  ShieldCheck 
} from 'lucide-react';

export default function HospitalDiagnostics({ 
  testRequests = [], 
  onOrderTest,
  admissions = [],
  patient
}) {
  const [selectedPatientName, setSelectedPatientName] = useState(patient?.name || (admissions[0]?.patientName) || 'রোগী');
  const [testName, setTestName] = useState('Complete Blood Count (CBC)');
  const [priority, setPriority] = useState('Routine');
  const [instructions, setInstructions] = useState('');
  const [isOrdered, setIsOrdered] = useState(false);

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    if (onOrderTest) {
      onOrderTest({
        name: testName,
        instructions: `${priority} • ${instructions || 'ইন-পেশেন্ট কেয়ার'}`,
        center: 'মেডিকেল ইকোসিস্টেম সেন্ট্রাল ল্যাব'
      });
    }
    setIsOrdered(true);
    setTimeout(() => setIsOrdered(false), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* 1. Header */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '1.5rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div>
          <span className="demo-tag" style={{ background: '#ecfeff', color: '#0891b2', borderColor: '#a5f3fc' }}>
            ল্যাবরেটরি ও ইমেজিং সিঙ্ক
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            হাসপাতাল ডায়াগনস্টিক ইন্টিগ্রেশন ও রিকুইজিশন
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            ইন-পেশেন্ট ও আইসিইউ রোগীদের প্রয়োজনীয় ল্যাব টেস্ট ও ডিজিটাল রিপোর্ট ট্র্যাকিং।
          </p>
        </div>
      </div>

      {/* 2. Form & Requisition Workspace */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.35fr', gap: '1.5rem' }}>
        
        {/* Order Form */}
        <div 
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            padding: '1.5rem',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1rem' }}>
            <FlaskConical size={18} color="#0891b2" />
            <h3 style={{ fontSize: '1.05rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              নতুন ল্যাব টেস্ট রিকুইজিশন তৈরি করুন
            </h3>
          </div>

          <form onSubmit={handleOrderSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>ভর্তি রোগী নির্বাচন করুন</label>
              <select value={selectedPatientName} onChange={(e) => setSelectedPatientName(e.target.value)} style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}>
                {admissions && admissions.length > 0 ? (
                  admissions.map(adm => (
                    <option key={adm.id} value={adm.patientName}>
                      {adm.patientName} ({adm.bed} • {adm.healthcareId})
                    </option>
                  ))
                ) : (
                  <option value={patient?.name || 'রোগী'}>
                    {patient?.name || 'রোগী'} ({patient?.healthcareId || 'ME-BD-XXXXXX'})
                  </option>
                )}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>ডায়াগনস্টিক টেস্টের নাম</label>
              <select value={testName} onChange={(e) => setTestName(e.target.value)} style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}>
                <option value="Complete Blood Count (CBC) with ESR">Complete Blood Count (CBC) with ESR</option>
                <option value="Serum Creatinine & Electrolytes">Serum Creatinine & Electrolytes</option>
                <option value="12-Lead Resting ECG">12-Lead Resting ECG</option>
                <option value="Cardiac Enzymes (Troponin-I STAT)">Cardiac Enzymes (Troponin-I STAT)</option>
                <option value="Chest X-Ray (PA View)">Chest X-Ray (PA View)</option>
                <option value="Ultrasonography of Whole Abdomen">Ultrasonography of Whole Abdomen</option>
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>অগ্রাধিকার স্তর (Priority)</label>
                <select value={priority} onChange={(e) => setPriority(e.target.value)} style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}>
                  <option value="Routine">Routine (সাধারণ)</option>
                  <option value="Urgent">Urgent (জরুরি)</option>
                  <option value="STAT">STAT Emergency (তাৎক্ষণিক)</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>বিশেষ নির্দেশনা</label>
                <input type="text" value={instructions} onChange={(e) => setInstructions(e.target.value)} style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem', borderTop: '1px solid #f1f5f9', paddingTop: '0.85rem' }}>
              {isOrdered && (
                <span style={{ color: '#059669', fontSize: '0.78rem', fontWeight: '800' }}>
                  ✓ ল্যাব রিকুইজিশন সফল!
                </span>
              )}

              <button type="submit" className="btn-primary-gradient" style={{ padding: '0.65rem 1.4rem', fontWeight: '800' }}>
                টেস্ট অর্ডার কনফার্ম করুন
              </button>
            </div>
          </form>
        </div>

        {/* Requests Table */}
        <div 
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            padding: '1.5rem',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)'
          }}
        >
          <h3 style={{ fontSize: '1.05rem', fontWeight: '900', color: '#1e1b4b', margin: '0 0 1rem 0' }}>
            অনুরোধকৃত ডায়াগনস্টিক পরীক্ষার অগ্রগতি (Active Lab Requests)
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '420px', overflowY: 'auto' }}>
            {testRequests.map((tr) => (
              <div 
                key={tr.id}
                style={{
                  background: '#f8fafc',
                  border: '1px solid #f1f5f9',
                  borderRadius: '12px',
                  padding: '1rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ fontWeight: '800', color: '#1e1b4b', fontSize: '0.88rem' }}>
                    {tr.name}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.15rem' }}>
                    পরামর্শক: {tr.doctor} • ল্যাব: {tr.center}
                  </div>
                </div>

                <span 
                  style={{
                    background: tr.status === 'COMPLETED' ? '#ecfdf5' : '#fffbeb',
                    color: tr.status === 'COMPLETED' ? '#059669' : '#d97706',
                    border: `1px solid ${tr.status === 'COMPLETED' ? '#a7f3d0' : '#fde68a'}`,
                    padding: '0.2rem 0.6rem',
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    fontWeight: '800'
                  }}
                >
                  {tr.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
