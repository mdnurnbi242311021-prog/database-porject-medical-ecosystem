import React, { useState } from 'react';
import { 
  FlaskConical, 
  Play, 
  Pause, 
  CheckCircle2, 
  Clock, 
  MessageSquare, 
  ArrowRight,
  AlertTriangle,
  User,
  Sliders
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function LabProcessingQueue({ onForwardToReportBuilder }) {
  const { testRequests = [], updateTestStatus, logLabAudit, language, t } = useEcosystem();
  const isEn = language === 'en';

  const [activeNoteModal, setActiveNoteModal] = useState(null);
  const [noteText, setNoteText] = useState('');

  // Map real tests currently in sample collection, processing, or awaiting verification
  const queueItems = (testRequests || [])
    .filter(tr => tr.status === 'PROCESSING' || tr.status === 'AWAITING_VERIFICATION' || tr.status === 'SAMPLE_COLLECTED')
    .map(tr => {
      let cat = 'Clinical Pathology Analyzer (Automated)';
      const tName = (tr.name || tr.testName || '').toLowerCase();
      if (tName.includes('lipid') || tName.includes('glucose') || tName.includes('creatinine')) {
        cat = 'Biochemistry (Auto-Analyzer Cobas c311)';
      } else if (tName.includes('cbc') || tName.includes('blood') || tName.includes('esr')) {
        cat = 'Hematology (Sysmex XN-550 5-Part Diff)';
      } else if (tName.includes('troponin') || tName.includes('crp') || tName.includes('thyroid') || tName.includes('tsh')) {
        cat = 'Immunology & Cardiac Markers (AQT90 Flex)';
      }

      return {
        id: tr.id,
        sampleId: tr.sampleId || tr.sampleBarcode || 'SMP-ACTIVE',
        patientName: tr.patientName || 'নিবন্ধিত নাগরিক',
        healthcareId: tr.patientId || tr.healthcareId || 'ME-BD-XXXXXX',
        testName: tr.name || tr.testName || 'ল্যাবরেটরি পরীক্ষা',
        category: cat,
        technician: tr.pathologist || 'ল্যাবরেটরি টেকনোলজিস্ট',
        startedAt: tr.processingStartedAt || tr.sampleCollectedAt || tr.date || 'আজ',
        expectedTat: tr.status === 'AWAITING_VERIFICATION' ? (isEn ? 'Ready for review' : 'রিভিউয়ের জন্য প্রস্তুত') : (isEn ? 'In progress' : 'প্রসেসিং চলছে'),
        priority: tr.priority || 'Routine',
        status: tr.status === 'AWAITING_VERIFICATION' ? 'QC_CHECK' : (tr.status === 'PROCESSING' ? 'ANALYZING' : 'IN_QUEUE'),
        progress: tr.status === 'AWAITING_VERIFICATION' ? 95 : (tr.status === 'PROCESSING' ? 65 : 25),
        notes: tr.instructions || (isEn ? 'Processing according to standard diagnostic protocol.' : 'স্ট্যান্ডার্ড ডায়াগনস্টিক প্রোটোকল অনুযায়ী প্রসেসিং চলছে।'),
        rawTest: tr
      };
    });

  const handleStatusChange = (itemId, nextStatus) => {
    let contextStatus = 'PROCESSING';
    if (nextStatus === 'COMPLETED' || nextStatus === 'QC_CHECK') contextStatus = 'AWAITING_VERIFICATION';
    updateTestStatus(itemId, contextStatus);
    logLabAudit('PROCESSING_UPDATE', `Processing queue item ${itemId} changed to ${nextStatus}`);
  };

  const handleSaveNote = () => {
    if (activeNoteModal) {
      setActiveNoteModal(null);
      setNoteText('');
    }
  };

  return (
    <div style={{ marginBottom: '1.75rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ fontSize: '0.78rem', fontWeight: '800', color: '#7928ca', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            AUTOMATED ANALYZERS & LABORATORY WORKFLOW
          </div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.2rem' }}>
            Lab Processing Queue (ল্যাব অ্যানালাইসিস কিউ)
          </h2>
          <p style={{ fontSize: '0.88rem', color: '#64748b' }}>
            বায়োকেমিস্ট্রি, হেমাটোলজি এবং ইমিউনোলজি অটো-অ্যানালাইজারের লাইভ প্রসেসিং মনিটরিং।
          </p>
        </div>
      </div>

      {/* Queue Cards Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {queueItems.length === 0 ? (
          <div 
            style={{ 
              textAlign: 'center', 
              padding: '3.5rem 1.5rem', 
              background: '#ffffff', 
              borderRadius: '20px', 
              border: '1.5px dashed #cbd5e1',
              color: '#64748b'
            }}
          >
            <FlaskConical size={42} color="#cbd5e1" style={{ margin: '0 auto 0.75rem auto' }} />
            <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.35rem' }}>
              {isEn ? 'No tests currently in analyzer processing queue.' : 'বর্তমানে কোনো টেস্ট অ্যানালাইজার কিউতে চলমান নেই।'}
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#64748b', maxWidth: '480px', margin: '0 auto' }}>
              {isEn 
                ? 'Search a patient Healthcare ID in Patient Lookup, accept the requested test, and record sample collection to start laboratory processing.'
                : 'রোগী অনুসন্ধান থেকে প্রেসক্রিপশন অনুযায়ী টেস্ট অর্ডার গ্রহণ করুন এবং নমুনা সংগ্রহ সম্পন্ন করে প্রসেসিং শুরু করুন।'
              }
            </p>
          </div>
        ) : (
          queueItems.map((item) => (
          <div
            key={item.id}
            className="glass-card"
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              border: item.priority === 'STAT' ? '1.5px solid #ef4444' : '1px solid #e2e8f0',
              padding: '1.5rem 1.75rem',
              boxShadow: '0 4px 15px rgba(0,0,0,0.02)'
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.5fr 1fr', gap: '1.5rem', alignItems: 'center' }} className="proc-queue-grid">
              
              {/* Left Details */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#0891b2', fontFamily: 'monospace' }}>
                    {item.sampleId}
                  </span>
                  {item.priority === 'STAT' && (
                    <span style={{ fontSize: '0.65rem', background: '#fee2e2', color: '#dc2626', padding: '0.1rem 0.4rem', borderRadius: '4px', fontWeight: '900' }}>
                      🔴 STAT
                    </span>
                  )}
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.2rem' }}>
                  {item.testName}
                </h3>

                <div style={{ fontSize: '0.82rem', color: '#475569', marginBottom: '0.35rem' }}>
                  রোগী: <strong>{item.patientName}</strong> ({item.healthcareId})
                </div>

                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                  ইনস্ট্রুমেন্ট: {item.category}
                </div>
              </div>

              {/* Center Progress & Technician */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '0.4rem' }}>
                  <span>অ্যানালাইসিস অগ্রগতি: <strong>{item.progress}%</strong></span>
                  <span style={{ color: '#0891b2', fontWeight: '700' }}>{item.expectedTat}</span>
                </div>

                {/* Progress bar */}
                <div style={{ width: '100%', height: '8px', background: '#f1f5f9', borderRadius: '999px', overflow: 'hidden', marginBottom: '0.65rem' }}>
                  <div 
                    style={{ 
                      width: `${item.progress}%`, 
                      height: '100%', 
                      background: item.priority === 'STAT' ? 'linear-gradient(90deg, #ef4444, #dc2626)' : 'linear-gradient(90deg, #0891b2, #7928ca)',
                      borderRadius: '999px',
                      transition: 'width 0.4s ease'
                    }} 
                  />
                </div>

                <div style={{ fontSize: '0.75rem', color: '#475569', background: '#f8fafc', padding: '0.4rem 0.65rem', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span>টেকনিশিয়ান: <strong>{item.technician}</strong></span>
                  <span>শুরু: {item.startedAt}</span>
                </div>
              </div>

              {/* Right Status Actions */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-end' }}>
                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  {item.status === 'ANALYZING' && (
                    <button
                      onClick={() => handleStatusChange(item.id, 'QC_CHECK')}
                      style={{
                        background: '#f3e8ff',
                        border: '1px solid rgba(147, 51, 234, 0.3)',
                        color: '#7928ca',
                        borderRadius: '8px',
                        padding: '0.45rem 0.75rem',
                        fontSize: '0.75rem',
                        fontWeight: '800',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.3rem'
                      }}
                    >
                      <Sliders size={13} />
                      <span>QC Check এ পাঠান</span>
                    </button>
                  )}

                  {item.status === 'QC_CHECK' && (
                    <button
                      onClick={() => {
                        handleStatusChange(item.id, 'COMPLETED');
                        onForwardToReportBuilder(item);
                      }}
                      style={{
                        background: 'linear-gradient(135deg, #059669, #10b981)',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '0.45rem 0.85rem',
                        fontSize: '0.75rem',
                        fontWeight: '800',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        boxShadow: '0 3px 10px rgba(5, 150, 105, 0.25)'
                      }}
                    >
                      <CheckCircle2 size={13} />
                      <span>রিপোর্ট তৈরি করুন →</span>
                    </button>
                  )}
                </div>

                <button
                  onClick={() => {
                    setActiveNoteModal(item);
                    setNoteText(item.notes || '');
                  }}
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    padding: '0.35rem 0.65rem',
                    fontSize: '0.72rem',
                    fontWeight: '700',
                    color: '#64748b',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem'
                  }}
                >
                  <MessageSquare size={12} />
                  <span>টেকনিক্যাল নোট ({item.notes ? '১' : '০'})</span>
                </button>
              </div>

            </div>
          </div>
        )))}
      </div>

      {/* Note Modal */}
      {activeNoteModal && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.6)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1rem'
          }}
        >
          <div 
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              padding: '1.75rem',
              maxWidth: '450px',
              width: '100%',
              boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
            }}
          >
            <h4 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.5rem' }}>
              ল্যাব টেকনিক্যাল নোট: {activeNoteModal.sampleId}
            </h4>
            <textarea
              rows={4}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="অ্যানালাইজারের রিডিং, রিএজেন্ট লট নম্বর বা কোয়ালিটি মন্তব্য লিখুন..."
              style={{ width: '100%', padding: '0.75rem', borderRadius: '12px', border: '1px solid #cbd5e1', fontSize: '0.85rem', marginBottom: '1rem' }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
              <button onClick={() => setActiveNoteModal(null)} style={{ background: '#f1f5f9', border: 'none', borderRadius: '8px', padding: '0.5rem 1rem', fontWeight: '700', cursor: 'pointer', color: '#64748b' }}>
                বাতিল
              </button>
              <button onClick={handleSaveNote} className="btn-primary-gradient" style={{ padding: '0.5rem 1.2rem', fontSize: '0.82rem' }}>
                সংরক্ষণ করুন
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .proc-queue-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
