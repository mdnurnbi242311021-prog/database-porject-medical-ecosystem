import React, { useState } from 'react';
import { 
  Activity, 
  Heart, 
  Thermometer, 
  Save, 
  CheckCircle2, 
  Clock, 
  User, 
  Droplet, 
  AlertTriangle 
} from 'lucide-react';

export default function NursingWorkspace({ admissions = [], onRecordVitals }) {
  const [selectedAdmId, setSelectedAdmId] = useState(admissions[0]?.id || 'ADM-8901');
  const [bp, setBp] = useState('120/80');
  const [pulse, setPulse] = useState('72');
  const [temp, setTemp] = useState('98.6');
  const [spo2, setSpo2] = useState('98');
  const [rr, setRr] = useState('18');
  const [glucose, setGlucose] = useState('5.6');
  const [painScore, setPainScore] = useState('2');
  const [intake, setIntake] = useState('500');
  const [output, setOutput] = useState('450');
  const [nurseName, setNurseName] = useState('সিনিয়র নার্স নাসরিন আক্তার');
  const [isSaved, setIsSaved] = useState(false);

  const selectedAdm = admissions.find(a => a.id === selectedAdmId) || admissions[0];

  const handleSaveVitals = (e) => {
    e.preventDefault();
    if (onRecordVitals) {
      onRecordVitals(selectedAdmId, { bp, hr: `${pulse} bpm`, spo2: `${spo2}%`, temp: `${temp}°F` }, nurseName);
    }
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
          <span className="demo-tag" style={{ background: '#ecfdf5', color: '#059669', borderColor: '#a7f3d0' }}>
            নার্সিং স্টেশন ও ভাইটালস
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            নার্সিং ভাইটাল চার্ট ও ফ্লুইড ব্যালান্স মনিটরিং
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            রক্তচাপ, পালস, অক্সিজেন স্যাচুরেশন, তাপমাত্রা, ব্যাথা স্কোর ও ফ্লুইড ইনপুট-আউটপুট এন্ট্রি।
          </p>
        </div>

        {/* Patient Picker */}
        <select
          value={selectedAdmId}
          onChange={(e) => setSelectedAdmId(e.target.value)}
          style={{ padding: '0.55rem 1rem', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: '800', fontSize: '0.82rem', color: '#1e1b4b' }}
        >
          {admissions.map(a => (
            <option key={a.id} value={a.id}>
              {a.patientName} (বেড: {a.bed})
            </option>
          ))}
        </select>
      </div>

      {/* 2. Vitals Input Form */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '1.75rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <Activity size={20} color="#059669" />
          <h3 style={{ fontSize: '1.1rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
            রোগী: {selectedAdm?.patientName} (বেড: {selectedAdm?.bed}) — ভাইটালস চার্ট এন্ট্রি
          </h3>
        </div>

        <form onSubmit={handleSaveVitals} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>রক্তচাপ (BP mmHg)</label>
              <input type="text" value={bp} onChange={(e) => setBp(e.target.value)} required style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>পালস / হার্ট রেট (bpm)</label>
              <input type="number" value={pulse} onChange={(e) => setPulse(e.target.value)} required style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>তাপমাত্রা (°F)</label>
              <input type="text" value={temp} onChange={(e) => setTemp(e.target.value)} required style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>অক্সিজেন SpO2 (%)</label>
              <input type="number" value={spo2} onChange={(e) => setSpo2(e.target.value)} required style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>শ্বাসের গতি (RR /min)</label>
              <input type="number" value={rr} onChange={(e) => setRr(e.target.value)} required style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>ব্লাড গ্লুকোজ (mmol/L)</label>
              <input type="text" value={glucose} onChange={(e) => setGlucose(e.target.value)} required style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>ব্যাথা স্কোর (Pain 0-10)</label>
              <select value={painScore} onChange={(e) => setPainScore(e.target.value)} style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}>
                <option value="0">0 - No Pain</option>
                <option value="2">2 - Mild Pain</option>
                <option value="4">4 - Moderate Pain</option>
                <option value="6">6 - Severe Pain</option>
                <option value="8">8 - Very Severe</option>
                <option value="10">10 - Worst Possible</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>ফ্লুইড ইনটেক (ml)</label>
              <input type="number" value={intake} onChange={(e) => setIntake(e.target.value)} required style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>ইউরিন আউটপুট (ml)</label>
              <input type="number" value={output} onChange={(e) => setOutput(e.target.value)} required style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '1rem' }}>
            <div style={{ fontSize: '0.78rem', color: '#475569' }}>
              দায়িত্বরত নার্স: <strong>{nurseName}</strong> • সময়: <strong>আজকের শিফট</strong>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              {isSaved && (
                <span style={{ color: '#059669', fontSize: '0.78rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <CheckCircle2 size={16} />
                  <span>ভাইটালস চার্ট সংরক্ষিত!</span>
                </span>
              )}

              <button
                type="submit"
                className="btn-primary-gradient"
                style={{ padding: '0.65rem 1.5rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <Save size={15} />
                <span>ভাইটালস চার্টে সংরক্ষণ করুন</span>
              </button>
            </div>
          </div>
        </form>
      </div>

    </div>
  );
}
