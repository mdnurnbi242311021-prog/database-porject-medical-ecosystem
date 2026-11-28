import React from 'react';
import { Calendar, Clock, User, Phone, CheckCircle2, ArrowRight } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function FollowUpsManager() {
  const { appointments = [], prescriptions = [] } = useEcosystem();

  const followUpList = [
    ...appointments.map(a => ({
      id: a.id,
      patientName: a.patientName || 'রোগী',
      patientId: a.patientId || 'ME-BD-XXXXXX',
      phone: a.patientPhone || '০১৭XXXXXXXX',
      originalDate: a.date || 'আজ',
      followUpDate: a.date || 'আজ',
      reason: a.reason || a.department || 'নিয়মিত স্বাস্থ্য পর্যবেক্ষণ',
      status: a.status || 'Scheduled'
    })),
    ...prescriptions.filter(p => p.followUpDate).map(p => ({
      id: `rx-${p.id}`,
      patientName: p.patientName,
      patientId: p.patientId,
      phone: '০১৭XXXXXXXX',
      originalDate: p.date,
      followUpDate: p.followUpDate,
      reason: `প্রেসক্রিপশন #${p.id} ড্রাগ রেসপন্স রিভিউ`,
      status: 'Scheduled'
    }))
  ];

  return (
    <div style={{ padding: '0.5rem 0' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.3rem' }}>
          রোগী ফলো-আপ ও রিভিউ শিডিউল (Follow-ups Manager)
        </h2>
        <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
          দীর্ঘমেয়াদী স্বাস্থ্য পর্যবেক্ষণ ও টেস্ট রিপোর্ট পরবর্তী রিভিউ তালিকা।
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {followUpList.length === 0 ? (
          <div style={{ background: '#ffffff', borderRadius: '18px', padding: '3rem 2rem', textAlign: 'center', border: '1px solid #e2e8f0' }}>
            <Calendar size={40} color="#94a3b8" style={{ margin: '0 auto 0.75rem' }} />
            <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.3rem' }}>
              বর্তমানে কোনো ফলো-আপ শিডিউল নেই
            </h4>
            <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>
              রোগীদের কনসালটেশন সম্পন্ন হলে বা টেস্ট পরবর্তী ফলো-আপ তারিখ নির্ধারণ করলে তা এখানে তালিকাভুক্ত হবে।
            </p>
          </div>
        ) : (
          followUpList.map(item => (
          <div
            key={item.id}
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              border: '1px solid #e2e8f0',
              padding: '1.25rem 1.5rem',
              display: 'grid',
              gridTemplateColumns: '1.2fr 1fr auto',
              gap: '1rem',
              alignItems: 'center',
              boxShadow: '0 4px 12px rgba(0,0,0,0.02)'
            }}
            className="follow-up-row"
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                <User size={18} color="#0284c7" />
                <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1e1b4b' }}>
                  {item.patientName}
                </h4>
              </div>
              <div style={{ fontSize: '0.78rem', color: '#0284c7', fontFamily: 'monospace', fontWeight: '700' }}>
                {item.patientId} • {item.phone}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '0.25rem' }}>
                উদ্দেশ্য: <strong>{item.reason}</strong>
              </div>
            </div>

            <div style={{ fontSize: '0.82rem', color: '#475569', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Calendar size={14} color="#7928ca" />
                <span>ফলো-আপ তারিখ: <strong>{item.followUpDate}</strong></span>
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                পূর্ববর্তী ভিজিট: {item.originalDate}
              </div>
            </div>

            <div>
              <span 
                style={{
                  fontSize: '0.75rem',
                  fontWeight: '800',
                  padding: '0.25rem 0.65rem',
                  borderRadius: '999px',
                  background: item.status === 'Completed' ? '#d1fae5' : '#fef3c7',
                  color: item.status === 'Completed' ? '#065f46' : '#92400e'
                }}
              >
                {item.status}
              </span>
            </div>
          </div>
        )))}
      </div>

      <style>{`
        @media (max-width: 640px) {
          .follow-up-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
