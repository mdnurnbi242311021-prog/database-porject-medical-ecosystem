import React, { useState } from 'react';
import { RotateCcw, Plus, Search, CheckCircle2, AlertCircle, Receipt, ArrowRight, User } from 'lucide-react';

export default function PharmacyReturns({ 
  returns = [], 
  onRecordReturn = () => {}, 
  inventory = [] 
}) {
  const [showModal, setShowModal] = useState(false);
  const [invoiceNo, setInvoiceNo] = useState('');
  const [patientName, setPatientName] = useState('');
  const [selectedMed, setSelectedMed] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [refundAmount, setRefundAmount] = useState(0);
  const [reason, setReason] = useState('অতিরিক্ত ক্রয় / চিকিৎসা পরিবর্তন');
  const [pharmacist, setPharmacist] = useState('অন-ডিউটি ফার্মাসিস্ট');
  const [successMsg, setSuccessMsg] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (typeof onRecordReturn === 'function') {
      onRecordReturn({
        invoiceNo: invoiceNo || `INV-RET-${Date.now().toString().slice(-4)}`,
        patientName: patientName || 'নিবন্ধিত রোগী',
        medicine: selectedMed || 'ওষুধ',
        quantity: parseInt(quantity) || 1,
        refundAmount: parseFloat(refundAmount) || 0,
        reason,
        pharmacist
      });
    }
    setSuccessMsg(true);
    setShowModal(false);
    setTimeout(() => setSuccessMsg(false), 3000);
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
          <span className="demo-tag" style={{ background: '#fef3c7', color: '#d97706', borderColor: '#fde68a' }}>
            রিটার্ন ও রিফান্ড ম্যানেজমেন্ট
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            ওষুধ ফেরত ও রিফান্ড হিস্টোরি (Returns & Refunds)
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            সিল অক্ষত ওষুধের রিটার্ন গ্রহণ, ইনভেন্টরি স্বয়ংক্রিয় পুনর্বিন্যাস ও স্বচ্ছ ক্যাশ রিফান্ড রেকর্ড।
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="btn-primary-gradient"
          style={{
            padding: '0.6rem 1.25rem',
            fontSize: '0.84rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem'
          }}
        >
          <Plus size={16} />
          <span>নতুন রিটার্ন রেকর্ড করুন</span>
        </button>
      </div>

      {successMsg && (
        <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', padding: '0.85rem 1.25rem', borderRadius: '12px', color: '#065f46', fontSize: '0.84rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <CheckCircle2 size={18} color="#059669" />
          <span>ওষুধ রিটার্ন গ্রহণ করা হয়েছে এবং ইনভেন্টরি স্টক আপডেট সম্পন্ন হয়েছে।</span>
        </div>
      )}

      {/* 2. Returns Table */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
          overflow: 'hidden'
        }}
      >
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', textAlign: 'left', color: '#475569' }}>
                <th style={{ padding: '0.85rem 1rem' }}>ইনভয়েস নম্বর ও তারিখ</th>
                <th style={{ padding: '0.85rem 1rem' }}>রোগীর নাম</th>
                <th style={{ padding: '0.85rem 1rem' }}>ফেরতকৃত ওষুধ</th>
                <th style={{ padding: '0.85rem 1rem' }}>পরিমাণ</th>
                <th style={{ padding: '0.85rem 1rem' }}>রিফান্ড টাকা (৳)</th>
                <th style={{ padding: '0.85rem 1rem' }}>ফেরতের কারণ</th>
                <th style={{ padding: '0.85rem 1rem' }}>অনুমোদনকারী</th>
              </tr>
            </thead>
            <tbody>
              {returns.map((ret) => (
                <tr key={ret.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '0.85rem 1rem' }}>
                    <div style={{ fontWeight: '900', color: '#1e1b4b' }}>{ret.invoiceNo}</div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{ret.date}</div>
                  </td>

                  <td style={{ padding: '0.85rem 1rem', fontWeight: '800', color: '#1e1b4b' }}>
                    {ret.patientName}
                  </td>

                  <td style={{ padding: '0.85rem 1rem', fontWeight: '700', color: '#7928ca' }}>
                    {ret.medicine}
                  </td>

                  <td style={{ padding: '0.85rem 1rem', fontWeight: '800', color: '#334155' }}>
                    {ret.quantity} টি
                  </td>

                  <td style={{ padding: '0.85rem 1rem', fontWeight: '900', color: '#dc2626' }}>
                    ৳{ret.refundAmount.toFixed(2)}
                  </td>

                  <td style={{ padding: '0.85rem 1rem', color: '#475569' }}>
                    {ret.reason}
                  </td>

                  <td style={{ padding: '0.85rem 1rem', fontWeight: '700', color: '#059669' }}>
                    {ret.pharmacist}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Return Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '480px', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1e1b4b', marginBottom: '1rem' }}>
              নতুন ওষুধ রিটার্ন ও রিফান্ড
            </h3>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>ইনভয়েস নম্বর</label>
                <input 
                  type="text" 
                  value={invoiceNo} 
                  onChange={(e) => setInvoiceNo(e.target.value)} 
                  required 
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} 
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>রোগীর নাম</label>
                <input 
                  type="text" 
                  value={patientName} 
                  onChange={(e) => setPatientName(e.target.value)} 
                  required 
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} 
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>ওষুধ নির্বাচন</label>
                <select 
                  value={selectedMed} 
                  onChange={(e) => setSelectedMed(e.target.value)} 
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                >
                  {inventory.map(m => (
                    <option key={m.id} value={m.name}>{m.name} ({m.generic})</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>ফেরত পরিমাণ</label>
                  <input 
                    type="number" 
                    value={quantity} 
                    onChange={(e) => setQuantity(e.target.value)} 
                    required 
                    min="1" 
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} 
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>রিফান্ড টাকা (৳)</label>
                  <input 
                    type="number" 
                    value={refundAmount} 
                    onChange={(e) => setRefundAmount(e.target.value)} 
                    required 
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} 
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>ফেরতের কারণ</label>
                <input 
                  type="text" 
                  value={reason} 
                  onChange={(e) => setReason(e.target.value)} 
                  required 
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} 
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '0.5rem' }}>
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)} 
                  style={{ padding: '0.6rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: '700', cursor: 'pointer' }}
                >
                  বাতিল
                </button>
                <button 
                  type="submit" 
                  className="btn-primary-gradient" 
                  style={{ padding: '0.6rem 1.25rem', borderRadius: '8px', fontWeight: '800' }}
                >
                  রিটার্ন নিশ্চিত করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
