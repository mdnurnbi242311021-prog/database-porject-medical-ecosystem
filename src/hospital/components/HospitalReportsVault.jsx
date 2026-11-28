import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Printer, 
  Share2, 
  Bot, 
  CheckCircle2, 
  Search, 
  Sparkles,
  ExternalLink 
} from 'lucide-react';

export default function HospitalReportsVault({ testRequests = [], patient }) {
  const [selectedReport, setSelectedReport] = useState(testRequests[0] || null);

  const completedReports = testRequests.filter(t => t.status === 'COMPLETED');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header */}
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
          <span className="demo-tag" style={{ background: '#e0f2fe', color: '#0284c7', borderColor: '#bae6fd' }}>
            ক্লিনিক্যাল রিপোর্ট ও ইমেজ ভল্ট
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            হাসপাতাল ডিজিটাল রিপোর্টস ও ডায়াগনস্টিক হিস্ট্রি
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            প্যাথলজি, কার্ডিওলজি, রেডিওলজি রিপোর্ট ভিউ, পিডিএফ ডাউনলোড ও এআই ক্লিনিক্যাল সারাংশ।
          </p>
        </div>
      </div>

      {/* Grid: Left List + Right Viewer */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '1.5rem' }}>
        
        {/* List */}
        <div 
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            padding: '1.5rem',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem'
          }}
        >
          <h3 style={{ fontSize: '1.05rem', fontWeight: '900', color: '#1e1b4b', margin: '0 0 0.5rem 0' }}>
            সম্পন্ন রিপোর্ট তালিকা ({completedReports.length} টি)
          </h3>

          {completedReports.map(rep => {
            const isSel = selectedReport?.id === rep.id;

            return (
              <div 
                key={rep.id}
                onClick={() => setSelectedReport(rep)}
                style={{
                  padding: '1rem',
                  borderRadius: '12px',
                  border: isSel ? '2px solid #0284c7' : '1px solid #e2e8f0',
                  background: isSel ? '#f0f9ff' : '#f8fafc',
                  cursor: 'pointer',
                  transition: 'all 0.15s'
                }}
              >
                <div style={{ fontWeight: '800', color: '#1e1b4b', fontSize: '0.9rem' }}>{rep.name}</div>
                <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.2rem' }}>
                  ডাক্তার: {rep.doctor} • তারিখ: {rep.date}
                </div>
                <div style={{ fontSize: '0.7rem', color: '#059669', fontWeight: '700', marginTop: '0.35rem' }}>
                  ✓ ডিজিটালি ভেরিফায়েড রিপোর্ট
                </div>
              </div>
            );
          })}
        </div>

        {/* Viewer */}
        {selectedReport ? (
          <div 
            style={{
              background: '#ffffff',
              borderRadius: '18px',
              padding: '1.75rem',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.5rem'
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                    {selectedReport.name}
                  </h3>
                  <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '0.25rem' }}>
                    রোগী: <strong>{patient?.name} ({patient?.healthcareId})</strong> • সেন্টার: {selectedReport.center}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  <button 
                    onClick={() => window.print()}
                    style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '0.4rem 0.8rem', fontSize: '0.78rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                  >
                    <Printer size={13} />
                    <span>প্রিন্ট</span>
                  </button>
                  <button 
                    style={{ background: '#0284c7', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '0.4rem 0.8rem', fontSize: '0.78rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                  >
                    <Download size={13} />
                    <span>PDF ডাউনলোড</span>
                  </button>
                </div>
              </div>

              {/* Results Table */}
              {selectedReport.results ? (
                <div style={{ marginTop: '1.25rem' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                    <thead>
                      <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', textAlign: 'left' }}>
                        <th style={{ padding: '0.6rem' }}>প্যারামিটার</th>
                        <th style={{ padding: '0.6rem' }}>ফলাফল</th>
                        <th style={{ padding: '0.6rem' }}>নরমাল রেঞ্জ</th>
                        <th style={{ padding: '0.6rem' }}>স্ট্যাটাস</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedReport.results.map((r, i) => (
                        <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                          <td style={{ padding: '0.6rem', fontWeight: '700' }}>{r.parameter}</td>
                          <td style={{ padding: '0.6rem', fontWeight: '800', color: '#0284c7' }}>{r.value} {r.unit}</td>
                          <td style={{ padding: '0.6rem', color: '#64748b' }}>{r.normal}</td>
                          <td style={{ padding: '0.6rem' }}>
                            <span style={{ background: '#ecfdf5', color: '#059669', padding: '0.15rem 0.45rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: '800' }}>
                              {r.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '12px', textAlign: 'center', marginTop: '1.25rem', color: '#64748b', fontSize: '0.85rem' }}>
                  ল্যাবরেটরি থেকে রেজাল্ট প্রসেসিং সম্পন্ন হয়েছে। পূর্ণাঙ্গ ডিজিটাল রিপোর্ট প্রদর্শিত।
                </div>
              )}

              {/* AI Summary Box */}
              <div style={{ marginTop: '1.25rem', background: '#faf5ff', border: '1px solid #d8b4fe', padding: '1rem', borderRadius: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#7928ca', fontWeight: '800', fontSize: '0.82rem' }}>
                  <Bot size={15} />
                  <span>AI Clinical Summary (স্বয়ংক্রিয় বিশ্লেষণ)</span>
                </div>
                <p style={{ margin: '0.4rem 0 0 0', fontSize: '0.78rem', color: '#475569', lineHeight: 1.5 }}>
                  হিমোগ্লোবিন ও ডব্লিউবিসি স্বাভাবিক সীমার মধ্যে আছে। কোনো তীব্র ইনফেকশন বা অ্যানিমিয়ার লক্ষণ পরিলক্ষিত হয়নি।
                </p>
                <div style={{ fontSize: '0.65rem', color: '#64748b', marginTop: '0.35rem' }}>
                  * AI summaries must never replace professional clinical review.
                </div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem', fontSize: '0.72rem', color: '#64748b', display: 'flex', justifyContent: 'space-between' }}>
              <span>ভেরিফায়েড প্যাথলজিস্ট: প্রফেসর ডাঃ এ.কে.এম. সামসুদ্দীন</span>
              <span>Medical Ecosystem Central Lab</span>
            </div>
          </div>
        ) : (
          <div style={{ background: '#ffffff', borderRadius: '18px', padding: '3rem', textAlign: 'center', color: '#64748b', border: '1px solid #e2e8f0' }}>
            তালিকা থেকে একটি রিপোর্ট নির্বাচন করুন।
          </div>
        )}

      </div>

    </div>
  );
}
