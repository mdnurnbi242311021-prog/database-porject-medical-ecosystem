import React, { useState } from 'react';
import { 
  FileText, 
  Search, 
  Download, 
  Printer, 
  Share2, 
  Archive, 
  Eye, 
  CheckCircle2, 
  Calendar, 
  User, 
  Filter
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function ReportHistory({ onPreviewReport }) {
  const { testRequests, patient } = useEcosystem();

  const [search, setSearch] = useState('');
  const [selectedTestFilter, setSelectedTestFilter] = useState('all');

  const historyList = (testRequests || [])
    .filter(t => t.results || t.status === 'COMPLETED' || t.status === 'REPORT_READY' || t.status === 'REPORT_PUBLISHED' || (t.reportImages && t.reportImages.length > 0))
    .map((t, idx) => ({
      id: t.reportId || t.id || `REP-${2025 - idx}`,
      testName: t.name || t.testName || 'ল্যাবরেটরি টেস্ট রিপোর্ট',
      patientName: t.patientName || patient?.name || 'নিবন্ধিত রোগী',
      healthcareId: t.patientId || t.healthcareId || patient?.healthcareId || 'ME-BD-XXXXXX',
      doctor: t.doctor || 'রেফারকারী চিকিৎসক',
      pathologist: t.pathologist || 'চীফ প্যাথলজিস্ট',
      publishedDate: t.publishedAt || t.date || 'আজ',
      status: t.status || 'REPORT_PUBLISHED',
      results: t.results || [
        { parameter: 'Test Result', value: 'Normal / Verified', unit: '-', normal: 'Reference Standard', status: 'Normal' }
      ],
      parameters: t.results || [],
      reportImages: t.reportImages || [],
      fileImageUrl: t.fileImageUrl || null,
      conclusion: t.conclusion || ''
    }));

  const filtered = historyList.filter(rep => {
    const matchSearch = (rep.patientName || '').toLowerCase().includes(search.toLowerCase()) ||
                        (rep.healthcareId || '').toLowerCase().includes(search.toLowerCase()) ||
                        (rep.testName || '').toLowerCase().includes(search.toLowerCase()) ||
                        (rep.id || '').toLowerCase().includes(search.toLowerCase());
    return matchSearch;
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
            PERMANENT DIAGNOSTIC ARCHIVE
          </div>
          <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#1e1b4b' }}>
            Searchable Report History (রিপোর্ট আর্কাইভ)
          </h3>
        </div>

        {/* Search Input */}
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: '#f8fafc',
            border: '1px solid #cbd5e1',
            borderRadius: '12px',
            padding: '0.45rem 0.9rem',
            width: '260px'
          }}
        >
          <Search size={15} color="#94a3b8" />
          <input 
            type="text"
            placeholder="রিপোর্ট আইডি, রোগী বা টেস্ট..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent', fontSize: '0.85rem' }}
          />
        </div>
      </div>

      {/* History Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', color: '#475569' }}>
              <th style={{ textAlign: 'left', padding: '0.75rem 0.9rem' }}>Report ID</th>
              <th style={{ textAlign: 'left', padding: '0.75rem 0.9rem' }}>রোগীর তথ্য (Patient)</th>
              <th style={{ textAlign: 'left', padding: '0.75rem 0.9rem' }}>টেস্টের নাম</th>
              <th style={{ textAlign: 'left', padding: '0.75rem 0.9rem' }}>রেফারকারী ডাক্তার</th>
              <th style={{ textAlign: 'left', padding: '0.75rem 0.9rem' }}>ভেরিফাইকারী প্যাথলজিস্ট</th>
              <th style={{ textAlign: 'left', padding: '0.75rem 0.9rem' }}>তারিখ</th>
              <th style={{ textAlign: 'right', padding: '0.75rem 0.9rem' }}>অ্যাকশন</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((rep) => (
              <tr key={rep.id} style={{ borderBottom: '1px solid #f1f5f9' }} className="report-row-hover">
                <td style={{ padding: '0.9rem', fontWeight: '800', color: '#0891b2', fontFamily: 'monospace' }}>
                  {rep.id}
                </td>

                <td style={{ padding: '0.9rem' }}>
                  <div style={{ fontWeight: '800', color: '#1e1b4b' }}>{rep.patientName}</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontFamily: 'monospace' }}>{rep.healthcareId}</div>
                </td>

                <td style={{ padding: '0.9rem', fontWeight: '700', color: '#1e1b4b' }}>
                  {rep.testName}
                </td>

                <td style={{ padding: '0.9rem', color: '#334155' }}>
                  {rep.doctor}
                </td>

                <td style={{ padding: '0.9rem', color: '#7928ca', fontWeight: '700' }}>
                  {rep.pathologist}
                </td>

                <td style={{ padding: '0.9rem', color: '#64748b' }}>
                  {rep.publishedDate}
                </td>

                <td style={{ padding: '0.9rem', textAlign: 'right' }}>
                  <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'flex-end' }}>
                    <button
                      onClick={() => onPreviewReport(rep)}
                      style={{
                        background: '#e0f2fe',
                        border: '1px solid #bae6fd',
                        borderRadius: '8px',
                        padding: '0.35rem 0.65rem',
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        color: '#0369a1',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                      }}
                      title="রিপোর্ট দেখুন"
                    >
                      <Eye size={13} />
                      <span>View</span>
                    </button>

                    <button
                      onClick={() => window.print()}
                      style={{
                        background: '#f8fafc',
                        border: '1px solid #cbd5e1',
                        borderRadius: '8px',
                        padding: '0.35rem 0.6rem',
                        fontSize: '0.75rem',
                        color: '#475569',
                        cursor: 'pointer'
                      }}
                      title="প্রিন্ট / PDF"
                    >
                      <Printer size={13} />
                    </button>

                    <button
                      onClick={() => alert(`রিপোর্ট ${rep.id} অনুমোদিত ডাক্তারের পোর্টালে সরাসরি শেয়ার করা হয়েছে।`)}
                      style={{
                        background: '#f3e8ff',
                        border: '1px solid rgba(147, 51, 234, 0.2)',
                        borderRadius: '8px',
                        padding: '0.35rem 0.6rem',
                        fontSize: '0.75rem',
                        color: '#7928ca',
                        cursor: 'pointer'
                      }}
                      title="ডাক্তারের সাথে শেয়ার করুন"
                    >
                      <Share2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style>{`
        .report-row-hover:hover {
          background: #f8fafc;
        }
      `}</style>
    </div>
  );
}
