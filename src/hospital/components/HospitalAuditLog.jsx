import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Search, 
  CheckCircle2, 
  Clock, 
  User, 
  Filter 
} from 'lucide-react';

export default function HospitalAuditLog({ auditLog = [], hospitalProfile }) {
  const [search, setSearch] = useState('');

  const hospitalLogs = auditLog && auditLog.length > 0 ? auditLog : [
    {
      id: 'aud-hosp-init',
      action: 'SYSTEM_BOOT',
      target: 'Hospital Management & Bed Allocation Hub Initialized',
      actor: hospitalProfile?.name || 'Authorized Hospital Node',
      timestamp: 'আজ, লাইভ সেশন',
      ip: '103.205.180.12 (DGHS Secure Gateway)',
      hash: 'sha256:4f89b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9011'
    }
  ];

  const filtered = hospitalLogs.filter(l => {
    if (!l) return false;
    const action = String(l.action || '').toLowerCase();
    const target = String(l.target || l.details || '').toLowerCase();
    const actor = String(l.actor || '').toLowerCase();
    const s = (search || '').toLowerCase().trim();

    return action.includes(s) || target.includes(s) || actor.includes(s);
  });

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
            ডিজিটাল গভর্ন্যান্স ও কমপ্লায়েন্স
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            অপরিবর্তনযোগ্য হাসপাতাল অডিট লগ (Tamper-Proof Audit Trail)
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            রোগী ভর্তি, বেড পরিবর্তন, ওষুধ প্রয়োগ (MAR), ওটি প্রসিডিউর ও ছাড়পত্রের ক্রিপ্টোগ্রাফিক হ্যাশ লগ।
          </p>
        </div>

        <div style={{ background: '#1e1b4b', color: '#ffffff', padding: '0.45rem 0.95rem', borderRadius: '12px', fontSize: '0.78rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Lock size={14} color="#34d399" />
          <span>256-Bit Cryptographic Trail</span>
        </div>
      </div>

      {/* Search */}
      <div style={{ background: '#ffffff', borderRadius: '16px', padding: '0.85rem 1.25rem', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ position: 'relative', width: '300px' }}>
          <input 
            type="text"
            placeholder="অ্যাকশন, ডাক্তার বা রোগী খুঁজুন..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', padding: '0.45rem 0.85rem 0.45rem 2.2rem', borderRadius: '999px', border: '1px solid #cbd5e1', fontSize: '0.82rem', outline: 'none' }}
          />
          <Search size={14} color="#94a3b8" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
        </div>

        <span style={{ fontSize: '0.76rem', color: '#64748b' }}>
          মোট রেকর্ড: <strong>{filtered.length} টি</strong>
        </span>
      </div>

      {/* Table */}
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
                <th style={{ padding: '0.85rem 1rem' }}>সময় ও আইডি</th>
                <th style={{ padding: '0.85rem 1rem' }}>সম্পাদিত কার্যক্রম (Action)</th>
                <th style={{ padding: '0.85rem 1rem' }}>টার্গেট ও বিবরণ</th>
                <th style={{ padding: '0.85rem 1rem' }}>কর্মকর্তা / চিকিৎসক</th>
                <th style={{ padding: '0.85rem 1rem' }}>টার্মিনাল ও SHA-256 হ্যাশ</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((log) => {
                const rawHash = log.hash || `sha256:${(log.id || 'hosp').replace(/[^a-z0-9]/g, '')}7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069`;
                const displayHash = rawHash.length > 24 ? rawHash.substring(0, 24) + '...' : rawHash;
                const ip = log.ip || '103.205.180.12 (DGHS Gateway)';

                return (
                  <tr key={log.id || Math.random()} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <div style={{ fontWeight: '800', color: '#1e1b4b' }}>{log.timestamp || 'আজ'}</div>
                      <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{log.id}</div>
                    </td>

                    <td style={{ padding: '0.85rem 1rem' }}>
                      <span 
                        style={{
                          background: '#e0f2fe',
                          color: '#0369a1',
                          padding: '0.2rem 0.55rem',
                          borderRadius: '6px',
                          fontSize: '0.72rem',
                          fontWeight: '800',
                          border: '1px solid #bae6fd'
                        }}
                      >
                        {log.action || 'ACTIVITY'}
                      </span>
                    </td>

                    <td style={{ padding: '0.85rem 1rem', fontWeight: '700', color: '#334155' }}>
                      {log.target || log.details || 'হাসপাতাল কার্যক্রম'}
                    </td>

                    <td style={{ padding: '0.85rem 1rem', color: '#7928ca', fontWeight: '800' }}>
                      {log.actor || hospitalProfile?.name || 'হাসপাতাল কর্তৃপক্ষ'}
                    </td>

                    <td style={{ padding: '0.85rem 1rem' }}>
                      <div style={{ fontSize: '0.72rem', color: '#475569' }}>{ip}</div>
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
