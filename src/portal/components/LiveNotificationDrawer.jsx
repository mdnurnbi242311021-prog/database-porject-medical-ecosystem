import React from 'react';
import { X, Bell, Pill, FlaskConical, Calendar, Check, ShieldCheck, Eye, ArrowRight, Building2 } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function LiveNotificationDrawer({ isOpen, onClose, onOpenReportView }) {
  const { notifications = [], testRequests = [], language, t } = useEcosystem();
  const isEn = language === 'en';

  if (!isOpen) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'rx': return Pill;
      case 'lab': return FlaskConical;
      case 'apt': return Calendar;
      default: return Bell;
    }
  };

  const handleViewReport = (n) => {
    if (onOpenReportView) {
      // Look up full report data from notification or testRequests
      let rep = n.reportData;
      if (!rep && n.reportId) {
        rep = testRequests.find(t => t.id === n.reportId);
      }
      if (!rep && n.testName) {
        rep = testRequests.find(t => t.name === n.testName || t.testName === n.testName);
      }
      if (rep) {
        onClose();
        onOpenReportView(rep);
      }
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 1000 }}>
      <div 
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '520px', padding: '2rem', width: '95%' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #7928ca, #d946ef)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bell size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                {isEn ? 'Notifications' : 'নোটিফিকেশন (Notifications)'}
              </h3>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                {isEn ? 'Real-time medical ecosystem alerts' : 'সরাসরি ইকোসিস্টেম অ্যালার্ট ও আপডেট'}
              </div>
            </div>
          </div>

          <button 
            onClick={onClose}
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              background: '#f1f5f9',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={18} color="#64748b" />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', maxHeight: '460px', overflowY: 'auto', paddingRight: '4px' }}>
          {notifications.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: '#64748b', background: '#f8fafc', borderRadius: '18px', border: '1px dashed #cbd5e1' }}>
              <Bell size={36} color="#94a3b8" style={{ margin: '0 auto 0.5rem auto' }} />
              <div style={{ fontSize: '0.98rem', fontWeight: '800', color: '#1e1b4b' }}>
                {isEn ? 'No new notifications' : 'নতুন কোনো নোটিফিকেশন নেই'}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.2rem' }}>
                {isEn ? 'Lab reports, prescriptions, and alerts will appear here.' : 'ডায়াগনস্টিক রিপোর্ট ও প্রেসক্রিপশন আসলে এখানে দেখতে পাবেন।'}
              </div>
            </div>
          ) : (
            notifications.map((n) => {
              const IconC = getIcon(n.type);
              const isLabReport = n.type === 'lab' || n.action_type === 'VIEW_REPORT' || n.notification_type === 'REPORT_READY';
              
              return (
                <div
                  key={n.id}
                  style={{
                    background: isLabReport ? '#f0fdf4' : (n.unread ? '#fdf4ff' : '#f8fafc'),
                    border: isLabReport ? '1.5px solid #86efac' : (n.unread ? '1.5px solid rgba(168, 85, 247, 0.35)' : '1px solid #e2e8f0'),
                    borderRadius: '18px',
                    padding: '1.1rem 1.25rem',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
                  }}
                >
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <div 
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '12px',
                        background: isLabReport ? '#dcfce7' : '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        boxShadow: '0 2px 6px rgba(0,0,0,0.04)'
                      }}
                    >
                      <IconC size={18} color={isLabReport ? '#16a34a' : '#7928ca'} />
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.2rem', gap: '0.5rem' }}>
                        <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#1e1b4b' }}>
                          {isEn ? (n.titleEn || n.title) : n.title}
                        </div>
                        <span style={{ fontSize: '0.68rem', color: '#94a3b8', whiteSpace: 'nowrap', fontWeight: '600' }}>
                          {isEn ? (n.timeEn || n.time) : n.time}
                        </span>
                      </div>

                      <p style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.45, margin: '0 0 0.5rem 0' }}>
                        {isEn ? (n.descEn || n.desc) : n.desc}
                      </p>

                      {/* Diagnostic Report Details Box */}
                      {isLabReport && (
                        <div style={{ background: '#ffffff', borderRadius: '12px', padding: '0.75rem 0.9rem', border: '1px solid #bbf7d0', marginBottom: '0.65rem', fontSize: '0.78rem' }}>
                          {n.testName && (
                            <div style={{ fontWeight: '800', color: '#1e1b4b', marginBottom: '0.2rem' }}>
                              🔬 {isEn ? 'Test Name:' : 'টেস্টের নাম:'} <span style={{ color: '#0891b2' }}>{n.testName}</span>
                            </div>
                          )}
                          {n.centerName && (
                            <div style={{ color: '#475569', marginBottom: '0.2rem' }}>
                              🏥 {isEn ? 'Diagnostic Center:' : 'ডায়াগনস্টিক ল্যাব:'} <strong>{n.centerName}</strong>
                            </div>
                          )}
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.35rem' }}>
                            <span style={{ color: '#64748b' }}>
                              📅 {isEn ? 'Date:' : 'তারিখ:'} {n.reportDate || new Date().toLocaleDateString('bn-BD')}
                            </span>
                            <span style={{ background: '#d1fae5', color: '#065f46', padding: '0.1rem 0.45rem', borderRadius: '6px', fontWeight: '800', fontSize: '0.7rem' }}>
                              REPORT_PUBLISHED ✓
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Action Button */}
                      {isLabReport && (
                        <button
                          onClick={() => handleViewReport(n)}
                          style={{
                            background: 'linear-gradient(135deg, #059669, #10b981)',
                            color: '#ffffff',
                            border: 'none',
                            borderRadius: '10px',
                            padding: '0.45rem 1rem',
                            fontSize: '0.8rem',
                            fontWeight: '800',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            boxShadow: '0 2px 8px rgba(5, 150, 105, 0.3)'
                          }}
                        >
                          <Eye size={14} />
                          <span>{isEn ? 'View Report' : 'রিপোর্ট দেখুন'}</span>
                          <ArrowRight size={13} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

