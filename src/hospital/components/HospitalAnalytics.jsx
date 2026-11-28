import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  BedDouble, 
  Flame, 
  Users, 
  DollarSign, 
  Calendar, 
  CheckCircle2, 
  Activity 
} from 'lucide-react';

export default function HospitalAnalytics({ beds = [], admissions = [], emergencyPatients = [] }) {
  const [timeFilter, setTimeFilter] = useState('30_DAYS');

  const departmentPerformance = [
    { name: 'Cardiology & CCU', occupancy: '92%', admissions: 48, avgStay: '৩.৮ দিন', revenue: '৳৭,৮৫,০০০' },
    { name: 'Intensive Care Unit (ICU)', occupancy: '75%', admissions: 24, avgStay: '৫.২ দিন', revenue: '৳১২,৪০,০০০' },
    { name: 'Emergency & Trauma', occupancy: '88%', admissions: 120, avgStay: '১.১ দিন', revenue: '৳৩,৪৫,০০০' },
    { name: 'General Surgery', occupancy: '80%', admissions: 35, avgStay: '৪.০ দিন', revenue: '৳৮,৫০,০০০' },
    { name: 'Internal Medicine', occupancy: '85%', admissions: 65, avgStay: '৩.৫ দিন', revenue: '৳৫,২০,০০০' }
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
          <span className="demo-tag" style={{ background: '#e0f2fe', color: '#0284c7', borderColor: '#bae6fd' }}>
            হাসপাতাল অপারেশনাল মেট্রিক্স
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            হাসপাতাল অ্যানালিটিক্স ও বেড অকুপেন্সি রিপোর্ট
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            আইসিইউ অকুপেন্সি, গড় অবস্থানকাল (Average Length of Stay), ওটি ব্যবহার ও রেভিনিউ প্রবৃদ্ধি।
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.35rem' }}>
          {[
            { id: 'TODAY', label: 'আজ' },
            { id: '7_DAYS', label: '৭ দিন' },
            { id: '30_DAYS', label: '৩০ দিন' },
            { id: '1_YEAR', label: '১ বছর' }
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTimeFilter(t.id)}
              style={{
                padding: '0.4rem 0.8rem',
                borderRadius: '999px',
                border: timeFilter === t.id ? '1px solid #0284c7' : '1px solid #e2e8f0',
                background: timeFilter === t.id ? '#e0f2fe' : '#ffffff',
                color: timeFilter === t.id ? '#0284c7' : '#475569',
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

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
        <div style={{ background: '#ffffff', padding: '1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: '700' }}>গড় বেড অকুপেন্সি (Avg Occupancy)</div>
          <div style={{ fontSize: '1.6rem', fontWeight: '900', color: '#0284c7', marginTop: '0.3rem' }}>৭৭.২%</div>
          <div style={{ fontSize: '0.7rem', color: '#059669', fontWeight: '700', marginTop: '0.2rem' }}>+৪.৫% প্রবৃদ্ধি</div>
        </div>

        <div style={{ background: '#ffffff', padding: '1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: '700' }}>গড় অবস্থানকাল (Average Stay)</div>
          <div style={{ fontSize: '1.6rem', fontWeight: '900', color: '#7928ca', marginTop: '0.3rem' }}>৩.৬ দিন</div>
          <div style={{ fontSize: '0.7rem', color: '#7928ca', fontWeight: '700', marginTop: '0.2rem' }}>টার্নঅ্যারাউন্ড চমৎকার ✓</div>
        </div>

        <div style={{ background: '#ffffff', padding: '1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: '700' }}>আইসিইউ ব্যবহার হার (ICU Utilization)</div>
          <div style={{ fontSize: '1.6rem', fontWeight: '900', color: '#dc2626', marginTop: '0.3rem' }}>৭৫.০%</div>
          <div style={{ fontSize: '0.7rem', color: '#059669', fontWeight: '700', marginTop: '0.2rem' }}>৪ টি বেড রেডি</div>
        </div>

        <div style={{ background: '#ffffff', padding: '1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: '700' }}>মাসিক মোট রাজস্ব (Monthly Revenue)</div>
          <div style={{ fontSize: '1.6rem', fontWeight: '900', color: '#059669', marginTop: '0.3rem' }}>৳৩৭,৪০,০০০</div>
          <div style={{ fontSize: '0.7rem', color: '#059669', fontWeight: '700', marginTop: '0.2rem' }}>+১২.৮% বার্ষিক বৃদ্ধি</div>
        </div>
      </div>

      {/* Department Breakdown Table */}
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
          <TrendingUp size={18} color="#0284c7" />
          <h3 style={{ fontSize: '1rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
            বিভাগীয় কর্মক্ষমতা ও অকুপেন্সি চার্ট (Departmental Performance)
          </h3>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', textAlign: 'left', color: '#475569' }}>
                <th style={{ padding: '0.8rem' }}>বিভাগের নাম</th>
                <th style={{ padding: '0.8rem' }}>বেড অকুপেন্সি</th>
                <th style={{ padding: '0.8rem' }}>মোট ভর্তি রোগী</th>
                <th style={{ padding: '0.8rem' }}>গড় অবস্থানকাল</th>
                <th style={{ padding: '0.8rem', textAlign: 'right' }}>রাজস্ব আদায় (৳)</th>
              </tr>
            </thead>
            <tbody>
              {departmentPerformance.map((dept, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '0.85rem', fontWeight: '800', color: '#1e1b4b' }}>{dept.name}</td>
                  <td style={{ padding: '0.85rem', fontWeight: '800', color: '#0284c7' }}>{dept.occupancy}</td>
                  <td style={{ padding: '0.85rem', color: '#334155' }}>{dept.admissions} জন</td>
                  <td style={{ padding: '0.85rem', color: '#64748b' }}>{dept.avgStay}</td>
                  <td style={{ padding: '0.85rem', textAlign: 'right', fontWeight: '900', color: '#059669' }}>{dept.revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
