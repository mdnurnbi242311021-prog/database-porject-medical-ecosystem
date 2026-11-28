import React, { useState } from 'react';
import { 
  Flame, 
  AlertTriangle, 
  Activity, 
  Bot, 
  UserPlus, 
  Droplet, 
  Stethoscope, 
  BedDouble, 
  FlaskConical, 
  CheckCircle2, 
  Phone, 
  Heart, 
  Sparkles,
  ShieldAlert
} from 'lucide-react';

export default function EmergencyWorkspace({
  emergencyPatients = [],
  onTriagePatient,
  onAdmitPatient,
  onRequestBlood,
  onRequestLab,
  onOpenAI
}) {
  const [selectedPatient, setSelectedPatient] = useState(emergencyPatients[0] || null);
  const [filterPriority, setFilterPriority] = useState('ALL');

  // AI Triage Assistant State
  const [showTriageForm, setShowTriageForm] = useState(false);
  const [triageName, setTriageName] = useState('');
  const [triageAge, setTriageAge] = useState('');
  const [triageGender, setTriageGender] = useState('Male');
  const [triageBp, setTriageBp] = useState('150/95');
  const [triageHr, setTriageHr] = useState('110');
  const [triageSpo2, setTriageSpo2] = useState('92');
  const [triageTemp, setTriageTemp] = useState('98.6');
  const [triageSymptoms, setTriageSymptoms] = useState('');
  const [triageConsciousness, setTriageConsciousness] = useState('Alert');
  const [aiSuggestion, setAiSuggestion] = useState(null);

  const filteredPatients = emergencyPatients.filter(p => {
    if (filterPriority === 'ALL') return true;
    return p.priority === filterPriority;
  });

  const handleRunAITriage = (e) => {
    e.preventDefault();
    const spo2Num = parseFloat(triageSpo2) || 98;
    const hrNum = parseFloat(triageHr) || 75;
    const sympLower = triageSymptoms.toLowerCase();

    let suggested = 'GREEN';
    let reasoning = 'ভাইটালস স্থিতিশীল ও লক্ষণ মৃদু। রুটিন পর্যবেক্ষণে রাখা যেতে পারে।';

    if (spo2Num < 92 || hrNum > 115 || sympLower.includes('বুকে ব্যথা') || sympLower.includes('chest pain') || sympLower.includes('অজ্ঞান') || sympLower.includes('unconscious')) {
      suggested = 'RED';
      reasoning = '🚨 SpO2 < 92% বা তীব্র কার্ডিও-রেসপিরেটরি লক্ষণ শনাক্ত। তাৎক্ষণিক আইসিইউ/ট্রমা বে এবং সেন্ট্রাল O2 প্রয়োজন।';
    } else if (spo2Num < 95 || hrNum > 100 || parseFloat(triageTemp) > 102 || sympLower.includes('জ্বর') || sympLower.includes('তলপেট')) {
      suggested = 'YELLOW';
      reasoning = '⚠️ জরুরি মূল্যায়ন প্রয়োজন। ১৫ মিনিটের মধ্যে চিকিৎসক দ্বারা মূল্যায়ন সম্পন্ন করুন।';
    }

    setAiSuggestion({ priority: suggested, reasoning });
  };

  const handleConfirmTriage = () => {
    if (!aiSuggestion || !triageName.trim()) return;

    onTriagePatient({
      patientName: triageName,
      age: parseInt(triageAge) || 30,
      gender: triageGender,
      healthcareId: `ME-BD-${Math.floor(10000000 + Math.random() * 90000000)}`,
      symptoms: triageSymptoms || 'জরুরি লক্ষণ',
      vitals: { bp: triageBp, hr: `${triageHr} bpm`, spo2: `${triageSpo2}%`, temp: `${triageTemp}°F` },
      consciousness: triageConsciousness,
      assignedDoctor: 'অন-ডিউটি ইমার্জেন্সি মেডিকেল অফিসার (EMO)',
      triageBed: `EMG-0${Math.floor(1 + Math.random() * 5)}`
    }, aiSuggestion.priority);

    setShowTriageForm(false);
    setTriageName('');
    setTriageSymptoms('');
    setAiSuggestion(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* 1. Emergency Header & Priority Summary */}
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ background: '#fee2e2', color: '#dc2626', border: '1px solid #fecaca', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Flame size={13} />
              <span>24/7 TRAUMA & EMERGENCY DEPARTMENT</span>
            </span>
          </div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.35rem 0 0' }}>
            ইমার্জেন্সি ট্রায়াজ ও রেড অ্যালার্ট অ্যাকশন প্যানেল
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            জরুরি রোগীদের আন্তর্জাতিক ট্রায়াজ স্কেলে (RED 🔴, YELLOW 🟠, GREEN 🟢) রিয়েল-টাইম মূল্যায়ন ও দ্রুত চিকিৎসা।
          </p>
        </div>

        <button
          onClick={() => setShowTriageForm(!showTriageForm)}
          style={{
            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            color: '#ffffff',
            border: 'none',
            borderRadius: '12px',
            padding: '0.65rem 1.25rem',
            fontSize: '0.85rem',
            fontWeight: '800',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            boxShadow: '0 4px 14px rgba(239, 68, 68, 0.3)'
          }}
        >
          <Bot size={16} />
          <span>+ নতুন জরুরি ট্রায়াজ (AI Assistant)</span>
        </button>
      </div>

      {/* 2. AI Emergency Triage Assistant Form Modal/Card */}
      {showTriageForm && (
        <div 
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            padding: '1.75rem',
            border: '2px solid #ef4444',
            boxShadow: '0 8px 24px rgba(239, 68, 68, 0.12)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Bot size={20} color="#dc2626" />
            <h3 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              AI Emergency Triage Assistant (ক্লিনিক্যাল ট্রায়াজ টুল)
            </h3>
          </div>

          <form onSubmit={handleRunAITriage} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>রোগীর নাম</label>
                <input type="text" placeholder="যেমন: রহিম চৌধুরী" value={triageName} onChange={(e) => setTriageName(e.target.value)} required style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>বয়স ও লিঙ্গ</label>
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  <input type="number" placeholder="বয়স" value={triageAge} onChange={(e) => setTriageAge(e.target.value)} required style={{ width: '80px', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
                  <select value={triageGender} onChange={(e) => setTriageGender(e.target.value)} style={{ flex: 1, padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}>
                    <option value="Male">পুরুষ (Male)</option>
                    <option value="Female">মহিলা (Female)</option>
                  </select>
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>রক্তচাপ (BP mmHg)</label>
                <input type="text" value={triageBp} onChange={(e) => setTriageBp(e.target.value)} required style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>হার্ট রেট (HR bpm)</label>
                <input type="number" value={triageHr} onChange={(e) => setTriageHr(e.target.value)} required style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>অক্সিজেন স্যাচুরেশন (SpO2 %)</label>
                <input type="number" value={triageSpo2} onChange={(e) => setTriageSpo2(e.target.value)} required style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>শরীরের তাপমাত্রা (°F)</label>
                <input type="text" value={triageTemp} onChange={(e) => setTriageTemp(e.target.value)} required style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>প্রধান উপসর্গ ও লক্ষণ (Symptoms & Complaints)</label>
              <input type="text" placeholder="যেমন: তীব্র বুকে ব্যথা, শ্বাসকষ্ট ও অতিরিক্ত ঘাম..." value={triageSymptoms} onChange={(e) => setTriageSymptoms(e.target.value)} required style={{ width: '100%', padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                * AI-assisted triage. Final assessment must be performed by qualified clinical staff.
              </div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button type="button" onClick={() => setShowTriageForm(false)} style={{ padding: '0.55rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: '700', cursor: 'pointer' }}>
                  বাতিল
                </button>
                <button type="submit" style={{ padding: '0.55rem 1.25rem', borderRadius: '8px', border: 'none', background: '#dc2626', color: '#ffffff', fontWeight: '800', cursor: 'pointer' }}>
                  AI তীব্রতা বিশ্লেষণ করুন
                </button>
              </div>
            </div>
          </form>

          {/* AI Result Card */}
          {aiSuggestion && (
            <div 
              style={{
                marginTop: '1.25rem',
                padding: '1.25rem',
                borderRadius: '14px',
                background: aiSuggestion.priority === 'RED' ? '#fef2f2' : aiSuggestion.priority === 'YELLOW' ? '#fffbeb' : '#f0fdf4',
                border: `2px solid ${aiSuggestion.priority === 'RED' ? '#ef4444' : aiSuggestion.priority === 'YELLOW' ? '#f59e0b' : '#10b981'}`
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span 
                    style={{
                      background: aiSuggestion.priority === 'RED' ? '#dc2626' : aiSuggestion.priority === 'YELLOW' ? '#d97706' : '#16a34a',
                      color: '#ffffff',
                      padding: '0.3rem 0.8rem',
                      borderRadius: '8px',
                      fontSize: '0.85rem',
                      fontWeight: '900'
                    }}
                  >
                    {aiSuggestion.priority === 'RED' ? '🔴 RED — IMMEDIATE ATTENTION' : aiSuggestion.priority === 'YELLOW' ? '🟠 YELLOW — URGENT' : '🟢 GREEN — NON-URGENT'}
                  </span>
                  <span style={{ fontSize: '0.82rem', fontWeight: '800', color: '#1e1b4b' }}>
                    {aiSuggestion.reasoning}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleConfirmTriage}
                  style={{
                    background: '#1e1b4b',
                    color: '#ffffff',
                    padding: '0.55rem 1.25rem',
                    borderRadius: '8px',
                    border: 'none',
                    fontWeight: '800',
                    fontSize: '0.82rem',
                    cursor: 'pointer'
                  }}
                >
                  ট্রায়াজ নিশ্চিত ও কিউতে যুক্ত করুন →
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. Emergency Grid: Left Queue + Right Patient Action Workspace */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.35fr', gap: '1.5rem' }}>
        
        {/* Left: Emergency Patients Queue */}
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              জরুরি ট্রায়াজ তালিকা ({filteredPatients.length} জন)
            </h3>

            <div style={{ display: 'flex', gap: '0.25rem' }}>
              {['ALL', 'RED', 'YELLOW', 'GREEN'].map(p => (
                <button
                  key={p}
                  onClick={() => setFilterPriority(p)}
                  style={{
                    padding: '0.25rem 0.6rem',
                    borderRadius: '6px',
                    border: filterPriority === p ? '1px solid #dc2626' : '1px solid #e2e8f0',
                    background: filterPriority === p ? '#fee2e2' : '#ffffff',
                    color: filterPriority === p ? '#dc2626' : '#475569',
                    fontSize: '0.72rem',
                    fontWeight: '800',
                    cursor: 'pointer'
                  }}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '550px', overflowY: 'auto' }}>
            {filteredPatients.map(patient => {
              const isSelected = selectedPatient?.id === patient.id;
              const isRed = patient.priority === 'RED';
              const isYellow = patient.priority === 'YELLOW';

              return (
                <div
                  key={patient.id}
                  onClick={() => setSelectedPatient(patient)}
                  style={{
                    padding: '1rem',
                    borderRadius: '14px',
                    border: isSelected ? '2px solid #dc2626' : '1px solid #e2e8f0',
                    background: isSelected ? '#fff1f2' : '#f8fafc',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease-in-out'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <span 
                          style={{
                            background: isRed ? '#dc2626' : isYellow ? '#d97706' : '#16a34a',
                            color: '#ffffff',
                            padding: '0.15rem 0.45rem',
                            borderRadius: '4px',
                            fontSize: '0.65rem',
                            fontWeight: '900'
                          }}
                        >
                          {patient.priority}
                        </span>
                        <h4 style={{ fontSize: '0.95rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                          {patient.patientName}
                        </h4>
                      </div>
                      <div style={{ fontSize: '0.74rem', color: '#475569', marginTop: '0.25rem' }}>
                        লক্ষণ: {patient.symptoms}
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '0.74rem', fontWeight: '800', color: '#dc2626' }}>
                        {patient.triageBed}
                      </span>
                      <div style={{ fontSize: '0.68rem', color: '#64748b' }}>
                        {patient.reportedTime}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.6rem', fontSize: '0.72rem', color: '#64748b', borderTop: '1px solid #f1f5f9', paddingTop: '0.45rem' }}>
                    <span>BP: <strong>{patient.vitals?.bp}</strong></span>
                    <span>HR: <strong>{patient.vitals?.hr}</strong></span>
                    <span>SpO2: <strong style={{ color: isRed ? '#dc2626' : '#059669' }}>{patient.vitals?.spo2}</strong></span>
                    <span>রক্ত: <strong>{patient.bloodGroup}</strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: High-Priority Emergency Action Panel */}
        {selectedPatient ? (
          <div 
            style={{
              background: '#ffffff',
              borderRadius: '18px',
              padding: '1.5rem',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.25rem'
            }}
          >
            <div>
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span 
                      style={{
                        background: selectedPatient.priority === 'RED' ? '#dc2626' : '#d97706',
                        color: '#ffffff',
                        padding: '0.2rem 0.6rem',
                        borderRadius: '6px',
                        fontSize: '0.74rem',
                        fontWeight: '900'
                      }}
                    >
                      {selectedPatient.priority} PRIORITY
                    </span>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                      {selectedPatient.patientName}
                    </h3>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.2rem' }}>
                    Healthcare ID: <strong style={{ color: '#7928ca' }}>{selectedPatient.healthcareId}</strong> • বয়স: {selectedPatient.age} • লিঙ্গ: {selectedPatient.gender}
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: '800', color: '#dc2626' }}>
                    বরাদ্দ বেড: {selectedPatient.triageBed}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: '700' }}>
                    ● ট্রায়াজ স্ট্যাটাস: {selectedPatient.status}
                  </div>
                </div>
              </div>

              {/* Vitals Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.6rem', margin: '1rem 0' }}>
                <div style={{ background: '#f8fafc', padding: '0.65rem', borderRadius: '10px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '0.68rem', color: '#64748b' }}>রক্তচাপ (BP)</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '900', color: '#1e1b4b' }}>{selectedPatient.vitals?.bp}</div>
                </div>
                <div style={{ background: '#f8fafc', padding: '0.65rem', borderRadius: '10px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '0.68rem', color: '#64748b' }}>হার্ট রেট</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '900', color: '#dc2626' }}>{selectedPatient.vitals?.hr}</div>
                </div>
                <div style={{ background: '#f8fafc', padding: '0.65rem', borderRadius: '10px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '0.68rem', color: '#64748b' }}>SpO2</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '900', color: selectedPatient.priority === 'RED' ? '#dc2626' : '#059669' }}>{selectedPatient.vitals?.spo2}</div>
                </div>
                <div style={{ background: '#f8fafc', padding: '0.65rem', borderRadius: '10px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '0.68rem', color: '#64748b' }}>তাপমাত্রা</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '900', color: '#1e1b4b' }}>{selectedPatient.vitals?.temp}</div>
                </div>
              </div>

              {/* Symptoms & Conditions */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8rem', background: '#f8fafc', padding: '0.85rem', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
                <div><strong>লক্ষণ ও অবস্থা:</strong> {selectedPatient.symptoms}</div>
                <div><strong>চেতনতার স্তর:</strong> {selectedPatient.consciousness}</div>
                <div><strong>নিযুক্ত চিকিৎসক:</strong> {selectedPatient.assignedDoctor}</div>
                <div><strong>রক্তের গ্রুপ:</strong> <strong style={{ color: '#dc2626' }}>{selectedPatient.bloodGroup}</strong></div>
              </div>
            </div>

            {/* Emergency Action Buttons */}
            <div>
              <div style={{ fontSize: '0.76rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                তাৎক্ষণিক জরুরি অ্যাকশনসমূহ (Emergency Actions):
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
                <button
                  onClick={() => onAdmitPatient({
                    patientName: selectedPatient.patientName,
                    healthcareId: selectedPatient.healthcareId,
                    ward: 'Intensive Care Unit (ICU)',
                    bed: 'ICU-04',
                    doctor: selectedPatient.assignedDoctor,
                    diagnosis: selectedPatient.symptoms,
                    vitals: selectedPatient.vitals
                  })}
                  className="btn-primary-gradient"
                  style={{ padding: '0.7rem', fontSize: '0.82rem', fontWeight: '800', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}
                >
                  <BedDouble size={16} />
                  <span>আইসিইউ/ওয়ার্ডে ভর্তি করুন</span>
                </button>

                <button
                  onClick={() => onRequestBlood({
                    patientName: selectedPatient.patientName,
                    healthcareId: selectedPatient.healthcareId,
                    bloodGroup: selectedPatient.bloodGroup,
                    unitsNeeded: 2,
                    department: 'Emergency & Trauma'
                  })}
                  style={{
                    background: '#fee2e2',
                    border: '1px solid #fecaca',
                    color: '#dc2626',
                    borderRadius: '12px',
                    padding: '0.7rem',
                    fontSize: '0.82rem',
                    fontWeight: '800',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem'
                  }}
                >
                  <Droplet size={16} />
                  <span>জরুরি রক্ত রিকোয়েস্ট (STAT)</span>
                </button>

                <button
                  onClick={() => onRequestLab({
                    name: 'STAT Troponin-I, ECG & CBC',
                    patientName: selectedPatient.patientName
                  })}
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #cbd5e1',
                    borderRadius: '12px',
                    padding: '0.7rem',
                    fontSize: '0.82rem',
                    fontWeight: '800',
                    color: '#334155',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem'
                  }}
                >
                  <FlaskConical size={16} />
                  <span>জরুরি ল্যাব টেস্ট অর্ডার</span>
                </button>

                <button
                  onClick={onOpenAI}
                  style={{
                    background: '#f3e8ff',
                    border: '1px solid #d8b4fe',
                    color: '#7928ca',
                    borderRadius: '12px',
                    padding: '0.7rem',
                    fontSize: '0.82rem',
                    fontWeight: '800',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem'
                  }}
                >
                  <Bot size={16} />
                  <span>AI ট্রায়াজ কনসাল্টেশন</span>
                </button>
              </div>
            </div>

          </div>
        ) : (
          <div style={{ background: '#ffffff', borderRadius: '18px', padding: '3rem', textAlign: 'center', border: '1px solid #e2e8f0', color: '#64748b' }}>
            তালিকা থেকে একজন রোগী নির্বাচন করুন।
          </div>
        )}

      </div>

    </div>
  );
}
