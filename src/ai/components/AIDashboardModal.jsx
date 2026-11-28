import React, { useState } from 'react';
import { 
  Bot, 
  Sparkles, 
  X, 
  FileText, 
  TrendingUp, 
  Stethoscope, 
  Mic, 
  ShieldCheck, 
  Lock, 
  Activity, 
  CheckCircle2, 
  AlertCircle, 
  BarChart3, 
  Zap, 
  Printer 
} from 'lucide-react';

import { TimelineTrendAnalyzer } from '../engine/timelineTrendAnalyzer';
import { SafetyAndClinicalEngine } from '../engine/safetyAndClinicalRules';
import { MultimodalProcessor } from '../engine/multimodalProcessor';

export default function AIDashboardModal({
  isOpen,
  onClose,
  currentRole = 'doctor',
  patient,
  reports = [],
  prescriptions = [],
  aiService
}) {
  const [activeTab, setActiveTab] = useState('summary'); // 'summary', 'trends', 'ocr', 'voice-rx', 'audit'
  const [voiceInput, setVoiceInput] = useState('Tab Napa Extra 500mg, one tablet three times daily after food for three days');
  const [parsedRx, setParsedRx] = useState(null);
  const [summaryAccepted, setSummaryAccepted] = useState(false);

  if (!isOpen) return null;

  const trends = TimelineTrendAnalyzer.getBiomarkerTrends();
  const clinicalSummary = SafetyAndClinicalEngine.generateClinicalSummary(patient, reports, prescriptions);
  const auditLogs = aiService?.getAuditLogs() || [];

  const handleParseVoiceRx = () => {
    const res = SafetyAndClinicalEngine.parseVoiceToPrescription(voiceInput);
    setParsedRx(res);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '920px',
          width: '94vw',
          height: '84vh',
          maxHeight: '800px',
          padding: 0,
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: '0 25px 60px -15px rgba(30, 27, 75, 0.4)'
        }}
      >
        {/* Header */}
        <div 
          style={{
            background: 'linear-gradient(135deg, #1e1035 0%, #3b0764 100%)',
            color: '#ffffff',
            padding: '1.25rem 1.75rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255, 255, 255, 0.15)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'linear-gradient(135deg, #7928ca, #d946ef)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bot size={24} color="#ffffff" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '900', margin: 0 }}>
                Medical Ecosystem AI Command Center
              </h3>
              <div style={{ fontSize: '0.75rem', opacity: 0.85, marginTop: '0.15rem' }}>
                মাল্টিমোডাল এআই ইঞ্জিন, ক্লিনিক্যাল কো-পাইলট ও ট্রেন্ড অ্যানালাইজার
              </div>
            </div>
          </div>

          <button 
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.15)',
              border: 'none',
              borderRadius: '50%',
              width: '34px',
              height: '34px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              cursor: 'pointer'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Top Control Center Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem', padding: '1rem 1.75rem', background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
          <div style={{ background: '#ffffff', padding: '0.75rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: '700' }}>AI Status</div>
            <div style={{ fontSize: '0.95rem', fontWeight: '900', color: '#059669', display: 'flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.2rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#059669' }} />
              <span>Active 🟢</span>
            </div>
          </div>

          <div style={{ background: '#ffffff', padding: '0.75rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: '700' }}>আজকের AI রিকোয়েস্ট</div>
            <div style={{ fontSize: '1.1rem', fontWeight: '900', color: '#1e1b4b', marginTop: '0.2rem' }}>১,৪৮২ টি</div>
          </div>

          <div style={{ background: '#ffffff', padding: '0.75rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: '700' }}>গড় রেসপন্স টাইম</div>
            <div style={{ fontSize: '1.1rem', fontWeight: '900', color: '#7928ca', marginTop: '0.2rem' }}>৩৪০ ms</div>
          </div>

          <div style={{ background: '#ffffff', padding: '0.75rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: '700' }}>অ্যাক্টিভ স্পেশালাইজড এজেন্টস</div>
            <div style={{ fontSize: '1.1rem', fontWeight: '900', color: '#0284c7', marginTop: '0.2rem' }}>৭ টি</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div style={{ display: 'flex', gap: '0.5rem', padding: '0.75rem 1.75rem', background: '#ffffff', borderBottom: '1px solid #e2e8f0', overflowX: 'auto' }}>
          {[
            { id: 'summary', label: '🩺 ক্লিনিক্যাল সামারি (Clinical Summary)', icon: Stethoscope },
            { id: 'trends', label: '📈 ভাইটাল ও বায়োমার্কার ট্রেন্ড', icon: TrendingUp },
            { id: 'ocr', label: '📄 মাল্টিমোডাল রিপোর্ট OCR', icon: FileText },
            { id: 'voice-rx', label: '🎙 ভয়েস-টু-প্রেসক্রিপশন স্টুডিও', icon: Mic },
            { id: 'audit', label: '🔒 ২৫৬-বিট AI অডিট ট্রেইল', icon: ShieldCheck }
          ].map(tab => {
            const Icon = tab.icon;
            const isSel = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  background: isSel ? '#f3e8ff' : '#ffffff',
                  color: isSel ? '#7928ca' : '#475569',
                  border: isSel ? '1.5px solid #7928ca' : '1px solid #e2e8f0',
                  borderRadius: '10px',
                  padding: '0.45rem 0.85rem',
                  fontSize: '0.78rem',
                  fontWeight: isSel ? '800' : '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  whiteSpace: 'nowrap'
                }}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content View */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem 1.75rem', background: '#faf8ff' }}>
          
          {/* TAB 1: Clinical Summary */}
          {activeTab === 'summary' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ background: '#ffffff', borderRadius: '18px', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.85rem', marginBottom: '1rem' }}>
                  <div>
                    <span className="demo-tag" style={{ background: '#ecfdf5', color: '#059669' }}>AI Clinical Decision Support</span>
                    <h4 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', margin: '0.2rem 0 0' }}>
                      {clinicalSummary?.title} — {clinicalSummary?.patientOverview.name}
                    </h4>
                  </div>

                  <span style={{ fontSize: '0.72rem', color: '#7928ca', fontWeight: '800' }}>
                    ID: {clinicalSummary?.patientOverview.healthcareId}
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.82rem' }}>
                  <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px' }}>
                    <div style={{ fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>প্রাসঙ্গিক চিকিৎসা ইতিহাস:</div>
                    <div>{clinicalSummary?.relevantMedicalHistory.join(', ')}</div>
                  </div>

                  <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px' }}>
                    <div style={{ fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>বর্তমান সক্রিয় ওষুধ:</div>
                    <div>{clinicalSummary?.currentMedications.join(', ')}</div>
                  </div>

                  <div style={{ background: '#fff1f2', padding: '1rem', borderRadius: '12px', border: '1px solid #fecdd3' }}>
                    <div style={{ fontWeight: '800', color: '#e11d48', marginBottom: '0.3rem' }}>নথিভুক্ত অ্যালার্জি:</div>
                    <div style={{ color: '#be123c', fontWeight: '700' }}>{clinicalSummary?.knownAllergies.join(', ')}</div>
                  </div>

                  <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px' }}>
                    <div style={{ fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>গুরুত্বপূর্ণ ফলাফল:</div>
                    <div>{clinicalSummary?.importantAbnormalResults.join(' | ')}</div>
                  </div>
                </div>

                <div style={{ marginTop: '1rem', padding: '0.85rem', background: '#f0fdf4', borderRadius: '12px', border: '1px solid #bbf7d0', fontSize: '0.8rem' }}>
                  <strong>ফলোআপ বিবেচনা:</strong> {clinicalSummary?.followUpConsiderations}
                </div>

                {/* Doctor Confirmation Actions */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '1.25rem', borderTop: '1px solid #f1f5f9', paddingTop: '1rem' }}>
                  <button 
                    onClick={() => alert('খসড়াটি এডিট মোডে পাঠানো হয়েছে।')}
                    style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '0.5rem 1rem', fontSize: '0.78rem', fontWeight: '700', cursor: 'pointer' }}
                  >
                    সম্পাদনা (Edit)
                  </button>

                  <button 
                    disabled={summaryAccepted}
                    onClick={() => setSummaryAccepted(true)}
                    style={{
                      background: summaryAccepted ? '#ecfdf5' : 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                      color: summaryAccepted ? '#059669' : '#ffffff',
                      border: summaryAccepted ? '1px solid #a7f3d0' : 'none',
                      borderRadius: '8px',
                      padding: '0.5rem 1.25rem',
                      fontSize: '0.78rem',
                      fontWeight: '800',
                      cursor: summaryAccepted ? 'default' : 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem'
                    }}
                  >
                    <CheckCircle2 size={14} />
                    <span>{summaryAccepted ? 'চিকিৎসক কর্তৃক অনুমোদিত ✓' : 'সামারি নিশ্চিত করুন (Accept)'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Biomarker Trends */}
          {activeTab === 'trends' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1rem' }}>
              {trends.map((t, idx) => (
                <div key={idx} style={{ background: '#ffffff', borderRadius: '16px', padding: '1.25rem', border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>{t.biomarker}</h4>
                      <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '0.15rem' }}>একক: {t.unit}</div>
                    </div>
                    <span style={{ background: '#ecfdf5', color: '#059669', padding: '0.15rem 0.5rem', borderRadius: '999px', fontSize: '0.65rem', fontWeight: '800' }}>
                      {t.status}
                    </span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '1rem 0', background: '#f8fafc', padding: '0.75rem', borderRadius: '12px' }}>
                    <div>
                      <div style={{ fontSize: '0.68rem', color: '#64748b' }}>পূর্ববর্তী মান</div>
                      <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#475569' }}>{t.previous}</div>
                    </div>
                    <div style={{ fontSize: '1.2rem', color: '#059669' }}>➔</div>
                    <div>
                      <div style={{ fontSize: '0.68rem', color: '#64748b' }}>সর্বশেষ মান</div>
                      <div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#059669' }}>{t.latest}</div>
                    </div>
                  </div>

                  <div style={{ fontSize: '0.74rem', color: '#475569', lineHeight: 1.45 }}>
                    * {t.observation}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: Report OCR & Parameter Detection */}
          {activeTab === 'ocr' && (
            <div style={{ background: '#ffffff', borderRadius: '18px', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '900', color: '#1e1b4b', margin: '0 0 1rem 0' }}>
                মাল্টিমোডাল সিবিসি (CBC) ল্যাব রিপোর্ট স্ট্রাকচার্ড এক্সট্রাকশন
              </h4>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                  <thead>
                    <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', textAlign: 'left', color: '#475569' }}>
                      <th style={{ padding: '0.75rem' }}>প্যারামিটার</th>
                      <th style={{ padding: '0.75rem' }}>ফলাফল মান</th>
                      <th style={{ padding: '0.75rem' }}>ল্যাবরেটরি রেফারেন্স সীমা</th>
                      <th style={{ padding: '0.75rem', textAlign: 'right' }}>ফ্ল্যাগ / স্ট্যাটাস</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'Hemoglobin (Hb)', val: '14.2 g/dL', ref: '13.0 - 17.0 g/dL', status: 'NORMAL 🟢' },
                      { name: 'Total WBC Count', val: '7,400 /cumm', ref: '4,000 - 11,000 /cumm', status: 'NORMAL 🟢' },
                      { name: 'Platelet Count', val: '265,000 /cumm', ref: '150,000 - 450,000 /cumm', status: 'NORMAL 🟢' },
                      { name: 'ESR (1st Hour)', val: '18 mm', ref: '0 - 15 mm', status: 'HIGH 🟠' },
                      { name: 'Neutrophils', val: '62 %', ref: '40 - 75 %', status: 'NORMAL 🟢' }
                    ].map((row, idx) => (
                      <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '0.75rem', fontWeight: '800', color: '#1e1b4b' }}>{row.name}</td>
                        <td style={{ padding: '0.75rem', fontWeight: '900', color: row.status.includes('HIGH') ? '#dc2626' : '#059669' }}>{row.val}</td>
                        <td style={{ padding: '0.75rem', color: '#64748b' }}>{row.ref}</td>
                        <td style={{ padding: '0.75rem', textAlign: 'right', fontWeight: '800' }}>{row.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: Voice to Prescription Studio */}
          {activeTab === 'voice-rx' && (
            <div style={{ background: '#ffffff', borderRadius: '18px', padding: '1.5rem', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                  ভয়েস-টু-প্রেসক্রিপশন এআই ড্রাফটিং স্টুডিও
                </h4>
                <div style={{ fontSize: '0.76rem', color: '#64748b', marginTop: '0.2rem' }}>
                  ডাক্তারের কণ্ঠস্বর বা নির্দেশিকা থেকে স্বয়ংক্রিয়ভাবে স্ট্রাকচার্ড প্রেসক্রিপশন ড্রাফট তৈরি করুন
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>
                  কথিত নির্দেশিকা (Spoken / Transcribed Text):
                </label>
                <textarea
                  rows="3"
                  value={voiceInput}
                  onChange={(e) => setVoiceInput(e.target.value)}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
                />
              </div>

              <button
                onClick={handleParseVoiceRx}
                className="btn-primary-gradient"
                style={{ padding: '0.65rem 1.25rem', fontWeight: '800', alignSelf: 'flex-start' }}
              >
                এআই ড্রাফট কনভার্ট করুন ➔
              </button>

              {parsedRx && (
                <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '14px', border: '1px solid #e2e8f0', marginTop: '0.5rem' }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: '900', color: '#7928ca' }}>স্ট্রাকচার্ড প্রেসক্রিপশন খসড়া:</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem', marginTop: '0.75rem', fontSize: '0.8rem' }}>
                    <div><strong>ওষুধ:</strong> {parsedRx.medicineName}</div>
                    <div><strong>মাত্রা:</strong> {parsedRx.strength}</div>
                    <div><strong>ফ্রিকোয়েন্সি:</strong> {parsedRx.frequency}</div>
                    <div><strong>স্থায়িত্বকাল:</strong> {parsedRx.duration}</div>
                    <div><strong>নির্দেশনা:</strong> {parsedRx.instruction}</div>
                    <div><strong>নির্ভরযোগ্যতা:</strong> {parsedRx.confidence}</div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 5: 256-Bit AI Audit Log */}
          {activeTab === 'audit' && (
            <div style={{ background: '#ffffff', borderRadius: '18px', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                  ২৫৬-বিট ক্রিপ্টোগ্রাফিক AI অডিট ট্রেইল (Audit Log)
                </h4>
                <span style={{ background: '#1e1b4b', color: '#ffffff', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.7rem', fontWeight: '800' }}>
                  SHA-256 Verified
                </span>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem' }}>
                  <thead>
                    <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', textAlign: 'left', color: '#475569' }}>
                      <th style={{ padding: '0.7rem' }}>অনুরোধ আইডি & সময়</th>
                      <th style={{ padding: '0.7rem' }}>রোল</th>
                      <th style={{ padding: '0.7rem' }}>অনুসন্ধান প্রিভিউ</th>
                      <th style={{ padding: '0.7rem' }}>অ্যাক্সেসকৃত উৎস</th>
                      <th style={{ padding: '0.7rem' }}>ক্রিপ্টোগ্রাফিক হ্যাশ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {auditLogs.slice(0, 8).map(l => (
                      <tr key={l.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '0.7rem', fontWeight: '800', color: '#1e1b4b' }}>{l.id}<div style={{ fontSize: '0.65rem', color: '#64748b' }}>{l.timestamp}</div></td>
                        <td style={{ padding: '0.7rem' }}>{l.role}</td>
                        <td style={{ padding: '0.7rem', color: '#334155' }}>{l.promptPreview}</td>
                        <td style={{ padding: '0.7rem', color: '#059669', fontWeight: '700' }}>{l.sourcesAccessed?.join(', ') || 'Authorized Data'}</td>
                        <td style={{ padding: '0.7rem', fontFamily: 'monospace', fontSize: '0.65rem', color: '#94a3b8' }}>{l.hash?.substring(0, 18)}...</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
