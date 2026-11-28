import React, { useState } from 'react';
import { X, Edit3, Boxes, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function StockAdjustModal({ isOpen, onClose = () => {}, medicine, onAdjustStock = () => {} }) {
  const [adjustmentType, setAdjustmentType] = useState('ADD'); // 'ADD' or 'REMOVE'
  const [quantity, setQuantity] = useState(10);
  const [reason, setReason] = useState('নতুন স্টক ইনওয়ার্ড (Supplier Inward Delivery)');

  if (!isOpen || !medicine) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const delta = adjustmentType === 'ADD' ? parseInt(quantity) : -parseInt(quantity);
    if (typeof onAdjustStock === 'function') {
      onAdjustStock(medicine.id, delta, reason);
    }
    if (typeof onClose === 'function') {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '480px', padding: '2rem' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Boxes size={20} color="#0284c7" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              স্টক সমন্বয় (Stock Adjustment)
            </h3>
          </div>
          <button onClick={onClose} style={{ background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <X size={16} color="#64748b" />
          </button>
        </div>

        <div style={{ background: '#f8fafc', padding: '0.85rem', borderRadius: '10px', marginBottom: '1rem', border: '1px solid #e2e8f0' }}>
          <div style={{ fontWeight: '900', color: '#1e1b4b', fontSize: '0.95rem' }}>{medicine.name}</div>
          <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.15rem' }}>
            জেনেরিক: {medicine.generic} • বর্তমান স্টক: <strong>{medicine.quantity} টি</strong>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>সমন্বয়ের ধরন</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={() => setAdjustmentType('ADD')}
                style={{
                  padding: '0.55rem',
                  borderRadius: '8px',
                  border: adjustmentType === 'ADD' ? '2px solid #059669' : '1px solid #cbd5e1',
                  background: adjustmentType === 'ADD' ? '#ecfdf5' : '#ffffff',
                  color: adjustmentType === 'ADD' ? '#059669' : '#475569',
                  fontWeight: '800',
                  fontSize: '0.82rem',
                  cursor: 'pointer'
                }}
              >
                + স্টক বৃদ্ধি (Add Stock)
              </button>
              <button
                type="button"
                onClick={() => setAdjustmentType('REMOVE')}
                style={{
                  padding: '0.55rem',
                  borderRadius: '8px',
                  border: adjustmentType === 'REMOVE' ? '2px solid #dc2626' : '1px solid #cbd5e1',
                  background: adjustmentType === 'REMOVE' ? '#fee2e2' : '#ffffff',
                  color: adjustmentType === 'REMOVE' ? '#dc2626' : '#475569',
                  fontWeight: '800',
                  fontSize: '0.82rem',
                  cursor: 'pointer'
                }}
              >
                - স্টক কর্তন (Deduct / Damaged)
              </button>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>পরিমাণ (Quantity)</label>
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
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>সমন্বয়ের কারণ (Mandatory Audit Reason)</label>
            <input 
              type="text" 
              value={reason} 
              onChange={(e) => setReason(e.target.value)} 
              required 
              placeholder="যেমন: সাপ্লায়ার ডেলিভারি গ্রহণ / ড্যামেজ স্টক বাদ দেওয়া" 
              style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} 
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '0.5rem', borderTop: '1px solid #f1f5f9', paddingTop: '0.85rem' }}>
            <button type="button" onClick={onClose} style={{ padding: '0.6rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: '700', cursor: 'pointer' }}>
              বাতিল
            </button>
            <button type="submit" className="btn-primary-gradient" style={{ padding: '0.6rem 1.4rem', borderRadius: '8px', fontWeight: '800' }}>
              সমন্বয় নিশ্চিত করুন
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
