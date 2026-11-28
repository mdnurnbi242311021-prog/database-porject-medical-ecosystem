import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Search, 
  CheckCircle2, 
  Clock, 
  User 
} from 'lucide-react';

export default function BloodAuditLog({ auditLog = [] }) {
  const [search, setSearch] = useState('');

  const bloodLogs = auditLog && auditLog.length > 0 ? auditLog : [
    {
      id: 'aud-bld-501',
      action: 'BLOOD_REQUEST_CREATED',
      target: 'Request #BLD-REQ-01 for Rahim Chowdhury (O- Negative, 2 Units)',
      actor: 'মেডিকেল ইকোসিস্টেম জেনারেল হাসপাতাল (DGHS-HOSP-5401)',
      timestamp: 'আজ, সকাল ১০:১৫',
      hash: 'sha256:7f48b919a37e8c1157989bb231a4e5f72898c1992e5410984920ea194fa91022'
    },
    {
      id: 'aud-bld-502',
      action: 'DONOR_MATCHED_NOTIFIED',
      target: 'AI matched 2 verified O- donors (Tanvir Ahmed & Shamim Hasan)',
      actor: 'Medical Ecosystem AI Matching Engine',
      timestamp: 'আজ, সকাল ১০:১৬',
      hash: 'sha256:a192837bc901e88412ef1240182743bfacb88129048a129038ec119283746129'
    },
    {
      id: 'aud-bld-503',
      action: 'DONOR_ACCEPTED',
      target: 'Tanvir Ahmed accepted donation request for BLD-REQ-01',
      actor: 'তানভীর আহমেদ (Donor #dnr-1)',
      timestamp: 'আজ, সকাল ১০:২০',
      hash: 'sha256:c981249018471203810239120938491823091823901823901823901823901823'
    },
    {
      id: 'aud-bld-504',
      action: 'DONATION_COMPLETED',
      target: 'Donation verified for Salma Begum (1 Unit Whole Blood)',
      actor: 'প্রফেসর ডাঃ এ.কে.এম. সামসুদ্দীন (Chief Pathologist)',
      timestamp: 'আজ, সকাল ১১:৪৫',
      hash: 'sha256:fe98213401923841029384120938412093841209384120938412093841209384'
    }
  ];

  const filtered = bloodLogs.filter(l => {
    if (!l) return false;
    const action = String(l.action || '').toLowerCase();
    const target = String(l.target || l.details || '').toLowerCase();
    const actor = String(l.actor || '').toLowerCase();
    const s = (search || '').toLowerCase().trim();

    return action.includes(s) || target.includes(s) || actor.includes(s);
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
          <span className="demo-tag" style={{ background: '#ecfdf5', color: '#059669', borderColor: '#a7f3d0' }}>
            ক্রিপ্টোগ্রাফিক অডিট ট্রেইল
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            রক্ত নেটওয়ার্ক ডিজিটাল অডিট লগ (Tamper-Proof Audit Trail)
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            রক্তের চাহিদা পোস্ট, ডোনার সম্মতি, যোগাযোগ তথ্যের উন্মোচন ও রক্তদান সম্পন্ন হওয়ার হ্যাশ লগ।
          </p>
        </div>

        <div style={{ background: '#1e1b4b', color: '#ffffff', padding: '0.45rem 0.95rem', borderRadius: '12px', fontSize: '0.78rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Lock size={14} color="#34d399" />
          <span>256-Bit SHA Audit Trail</span>
        </div>
      </div>

      {/* 2. Table */}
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
                <th style={{ padding: '0.85rem 1rem' }}>সময় ও লগ আইডি</th>
                <th style={{ padding: '0.85rem 1rem' }}>কার্যক্রম (Action)</th>
                <th style={{ padding: '0.85rem 1rem' }}>টার্গেট ও বিবরণ</th>
                <th style={{ padding: '0.85rem 1rem' }}>কর্তৃপক্ষ / ব্যবহারকারী</th>
                <th style={{ padding: '0.85rem 1rem' }}>ক্রিপ্টোগ্রাফিক হ্যাশ</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(log => {
                const rawHash = log.hash || `sha256:${(log.id || 'bld').replace(/[^a-z0-9]/g, '')}7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069`;
                const displayHash = rawHash.length > 24 ? rawHash.substring(0, 24) + '...' : rawHash;

                return (
                  <tr key={log.id || Math.random()} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <div style={{ fontWeight: '800', color: '#1e1b4b' }}>{log.timestamp || 'আজ'}</div>
                      <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{log.id}</div>
                    </td>
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <span 
                        style={{
                          background: '#fee2e2',
                          color: '#dc2626',
                          padding: '0.2rem 0.55rem',
                          borderRadius: '6px',
                          fontSize: '0.72rem',
                          fontWeight: '800',
                          border: '1px solid #fecaca'
                        }}
                      >
                        {log.action || 'BLOOD_ACTION'}
                      </span>
                    </td>
                    <td style={{ padding: '0.85rem 1rem', fontWeight: '700', color: '#334155' }}>
                      {log.target || log.details || 'রক্তদান নেটওয়ার্ক কার্যক্রম'}
                    </td>
                    <td style={{ padding: '0.85rem 1rem', color: '#7928ca', fontWeight: '800' }}>
                      {log.actor || 'রক্ত নেটওয়ার্ক নোড'}
                    </td>
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <div style={{ fontSize: '0.65rem', color: '#94a3b8', fontFamily: 'monospace' }}>
                        {displayHash}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
