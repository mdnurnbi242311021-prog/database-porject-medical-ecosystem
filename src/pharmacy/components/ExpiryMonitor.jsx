import React, { useState } from 'react';
import { 
  AlertTriangle, 
  Clock, 
  Trash2, 
  ShieldAlert, 
  CheckCircle2, 
  Search, 
  Lock, 
  Sparkles,
  Info,
  Archive
} from 'lucide-react';

export default function ExpiryMonitor({ 
  inventory = [], 
  onAdjustStock = () => {}, 
  onLogAudit = () => {} 
}) {
  const [expiryRange, setExpiryRange] = useState('ALL');
  const [search, setSearch] = useState('');
  const [disposalLog, setDisposalLog] = useState([
    { id: 'disp-1', medicine: 'Cap. Amoxicillin 500mg', batch: 'AMX-0019', qty: 40, date: '১৫ মে, ২০২৫', method: 'DGDA Certified Hazardous Chemical Incineration', officer: 'ডিউটি চিফ ফার্মাসিস্ট' }
  ]);
  const [disposalSuccess, setDisposalSuccess] = useState(false);

  // Filter near expiry and expired items
  const expiryItems = (inventory || []).filter(med => {
    const isTarget = med.status === 'NEAR_EXPIRY' || med.status === 'EXPIRED' || (med.name || '').includes('Azithrocin') || (med.name || '').includes('Amoxicillin');
    const matchesSearch = (med.name || '').toLowerCase().includes(search.toLowerCase()) || (med.generic || '').toLowerCase().includes(search.toLowerCase());
    return isTarget && matchesSearch;
  });

  const handleRecordDisposal = (med) => {
    if (typeof onAdjustStock === 'function') {
      onAdjustStock(med.id, -med.quantity, `Safe Chemical Disposal (DGDA Guideline)`);
    }
    setDisposalLog(prev => [
      {
        id: `disp-${Date.now()}`,
        medicine: med.name || 'ওষুধ',
        batch: med.batchNo || 'BATCH-001',
        qty: med.quantity || 0,
        date: 'আজ, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        method: 'DGDA Certified Chemical Waste Management Protocol',
        officer: 'অন-ডিউটি ফার্মাসিস্ট'
      },
      ...prev
    ]);
    setDisposalSuccess(true);
    setTimeout(() => setDisposalSuccess(false), 3000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* 1. Header */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '1.5rem',
          border: '1px solid #fee2e2',
          boxShadow: '0 4px 16px rgba(220, 38, 38, 0.04)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div>
          <span className="demo-tag" style={{ background: '#fee2e2', color: '#dc2626', borderColor: '#fca5a5' }}>
            ফার্মাসিউটিক্যাল সেফটি
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#991b1b', margin: '0.3rem 0 0' }}>
            মেয়াদ উত্তীর্ণ মনিটর ও ডিসপোজাল হাব (Expiry Monitor)
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            মেয়াদোত্তীর্ণ ওষুধ কোনো অবস্থাতেই ডিসপেন্স করা যাবে না। কোয়ারেন্টাইন ও নিরাপদ ধ্বংসকরণ ব্যবস্থাপনা।
          </p>
        </div>

        <div style={{ background: '#450a0a', color: '#fecaca', padding: '0.45rem 0.95rem', borderRadius: '12px', fontSize: '0.78rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Lock size={14} />
          <span>অটো-কোয়ারেন্টাইন সক্রিয় ✓</span>
        </div>
      </div>

      {disposalSuccess && (
        <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', padding: '0.85rem 1.25rem', borderRadius: '12px', color: '#065f46', fontSize: '0.84rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <CheckCircle2 size={18} color="#059669" />
          <span>ওষুধ সফলভাবে স্টক থেকে নিষ্কাশন ও ডিসপোজাল লগে সংরক্ষিত হয়েছে।</span>
        </div>
      )}

      {/* 2. Critical Quarantine List */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '1.25rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertTriangle size={18} color="#dc2626" />
            <h3 style={{ fontSize: '1rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
              মেয়াদ সন্নিকটে বা উত্তীর্ণ ওষুধের তালিকা
            </h3>
          </div>
          <span style={{ fontSize: '0.74rem', color: '#dc2626', fontWeight: '700' }}>
            মোট: {expiryItems.length} টি ফ্ল্যাগযুক্ত আইটেম
          </span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', textAlign: 'left', color: '#475569' }}>
                <th style={{ padding: '0.75rem 0.85rem' }}>ওষুধের নাম</th>
                <th style={{ padding: '0.75rem 0.85rem' }}>ব্যাচ নম্বর</th>
                <th style={{ padding: '0.75rem 0.85rem' }}>অবশিষ্ট পরিমাণ</th>
                <th style={{ padding: '0.75rem 0.85rem' }}>মেয়াদ শেষ হওয়ার তারিখ</th>
                <th style={{ padding: '0.75rem 0.85rem' }}>বর্তমান অবস্থা</th>
                <th style={{ padding: '0.75rem 0.85rem', textAlign: 'center' }}>নিরাপদ নিষ্কাশন</th>
              </tr>
            </thead>
            <tbody>
              {expiryItems.map((med) => {
                const isExp = med.status === 'EXPIRED';

                return (
                  <tr key={med.id} style={{ borderBottom: '1px solid #f1f5f9', background: isExp ? '#fff1f2' : '#ffffff' }}>
                    <td style={{ padding: '0.85rem' }}>
                      <div style={{ fontWeight: '800', color: '#1e1b4b' }}>{med.name}</div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{med.generic}</div>
                    </td>

                    <td style={{ padding: '0.85rem', fontWeight: '700', fontFamily: 'monospace' }}>
                      #{med.batchNo}
                    </td>

                    <td style={{ padding: '0.85rem', fontWeight: '800', color: '#1e1b4b' }}>
                      {med.quantity} টি
                    </td>

                    <td style={{ padding: '0.85rem', fontWeight: '800', color: isExp ? '#dc2626' : '#d97706' }}>
                      {med.expiryDate} {isExp && '(Expired)'}
                    </td>

                    <td style={{ padding: '0.85rem' }}>
                      <span 
                        style={{
                          background: isExp ? '#450a0a' : '#fee2e2',
                          color: isExp ? '#fecaca' : '#dc2626',
                          padding: '0.2rem 0.55rem',
                          borderRadius: '999px',
                          fontSize: '0.72rem',
                          fontWeight: '800'
                        }}
                      >
                        {isExp ? '🔴 সম্পূর্ণ কোয়ারেন্টাইন' : '🟠 ৬০ দিনের মধ্যে মেয়াদ শেষ'}
                      </span>
                    </td>

                    <td style={{ padding: '0.85rem', textAlign: 'center' }}>
                      <button
                        onClick={() => handleRecordDisposal(med)}
                        disabled={med.quantity === 0}
                        style={{
                          background: med.quantity === 0 ? '#cbd5e1' : '#dc2626',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '8px',
                          padding: '0.4rem 0.75rem',
                          fontSize: '0.74rem',
                          fontWeight: '800',
                          cursor: med.quantity === 0 ? 'not-allowed' : 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem'
                        }}
                      >
                        <Trash2 size={13} />
                        <span>{med.quantity === 0 ? 'নিষ্কাশিত' : 'ডিসপোজাল রেকর্ড'}</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. Official Chemical Disposal Protocol Log */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '1.25rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
          <Archive size={18} color="#059669" />
          <h3 style={{ fontSize: '0.95rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
            DGDA সার্টিফাইড ওষুধ নিষ্কাশন ও ধ্বংসকরণ লগ (Disposal Audit Log)
          </h3>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {disposalLog.map(d => (
            <div 
              key={d.id}
              style={{
                background: '#f8fafc',
                padding: '0.75rem 1rem',
                borderRadius: '10px',
                border: '1px solid #f1f5f9',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.5rem'
              }}
            >
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#1e1b4b' }}>
                  {d.medicine} (ব্যাচ: {d.batch}) • পরিমাণ: {d.qty} টি
                </div>
                <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '0.15rem' }}>
                  পদ্ধতি: {d.method}
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.74rem', fontWeight: '700', color: '#059669' }}>
                  অনুমোদনকারী: {d.officer}
                </div>
                <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>
                  {d.date}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
