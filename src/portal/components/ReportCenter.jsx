import React, { useState } from 'react';
import { FlaskConical, FileText, Download, Eye, Share2, CheckCircle2, ShieldCheck, Search, Printer, AlertCircle, Trash2 } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import DocumentViewerModal from './modals/DocumentViewerModal';

export default function ReportCenter({ onOpenReportModal }) {
  const { testRequests = [], uploadedDocuments = [], deleteDocument, patient, language, t } = useEcosystem();
  const [activeTab, setActiveTab] = useState('diagnostic'); // 'diagnostic', 'uploaded'
  const [selectedUploadedDoc, setSelectedUploadedDoc] = useState(null);
  const isEn = language === 'en';

  // Strictly filter official diagnostic test reports for authenticated patient
  const patientDiagnosticTests = (testRequests || []).filter(t => 
    !t.healthcareId || t.healthcareId === patient?.healthcareId || t.patientId === patient?.healthcareId || t.patientName === patient?.name
  );

  const handlePrint = (rep) => {
    if (onOpenReportModal) {
      onOpenReportModal(rep);
      setTimeout(() => {
        window.print();
      }, 300);
    } else {
      window.print();
    }
  };

  return (
    <div 
      className="glass-card"
      style={{
        background: '#ffffff',
        borderRadius: '24px',
        padding: '2rem',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 15px rgba(0,0,0,0.02)',
        margin: '1.75rem 0'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ fontSize: '0.78rem', fontWeight: '800', color: '#0891b2', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {isEn ? 'VERIFIED HEALTH DOCUMENTS' : 'ভেরিফায়েড মেডিকেল ডকুমেন্টস'}
          </div>
          <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: '#1e1b4b', margin: '0.2rem 0 0 0' }}>
            {isEn ? 'My Reports & Diagnostic Records' : 'আমার রিপোর্ট (My Reports)'}
          </h3>
        </div>

        {/* Tab Switcher */}
        <div style={{ display: 'flex', gap: '0.4rem', background: '#f8fafc', padding: '0.25rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
          <button
            onClick={() => setActiveTab('diagnostic')}
            style={{
              padding: '0.4rem 0.95rem',
              borderRadius: '8px',
              border: 'none',
              background: activeTab === 'diagnostic' ? '#ffffff' : 'transparent',
              color: activeTab === 'diagnostic' ? '#0891b2' : '#64748b',
              fontWeight: activeTab === 'diagnostic' ? '800' : '600',
              fontSize: '0.82rem',
              cursor: 'pointer',
              boxShadow: activeTab === 'diagnostic' ? '0 2px 6px rgba(0,0,0,0.06)' : 'none'
            }}
          >
            {isEn ? `Official Lab Reports (${patientDiagnosticTests.length})` : `অফিসিয়াল ল্যাব ও টেস্ট (${patientDiagnosticTests.length})`}
          </button>

          <button
            onClick={() => setActiveTab('uploaded')}
            style={{
              padding: '0.4rem 0.95rem',
              borderRadius: '8px',
              border: 'none',
              background: activeTab === 'uploaded' ? '#ffffff' : 'transparent',
              color: activeTab === 'uploaded' ? '#7928ca' : '#64748b',
              fontWeight: activeTab === 'uploaded' ? '800' : '600',
              fontSize: '0.82rem',
              cursor: 'pointer',
              boxShadow: activeTab === 'uploaded' ? '0 2px 6px rgba(0,0,0,0.06)' : 'none'
            }}
          >
            {isEn ? `Uploaded Files (${uploadedDocuments?.length || 0})` : `আপলোডকৃত ফাইল (${uploadedDocuments?.length || 0})`}
          </button>
        </div>
      </div>

      {/* Official Diagnostic Reports & Doctor Orders */}
      {activeTab === 'diagnostic' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {patientDiagnosticTests.length === 0 ? (
            <div 
              style={{ 
                textAlign: 'center', 
                padding: '3rem 1.5rem', 
                background: '#f0fdfa', 
                borderRadius: '20px', 
                border: '1.5px dashed #99f6e4' 
              }}
            >
              <div 
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '50%',
                  background: '#ccfbf1',
                  color: '#0d9488',
                  margin: '0 auto 0.75rem auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem'
                }}
              >
                🔬
              </div>
              <p style={{ fontWeight: '800', fontSize: '1.05rem', color: '#134e4a', margin: '0 0 0.25rem 0' }}>
                {isEn ? 'No diagnostic tests or reports found.' : 'কোনো ডায়াগনস্টিক টেস্ট বা রিপোর্ট নেই।'}
              </p>
              <p style={{ color: '#0f766e', fontSize: '0.85rem', margin: 0 }}>
                {isEn ? 'When a doctor advises a test and a diagnostic center publishes the report, it will sync here automatically.' : 'ডাক্তার কোনো ল্যাব টেস্ট পরামর্শ দিলে বা ডায়াগনস্টিক সেন্টার রিপোর্ট প্রকাশ করলে তা স্বয়ংক্রিয়ভাবে এখানে যুক্ত হবে।'}
              </p>
            </div>
          ) : (
            patientDiagnosticTests.map(rep => {
              const isPublished = rep.status === 'REPORT_PUBLISHED' || rep.status === 'COMPLETED';
              const resultCount = (rep.results || rep.parameters || []).length;
              
              return (
                <div
                  key={rep.id}
                  style={{
                    background: isPublished ? '#ffffff' : '#f8fafc',
                    border: isPublished ? '1.5px solid #a7f3d0' : '1px solid #e2e8f0',
                    borderRadius: '18px',
                    padding: '1.25rem 1.4rem',
                    display: 'grid',
                    gridTemplateColumns: '1.2fr 1fr auto',
                    gap: '1rem',
                    alignItems: 'center',
                    boxShadow: isPublished ? '0 4px 12px rgba(16, 185, 129, 0.05)' : 'none'
                  }}
                  className="report-row"
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                      <FlaskConical size={18} color={isPublished ? '#059669' : '#0891b2'} />
                      <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>{rep.name || rep.testName}</h4>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                      {isEn ? 'Advised By:' : 'পরামর্শ দিয়েছেন:'} <strong style={{ color: '#334155' }}>{rep.doctor}</strong> • {isEn ? 'Date:' : 'তারিখ:'} {rep.publishedAt || rep.date}
                    </div>
                    {rep.instructions && (
                      <div style={{ fontSize: '0.75rem', color: '#475569', marginTop: '0.2rem' }}>
                        📋 {isEn ? 'Instructions:' : 'নির্দেশনা:'} <em>{rep.instructions}</em>
                      </div>
                    )}
                    {isPublished ? (
                      <div style={{ fontSize: '0.75rem', color: '#059669', fontWeight: '800', marginTop: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <ShieldCheck size={14} color="#059669" />
                        <span>{isEn ? `Digitally Verified (${resultCount} parameters analyzed)` : `✓ প্যাথলজিস্ট কর্তৃক ভেরিফাইড (${resultCount} টি প্যারামিটার বিশ্লেষিত)`}</span>
                      </div>
                    ) : (
                      <div style={{ fontSize: '0.72rem', color: '#0284c7', fontWeight: '700', marginTop: '0.2rem' }}>
                        🩺 {isEn ? 'Prescribed diagnostic test order' : 'চিকিৎসকের পরামর্শকৃত ল্যাব টেস্ট'}
                      </div>
                    )}
                  </div>

                  <div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{isEn ? 'Diagnostic Center:' : 'ডায়াগনস্টিক ল্যাব:'}</div>
                    <div style={{ fontSize: '0.88rem', fontWeight: '700', color: '#1e1b4b' }}>{rep.center || 'নিবন্ধিত ডায়াগনস্টিক সেন্টার'}</div>
                    <div style={{ marginTop: '0.35rem' }}>
                      {isPublished ? (
                        <span style={{ background: '#d1fae5', color: '#065f46', padding: '0.2rem 0.65rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800' }}>
                          REPORT_PUBLISHED ✓
                        </span>
                      ) : rep.status === 'PROCESSING' ? (
                        <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '0.2rem 0.55rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800' }}>
                          PROCESSING ⚙
                        </span>
                      ) : (
                        <span style={{ background: '#fef3c7', color: '#92400e', padding: '0.2rem 0.55rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800' }}>
                          PENDING (চলমান টেস্ট)
                        </span>
                      )}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    {isPublished ? (
                      <>
                        <button
                          onClick={() => handlePrint(rep)}
                          title={isEn ? 'Print or save PDF' : 'প্রিন্ট বা PDF ডাউনলোড করুন'}
                          style={{
                            background: '#f1f5f9',
                            color: '#334155',
                            border: '1px solid #cbd5e1',
                            borderRadius: '10px',
                            padding: '0.5rem 0.85rem',
                            fontSize: '0.8rem',
                            fontWeight: '700',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.35rem'
                          }}
                        >
                          <Printer size={14} />
                          <span>{isEn ? 'Print / PDF' : 'প্রিন্ট / PDF'}</span>
                        </button>

                        <button
                          onClick={() => onOpenReportModal(rep)}
                          style={{
                            background: 'linear-gradient(135deg, #059669, #10b981)',
                            color: '#ffffff',
                            border: 'none',
                            borderRadius: '10px',
                            padding: '0.5rem 0.95rem',
                            fontSize: '0.8rem',
                            fontWeight: '700',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            boxShadow: '0 3px 10px rgba(16, 185, 129, 0.25)'
                          }}
                        >
                          <Eye size={14} />
                          <span>{isEn ? 'View Report' : 'রিপোর্ট দেখুন'}</span>
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => onOpenReportModal(rep)}
                        style={{
                          background: '#f0fdfa',
                          color: '#0891b2',
                          border: '1px solid #99f6e4',
                          borderRadius: '10px',
                          padding: '0.5rem 0.95rem',
                          fontSize: '0.8rem',
                          fontWeight: '700',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.35rem'
                        }}
                      >
                        <Eye size={14} />
                        <span>{isEn ? 'Test Info' : 'টেস্ট তথ্য'}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Patient Uploaded Reports */}
      {activeTab === 'uploaded' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {(!uploadedDocuments || uploadedDocuments.length === 0) ? (
            <div 
              style={{ 
                textAlign: 'center', 
                padding: '3rem 1.5rem', 
                background: '#f8fafc', 
                borderRadius: '20px', 
                border: '1.5px dashed #cbd5e1' 
              }}
            >
              <FileText size={36} color="#94a3b8" style={{ margin: '0 auto 0.5rem auto' }} />
              <p style={{ fontWeight: '800', fontSize: '1rem', color: '#334155', margin: '0 0 0.25rem 0' }}>
                আপনার আপলোডকৃত কোনো ফাইল নেই
              </p>
              <p style={{ color: '#64748b', fontSize: '0.84rem', margin: 0 }}>
                "ডকুমেন্ট আপলোড" সেকশন থেকে প্রেসক্রিপশন বা পুরনো রিপোর্ট সংরক্ষণ করতে পারেন।
              </p>
            </div>
          ) : (
            uploadedDocuments.map(doc => (
              <div
                key={doc.id}
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '18px',
                  padding: '1.25rem 1.4rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  flexWrap: 'wrap'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  {doc.fileDataUrl && doc.type?.includes('image') ? (
                    <img 
                      src={doc.fileDataUrl} 
                      alt="Thumbnail" 
                      onClick={() => setSelectedUploadedDoc(doc)}
                      style={{ width: '44px', height: '44px', borderRadius: '10px', objectFit: 'cover', cursor: 'pointer', border: '1.5px solid #7928ca' }}
                    />
                  ) : (
                    <div 
                      onClick={() => setSelectedUploadedDoc(doc)}
                      style={{ width: '44px', height: '44px', borderRadius: '10px', background: '#e0e7ff', color: '#4338ca', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                    >
                      <FileText size={22} />
                    </div>
                  )}
                  <div>
                    <h4 
                      onClick={() => setSelectedUploadedDoc(doc)}
                      style={{ fontSize: '1rem', fontWeight: '800', color: '#1e1b4b', margin: 0, cursor: 'pointer' }}
                    >
                      {doc.name}
                    </h4>
                    <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                      <span style={{ color: '#7928ca', fontWeight: '700' }}>{doc.category}</span> • {doc.size} • {doc.uploadedAt}
                      {doc.notes && <span style={{ marginLeft: '0.4rem', color: '#334155' }}>({doc.notes})</span>}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <button
                    type="button"
                    onClick={() => setSelectedUploadedDoc(doc)}
                    style={{
                      background: 'linear-gradient(135deg, #7928ca, #9333ea)',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '10px',
                      padding: '0.5rem 0.95rem',
                      fontSize: '0.8rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      boxShadow: '0 3px 10px rgba(121, 40, 202, 0.25)'
                    }}
                  >
                    <Eye size={14} />
                    <span>দেখুন (View)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (deleteDocument) deleteDocument(doc.id);
                    }}
                    style={{
                      background: '#fee2e2',
                      color: '#dc2626',
                      border: 'none',
                      borderRadius: '10px',
                      padding: '0.5rem 0.65rem',
                      fontSize: '0.8rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                    title="ডকুমেন্ট মুছুন"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Document Viewer Modal for Uploaded Files */}
      <DocumentViewerModal 
        isOpen={!!selectedUploadedDoc}
        onClose={() => setSelectedUploadedDoc(null)}
        document={selectedUploadedDoc}
      />

      <style>{`
        @media (max-width: 640px) {
          .report-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
