import React, { useState } from 'react';
import { 
  FlaskConical, 
  Search, 
  Filter, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  PlayCircle, 
  FileText, 
  Droplet, 
  User, 
  ArrowUpDown,
  Check,
  XCircle,
  ShieldCheck,
  Send,
  Eye
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function IncomingRequestsTable({ 
  onStartSampleCollection = () => {}, 
  onStartProcessing = () => {}, 
  onOpenReportBuilder = () => {},
  onOpenReportPreview = () => {},
  onNavigateToLookup = () => {}
}) {
  const { 
    testRequests = [], 
    acceptTestRequest, 
    declineTestRequest, 
    diagnosticCenter,
    language, 
    t 
  } = useEcosystem();

  const isEn = language === 'en';

  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [actionSuccess, setActionSuccess] = useState(null);

  const handleAccept = (reqId, testName) => {
    const res = acceptTestRequest(reqId);
    if (res?.success) {
      setActionSuccess({ type: 'accept', msg: isEn ? `Test "${testName}" accepted! Ready for billing & sample collection.` : `"${testName}" টেস্ট রিকোয়েস্ট গৃহীত হয়েছে! বিলিং ও নমুনা সংগ্রহের জন্য প্রস্তুত।` });
      setTimeout(() => setActionSuccess(null), 3500);
    }
  };

  const handleDecline = (reqId, testName) => {
    const reason = prompt(isEn ? "Reason for declining test request:" : "টেস্ট রিকোয়েস্ট ডিক্লাইন করার কারণ লিখুন:", isEn ? "Center capacity full / test unavailable" : "ল্যাবরেটরি ক্যাপাসিটি সীমাবদ্ধতা");
    if (reason !== null) {
      const res = declineTestRequest(reqId, reason);
      if (res?.success) {
        setActionSuccess({ type: 'decline', msg: isEn ? `Test "${testName}" declined and released back to patient (AVAILABLE_FOR_TEST).` : `"${testName}" টেস্টটি ডিক্লাইন করা হয়েছে এবং রোগীর রেকর্ডে ফ্রি করা হয়েছে।` });
        setTimeout(() => setActionSuccess(null), 3500);
      }
    }
  };

  // Map real test requests (strictly initiated for this center via Patient Lookup)
  const requestsList = (testRequests || [])
    .filter(t => {
      if (!t || !t.id) return false;
      const id = String(t.id);
      if (id.startsWith('test-') || id.startsWith('mock-') || id.startsWith('t-')) return false;
      if (t.status === 'AVAILABLE_FOR_TEST') return false;
      if (diagnosticCenter?.id && t.centerId && t.centerId !== diagnosticCenter.id && t.assignedCenterId && t.assignedCenterId !== diagnosticCenter.id) {
        return false;
      }
      return true;
    })
    .map((t, idx) => ({
      id: t.id || `REQ-${9000 + idx}`,
      patientName: t.patientName || 'নিবন্ধিত নাগরিক',
      patientId: t.patientId || t.healthcareId || 'ME-BD-XXXXXX',
      phone: t.phone || '--',
      doctor: t.doctor || 'রেফারকারী চিকিৎসক',
      doctorBmdc: t.doctorBmdc || '',
      tests: t.name || t.testName || 'ল্যাব টেস্ট',
      priority: t.priority || 'Routine',
      date: t.date || t.publishedAt || 'আজ',
      status: t.status || 'PENDING_CENTER_RESPONSE',
      instructions: t.instructions || 'ল্যাব প্রোটোকল অনুসরণ করুন',
      results: t.results || [],
      sampleId: t.sampleId || null
    }));

  const filtered = requestsList.filter(req => {
    const matchSearch = (req.patientName || '').toLowerCase().includes(search.toLowerCase()) ||
                        (req.patientId || '').toLowerCase().includes(search.toLowerCase()) ||
                        (req.tests || '').toLowerCase().includes(search.toLowerCase()) ||
                        (req.id || '').toLowerCase().includes(search.toLowerCase());
    
    let matchStatus = true;
    if (filterStatus === 'PENDING_CENTER_RESPONSE') {
      matchStatus = req.status === 'PENDING_CENTER_RESPONSE' || req.status === 'PENDING';
    } else if (filterStatus === 'ACCEPTED') {
      matchStatus = req.status === 'ACCEPTED' || req.status === 'BILLED';
    } else if (filterStatus === 'SAMPLE_COLLECTED') {
      matchStatus = req.status === 'SAMPLE_COLLECTED';
    } else if (filterStatus === 'PROCESSING') {
      matchStatus = req.status === 'PROCESSING';
    } else if (filterStatus === 'REPORT_PUBLISHED') {
      matchStatus = req.status === 'REPORT_PUBLISHED' || req.status === 'COMPLETED';
    } else if (filterStatus !== 'all') {
      matchStatus = req.status === filterStatus;
    }

    const matchPriority = priorityFilter === 'all' || req.priority === priorityFilter;
    return matchSearch && matchStatus && matchPriority;
  });

  const getPriorityBadge = (p) => {
    switch (p) {
      case 'STAT':
        return <span style={{ background: '#fee2e2', color: '#dc2626', padding: '0.15rem 0.5rem', borderRadius: '999px', fontSize: '0.7rem', fontWeight: '900', border: '1px solid #fecaca' }}>🔴 STAT</span>;
      case 'Urgent':
        return <span style={{ background: '#fef3c7', color: '#d97706', padding: '0.15rem 0.5rem', borderRadius: '999px', fontSize: '0.7rem', fontWeight: '800' }}>🟠 Urgent</span>;
      default:
        return <span style={{ background: '#f1f5f9', color: '#475569', padding: '0.15rem 0.5rem', borderRadius: '999px', fontSize: '0.7rem', fontWeight: '700' }}>🟢 Routine</span>;
    }
  };

  const getStatusBadge = (st) => {
    switch (st) {
      case 'PENDING_CENTER_RESPONSE':
      case 'PENDING':
        return <span style={{ background: '#fffbeb', color: '#b45309', padding: '0.25rem 0.6rem', borderRadius: '8px', fontSize: '0.72rem', fontWeight: '900', border: '1px solid #fde68a' }}>PENDING RESPONSE</span>;
      case 'ACCEPTED':
      case 'BILLED':
        return <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '0.25rem 0.6rem', borderRadius: '8px', fontSize: '0.72rem', fontWeight: '800', border: '1px solid #bae6fd' }}>ACCEPTED ✓</span>;
      case 'SAMPLE_COLLECTED':
        return <span style={{ background: '#fee2e2', color: '#991b1b', padding: '0.25rem 0.6rem', borderRadius: '8px', fontSize: '0.72rem', fontWeight: '800', border: '1px solid #fecaca' }}>SAMPLE COLLECTED</span>;
      case 'PROCESSING':
        return <span style={{ background: '#f3e8ff', color: '#7928ca', padding: '0.25rem 0.6rem', borderRadius: '8px', fontSize: '0.72rem', fontWeight: '800', border: '1px solid #e9d5ff' }}>PROCESSING ⚙</span>;
      case 'AWAITING_VERIFICATION':
        return <span style={{ background: '#fef3c7', color: '#b45309', padding: '0.25rem 0.6rem', borderRadius: '8px', fontSize: '0.72rem', fontWeight: '800', border: '1px solid #fde68a' }}>AWAITING REVIEW</span>;
      case 'REPORT_PUBLISHED':
      case 'COMPLETED':
        return <span style={{ background: '#d1fae5', color: '#065f46', padding: '0.25rem 0.6rem', borderRadius: '8px', fontSize: '0.72rem', fontWeight: '900', border: '1px solid #a7f3d0' }}>PUBLISHED ✓</span>;
      case 'DECLINED':
        return <span style={{ background: '#fee2e2', color: '#dc2626', padding: '0.25rem 0.6rem', borderRadius: '8px', fontSize: '0.72rem', fontWeight: '800', border: '1px solid #fca5a5' }}>DECLINED ✕</span>;
      default:
        return <span style={{ background: '#f1f5f9', color: '#475569', padding: '0.25rem 0.6rem', borderRadius: '8px', fontSize: '0.72rem', fontWeight: '700' }}>{st}</span>;
    }
  };

  return (
    <div 
      className="glass-card"
      style={{
        background: '#ffffff',
        borderRadius: '24px',
        padding: '2rem',
        border: '1.5px solid #bae6fd',
        boxShadow: '0 4px 15px rgba(0,0,0,0.02)',
        marginBottom: '1.75rem'
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ fontSize: '0.78rem', fontWeight: '800', color: '#0891b2', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {isEn ? 'DIAGNOSTIC WORKFLOW QUEUE' : 'ডায়াগনস্টিক ল্যাব ওয়ার্কফ্লো কিউ'}
          </div>
          <h3 style={{ fontSize: '1.4rem', fontWeight: '900', color: '#1e1b4b', margin: '0.2rem 0 0 0' }}>
            {isEn ? 'Incoming & Active Test Requests' : 'ইনকামিং ও চলমান টেস্ট রিকোয়েস্ট'} <span style={{ fontSize: '0.95rem', color: '#64748b', fontWeight: '600' }}>({filtered.length})</span>
          </h3>
        </div>

        {/* Search Bar */}
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: '#f8fafc',
            border: '1.5px solid #cbd5e1',
            borderRadius: '12px',
            padding: '0.5rem 0.9rem',
            width: '260px'
          }}
        >
          <Search size={16} color="#94a3b8" />
          <input 
            type="text"
            placeholder={isEn ? "Search patient, ID, or test..." : "রোগী, আইডি বা টেস্ট খুঁজুন..."}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent', fontSize: '0.85rem', fontFamily: 'inherit' }}
          />
        </div>
      </div>

      {/* Action Notification Alert */}
      {actionSuccess && (
        <div 
          style={{
            background: actionSuccess.type === 'accept' ? '#ecfdf5' : '#fef2f2',
            border: `1.5px solid ${actionSuccess.type === 'accept' ? '#10b981' : '#ef4444'}`,
            borderRadius: '14px',
            padding: '0.85rem 1.25rem',
            marginBottom: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            color: actionSuccess.type === 'accept' ? '#065f46' : '#991b1b',
            fontSize: '0.88rem',
            fontWeight: '700'
          }}
        >
          {actionSuccess.type === 'accept' ? <CheckCircle2 size={18} color="#059669" /> : <XCircle size={18} color="#dc2626" />}
          <span>{actionSuccess.msg}</span>
        </div>
      )}

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '0.4rem', overflowX: 'auto', paddingBottom: '0.75rem', marginBottom: '1.25rem' }}>
        {[
          { id: 'all', label: isEn ? 'All Requests' : 'সকল রিকোয়েস্ট' },
          { id: 'PENDING_CENTER_RESPONSE', label: isEn ? '⏳ Pending Response' : '⏳ রেসপন্স অপেক্ষমাণ' },
          { id: 'ACCEPTED', label: isEn ? '✅ Accepted (Billing)' : '✅ গৃহীত (বিলিং)' },
          { id: 'SAMPLE_COLLECTED', label: isEn ? '🩸 Sample Collected' : '🩸 নমুনা সংগৃহীত' },
          { id: 'PROCESSING', label: isEn ? '⚙️ In Processing' : '⚙️ ল্যাব প্রসেসিং' },
          { id: 'REPORT_PUBLISHED', label: isEn ? '📄 Published Reports' : '📄 প্রকাশিত রিপোর্ট' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setFilterStatus(tab.id)}
            style={{
              padding: '0.45rem 0.95rem',
              borderRadius: '10px',
              border: filterStatus === tab.id ? '1.5px solid #0891b2' : '1px solid #e2e8f0',
              background: filterStatus === tab.id ? '#e0f2fe' : '#ffffff',
              color: filterStatus === tab.id ? '#0369a1' : '#475569',
              fontSize: '0.8rem',
              fontWeight: filterStatus === tab.id ? '800' : '600',
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Requests Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', color: '#475569' }}>
              <th style={{ textAlign: 'left', padding: '0.85rem 0.9rem' }}>{isEn ? 'Request ID' : 'রিকোয়েস্ট আইডি'}</th>
              <th style={{ textAlign: 'left', padding: '0.85rem 0.9rem' }}>{isEn ? 'Patient Profile' : 'রোগীর বিবরণ (Patient)'}</th>
              <th style={{ textAlign: 'left', padding: '0.85rem 0.9rem' }}>{isEn ? 'Advising Doctor' : 'রেফারকারী ডাক্তার'}</th>
              <th style={{ textAlign: 'left', padding: '0.85rem 0.9rem' }}>{isEn ? 'Prescribed Test' : 'অনুরোধকৃত টেস্ট'}</th>
              <th style={{ textAlign: 'center', padding: '0.85rem 0.9rem' }}>{isEn ? 'Priority' : 'অগ্রাধিকার'}</th>
              <th style={{ textAlign: 'center', padding: '0.85rem 0.9rem' }}>{isEn ? 'Status' : 'স্ট্যাটাস'}</th>
              <th style={{ textAlign: 'right', padding: '0.85rem 0.9rem' }}>{isEn ? 'Actions & Next Step' : 'অ্যাকশন ও পরবর্তী ধাপ'}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ padding: '3.5rem 1.5rem', textAlign: 'center', color: '#94a3b8' }}>
                  <FlaskConical size={42} color="#cbd5e1" style={{ margin: '0 auto 0.75rem auto' }} />
                  <div style={{ fontSize: '1.15rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.4rem' }}>
                    {isEn ? 'No Active Test Requests' : 'কোনো টেস্ট রিকোয়েস্ট অপেক্ষমান নেই'}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: '#64748b', maxWidth: '520px', margin: '0 auto 1.25rem auto', lineHeight: 1.5 }}>
                    {isEn 
                      ? 'Doctor-prescribed test advice is kept in the patient record. When a patient arrives at this center, search their Healthcare ID in Patient Lookup to load their advice and initiate tests.'
                      : 'প্রেসক্রিপশনের টেস্ট রোগীর রেকর্ডে সংরক্ষিত থাকে। রোগী ডায়াগনস্টিক সেন্টারে পৌঁছালে "রোগী অনুসন্ধান" (Patient Lookup) এ গিয়ে Healthcare ID সার্চ করে টেস্ট নির্বাচন ও অর্ডার গ্রহণ করুন।'
                    }
                  </div>
                  <button
                    onClick={onNavigateToLookup}
                    style={{
                      background: 'linear-gradient(135deg, #0891b2, #0284c7)',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '12px',
                      padding: '0.65rem 1.4rem',
                      fontSize: '0.85rem',
                      fontWeight: '800',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      boxShadow: '0 4px 12px rgba(8, 145, 178, 0.25)'
                    }}
                  >
                    <Search size={16} />
                    <span>{isEn ? 'Go to Patient Lookup / Search ID' : 'রোগী অনুসন্ধান (Patient Lookup) এ যান'}</span>
                  </button>
                </td>
              </tr>
            ) : (
              filtered.map((req) => (
                <tr key={req.id} style={{ borderBottom: '1px solid #f1f5f9' }} className="request-row-hover">
                  <td style={{ padding: '0.9rem', fontWeight: '800', color: '#0891b2', fontFamily: 'monospace' }}>
                    {req.id}
                  </td>

                  <td style={{ padding: '0.9rem' }}>
                    <div style={{ fontWeight: '800', color: '#1e1b4b' }}>{req.patientName}</div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b', fontFamily: 'monospace' }}>{req.patientId}</div>
                  </td>

                  <td style={{ padding: '0.9rem', color: '#334155', fontWeight: '600' }}>
                    <div>{req.doctor}</div>
                    {req.doctorBmdc && <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{req.doctorBmdc}</div>}
                  </td>

                  <td style={{ padding: '0.9rem' }}>
                    <div style={{ fontWeight: '800', color: '#1e1b4b' }}>{req.tests}</div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{req.instructions}</div>
                  </td>

                  <td style={{ padding: '0.9rem', textAlign: 'center' }}>
                    {getPriorityBadge(req.priority)}
                  </td>

                  <td style={{ padding: '0.9rem', textAlign: 'center' }}>
                    {getStatusBadge(req.status)}
                  </td>

                  <td style={{ padding: '0.9rem', textAlign: 'right' }}>
                    {/* 1. PENDING_CENTER_RESPONSE: Center can ACCEPT or DECLINE */}
                    {(req.status === 'PENDING_CENTER_RESPONSE' || req.status === 'PENDING') && (
                      <div style={{ display: 'inline-flex', gap: '0.4rem', justifyContent: 'flex-end' }}>
                        <button
                          onClick={() => handleAccept(req.id, req.tests)}
                          style={{
                            background: 'linear-gradient(135deg, #059669, #10b981)',
                            color: '#ffffff',
                            border: 'none',
                            borderRadius: '8px',
                            padding: '0.45rem 0.85rem',
                            fontSize: '0.78rem',
                            fontWeight: '800',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            boxShadow: '0 2px 8px rgba(5, 150, 105, 0.25)'
                          }}
                        >
                          <Check size={14} />
                          <span>{isEn ? 'ACCEPT' : 'গ্রহণ করুন'}</span>
                        </button>

                        <button
                          onClick={() => handleDecline(req.id, req.tests)}
                          style={{
                            background: 'rgba(239, 68, 68, 0.1)',
                            color: '#dc2626',
                            border: '1px solid #fca5a5',
                            borderRadius: '8px',
                            padding: '0.45rem 0.75rem',
                            fontSize: '0.78rem',
                            fontWeight: '800',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.25rem'
                          }}
                        >
                          <XCircle size={14} />
                          <span>{isEn ? 'DECLINE' : 'ডিক্লাইন'}</span>
                        </button>
                      </div>
                    )}

                    {/* 2. ACCEPTED / BILLED: Proceed to Sample Collection */}
                    {(req.status === 'ACCEPTED' || req.status === 'BILLED') && (
                      <button
                        onClick={() => onStartSampleCollection(req)}
                        style={{
                          background: 'linear-gradient(135deg, #dc2626, #ef4444)',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '8px',
                          padding: '0.45rem 0.85rem',
                          fontSize: '0.78rem',
                          fontWeight: '800',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                          boxShadow: '0 2px 8px rgba(220, 38, 38, 0.25)'
                        }}
                      >
                        <Droplet size={14} />
                        <span>{isEn ? 'Collect Sample' : 'নমুনা সংগ্রহ'}</span>
                      </button>
                    )}

                    {/* 3. SAMPLE_COLLECTED: Proceed to Processing */}
                    {req.status === 'SAMPLE_COLLECTED' && (
                      <button
                        onClick={() => onStartProcessing(req)}
                        style={{
                          background: 'linear-gradient(135deg, #7928ca, #9333ea)',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '8px',
                          padding: '0.45rem 0.85rem',
                          fontSize: '0.78rem',
                          fontWeight: '800',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem'
                        }}
                      >
                        <PlayCircle size={14} />
                        <span>{isEn ? 'Start Lab Run' : 'প্রসেসিং শুরু'}</span>
                      </button>
                    )}

                    {/* 4. PROCESSING / AWAITING_VERIFICATION: Pathologist verification */}
                    {(req.status === 'PROCESSING' || req.status === 'AWAITING_VERIFICATION' || req.status === 'REPORT_READY') && (
                      <button
                        onClick={() => onOpenReportBuilder(req)}
                        style={{
                          background: 'linear-gradient(135deg, #0284c7, #0369a1)',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '8px',
                          padding: '0.45rem 0.85rem',
                          fontSize: '0.78rem',
                          fontWeight: '800',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem'
                        }}
                      >
                        <FileText size={14} />
                        <span>{isEn ? 'Verify & Publish' : 'রিপোর্ট ভেরিফাই'}</span>
                      </button>
                    )}

                    {/* 5. REPORT_PUBLISHED / COMPLETED: Done */}
                    {(req.status === 'REPORT_PUBLISHED' || req.status === 'COMPLETED') && (
                      <button
                        onClick={() => onOpenReportBuilder(req)}
                        style={{
                          background: '#ecfdf5',
                          border: '1px solid #a7f3d0',
                          color: '#059669',
                          borderRadius: '8px',
                          padding: '0.4rem 0.75rem',
                          fontSize: '0.78rem',
                          fontWeight: '800',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}
                      >
                        <CheckCircle2 size={14} />
                        <span>{isEn ? 'View Report ✓' : 'রিপোর্ট দেখুন ✓'}</span>
                      </button>
                    )}

                    {/* 6. DECLINED */}
                    {req.status === 'DECLINED' && (
                      <span style={{ fontSize: '0.75rem', color: '#dc2626', fontWeight: '700' }}>
                        {isEn ? 'Declined (Released to Patient)' : 'ডিক্লাইনড (রোগীর ফাইলে অবমুক্ত)'}
                      </span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <style>{`
        .request-row-hover:hover {
          background: #f8fafc;
        }
      `}</style>
    </div>
  );
}

