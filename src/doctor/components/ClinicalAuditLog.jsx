import React from 'react';
import { FileCheck2, ShieldCheck, Clock, User, Lock } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function ClinicalAuditLog() {
  const { auditLog = [] } = useEcosystem();

  return (
    <div style={{ padding: '0.5rem 0' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.3rem' }}>
          ক্লিনিক্যাল অডিট লগ (Clinical Audit Trail)
        </h2>
        <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
          চিকিৎসক কর্তৃক রোগী রেকর্ড অ্যাক্সেস, প্রেসক্রিপশন ও টেস্ট অর্ডারের অপরিবর্তনীয় ডিজিটাল লগ।
        </p>
      </div>

      <div 
        style={{
          background: '#f0f9ff',
          border: '1px solid #bae6fd',
          borderRadius: '16px',
          padding: '1rem 1.25rem',
          marginBottom: '1.5rem',
          display: 'flex',
          gap: '0.75rem',
          alignItems: 'center'
        }}
      >
        <ShieldCheck size={24} color="#0284c7" />
        <div style={{ fontSize: '0.85rem', color: '#0369a1', lineHeight: 1.5 }}>
          <strong>নিরাপত্তা ও কমপ্লায়েন্স:</strong> স্বাস্থ্য সুরক্ষা ও তথ্যের গোপনীয়তা নিশ্চিতকরণে প্রতিটি ক্লিনিক্যাল অ্যাকশন টাইমস্ট্যাম্পসহ সংরক্ষিত হয়।
        </div>
      </div>

      {/* Audit Log Table */}
      <div 
        className="glass-card"
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          padding: '1.5rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 12px rgba(0,0,0,0.02)'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {auditLog.map((log) => (
            <div
              key={log.id}
              style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '14px',
                padding: '0.9rem 1.25rem',
                display: 'grid',
                gridTemplateColumns: '140px 1.4fr auto',
                gap: '1rem',
                alignItems: 'center'
              }}
              className="audit-row"
            >
              <div>
                <span 
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: '800',
                    padding: '0.2rem 0.55rem',
                    borderRadius: '6px',
                    background: '#e0f2fe',
                    color: '#0369a1'
                  }}
                >
                  {log.action}
                </span>
                <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '0.25rem' }}>
                  {log.timestamp}
                </div>
              </div>

              <div style={{ fontSize: '0.88rem', color: '#334155', fontWeight: '600' }}>
                {log.details}
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.72rem', color: '#10b981', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.25rem', justifyContent: 'flex-end' }}>
                  <ShieldCheck size={14} />
                  <span>Verified ✓</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .audit-row {
            grid-template-columns: 1fr !important;
            gap: 0.4rem !important;
          }
        }
      `}</style>
    </div>
  );
}
