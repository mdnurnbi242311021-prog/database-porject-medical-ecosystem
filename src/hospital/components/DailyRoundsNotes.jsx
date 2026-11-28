import React, { useState } from 'react';
import { 
  ClipboardList, 
  Stethoscope, 
  CheckCircle2, 
  Save, 
  ShieldCheck, 
  Clock, 
  User, 
  Lock, 
  Plus 
} from 'lucide-react';

export default function DailyRoundsNotes({ admissions = [], doctor }) {
  const [selectedAdmissionId, setSelectedAdmissionId] = useState(admissions[0]?.id || 'ADM-8901');
  const [subjective, setSubjective] = useState('রোগী আজ সকালে স্বাভাবিক বোধ করছেন। বুকের ধড়ফড় কমেছে। পর্যাপ্ত বিশ্রাম নিচ্ছেন।');
  const [objective, setObjective] = useState('BP: 120/80 mmHg, HR: 72 bpm, SpO2: 98% (Room Air), Lungs: Clear, Heart Sounds: Normal S1 S2.');
  const [assessment, setAssessment] = useState('Mild Sinus Tachycardia — Improving under Propranolol therapy.');
  const [plan, setPlan] = useState('Continue Tab. Indever 10mg BD. Monitor 12-lead ECG evening. Plan for discharge tomorrow morning if stable.');
  const [notesHistory, setNotesHistory] = useState([
    {
      id: 'rn-1',
      date: 'আজকের রাউন্ডস',
      doctor: doctor?.name || 'অন-ডিউটি কনসালট্যান্ট',
      assessment: 'রোগীর অবস্থা স্থিতিশীল রয়েছে। ভাইটালস পর্যবেক্ষণাধীন।',
      plan: 'নিয়মিত পর্যবেক্ষণ ও চিকিৎসকের পরামর্শমতো ঔষধ চলবে।',
      isSigned: true
    }
  ]);
  const [isSaved, setIsSaved] = useState(false);

  const selectedAdm = admissions.find(a => a.id === selectedAdmissionId) || admissions[0];

  const handleSaveRoundNote = (e) => {
    e.preventDefault();
    const newNote = {
      id: `rn-${Date.now()}`,
      date: 'আজ, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      doctor: doctor?.name || 'অন-ডিউটি কনসালট্যান্ট',
      assessment: `${subjective} | Assessment: ${assessment}`,
      plan,
      isSigned: true
    };
    setNotesHistory(prev => [newNote, ...prev]);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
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
          <span className="demo-tag" style={{ background: '#f3e8ff', color: '#7928ca', borderColor: '#d8b4fe' }}>
            ক্লিনিক্যাল ইএমআর ও রাউন্ড
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            ডাক্তার ডেলি রাউন্ড নোটস (SOAP Clinical Notes)
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            ইন-পেশেন্ট রোগীর দৈনিক পর্যবেক্ষণ, শারীরিক পরীক্ষা, মূল্যায়ন ও চিকিৎসা পরিকল্পনা সংরক্ষণ।
          </p>
        </div>

        {/* Patient Switcher */}
        <select
          value={selectedAdmissionId}
          onChange={(e) => setSelectedAdmissionId(e.target.value)}
          style={{
            padding: '0.55rem 1rem',
            borderRadius: '10px',
            border: '1px solid #cbd5e1',
            background: '#f8fafc',
            fontWeight: '800',
            fontSize: '0.82rem',
            color: '#1e1b4b'
          }}
        >
          {admissions.map(a => (
            <option key={a.id} value={a.id}>
              {a.patientName} ({a.bed} - {a.healthcareId})
            </option>
          ))}
        </select>
      </div>

      {/* 2. Patient Mini Card */}
      {selectedAdm && (
        <div style={{ background: '#f8fafc', padding: '1rem 1.25rem', borderRadius: '14px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <span style={{ fontSize: '1rem', fontWeight: '900', color: '#1e1b4b' }}>{selectedAdm.patientName}</span>
            <span style={{ fontSize: '0.75rem', color: '#7928ca', fontWeight: '800', marginLeft: '0.4rem' }}>({selectedAdm.healthcareId})</span>
            <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.15rem' }}>
              ডায়াগনোসিস: {selectedAdm.diagnosis} • ভর্তি: {selectedAdm.admissionDate}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '0.25rem 0.65rem', borderRadius: '999px', fontSize: '0.74rem', fontWeight: '800' }}>
              বেড: {selectedAdm.bed}
            </span>
            <span style={{ background: '#ecfdf5', color: '#059669', padding: '0.25rem 0.65rem', borderRadius: '999px', fontSize: '0.74rem', fontWeight: '800' }}>
              {selectedAdm.ward}
            </span>
          </div>
        </div>
      )}

      {/* 3. SOAP Notes Form & History */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: '1.5rem' }}>
        
        {/* SOAP Form */}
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
            <Stethoscope size={18} color="#7928ca" />
            <h3 style={{ fontSize: '1.05rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              নতুন রাউন্ড নোট লিপিবদ্ধ করুন
            </h3>
          </div>

          <form onSubmit={handleSaveRoundNote} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>
                S — Subjective (রোগীর লক্ষণ ও অভিযোগ)
              </label>
              <textarea rows="2" value={subjective} onChange={(e) => setSubjective(e.target.value)} required style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>
                O — Objective (শারীরিক পরীক্ষা ও ভাইটালস ফাইন্ডিং)
              </label>
              <textarea rows="2" value={objective} onChange={(e) => setObjective(e.target.value)} required style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>
                A — Assessment (ক্লিনিক্যাল মূল্যায়ন ও অগ্রগতি)
              </label>
              <textarea rows="2" value={assessment} onChange={(e) => setAssessment(e.target.value)} required style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>
                P — Plan (চিকিৎসা পরিকল্পনা ও ডিসচার্জ রূপরেখা)
              </label>
              <textarea rows="2" value={plan} onChange={(e) => setPlan(e.target.value)} required style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem', borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem' }}>
              <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: '700' }}>
                {isSaved ? '✓ নোট সফলভাবে সংরক্ষিত ও সাইন হয়েছে!' : 'ডিজিটাল বিএমডিসি সাইন সহ সংরক্ষিত হবে'}
              </div>

              <button
                type="submit"
                className="btn-primary-gradient"
                style={{ padding: '0.6rem 1.4rem', fontSize: '0.82rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <Save size={15} />
                <span>রাউন্ড নোট সাইন ও সংরক্ষণ করুন</span>
              </button>
            </div>
          </form>
        </div>

        {/* Notes History */}
        <div 
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            padding: '1.5rem',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Clock size={16} color="#0284c7" />
            <h3 style={{ fontSize: '1rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              পূর্ববর্তী রাউন্ড নোটস ইতিহাস
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', maxHeight: '460px', overflowY: 'auto' }}>
            {notesHistory.map(note => (
              <div 
                key={note.id}
                style={{
                  background: '#f8fafc',
                  border: '1px solid #f1f5f9',
                  borderRadius: '12px',
                  padding: '1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.35rem',
                  fontSize: '0.78rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: '800', color: '#7928ca' }}>{note.date}</span>
                  <span style={{ background: '#ecfdf5', color: '#059669', padding: '0.15rem 0.45rem', borderRadius: '4px', fontSize: '0.65rem', fontWeight: '800' }}>
                    SIGNED ✓
                  </span>
                </div>
                <div style={{ color: '#1e1b4b', fontWeight: '700' }}>চিকিৎসক: {note.doctor}</div>
                <div style={{ color: '#475569' }}><strong>মূল্যায়ন:</strong> {note.assessment}</div>
                <div style={{ color: '#0284c7' }}><strong>পরিকল্পনা:</strong> {note.plan}</div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
