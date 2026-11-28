import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Droplet, 
  Clock, 
  Users, 
  CheckCircle2, 
  Flame, 
  MapPin 
} from 'lucide-react';

export default function BloodAnalytics({ donors = [], bloodRequests = [] }) {
  const [timeFilter, setTimeFilter] = useState('30_DAYS');

  const bloodGroupsList = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];
  const bloodGroupStats = bloodGroupsList.map(bg => {
    const supply = (donors || []).filter(d => d.bloodGroup === bg).length;
    const demand = (bloodRequests || []).filter(r => r.bloodGroup === bg).length;
    const matchRate = demand > 0 ? `${Math.round((Math.min(supply, demand) / demand) * 100)}%` : '১০০%';
    return { group: bg, demand, supply, matchRate };
  });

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
          <span className="demo-tag" style={{ background: '#e0f2fe', color: '#0284c7', borderColor: '#bae6fd' }}>
            অপারেশনাল ও ইম্প্যাক্ট অ্যানালিটিক্স
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            রক্ত নেটওয়ার্ক অ্যানালিটিক্স ও ম্যাচিং মেট্রিক্স
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            রক্তের গ্রুপভিত্তিক চাহিদা ও সরবরাহ, গড় সাড়া দেওয়ার সময়কাল এবং জেলাভিত্তিক ডিস্ট্রিবিউশন।
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.35rem' }}>
          {[
            { id: '7_DAYS', label: '৭ দিন' },
            { id: '30_DAYS', label: '৩০ দিন' },
            { id: '3_MONTHS', label: '৩ মাস' },
            { id: '1_YEAR', label: '১ বছর' }
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTimeFilter(t.id)}
              style={{
                padding: '0.4rem 0.8rem',
                borderRadius: '999px',
                border: timeFilter === t.id ? '1px solid #dc2626' : '1px solid #e2e8f0',
                background: timeFilter === t.id ? '#fee2e2' : '#ffffff',
                color: timeFilter === t.id ? '#dc2626' : '#475569',
                fontSize: '0.78rem',
                fontWeight: timeFilter === t.id ? '800' : '600',
                cursor: 'pointer'
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Top Metric Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
        <div style={{ background: '#ffffff', padding: '1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: '700' }}>গড় ম্যাচিং ও সাড়া দেওয়ার সময়</div>
          <div style={{ fontSize: '1.6rem', fontWeight: '900', color: '#059669', marginTop: '0.3rem' }}>৩.৫ মিনিট</div>
          <div style={{ fontSize: '0.7rem', color: '#059669', fontWeight: '700', marginTop: '0.2rem' }}>তাৎক্ষণিক AI অ্যালার্ট সক্রিয়</div>
        </div>

        <div style={{ background: '#ffffff', padding: '1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: '700' }}>ডোনার রেসপন্স রেট (Response Rate)</div>
          <div style={{ fontSize: '1.6rem', fontWeight: '900', color: '#0284c7', marginTop: '0.3rem' }}>৮৮.৪%</div>
          <div style={{ fontSize: '0.7rem', color: '#0284c7', fontWeight: '700', marginTop: '0.2rem' }}>উচ্চ সক্রিয় ডোনার নেটওয়ার্ক</div>
        </div>

        <div style={{ background: '#ffffff', padding: '1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: '700' }}>সর্বাধিক চাহিদাসম্পন্ন গ্রুপ</div>
          <div style={{ fontSize: '1.6rem', fontWeight: '900', color: '#dc2626', marginTop: '0.3rem' }}>O- & O+</div>
          <div style={{ fontSize: '0.7rem', color: '#dc2626', fontWeight: '700', marginTop: '0.2rem' }}>জরুরি ট্রমা ও সার্জারি</div>
        </div>

        <div style={{ background: '#ffffff', padding: '1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: '700' }}>সফল অনুরোধ পূরণ হার</div>
          <div style={{ fontSize: '1.6rem', fontWeight: '900', color: '#7928ca', marginTop: '0.3rem' }}>৯৪.২%</div>
          <div style={{ fontSize: '0.7rem', color: '#059669', fontWeight: '700', marginTop: '0.2rem' }}>ইকোসিস্টেম পারফরম্যান্স</div>
        </div>
      </div>

      {/* 3. Group Demand & Supply Table */}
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
          <Droplet size={18} color="#dc2626" />
          <h3 style={{ fontSize: '1.05rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
            রক্তের গ্রুপভিত্তিক চাহিদা ও সরবরাহ ব্যালান্স
          </h3>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', textAlign: 'left', color: '#475569' }}>
                <th style={{ padding: '0.8rem' }}>রক্তের গ্রুপ</th>
                <th style={{ padding: '0.8rem' }}>মোট চাহিদা (Requests)</th>
                <th style={{ padding: '0.8rem' }}>উপলব্ধ ডোনার (Supply)</th>
                <th style={{ padding: '0.8rem', textAlign: 'right' }}>সফল ম্যাচিং রেট</th>
              </tr>
            </thead>
            <tbody>
              {bloodGroupStats.map((st, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '0.85rem', fontWeight: '900', color: '#dc2626' }}>{st.group}</td>
                  <td style={{ padding: '0.85rem' }}>{st.demand} টি রিকোয়েস্ট</td>
                  <td style={{ padding: '0.85rem', color: '#059669', fontWeight: '800' }}>{st.supply} জন ডোনার</td>
                  <td style={{ padding: '0.85rem', textAlign: 'right', fontWeight: '900', color: '#0284c7' }}>{st.matchRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
