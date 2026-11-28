import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Pill, 
  ShoppingBag, 
  Truck, 
  Calendar, 
  DollarSign, 
  AlertTriangle,
  RotateCcw,
  CheckCircle2
} from 'lucide-react';

export default function PharmacyAnalytics({ inventory = [], dispensedRecords = [], orders = [] }) {
  const [timeRange, setTimeRange] = useState('7_DAYS');

  const topSelling = [
    { name: 'Tab. Napa Extra', generic: 'Paracetamol + Caffeine', sold: 420, revenue: 1050 },
    { name: 'Cap. Seclo 20mg', generic: 'Omeprazole', sold: 280, revenue: 1680 },
    { name: 'Tab. Indever 10mg', generic: 'Propranolol', sold: 195, revenue: 682.50 },
    { name: 'Tab. Coral-D', generic: 'Calcium + Vit D3', sold: 140, revenue: 1120 },
    { name: 'Inj. Insulin Mixtard 30 HM', generic: 'Insulin', sold: 18, revenue: 8640 }
  ];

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
          <span className="demo-tag" style={{ background: '#ecfdf5', color: '#059669', borderColor: '#a7f3d0' }}>
            বিজনেস ইন্টেলিজেন্স
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            ফার্মেসি সেলস ও অপারেশনাল অ্যানালিটিক্স
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            দৈনিক বিক্রয় গ্রাফ, সর্বাধিক বিক্রিত ওষুধ, হোম ডেলিভারি সাকসেস রেট ও স্টক রোটেশন রিপোর্ট।
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.35rem' }}>
          {[
            { id: '7_DAYS', label: '৭ দিন' },
            { id: '30_DAYS', label: '৩০ দিন' },
            { id: '3_MONTHS', label: '৩ মাস' },
            { id: '1_YEAR', label: '১ বছর' }
          ].map(t => {
            const isSel = timeRange === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTimeRange(t.id)}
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
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* KPI Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
        <div style={{ background: '#ffffff', padding: '1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: '700' }}>মাসিক মোট বিক্রয় (Monthly Revenue)</div>
          <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#059669', marginTop: '0.3rem' }}>৳২,৪৮,৫০০.০০</div>
          <div style={{ fontSize: '0.72rem', color: '#10b981', fontWeight: '700', marginTop: '0.2rem' }}>+১৮.৪% প্রবৃদ্ধি</div>
        </div>

        <div style={{ background: '#ffffff', padding: '1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: '700' }}>ডেলিভারি সাকসেস রেট (Delivery Success)</div>
          <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#0284c7', marginTop: '0.3rem' }}>৯৮.৬%</div>
          <div style={{ fontSize: '0.72rem', color: '#0284c7', fontWeight: '700', marginTop: '0.2rem' }}>গড় সময়: ২৮ মিনিট</div>
        </div>

        <div style={{ background: '#ffffff', padding: '1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: '700' }}>প্রেসক্রিপশন ভেরিফিকেশন ভলিউম</div>
          <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#7928ca', marginTop: '0.3rem' }}>৫৮০ টি</div>
          <div style={{ fontSize: '0.72rem', color: '#7928ca', fontWeight: '700', marginTop: '0.2rem' }}>১০০% ডিজিটালি সিঙ্কড</div>
        </div>

        <div style={{ background: '#ffffff', padding: '1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: '700' }}>রিটার্ন ও রিফান্ড অনুপাত (Return Rate)</div>
          <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#d97706', marginTop: '0.3rem' }}>০.৫%</div>
          <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: '700', marginTop: '0.2rem' }}>স্ট্যান্ডার্ড সীমার নিচে ✓</div>
        </div>
      </div>

      {/* Top Selling Medicines */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '1.5rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <TrendingUp size={18} color="#059669" />
          <h3 style={{ fontSize: '1rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
            সর্বাধিক বিক্রিত ওষুধ তালিকা (Top Dispensed Medicines)
          </h3>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', textAlign: 'left', color: '#475569' }}>
                <th style={{ padding: '0.75rem 0.85rem' }}>ওষুধের নাম</th>
                <th style={{ padding: '0.75rem 0.85rem' }}>জেনেরিক</th>
                <th style={{ padding: '0.75rem 0.85rem' }}>বিক্রিত পরিমাণ</th>
                <th style={{ padding: '0.75rem 0.85rem' }}>মোট রাজস্ব (৳)</th>
              </tr>
            </thead>
            <tbody>
              {topSelling.map((ts, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '0.85rem', fontWeight: '800', color: '#1e1b4b' }}>
                    {ts.name}
                  </td>
                  <td style={{ padding: '0.85rem', color: '#64748b' }}>
                    {ts.generic}
                  </td>
                  <td style={{ padding: '0.85rem', fontWeight: '800', color: '#7928ca' }}>
                    {ts.sold} টি
                  </td>
                  <td style={{ padding: '0.85rem', fontWeight: '900', color: '#059669' }}>
                    ৳{ts.revenue.toLocaleString('en-IN')}.00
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
