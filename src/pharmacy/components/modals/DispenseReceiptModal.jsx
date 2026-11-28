import React from 'react';
import { X, Printer, Download, ShieldCheck, Heart, Activity, CheckCircle2, Pill } from 'lucide-react';

export default function DispenseReceiptModal({ isOpen, onClose, record, pharmacyProfile }) {
  if (!isOpen || !record) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '640px', padding: '2rem', maxHeight: '90vh', overflowY: 'auto' }}
      >
        {/* Modal Top Actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#059669', fontWeight: '800', fontSize: '0.88rem' }}>
            <CheckCircle2 size={16} />
            <span>অফিসিয়াল ডিজিটাল মানি রসিদ (Official Pharmacy Invoice)</span>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => window.print()}
              style={{
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                borderRadius: '8px',
                padding: '0.4rem 0.8rem',
                fontSize: '0.78rem',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <Printer size={13} />
              <span>প্রিন্ট করুন</span>
            </button>
            <button
              onClick={onClose}
              style={{ background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
            >
              <X size={16} color="#64748b" />
            </button>
          </div>
        </div>

        {/* Printable Receipt Paper Container */}
        <div 
          style={{
            background: '#ffffff',
            border: '2px solid #e2e8f0',
            borderRadius: '14px',
            padding: '1.75rem',
            fontFamily: 'inherit',
            color: '#1e1b4b'
          }}
          className="printable-invoice-paper"
        >
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px solid #059669', paddingBottom: '1rem', marginBottom: '1.25rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff' }}>
                  <Pill size={18} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                    {pharmacyProfile?.name || 'মেডইকো কেয়ার মডেল ফার্মেসি'}
                  </h3>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                    DGDA ড্রাগ লাইসেন্স: <strong>{pharmacyProfile?.drugLicenseNo || 'DGDA-DL-48910'}</strong>
                  </div>
                </div>
              </div>
              <div style={{ fontSize: '0.72rem', color: '#475569', marginTop: '0.35rem' }}>
                {pharmacyProfile?.address || 'বাড়ি-১৪, রোড-৭, ধানমন্ডি, ঢাকা'} • হটলাইন: {pharmacyProfile?.phone || '+880 1712-445566'}
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{ background: '#ecfdf5', color: '#059669', padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.72rem', fontWeight: '900', border: '1px solid #a7f3d0' }}>
                PAID INVOICE
              </span>
              <div style={{ fontSize: '0.78rem', fontWeight: '800', marginTop: '0.35rem', color: '#1e1b4b' }}>
                ইনভয়েস নং: {record.id || 'INV-PH-2025-011'}
              </div>
              <div style={{ fontSize: '0.7rem', color: '#64748b' }}>
                তারিখ: {record.date || 'আজ'}
              </div>
            </div>
          </div>

          {/* Patient Details */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', background: '#f8fafc', padding: '0.85rem', borderRadius: '10px', marginBottom: '1.25rem', fontSize: '0.78rem' }}>
            <div>
              <div><strong>রোগীর নাম:</strong> {record.patientName || 'রোগীর নাম'}</div>
              <div><strong>Healthcare ID:</strong> <span style={{ color: '#7928ca', fontWeight: '700' }}>{record.healthcareId || 'ME-BD-PENDING'}</span></div>
            </div>
            <div>
              <div><strong>প্রেসক্রিপশন নং:</strong> #{record.prescriptionId || 'rx-custom'}</div>
              <div><strong>চিফ ফার্মাসিস্ট:</strong> {record.pharmacist || 'অন-ডিউটি ফার্মাসিস্ট'}</div>
            </div>
          </div>

          {/* Medicines Table */}
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem', marginBottom: '1.25rem' }}>
            <thead>
              <tr style={{ background: '#f1f5f9', borderBottom: '1px solid #cbd5e1', textAlign: 'left' }}>
                <th style={{ padding: '0.6rem' }}>ওষুধের নাম</th>
                <th style={{ padding: '0.6rem' }}>পরিমাণ</th>
                <th style={{ padding: '0.6rem' }}>একক মূল্য</th>
                <th style={{ padding: '0.6rem', textAlign: 'right' }}>মোট (৳)</th>
              </tr>
            </thead>
            <tbody>
              {record.items?.map((item, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '0.6rem', fontWeight: '700' }}>{item.name}</td>
                  <td style={{ padding: '0.6rem' }}>{item.dispenseQty || item.quantity || item.qty} টি</td>
                  <td style={{ padding: '0.6rem' }}>৳{item.unitPrice ? item.unitPrice.toFixed(2) : (item.price / (item.dispenseQty || item.quantity || item.qty || 1)).toFixed(2)}</td>
                  <td style={{ padding: '0.6rem', textAlign: 'right', fontWeight: '800' }}>
                    ৳{(item.price || (item.dispenseQty * item.unitPrice) || 0).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Total & Summary */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '2px solid #e2e8f0', paddingTop: '0.85rem' }}>
            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
              <div>* ওষুধ সেবনের পূর্বে চিকিৎসকের নির্দেশিত ডোজ লক্ষ্য রাখুন।</div>
              <div>* আলো ও তাপ থেকে দূরে ঠান্ডা শুষ্ক স্থানে সংরক্ষণ করুন।</div>
            </div>

            <div style={{ textAlign: 'right', fontSize: '0.85rem' }}>
              <div style={{ color: '#64748b' }}>ছাড়: -৳{record.discount || '25.00'}</div>
              <div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#059669', marginTop: '0.2rem' }}>
                সর্বমোট আদায়: ৳{(record.totalAmount || record.total || 481).toFixed(2)}
              </div>
            </div>
          </div>

          {/* Footer Signature */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.75rem', paddingTop: '1rem', borderTop: '1px dashed #cbd5e1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={20} color="#059669" />
              <div style={{ fontSize: '0.68rem', color: '#64748b' }}>
                ডিজিটাল কিউআর সার্টিফাইড মানি রসিদ • Medical Ecosystem BD
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '0.76rem', fontWeight: '800', color: '#1e1b4b', borderBottom: '1px solid #334155', paddingBottom: '0.2rem' }}>
                {pharmacyProfile?.chiefPharmacist || 'মোসাঃ রোকসানা চৌধুরী'}
              </div>
              <div style={{ fontSize: '0.65rem', color: '#64748b', marginTop: '0.1rem' }}>
                রেজিস্টার্ড চিফ ফার্মাসিস্ট (ডিজিটাল সিল)
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
