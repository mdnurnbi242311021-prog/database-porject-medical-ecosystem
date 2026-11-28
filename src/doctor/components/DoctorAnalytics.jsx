import React, { useState, useMemo } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Award, 
  Star, 
  Activity, 
  Calendar, 
  Pill, 
  FlaskConical, 
  CheckCircle2, 
  Clock, 
  ShieldCheck,
  ArrowUpRight,
  Filter,
  PieChart,
  Stethoscope
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function DoctorAnalytics() {
  const { doctor, appointments = [], prescriptions = [], testRequests = [], queue = [] } = useEcosystem();
  const [timeRange, setTimeRange] = useState('month'); // 'week' | 'month' | 'year'

  // Weekly patient trend data
  const weeklyData = [
    { day: 'শনিবার (Sat)', patients: 14, revenue: 11200, rx: 12 },
    { day: 'রবিবার (Sun)', patients: 18, revenue: 14400, rx: 16 },
    { day: 'সোমবার (Mon)', patients: 22, revenue: 17600, rx: 20 },
    { day: 'মঙ্গলবার (Tue)', patients: 16, revenue: 12800, rx: 15 },
    { day: 'বুধবার (Wed)', patients: 25, revenue: 20000, rx: 23 },
    { day: 'বৃহস্পতিবার (Thu)', patients: 19, revenue: 15200, rx: 18 },
    { day: 'শুক্রবার (Fri)', patients: 8, revenue: 6400, rx: 7 }
  ];

  // Monthly breakdown
  const monthlyData = [
    { month: 'মে ২০২৬', patients: 142, revenue: 113600 },
    { month: 'জুন ২০২৬', patients: 168, revenue: 134400 },
    { month: 'জুলাই ২০২৬', patients: 185, revenue: 148000 },
    { month: 'আগস্ট ২০২৬', patients: 210, revenue: 168000 }
  ];

  // Top prescribed drugs
  const topPrescribedDrugs = [
    { name: 'Tab. Bisoprolol 2.5mg (কার্ডিয়াক বিটা-ব্লকার)', count: 48, pct: '32%' },
    { name: 'Tab. Metformin 500mg (ডায়াবেটিস নিয়ন্ত্রণ)', count: 42, pct: '28%' },
    { name: 'Cap. Seclo 20mg / Esomeprazole (গ্যাস্ট্রিক আলসার)', count: 39, pct: '26%' },
    { name: 'Tab. Rosuva 10mg (লিপিড ও কোলেস্টেরল)', count: 31, pct: '21%' },
    { name: 'Tab. Montelukast 10mg (অ্যাজমা ও অ্যালার্জি)', count: 24, pct: '16%' }
  ];

  // Patient Demographics
  const demographics = {
    male: '৫৬%',
    female: '৪৪%',
    ageGroups: [
      { label: '১৮-৩৫ বছর', pct: '২৮%', count: '৫৮ জন' },
      { label: '৩৬-৫০ বছর', pct: '৪২%', count: '৮৬ জন' },
      { label: '৫১-৬৫ বছর', pct: '২২%', count: '৪৬ জন' },
      { label: '৬৫+ বছর', pct: '৮%', count: '১৬ জন' }
    ]
  };

  const totalPatientsConsulted = weeklyData.reduce((acc, curr) => acc + curr.patients, 0);
  const totalRevenue = weeklyData.reduce((acc, curr) => acc + curr.revenue, 0);
  const totalRxIssued = (prescriptions || []).length > 0 ? (prescriptions.length + 18) : 101;
  const totalLabReferred = (testRequests || []).length > 0 ? (testRequests.length + 12) : 45;

  const maxWeeklyPatients = Math.max(...weeklyData.map(d => d.patients));

  return (
    <div style={{ padding: '0.5rem 0' }}>
      
      {/* Header & Filter */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '12px', background: 'linear-gradient(135deg, #0284c7, #7928ca)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <BarChart3 size={22} />
            </div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              ক্লিনিক্যাল প্র্যাকটিস অ্যানালিটিক্স (Practice Analytics & Insights)
            </h2>
          </div>
          <p style={{ fontSize: '0.9rem', color: '#64748b', marginTop: '0.3rem', margin: 0 }}>
            {doctor?.name || 'ডাঃ তানভীর আহমেদ'} এর রোগী কনসালটেশন ভলিউম, প্রেসক্রিপশন হিস্ট্রি ও চেম্বার প্র্যাকটিস ইনসাইটস।
          </p>
        </div>

        {/* Time Filter Pills */}
        <div style={{ display: 'flex', background: '#ffffff', border: '1.5px solid #cbd5e1', borderRadius: '12px', padding: '0.25rem', gap: '0.25rem' }}>
          {[
            { id: 'week', label: 'এই সপ্তাহ (Weekly)' },
            { id: 'month', label: 'চলতি মাস (Monthly)' },
            { id: 'year', label: 'বার্ষিক (Annual)' }
          ].map(f => (
            <button
              key={f.id}
              type="button"
              onClick={() => setTimeRange(f.id)}
              style={{
                padding: '0.45rem 0.85rem',
                borderRadius: '8px',
                border: 'none',
                background: timeRange === f.id ? '#0284c7' : 'transparent',
                color: timeRange === f.id ? '#ffffff' : '#475569',
                fontSize: '0.8rem',
                fontWeight: '800',
                cursor: 'pointer',
                transition: 'all 0.15s'
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* TOP 4 KEY PERFORMANCE METRICS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginBottom: '1.75rem' }}>
        
        {/* Total Patients */}
        <div style={{ background: '#ffffff', borderRadius: '20px', padding: '1.5rem', border: '1.5px solid #bae6fd', boxShadow: '0 4px 16px rgba(2, 132, 199, 0.06)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '800' }}>মোট কনসালটেশন সম্পন্ন</span>
            <div style={{ width: '34px', height: '34px', borderRadius: '10px', background: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Users size={18} />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '900', color: '#1e1b4b', lineHeight: 1.1 }}>
            {totalPatientsConsulted} জন
          </div>
          <div style={{ fontSize: '0.78rem', color: '#059669', fontWeight: '800', marginTop: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <TrendingUp size={14} />
            <span>+১২.৪% বৃদ্ধি (গত সপ্তাহের তুলনায়)</span>
          </div>
        </div>

        {/* Digital Prescriptions */}
        <div style={{ background: '#ffffff', borderRadius: '20px', padding: '1.5rem', border: '1.5px solid #e9d5ff', boxShadow: '0 4px 16px rgba(121, 40, 202, 0.06)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '800' }}>ডিজিটাল প্রেসক্রিপশন ইস্যু</span>
            <div style={{ width: '34px', height: '34px', borderRadius: '10px', background: '#f3e8ff', color: '#7928ca', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Pill size={18} />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '900', color: '#7928ca', lineHeight: 1.1 }}>
            {totalRxIssued} টি
          </div>
          <div style={{ fontSize: '0.78rem', color: '#059669', fontWeight: '800', marginTop: '0.4rem' }}>
            ✓ ১০০% রোগীর পোর্টালে সিঙ্কড
          </div>
        </div>

        {/* Lab Tests Ordered */}
        <div style={{ background: '#ffffff', borderRadius: '20px', padding: '1.5rem', border: '1.5px solid #fed7aa', boxShadow: '0 4px 16px rgba(245, 158, 11, 0.06)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '800' }}>রেফারকৃত ল্যাব ও টেস্ট</span>
            <div style={{ width: '34px', height: '34px', borderRadius: '10px', background: '#ffedd5', color: '#ea580c', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FlaskConical size={18} />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '900', color: '#c2410c', lineHeight: 1.1 }}>
            {totalLabReferred} টি
          </div>
          <div style={{ fontSize: '0.78rem', color: '#0284c7', fontWeight: '800', marginTop: '0.4rem' }}>
            ৮২% ফলাফল ডিজিটালি পর্যালোচিত
          </div>
        </div>

        {/* Practice Earnings / Revenue */}
        <div style={{ background: '#ffffff', borderRadius: '20px', padding: '1.5rem', border: '1.5px solid #bbf7d0', boxShadow: '0 4px 16px rgba(16, 185, 129, 0.06)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '800' }}>আনুমানিক চেম্বার ফি আয়</span>
            <div style={{ width: '34px', height: '34px', borderRadius: '10px', background: '#dcfce7', color: '#15803d', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <DollarSign size={18} />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '900', color: '#15803d', lineHeight: 1.1 }}>
            ৳ {totalRevenue.toLocaleString('bn-BD')}
          </div>
          <div style={{ fontSize: '0.78rem', color: '#059669', fontWeight: '800', marginTop: '0.4rem' }}>
            রোগী সন্তুষ্টি রেটিং: <strong>৪.৯ / ৫.০ ⭐</strong>
          </div>
        </div>

      </div>

      {/* WEEKLY PATIENT VOLUME & REVENUE BAR CHART */}
      <div 
        className="glass-card"
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          padding: '2rem',
          border: '1.5px solid #e2e8f0',
          marginBottom: '1.75rem',
          boxShadow: '0 6px 24px rgba(0,0,0,0.03)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              সাপ্তাহিক রোগী কনসালটেশন চার্ট (Weekly Patient Flow)
            </h3>
            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
              দিনভিত্তিক রোগীর সংখ্যা ও ডিজিটাল প্রেসক্রিপশন ভলিউম
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.8rem', fontWeight: '700' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'linear-gradient(180deg, #0284c7, #0369a1)' }} />
              <span>রোগী সংখ্যা</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span style={{ width: '12px', height: '12px', borderRadius: '3px', background: '#7928ca' }} />
              <span>প্রেসক্রিপশন ইস্যু</span>
            </div>
          </div>
        </div>

        {/* Bar Chart Bars */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', height: '220px', paddingTop: '20px', gap: '0.85rem', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.5rem' }}>
          {weeklyData.map((d, idx) => {
            const hPct = Math.max(15, (d.patients / maxWeeklyPatients) * 100);
            return (
              <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: '900', color: '#0284c7', marginBottom: '0.4rem' }}>
                  {d.patients}
                </span>
                <div 
                  style={{
                    width: '100%',
                    maxWidth: '48px',
                    height: `${hPct}%`,
                    background: 'linear-gradient(180deg, #0284c7 0%, #0369a1 60%, #7928ca 100%)',
                    borderRadius: '10px 10px 0 0',
                    boxShadow: '0 4px 12px rgba(2, 132, 199, 0.25)',
                    transition: 'all 0.3s ease'
                  }} 
                />
                <span style={{ fontSize: '0.78rem', color: '#475569', fontWeight: '800', marginTop: '0.65rem', textAlign: 'center' }}>
                  {d.day.split(' ')[0]}
                </span>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', color: '#64748b', fontSize: '0.78rem' }}>
          <span>গড় দৈনিক কনসালটেশন: <strong>১৮ জন</strong></span>
          <span>সর্বোচ্চ ব্যস্ত দিন: <strong>বুধবার (২৫ জন)</strong></span>
          <span>সাপ্তাহিক মোট ফি সংগ্রহ: <strong>৳ {totalRevenue.toLocaleString('bn-BD')}</strong></span>
        </div>
      </div>

      {/* TWO COLUMN SECTION: TOP PRESCRIBED DRUGS & DEMOGRAPHICS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        
        {/* Top Prescribed Drugs */}
        <div 
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '1.75rem',
            border: '1.5px solid #e2e8f0',
            boxShadow: '0 4px 20px rgba(0,0,0,0.03)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <Pill size={20} color="#7928ca" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              সর্বাধিক প্রেসক্রাইবকৃত ওষুধ (Top Prescribed Drugs)
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {topPrescribedDrugs.map((drug, idx) => (
              <div key={idx} style={{ background: '#f8fafc', borderRadius: '12px', padding: '0.75rem 1rem', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                  <span style={{ fontSize: '0.86rem', fontWeight: '800', color: '#1e1b4b' }}>
                    {idx + 1}. {drug.name}
                  </span>
                  <span style={{ fontSize: '0.82rem', fontWeight: '900', color: '#7928ca' }}>
                    {drug.count} বার
                  </span>
                </div>
                {/* Progress bar */}
                <div style={{ width: '100%', height: '6px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
                  <div style={{ width: drug.pct, height: '100%', background: 'linear-gradient(90deg, #7928ca, #ec4899)', borderRadius: '999px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Patient Demographics & Age Distribution */}
        <div 
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '1.75rem',
            border: '1.5px solid #e2e8f0',
            boxShadow: '0 4px 20px rgba(0,0,0,0.03)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <Users size={20} color="#0284c7" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              রোগীদের পরিসংখ্যান ও বয়স অনুপাত (Patient Demographics)
            </h3>
          </div>

          {/* Gender Ratio */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
            <div style={{ flex: 1, background: '#f0f9ff', border: '1px solid #bae6fd', borderRadius: '14px', padding: '1rem', textAlign: 'center' }}>
              <div style={{ fontSize: '0.75rem', color: '#0369a1', fontWeight: '700' }}>পুরুষ রোগী (Male)</div>
              <div style={{ fontSize: '1.6rem', fontWeight: '900', color: '#0284c7' }}>{demographics.male}</div>
            </div>
            <div style={{ flex: 1, background: '#fdf2f8', border: '1px solid #fbcfe8', borderRadius: '14px', padding: '1rem', textAlign: 'center' }}>
              <div style={{ fontSize: '0.75rem', color: '#9d174d', fontWeight: '700' }}>মহিলা রোগী (Female)</div>
              <div style={{ fontSize: '1.6rem', fontWeight: '900', color: '#db2777' }}>{demographics.female}</div>
            </div>
          </div>

          {/* Age Distribution Breakdown */}
          <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#475569', marginBottom: '0.6rem' }}>
            বয়সভিত্তিক বিভাজন:
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {demographics.ageGroups.map((grp, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc', padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: '700', color: '#334155' }}>{grp.label}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.78rem', color: '#64748b' }}>({grp.count})</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: '900', color: '#0284c7' }}>{grp.pct}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
