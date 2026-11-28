import React from 'react';
import { X, Printer, CheckCircle2, Building2 } from 'lucide-react';
import { useEcosystem } from '../../../context/EcosystemContext';

export default function InvoicePrintModal({ invoice, isOpen, onClose }) {
  const { diagnosticCenter } = useEcosystem();

  if (!isOpen || !invoice) return null;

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
          borderRadius: '24px',
          padding: '2.5rem',
          maxWidth: '580px',
          width: '100%',
          boxShadow: '0 20px 50px rgba(0,0,0,0.25)',
          maxHeight: '90vh',
          overflowY: 'auto'
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px solid #0891b2', paddingBottom: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b' }}>
              {diagnosticCenter?.name || 'মেডিকেল ইকোসিস্টেম ডায়াগনস্টিক ল্যাব'}
            </h3>
            <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
              {diagnosticCenter?.address || 'ঢাকা, বাংলাদেশ'} • ফোন: {diagnosticCenter?.phone || '০১৯১১-২২৩৩৪৪'}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#0891b2', fontWeight: '800' }}>
              {diagnosticCenter?.licenseNo || 'DGHS-LIC-VERIFIED'}
            </div>
          </div>

          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem', fontSize: '0.85rem' }}>
          <div>
            <div>ইনভয়েস নম্বর: <strong style={{ fontFamily: 'monospace', color: '#0891b2' }}>{invoice.invoiceNo || invoice.id || 'INV-001'}</strong></div>
            <div>রোগীর নাম: <strong>{invoice.patientName || 'নিবন্ধিত নাগরিক'}</strong></div>
            <div>Healthcare ID: <span style={{ fontFamily: 'monospace' }}>{invoice.healthcareId || 'ME-BD-XXXXXX'}</span></div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div>তারিখ: <strong>{invoice.date || new Date().toLocaleDateString('bn-BD')}</strong></div>
            <div>রেফারকারী: {invoice.doctorRef || 'রেফারকারী চিকিৎসক'}</div>
            <span style={{ fontSize: '0.72rem', background: '#d1fae5', color: '#065f46', padding: '0.15rem 0.5rem', borderRadius: '6px', fontWeight: '800', display: 'inline-block', marginTop: '0.2rem' }}>
              PAID IN FULL ✓
            </span>
          </div>
        </div>

        {/* Tests Table */}
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
          <thead>
            <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#475569' }}>
              <th style={{ textAlign: 'left', padding: '0.6rem 0.75rem' }}>ক্রম</th>
              <th style={{ textAlign: 'left', padding: '0.6rem 0.75rem' }}>টেস্টের নাম</th>
              <th style={{ textAlign: 'right', padding: '0.6rem 0.75rem' }}>মূল্য</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(invoice.tests) && invoice.tests.length > 0 ? (
              invoice.tests.map((t, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '0.6rem 0.75rem', color: '#64748b' }}>{idx + 1}</td>
                  <td style={{ padding: '0.6rem 0.75rem', fontWeight: '700', color: '#1e1b4b' }}>{t?.name || t?.testName || t || 'ল্যাবরেটরি টেস্ট'}</td>
                  <td style={{ padding: '0.6rem 0.75rem', textAlign: 'right', fontWeight: '800' }}>{t?.price || invoice.total || 0} ৳</td>
                </tr>
              ))
            ) : (
              <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '0.6rem 0.75rem', color: '#64748b' }}>1</td>
                <td style={{ padding: '0.6rem 0.75rem', fontWeight: '700', color: '#1e1b4b' }}>{invoice.testName || invoice.name || invoice.item || 'ল্যাবরেটরি পরীক্ষা'}</td>
                <td style={{ padding: '0.6rem 0.75rem', textAlign: 'right', fontWeight: '800' }}>{invoice.total || invoice.subtotal || 0} ৳</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Totals */}
        <div style={{ background: '#f8fafc', padding: '1rem 1.25rem', borderRadius: '14px', border: '1px solid #e2e8f0', marginBottom: '1.5rem', fontSize: '0.88rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
            <span>সাবটোটাল:</span>
            <span>{invoice.subtotal} ৳</span>
          </div>
          {invoice.discount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#059669', marginBottom: '0.25rem' }}>
              <span>ডিসকাউন্ট:</span>
              <span>- {invoice.discount} ৳</span>
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '900', fontSize: '1.1rem', color: '#0891b2', borderTop: '1px dashed #cbd5e1', paddingTop: '0.5rem', marginTop: '0.5rem' }}>
            <span>মোট পরিশোধিত ({invoice.paymentMethod}):</span>
            <span>{invoice.total} ৳</span>
          </div>
        </div>

        {/* Print Button */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button
            onClick={() => window.print()}
            className="btn-primary-gradient"
            style={{ padding: '0.65rem 1.75rem', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <Printer size={16} />
            <span>মানি রসিদ প্রিন্ট করুন (Print Receipt)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
