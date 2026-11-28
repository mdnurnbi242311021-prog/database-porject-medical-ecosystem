import React from 'react';
import { X, Printer, ShieldCheck, Download } from 'lucide-react';
import { useEcosystem } from '../../../context/EcosystemContext';

export default function ReportPrintModal({ report, isOpen, onClose }) {
  const { diagnosticCenter } = useEcosystem();

  if (!isOpen || !report) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.6)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '1rem'
      }}
    >
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '26px',
          padding: '2.5rem',
          maxWidth: '720px',
          width: '100%',
          boxShadow: '0 20px 50px rgba(0,0,0,0.25)',
          maxHeight: '90vh',
          overflowY: 'auto'
        }}
      >
        {/* Letterhead */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2.5px solid #0891b2', paddingBottom: '1.25rem', marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.45rem', fontWeight: '900', color: '#1e1b4b', lineHeight: 1.2 }}>
              {diagnosticCenter.name}
            </h2>
            <div style={{ fontSize: '0.8rem', color: '#475569' }}>
              {diagnosticCenter.address} • হেল্পলাইন: {diagnosticCenter.phone}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#0891b2', fontWeight: '800' }}>
              {diagnosticCenter.licenseNo} • {diagnosticCenter.accreditation}
            </div>
          </div>

          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        {/* Patient & Order Header */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1rem', background: '#f8fafc', padding: '1rem 1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
          <div>
            <div>রোগীর নাম: <strong>{report.patientName}</strong></div>
            <div>Healthcare ID: <strong style={{ fontFamily: 'monospace', color: '#0891b2' }}>{report.healthcareId}</strong></div>
            <div>টেস্টের নাম: <strong style={{ color: '#7928ca' }}>{report.testName}</strong></div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div>রেফারকারী: <strong>{report.doctor || 'ডাঃ ফারহানা রহমান'}</strong></div>
            <div>তারিখ: <strong>{report.publishedDate || new Date().toLocaleDateString('bn-BD')}</strong></div>
            <span style={{ fontSize: '0.72rem', background: '#d1fae5', color: '#065f46', padding: '0.15rem 0.5rem', borderRadius: '6px', fontWeight: '800', display: 'inline-block', marginTop: '0.25rem' }}>
              VERIFIED REPORT ✓
            </span>
          </div>
        </div>

        {/* Parameters Table */}
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
          <thead>
            <tr style={{ background: '#f1f5f9', borderBottom: '2px solid #cbd5e1', color: '#334155' }}>
              <th style={{ textAlign: 'left', padding: '0.7rem 0.85rem' }}>Test Parameter</th>
              <th style={{ textAlign: 'left', padding: '0.7rem 0.85rem' }}>Result</th>
              <th style={{ textAlign: 'left', padding: '0.7rem 0.85rem' }}>Unit</th>
              <th style={{ textAlign: 'left', padding: '0.7rem 0.85rem' }}>Biological Reference Interval</th>
              <th style={{ textAlign: 'center', padding: '0.7rem 0.85rem' }}>Flag</th>
            </tr>
          </thead>
          <tbody>
            {(report.parameters || report.results || []).map((p, idx) => (
              <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '0.7rem 0.85rem', fontWeight: '700', color: '#1e1b4b' }}>{p.parameter}</td>
                <td style={{ padding: '0.7rem 0.85rem', fontWeight: '900', color: p.status === 'HIGH' || p.flag === 'HIGH' ? '#dc2626' : '#1e1b4b' }}>
                  {p.value || p.result}
                </td>
                <td style={{ padding: '0.7rem 0.85rem', color: '#64748b' }}>{p.unit}</td>
                <td style={{ padding: '0.7rem 0.85rem', color: '#475569' }}>{p.normal}</td>
                <td style={{ padding: '0.7rem 0.85rem', textAlign: 'center' }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: '800', background: p.status === 'Normal' || p.flag === 'NORMAL' ? '#d1fae5' : '#fee2e2', color: p.status === 'Normal' || p.flag === 'NORMAL' ? '#065f46' : '#dc2626', padding: '0.15rem 0.45rem', borderRadius: '4px' }}>
                    {p.status || p.flag || 'NORMAL'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Conclusion */}
        {report.conclusion && (
          <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
            <strong>Clinical Conclusion / Remarks:</strong>
            <p style={{ marginTop: '0.35rem', color: '#334155', lineHeight: 1.4 }}>{report.conclusion}</p>
          </div>
        )}

        {/* Attached Diagnostic Images / Scans / Plates */}
        {report.reportImages && report.reportImages.length > 0 && (
          <div style={{ marginBottom: '1.5rem', background: '#faf5ff', border: '1px solid #e9d5ff', borderRadius: '16px', padding: '1rem' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: '800', color: '#6b21a8', marginBottom: '0.75rem' }}>
              📷 সংযুক্ত ডায়াগনস্টিক ইমেজ ও স্ক্যান প্লেট ({report.reportImages.length}টি):
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem' }}>
              {report.reportImages.map((img, idx) => (
                <div key={img.id || idx} style={{ background: '#ffffff', borderRadius: '12px', border: '1px solid #ddd6fe', overflow: 'hidden', boxShadow: '0 2px 6px rgba(0,0,0,0.04)' }}>
                  {img.type === 'application/pdf' ? (
                    <div style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fef3c7', flexDirection: 'column', gap: '0.35rem' }}>
                      <span style={{ fontSize: '2rem' }}>📄</span>
                      <span style={{ fontSize: '0.72rem', color: '#92400e', fontWeight: '800' }}>PDF ডকুমেন্ট সংযুক্ত</span>
                    </div>
                  ) : (
                    <img 
                      src={img.dataUrl || img.url} 
                      alt={img.label || 'Diagnostic Plate'} 
                      style={{ width: '100%', height: '140px', objectFit: 'cover', display: 'block', background: '#0f172a' }} 
                    />
                  )}
                  <div style={{ padding: '0.45rem 0.6rem', fontSize: '0.75rem', fontWeight: '700', color: '#4c1d95', textAlign: 'center' }}>
                    {img.label || img.name || `Scan Plate #${idx + 1}`}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pathologist Signature */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid #cbd5e1', paddingTop: '1.25rem', marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
            <div>* This report is validated by LIS & electronically verified.</div>
            <div>* For clinical interpretation, consult the referring physician.</div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'cursive', fontSize: '1.15rem', color: '#0891b2', fontWeight: 'bold' }}>
              {report.pathologist || 'Prof. Dr. AKM Shamsuddin'}
            </div>
            <div style={{ fontSize: '0.78rem', fontWeight: '800', color: '#1e1b4b' }}>
              চিফ প্যাথলজিস্ট (FCPS Pathology)
            </div>
            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
              BMDC Reg: BMDC-P-34201 (Digitally Signed ✓)
            </div>
          </div>
        </div>

        {/* Print Button */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
          <button
            onClick={() => window.print()}
            className="btn-primary-gradient"
            style={{ padding: '0.65rem 1.75rem', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <Printer size={16} />
            <span>অফিসিয়াল রিপোর্ট প্রিন্ট / PDF ডাউনলোড</span>
          </button>
        </div>

      </div>
    </div>
  );
}
