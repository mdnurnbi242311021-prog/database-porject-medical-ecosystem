import React, { useState } from 'react';
import { 
  Receipt, 
  Search, 
  Printer, 
  CreditCard, 
  Smartphone, 
  Banknote, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  Filter,
  TrendingUp,
  Download
} from 'lucide-react';

export default function PharmacyBilling({ 
  dispensedRecords = [], 
  orders = [], 
  onOpenReceipt 
}) {
  const [search, setSearch] = useState('');
  const [filterMethod, setFilterMethod] = useState('ALL');

  // Combined invoice records derived from real dispensed and orders state
  const allInvoices = [
    ...dispensedRecords.map((d, i) => ({
      id: `INV-PH-${d.id || i + 1}`,
      patientName: d.patientName || 'রোগী',
      healthcareId: d.healthcareId || 'ME-BD-XXXX',
      date: d.date || 'আজ',
      items: d.medicines?.map(m => ({ name: m.name, qty: m.quantity || 1, price: m.price || 10 })) || [],
      subtotal: d.total || 150,
      discount: 0,
      total: d.total || 150,
      paymentMethod: d.paymentMethod || 'Digital Pay',
      status: 'PAID'
    })),
    ...orders.map((o, i) => ({
      id: `INV-ORD-${o.id || i + 1}`,
      patientName: o.customerName || 'গ্রাহক',
      healthcareId: o.healthcareId || 'ME-BD-XXXX',
      date: o.date || 'আজ',
      items: o.items || [],
      subtotal: o.total || 0,
      discount: 0,
      total: o.total || 0,
      paymentMethod: o.paymentMethod || 'Cash On Delivery',
      status: o.status === 'DELIVERED' ? 'PAID' : 'PENDING'
    }))
  ];

  const filteredInvoices = (allInvoices || []).filter(inv => {
    const pName = (inv.patientName || '').toLowerCase();
    const invId = (inv.id || '').toLowerCase();
    const s = search.toLowerCase();
    const matchesSearch = pName.includes(s) || invId.includes(s);
    const matchesMethod = filterMethod === 'ALL' || inv.paymentMethod === filterMethod;
    return matchesSearch && matchesMethod;
  });

  const totalRevenue = allInvoices.reduce((acc, curr) => acc + curr.total, 0);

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
            বিলিং ও রাজস্ব
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            বিলিং, ইনভয়েস ও মানি রসিদ (Billing Hub)
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            স্বচ্ছ ডিজিটাল ইনভয়েসিং, ছাড় সমন্বয় এবং মানি রসিদ সরাসরি রোগীর প্রোফাইলে সংরক্ষণ।
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: '700' }}>আজকের মোট আদায়:</div>
            <div style={{ fontSize: '1.45rem', fontWeight: '900', color: '#059669' }}>
              ৳{totalRevenue.toLocaleString('en-IN')}.00
            </div>
          </div>
        </div>
      </div>

      {/* 2. Search & Payment Method Filter */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '16px',
          padding: '1rem 1.25rem',
          border: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {['ALL', 'Cash', 'bKash', 'Card'].map(m => {
            const isSel = filterMethod === m;
            return (
              <button
                key={m}
                onClick={() => setFilterMethod(m)}
                style={{
                  padding: '0.4rem 0.8rem',
                  borderRadius: '999px',
                  border: isSel ? '1px solid #059669' : '1px solid #e2e8f0',
                  background: isSel ? '#ecfdf5' : '#ffffff',
                  color: isSel ? '#059669' : '#475569',
                  fontSize: '0.78rem',
                  fontWeight: isSel ? '800' : '600',
                  cursor: 'pointer'
                }}
              >
                {m === 'ALL' ? 'সকল পেমেন্ট' : m}
              </button>
            );
          })}
        </div>

        <div style={{ position: 'relative', width: '250px' }}>
          <input 
            type="text"
            placeholder="ইনভয়েস নং বা রোগীর নাম..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '0.45rem 0.85rem 0.45rem 2.2rem',
              borderRadius: '999px',
              border: '1px solid #cbd5e1',
              fontSize: '0.82rem',
              outline: 'none'
            }}
          />
          <Search size={14} color="#94a3b8" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
        </div>
      </div>

      {/* 3. Invoices List Table */}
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
                <th style={{ padding: '0.85rem 1rem' }}>ইনভয়েস আইডি ও তারিখ</th>
                <th style={{ padding: '0.85rem 1rem' }}>রোগীর নাম ও আইডি</th>
                <th style={{ padding: '0.85rem 1rem' }}>ওষুধের বিবরণ</th>
                <th style={{ padding: '0.85rem 1rem' }}>সাবটোটাল</th>
                <th style={{ padding: '0.85rem 1rem' }}>ছাড়</th>
                <th style={{ padding: '0.85rem 1rem' }}>সর্বমোট প্রদেয়</th>
                <th style={{ padding: '0.85rem 1rem' }}>পেমেন্ট মাধ্যম</th>
                <th style={{ padding: '0.85rem 1rem', textAlign: 'center' }}>রসিদ প্রিন্ট</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map((inv) => (
                <tr key={inv.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '0.85rem 1rem' }}>
                    <div style={{ fontWeight: '900', color: '#1e1b4b' }}>{inv.id}</div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '0.1rem' }}>{inv.date}</div>
                  </td>

                  <td style={{ padding: '0.85rem 1rem' }}>
                    <div style={{ fontWeight: '800', color: '#1e1b4b' }}>{inv.patientName}</div>
                    <div style={{ fontSize: '0.72rem', color: '#7928ca' }}>{inv.healthcareId}</div>
                  </td>

                  <td style={{ padding: '0.85rem 1rem' }}>
                    <div style={{ color: '#334155' }}>
                      {inv.items.map(i => `${i.name} (${i.qty})`).join(', ')}
                    </div>
                  </td>

                  <td style={{ padding: '0.85rem 1rem', color: '#64748b' }}>
                    ৳{inv.subtotal.toFixed(2)}
                  </td>

                  <td style={{ padding: '0.85rem 1rem', color: '#dc2626', fontWeight: '700' }}>
                    - ৳{inv.discount.toFixed(2)}
                  </td>

                  <td style={{ padding: '0.85rem 1rem', fontWeight: '900', color: '#059669', fontSize: '0.95rem' }}>
                    ৳{inv.total.toFixed(2)}
                  </td>

                  <td style={{ padding: '0.85rem 1rem' }}>
                    <span 
                      style={{
                        background: '#ecfdf5',
                        color: '#059669',
                        padding: '0.2rem 0.55rem',
                        borderRadius: '999px',
                        fontSize: '0.72rem',
                        fontWeight: '800'
                      }}
                    >
                      {inv.paymentMethod}
                    </span>
                  </td>

                  <td style={{ padding: '0.85rem 1rem', textAlign: 'center' }}>
                    <button
                      onClick={() => onOpenReceipt(inv)}
                      style={{
                        background: '#f8fafc',
                        border: '1px solid #cbd5e1',
                        borderRadius: '8px',
                        padding: '0.35rem 0.65rem',
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        color: '#334155',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem'
                      }}
                    >
                      <Printer size={13} />
                      <span>রসিদ</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
