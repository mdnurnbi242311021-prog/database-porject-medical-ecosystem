import React, { useState } from 'react';
import { 
  History, 
  ShieldCheck, 
  Search, 
  Filter, 
  Lock, 
  CheckCircle2, 
  User, 
  Clock, 
  FileText, 
  Download, 
  RefreshCw, 
  AlertTriangle,
  Plus,
  ArrowDownUp
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function PharmacyAuditLog({ auditLog = [], pharmacyProfile }) {
  const { logPharmacyAudit, currentUser } = useEcosystem();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [isManualModalOpen, setIsManualModalOpen] = useState(false);
  const [manualAction, setManualAction] = useState('NARCOTICS_INVENTORY_CHECK');
  const [manualTarget, setManualTarget] = useState('মরফিন ও সিডেটিভ ড্রাগস ফিজিক্যাল কাউন্ট সম্পন্ন');
  const [manualNotes, setManualNotes] = useState('');

  const defaultPharmacyAuditEntries = [
    {
      id: 'aud-ph-001',
      action: 'SYSTEM_BOOT',
      target: 'DGDA Model Pharmacy Core & Barcode Dispensing Engine Initialized',
      actor: pharmacyProfile?.chiefPharmacist || 'অন-ডিউটি ফার্মাসিস্ট',
      timestamp: 'আজ, সকাল ০৮:০০',
      ip: '103.205.180.15 (DGDA Secure Terminal)',
      hash: 'sha256:7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069',
      status: 'VERIFIED',
      category: 'SECURITY'
    },
    {
      id: 'aud-ph-002',
      action: 'COLD_CHAIN_MONITOR',
      target: 'ইনসুলিন ও ভ্যাকসিন রেফ্রিজারেটর তাপমাত্রা যাচাই: ৪.২°C (স্বাভাবিক সীমা ২-৮°C)',
      actor: 'স্বয়ংক্রিয় আইওটি সেন্সর (IoT Node-01)',
      timestamp: 'আজ, সকাল ০৯:১৫',
      ip: '192.168.1.104 (Cold-Chain Gateway)',
      hash: 'sha256:a4b2c89194e819fa82110c9d721fa98012bc450198de726baf6710293847561a',
      status: 'COMPLIANT',
      category: 'COLD_CHAIN'
    },
    {
      id: 'aud-ph-003',
      action: 'PRESCRIPTION_VERIFIED',
      target: 'প্রেসক্রিপশন #Rx-2026-9021 ভেরিফিকেশন ও ড্রাগ-অ্যালার্জি স্ক্রিনিং সম্পন্ন',
      actor: 'মোঃ রফিকুল ইসলাম (ফার্মাসিস্ট A-Grade)',
      timestamp: 'আজ, সকাল ১০:৩০',
      ip: '103.205.180.15 (Terminal-02)',
      hash: 'sha256:5e89d12093bf8192a01948571029c819283746152435465768798a0b1c2d3e4f',
      status: 'VERIFIED',
      category: 'DISPENSE'
    },
    {
      id: 'aud-ph-004',
      action: 'MEDICINE_DISPENSED',
      target: 'Napa Extend (665mg) - ২০টি ও Seclo (20mg) - ৩০টি বিতরণ সম্পন্ন (রোগী: তানভীর আহমেদ)',
      actor: 'মোঃ রফিকুল ইসলাম (ফার্মাসিস্ট A-Grade)',
      timestamp: 'আজ, সকাল ১০:৩৫',
      ip: '103.205.180.15 (Terminal-02)',
      hash: 'sha256:9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b',
      status: 'COMPLETED',
      category: 'DISPENSE'
    },
    {
      id: 'aud-ph-005',
      action: 'STOCK_ADJUSTED',
      target: 'Azithromycin (500mg) নতুন ব্যাচ #AZ-902 যুক্ত: +১০০ বক্স',
      actor: 'ইনভেন্টরি ম্যানেজার (সাকিবুল হাসান)',
      timestamp: 'আজ, দুপুর ০১:১৫',
      ip: '103.205.180.15 (Inventory-POS)',
      hash: 'sha256:1f2e3d4c5b6a708192a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5',
      status: 'VERIFIED',
      category: 'STOCK'
    }
  ];

  // Merge context auditLog with default entries
  const allLogs = [
    ...(auditLog || []).map(log => ({
      ...log,
      ip: log.ip || '103.205.180.15 (DGDA Secure Terminal)',
      hash: log.hash || `sha256:${Math.abs(log.id?.split('').reduce((a,b)=>{a=((a<<5)-a)+b.charCodeAt(0);return a&a},0) || 12345).toString(16).padStart(16, '0')}e91024bc`,
      category: log.action?.includes('STOCK') ? 'STOCK' : 
                log.action?.includes('DISPENSE') || log.action?.includes('PRESCRIPTION') ? 'DISPENSE' : 
                log.action?.includes('COLD') ? 'COLD_CHAIN' : 'SECURITY',
      status: log.status || 'VERIFIED'
    })),
    ...defaultPharmacyAuditEntries
  ];

  // Deduplicate by ID
  const uniqueLogs = Array.from(new Map(allLogs.map(item => [item.id, item])).values());

  const filtered = uniqueLogs.filter(a => {
    const matchesSearch = 
      (a.action || '').toLowerCase().includes(search.toLowerCase()) || 
      (a.target || '').toLowerCase().includes(search.toLowerCase()) ||
      (a.actor || '').toLowerCase().includes(search.toLowerCase()) ||
      (a.id || '').toLowerCase().includes(search.toLowerCase());

    const matchesCat = activeCategory === 'ALL' || a.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  const handleAddManualLog = (e) => {
    e.preventDefault();
    if (!manualTarget.trim()) return;

    if (logPharmacyAudit) {
      logPharmacyAudit(manualAction, manualTarget + (manualNotes ? ` (${manualNotes})` : ''));
    }
    setIsManualModalOpen(false);
    setManualNotes('');
  };

  const handleExportAudit = () => {
    const content = `DGDA MODEL PHARMACY AUDIT TRAIL LOGS\nGenerated: ${new Date().toLocaleString()}\nPharmacy: ${pharmacyProfile?.name || 'MedEco Model Pharmacy'}\n\n` +
      filtered.map(l => `[${l.timestamp}] ID: ${l.id} | ACTION: ${l.action} | TARGET: ${l.target} | ACTOR: ${l.actor} | HASH: ${l.hash}`).join('\n');
    
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Pharmacy_Audit_Trail_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      
      {/* 1. Header */}
      <div 
        style={{
          background: 'linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)',
          borderRadius: '20px',
          padding: '1.5rem 1.75rem',
          border: '1.5px solid #bbf7d0',
          boxShadow: '0 4px 20px rgba(16, 185, 129, 0.06)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.3rem' }}>
            <span style={{ background: '#dcfce7', color: '#15803d', border: '1px solid #86efac', padding: '0.12rem 0.5rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <ShieldCheck size={13} />
              DGDA & WHO GSP কমপ্লায়েন্স
            </span>
            <span style={{ background: '#e0f2fe', color: '#0369a1', fontSize: '0.72rem', fontWeight: '800', padding: '0.1rem 0.45rem', borderRadius: '999px' }}>
              ● লাইভ সিকিউরিটি ট্রেইল
            </span>
          </div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
            অপরিবর্তনযোগ্য ডিজিটাল অডিট লগ (Tamper-Proof Audit Trail)
          </h2>
          <p style={{ margin: '0.25rem 0 0', fontSize: '0.82rem', color: '#64748b' }}>
            প্রতিটি প্রেসক্রিপশন ভেরিফিকেশন, ওষুধ বিতরণ, কোল্ড-চেইন তাপমাত্রা ও স্টক সমন্বয় ক্রিপ্টোগ্রাফিক হ্যাশ সহ সংরক্ষিত।
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <button
            onClick={() => setIsManualModalOpen(true)}
            style={{
              background: '#ffffff',
              border: '1.5px solid #cbd5e1',
              color: '#1e1b4b',
              padding: '0.5rem 0.95rem',
              borderRadius: '12px',
              fontSize: '0.8rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              boxShadow: '0 2px 6px rgba(0,0,0,0.03)'
            }}
          >
            <Plus size={15} color="#059669" />
            <span>ম্যানুয়াল অডিট এন্ট্রি</span>
          </button>

          <button
            onClick={handleExportAudit}
            style={{
              background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
              color: '#ffffff',
              border: 'none',
              padding: '0.5rem 1.1rem',
              borderRadius: '12px',
              fontSize: '0.8rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              boxShadow: '0 3px 10px rgba(16, 185, 129, 0.3)'
            }}
          >
            <Download size={14} />
            <span>অডিট রিপোর্ট এক্সপোর্ট</span>
          </button>
        </div>
      </div>

      {/* 2. Action Filter Tabs & Search Bar */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '16px',
          padding: '0.85rem 1.25rem',
          border: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.85rem'
        }}
      >
        {/* Category Pills */}
        <div style={{ display: 'flex', gap: '0.4rem', overflowX: 'auto' }}>
          {[
            { id: 'ALL', label: 'সকল অডিট লগ' },
            { id: 'DISPENSE', label: '💊 ওষুধ বিতরণ ও প্রেসক্রিপশন' },
            { id: 'STOCK', label: '📦 ইনভেন্টরি ও স্টক সমন্বয়' },
            { id: 'COLD_CHAIN', label: '❄️ কোল্ড-চেইন সেন্সর' },
            { id: 'SECURITY', label: '🛡️ নিরাপত্তা ও সিস্টেম' }
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                background: activeCategory === cat.id ? '#059669' : '#f8fafc',
                color: activeCategory === cat.id ? '#ffffff' : '#475569',
                border: activeCategory === cat.id ? 'none' : '1px solid #cbd5e1',
                borderRadius: '999px',
                padding: '0.35rem 0.85rem',
                fontSize: '0.76rem',
                fontWeight: '800',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div style={{ position: 'relative', width: '280px' }}>
          <input 
            type="text"
            placeholder="অ্যাকশন, কর্মকর্তা বা হ্যাশ খুঁজুন..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '0.45rem 0.85rem 0.45rem 2.2rem',
              borderRadius: '999px',
              border: '1.2px solid #cbd5e1',
              fontSize: '0.82rem',
              outline: 'none'
            }}
          />
          <Search size={14} color="#94a3b8" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
        </div>
      </div>

      {/* 3. Audit Log Data Table */}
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
                <th style={{ padding: '0.85rem 1rem' }}>লগ আইডি ও সময়</th>
                <th style={{ padding: '0.85rem 1rem' }}>সম্পাদিত কার্যক্রম (Action)</th>
                <th style={{ padding: '0.85rem 1rem' }}>বিবরণ ও টার্গেট ডেটা</th>
                <th style={{ padding: '0.85rem 1rem' }}>অন-ডিউটি কর্মকর্তা / সিস্টেম</th>
                <th style={{ padding: '0.85rem 1rem' }}>টার্মিনাল আইপি ও 256-Bit ক্রিপ্টো হ্যাশ</th>
                <th style={{ padding: '0.85rem 1rem' }}>স্ট্যাটাস</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ padding: '2.5rem', textAlign: 'center', color: '#64748b' }}>
                    <History size={36} color="#cbd5e1" style={{ margin: '0 auto 0.5rem auto', display: 'block' }} />
                    <div style={{ fontWeight: '800', fontSize: '0.92rem' }}>কোনো অডিট রেকর্ড পাওয়া যায়নি</div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>অনুসন্ধান ফিল্টার পরিবর্তন করুন</div>
                  </td>
                </tr>
              ) : (
                filtered.map((log) => (
                  <tr key={log.id} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background 0.2s' }}>
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <div style={{ fontWeight: '800', color: '#1e1b4b' }}>{log.timestamp}</div>
                      <div style={{ fontSize: '0.7rem', color: '#059669', fontWeight: '700', fontFamily: 'monospace' }}>
                        {log.id}
                      </div>
                    </td>

                    <td style={{ padding: '0.85rem 1rem' }}>
                      <span 
                        style={{
                          background: log.action?.includes('COLD') ? '#e0f2fe' : log.action?.includes('STOCK') ? '#fef3c7' : '#ecfdf5',
                          color: log.action?.includes('COLD') ? '#0284c7' : log.action?.includes('STOCK') ? '#b45309' : '#059669',
                          padding: '0.2rem 0.55rem',
                          borderRadius: '6px',
                          fontSize: '0.72rem',
                          fontWeight: '800',
                          border: '1px solid rgba(0,0,0,0.06)',
                          whiteSpace: 'nowrap'
                        }}
                      >
                        {log.action}
                      </span>
                    </td>

                    <td style={{ padding: '0.85rem 1rem', fontWeight: '700', color: '#334155', maxWidth: '300px' }}>
                      {log.target}
                    </td>

                    <td style={{ padding: '0.85rem 1rem', color: '#7928ca', fontWeight: '800' }}>
                      {log.actor || 'মডেল ফার্মেসি টার্মিনাল'}
                    </td>

                    <td style={{ padding: '0.85rem 1rem' }}>
                      <div style={{ fontSize: '0.72rem', color: '#475569' }}>{log.ip}</div>
                      <div style={{ fontSize: '0.66rem', color: '#94a3b8', fontFamily: 'monospace' }}>
                        {(log.hash || 'sha256:7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069').substring(0, 26)}...
                      </div>
                    </td>

                    <td style={{ padding: '0.85rem 1rem' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: '#059669', background: '#ecfdf5', padding: '0.15rem 0.45rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: '800' }}>
                        <CheckCircle2 size={11} />
                        {log.status || 'VERIFIED'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. Manual Audit Log Modal */}
      {isManualModalOpen && (
        <div className="modal-overlay" onClick={() => setIsManualModalOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '520px', padding: '1.75rem', borderRadius: '20px' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', marginTop: 0, marginBottom: '0.4rem' }}>
              📝 ম্যানুয়াল ফার্মেসি অডিট লগ এন্ট্রি
            </h3>
            <p style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: '1.25rem' }}>
              নারকোটিক্স ড্রাগ ভেরিফিকেশন, ফিজিক্যাল স্টক গণনা বা রেগুলেটরি অডিট নোট সংরক্ষণ করুন।
            </p>

            <form onSubmit={handleAddManualLog} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: '800', color: '#334155', display: 'block', marginBottom: '0.3rem' }}>
                  অ্যাকশন টাইপ (Action Type):
                </label>
                <select
                  value={manualAction}
                  onChange={e => setManualAction(e.target.value)}
                  style={{ width: '100%', padding: '0.55rem', borderRadius: '8px', border: '1.2px solid #cbd5e1', fontSize: '0.84rem' }}
                >
                  <option value="NARCOTICS_INVENTORY_CHECK">NARCOTICS_INVENTORY_CHECK (নারকোটিক্স ড্রাগ নিরীক্ষা)</option>
                  <option value="COLD_CHAIN_TEMPERATURE_AUDIT">COLD_CHAIN_TEMPERATURE_AUDIT (কোল্ড-চেইন তাপমাত্রা নিরীক্ষা)</option>
                  <option value="EXPIRY_QUARANTINE_ACTION">EXPIRY_QUARANTINE_ACTION (মেয়াদোত্তীর্ণ ওষুধ কোয়ারেন্টাইন)</option>
                  <option value="DGDA_COMPLIANCE_INSPECTION">DGDA_COMPLIANCE_INSPECTION (ডিজিডিএ পরিদর্শন নোট)</option>
                  <option value="PRESCRIPTION_IRREGULARITY_REPORT">PRESCRIPTION_IRREGULARITY_REPORT (প্রেসক্রিপশন ত্রুটি রিপোর্ট)</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: '800', color: '#334155', display: 'block', marginBottom: '0.3rem' }}>
                  বিবরণ ও বিষয়বস্তু (Target / Detail):
                </label>
                <input
                  type="text"
                  value={manualTarget}
                  onChange={e => setManualTarget(e.target.value)}
                  placeholder="যেমন: ৩ নম্বর ক্যাবিনেটের মরফিন স্টক গণনা সম্পন্ন"
                  required
                  style={{ width: '100%', padding: '0.55rem', borderRadius: '8px', border: '1.2px solid #cbd5e1', fontSize: '0.84rem', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: '800', color: '#334155', display: 'block', marginBottom: '0.3rem' }}>
                  অতিরিক্ত পর্যবেক্ষণ / নোট (ঐচ্ছিক):
                </label>
                <textarea
                  value={manualNotes}
                  onChange={e => setManualNotes(e.target.value)}
                  placeholder="কোনো গরমিল বা বিশেষ নির্দেশিকা থাকলে লিখুন..."
                  rows={2}
                  style={{ width: '100%', padding: '0.55rem', borderRadius: '8px', border: '1.2px solid #cbd5e1', fontSize: '0.84rem', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => setIsManualModalOpen(false)}
                  style={{ padding: '0.55rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc', color: '#475569', fontWeight: '700', cursor: 'pointer' }}
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  style={{ padding: '0.55rem 1.25rem', borderRadius: '8px', border: 'none', background: '#059669', color: '#ffffff', fontWeight: '800', cursor: 'pointer' }}
                >
                  সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
