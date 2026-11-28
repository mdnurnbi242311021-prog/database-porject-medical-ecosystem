import React from 'react';
import { X, FileText, CheckCircle2, Bot, Sparkles, Download, ShieldCheck, AlertCircle } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function ReportAnalyzerModal({ isOpen, onClose, report: directReport }) {
  const { testRequests = [], patient } = useEcosystem();

  if (!isOpen) return null;

  const activeReport = directReport || testRequests.find(t => t.status === 'COMPLETED') || null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '780px', padding: '2.5rem' }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.2rem' }}>
              <span className="demo-tag">ডিজিটাল ল্যাব রিপোর্ট এনালাইসিস</span>
              <span style={{ fontSize: '0.78rem', color: '#0891b2', fontWeight: '700' }}>✓ AI ক্লিনিক্যাল সাপোর্ট</span>
            </div>
            <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#1e1b4b' }}>
              {activeReport ? activeReport.name : 'মেডিকেল রিপোর্ট বিশ্লেষণ'}
            </h3>
          </div>

          <button 
            onClick={onClose}
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: '#f1f5f9',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={20} color="#64748b" />
          </button>
        </div>

        {!activeReport ? (
          <div style={{ textAlign: 'center', padding: '3rem 1.5rem', background: '#f8fafc', borderRadius: '20px', border: '1px solid #e2e8f0', color: '#64748b' }}>
            <FileText size={40} color="#94a3b8" style={{ margin: '0 auto 0.75rem auto' }} />
            <h4 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#1e1b4b', margin: '0 0 0.25rem 0' }}>
              কোনো মেডিকেল রিপোর্ট পাওয়া যায়নি (No reports available)
            </h4>
            <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>
              বিশ্লেষণ করার জন্য আপনার ডায়াগনস্টিক রিপোর্ট অথবা প্রেসক্রিপশন আপলোড করুন।
            </p>
          </div>
        ) : (
          <>
            {/* Patient & Lab Summary Box */}
            <div 
              style={{
                background: '#f8fafc',
                borderRadius: '16px',
                padding: '1.1rem 1.4rem',
                border: '1px solid #e2e8f0',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '1rem',
                marginBottom: '1.5rem',
                fontSize: '0.85rem'
              }}
            >
              <div>
                <span style={{ color: '#64748b' }}>রোগীর নাম:</span><br />
                <strong style={{ color: '#1e1b4b', fontSize: '0.95rem' }}>{activeReport.patientName || patient?.name || 'নিবন্ধিত রোগী'}</strong>
              </div>
              <div>
                <span style={{ color: '#64748b' }}>Healthcare ID:</span><br />
                <strong style={{ color: '#7928ca', fontFamily: 'monospace' }}>{activeReport.patientId || patient?.healthcareId || 'ME-BD-XXXXXX'}</strong>
              </div>
              <div>
                <span style={{ color: '#64748b' }}>পরীক্ষার তারিখ:</span><br />
                <strong style={{ color: '#1e1b4b' }}>{activeReport.date || 'আজ'}</strong>
              </div>
              <div>
                <span style={{ color: '#64748b' }}>ডায়াগনস্টিক ল্যাব:</span><br />
                <strong style={{ color: '#0891b2' }}>{activeReport.center || 'অফিসিয়াল ডায়াগনস্টিক সেন্টার'}</strong>
              </div>
            </div>

            {/* Results Table */}
            {activeReport.results && activeReport.results.length > 0 && (
              <div style={{ marginBottom: '1.5rem', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
                  <thead>
                    <tr style={{ background: '#f1f5f9', color: '#334155', textAlign: 'left' }}>
                      <th style={{ padding: '0.75rem 1rem', borderRadius: '8px 0 0 8px' }}>প্যারামিটার (Investigation)</th>
                      <th style={{ padding: '0.75rem 1rem' }}>ফলাফল (Observed Value)</th>
                      <th style={{ padding: '0.75rem 1rem' }}>স্বাভাবিক মাত্রা (Reference Range)</th>
                      <th style={{ padding: '0.75rem 1rem', borderRadius: '0 8px 8px 0' }}>স্ট্যাটাস</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeReport.results.map((row, idx) => (
                      <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '0.75rem 1rem', fontWeight: '700', color: '#1e1b4b' }}>{row.parameter}</td>
                        <td style={{ padding: '0.75rem 1rem', fontWeight: '800', color: '#7928ca' }}>{row.value} {row.unit}</td>
                        <td style={{ padding: '0.75rem 1rem', color: '#64748b' }}>{row.normal}</td>
                        <td style={{ padding: '0.75rem 1rem' }}>
                          <span style={{ background: '#dcfce7', color: '#15803d', padding: '0.15rem 0.5rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800' }}>
                            {row.status || 'Normal'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* AI Explanation Box */}
            <div 
              style={{
                background: 'linear-gradient(135deg, #faf5ff 0%, #fdf4ff 100%)',
                border: '1.5px solid rgba(168, 85, 247, 0.25)',
                borderRadius: '18px',
                padding: '1.25rem 1.5rem',
                marginBottom: '1.5rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
                <Bot size={18} color="#7928ca" />
                <span style={{ fontSize: '0.88rem', fontWeight: '800', color: '#7928ca' }}>
                  AI ক্লিনিক্যাল সামারি (Clinical AI Interpretation)
                </span>
              </div>
              <p style={{ fontSize: '0.84rem', color: '#475569', lineHeight: 1.5, margin: 0 }}>
                {activeReport.conclusion || 'ল্যাব টেস্টের সকল ক্লিনিক্যাল প্যারামিটার স্বাভাবিক সীমায় রয়েছে। কোনো গুরুতর অস্বাভাবিকতা পরিলক্ষিত হয়নি।'}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
