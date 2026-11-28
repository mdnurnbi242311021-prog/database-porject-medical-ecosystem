import React, { useState } from 'react';
import { 
  CreditCard, 
  Search, 
  DollarSign, 
  Printer, 
  CheckCircle2, 
  Clock, 
  RefreshCw, 
  ArrowUpRight,
  Receipt,
  FileText,
  Plus
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function BillingDashboard({ onOpenNewWalkIn, onPrintInvoice }) {
  const { invoices } = useEcosystem();

  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');

  const totalRevenue = (invoices || []).reduce((acc, inv) => acc + (inv.paid || 0), 0);
  const todayRevenue = (invoices || []).reduce((acc, inv) => acc + (inv.paid || 0), 0);
  const pendingAmount = 0;

  const filteredInvoices = (invoices || []).filter(inv => {
    const matchSearch = (inv.invoiceNo || '').toLowerCase().includes(search.toLowerCase()) ||
                        (inv.patientName || '').toLowerCase().includes(search.toLowerCase()) ||
                        (inv.healthcareId || '').toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'ALL' || inv.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div 
      className="glass-card"
      style={{
        background: '#ffffff',
        borderRadius: '24px',
        padding: '2rem',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 15px rgba(0,0,0,0.02)',
        marginBottom: '1.75rem'
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ fontSize: '0.78rem', fontWeight: '800', color: '#0891b2', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            ACCOUNTS & REVENUE DESK
          </div>
          <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#1e1b4b' }}>
            Billing & Invoices (বিলিং ও ক্যাশ ম্যানেজমেন্ট)
          </h3>
        </div>

        <button
          onClick={onOpenNewWalkIn}
          className="btn-primary-gradient"
          style={{ padding: '0.65rem 1.4rem', fontSize: '0.85rem' }}
        >
          <Plus size={16} />
          <span>+ নতুন ইনভয়েস / টেস্ট বুকিং</span>
        </button>
      </div>

      {/* Revenue KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.75rem' }}>
        <div style={{ background: 'linear-gradient(135deg, #0891b2, #0284c7)', padding: '1.25rem', borderRadius: '18px', color: '#ffffff' }}>
          <div style={{ fontSize: '0.75rem', opacity: 0.9 }}>আজকের মোট কালেকশন</div>
          <div style={{ fontSize: '1.65rem', fontWeight: '900', margin: '0.2rem 0' }}>৳ {todayRevenue}</div>
          <div style={{ fontSize: '0.72rem', opacity: 0.85 }}>ক্যাশ ও ডিজিটাল পেমেন্ট মিলিয়ে</div>
        </div>

        <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '18px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>সর্বমোট ইনভয়েস সংখ্যা</div>
          <div style={{ fontSize: '1.65rem', fontWeight: '900', color: '#1e1b4b', margin: '0.2rem 0' }}>{(invoices || []).length} টি</div>
          <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: '700' }}>১০০% পেমেন্ট ক্লিয়ার্ড ✓</div>
        </div>

        <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '18px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>চলতি মাসের মোট আয়</div>
          <div style={{ fontSize: '1.65rem', fontWeight: '900', color: '#7928ca', margin: '0.2rem 0' }}>৳ {totalRevenue}</div>
          <div style={{ fontSize: '0.72rem', color: '#64748b' }}>বকেয়া বিল: ৳ ০</div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          {['ALL', 'PAID', 'PENDING'].map(st => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              style={{
                padding: '0.35rem 0.8rem',
                borderRadius: '8px',
                border: filterStatus === st ? '1.5px solid #0891b2' : '1px solid #e2e8f0',
                background: filterStatus === st ? '#e0f2fe' : '#ffffff',
                color: filterStatus === st ? '#0369a1' : '#475569',
                fontSize: '0.78rem',
                fontWeight: filterStatus === st ? '800' : '600',
                cursor: 'pointer'
              }}
            >
              {st}
            </button>
          ))}
        </div>

        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: '#f8fafc',
            border: '1px solid #cbd5e1',
            borderRadius: '10px',
            padding: '0.4rem 0.8rem',
            width: '240px'
          }}
        >
          <Search size={14} color="#94a3b8" />
          <input 
            type="text"
            placeholder="ইনভয়েস নম্বর বা রোগী..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent', fontSize: '0.82rem' }}
          />
        </div>
      </div>

      {/* Invoice Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', color: '#475569' }}>
              <th style={{ textAlign: 'left', padding: '0.75rem 0.9rem' }}>Invoice No</th>
              <th style={{ textAlign: 'left', padding: '0.75rem 0.9rem' }}>রোগীর তথ্য (Patient)</th>
              <th style={{ textAlign: 'left', padding: '0.75rem 0.9rem' }}>টেস্ট আইটেম</th>
              <th style={{ textAlign: 'left', padding: '0.75rem 0.9rem' }}>পেমেন্ট মেথড</th>
              <th style={{ textAlign: 'right', padding: '0.75rem 0.9rem' }}>পরিশোধিত মূল্য</th>
              <th style={{ textAlign: 'center', padding: '0.75rem 0.9rem' }}>স্ট্যাটাস</th>
              <th style={{ textAlign: 'right', padding: '0.75rem 0.9rem' }}>রসিদ</th>
            </tr>
          </thead>
          <tbody>
            {filteredInvoices.map((inv) => (
              <tr key={inv.id} style={{ borderBottom: '1px solid #f1f5f9' }} className="inv-row-hover">
                <td style={{ padding: '0.9rem', fontWeight: '800', color: '#0891b2', fontFamily: 'monospace' }}>
                  {inv.invoiceNo || inv.id || 'INV-001'}
                </td>

                <td style={{ padding: '0.9rem' }}>
                  <div style={{ fontWeight: '800', color: '#1e1b4b' }}>{inv.patientName || 'নিবন্ধিত নাগরিক'}</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontFamily: 'monospace' }}>{inv.healthcareId || 'ME-BD-XXXXXX'}</div>
                </td>

                <td style={{ padding: '0.9rem' }}>
                  <div style={{ fontSize: '0.82rem', color: '#334155', fontWeight: '600' }}>
                    {Array.isArray(inv.tests) && inv.tests.length > 0 
                      ? inv.tests.map(t => t?.name || t?.testName || t).filter(Boolean).join(', ') 
                      : (inv.testName || inv.name || inv.item || 'ল্যাবরেটরি টেস্ট')
                    }
                  </div>
                </td>

                <td style={{ padding: '0.9rem', color: '#64748b' }}>
                  {inv.paymentMethod}
                </td>

                <td style={{ padding: '0.9rem', textAlign: 'right', fontWeight: '900', color: '#1e1b4b' }}>
                  {inv.total} ৳
                </td>

                <td style={{ padding: '0.9rem', textAlign: 'center' }}>
                  <span style={{ background: '#d1fae5', color: '#065f46', padding: '0.15rem 0.5rem', borderRadius: '6px', fontSize: '0.72rem', fontWeight: '800' }}>
                    {inv.status}
                  </span>
                </td>

                <td style={{ padding: '0.9rem', textAlign: 'right' }}>
                  <button
                    onClick={() => onPrintInvoice(inv)}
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
                      gap: '0.25rem'
                    }}
                  >
                    <Printer size={13} />
                    <span>প্রিন্ট রসিদ</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style>{`
        .inv-row-hover:hover {
          background: #f8fafc;
        }
      `}</style>
    </div>
  );
}
