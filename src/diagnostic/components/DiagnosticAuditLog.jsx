import React from 'react';
import { ShieldCheck, Lock, Clock, User, FileText, CheckCircle2, History } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function DiagnosticAuditLog() {
  const { auditLog, diagnosticCenter } = useEcosystem();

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
            REGULATORY COMPLIANCE & TAMPER-PROOF AUDIT
          </div>
          <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#1e1b4b' }}>
            Diagnostic Center Clinical Audit Log
          </h3>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: '#d1fae5', padding: '0.35rem 0.75rem', borderRadius: '8px', color: '#065f46', fontSize: '0.75rem', fontWeight: '800' }}>
          <Lock size={13} />
          <span>Immutable 256-bit Encrypted Chain ✓</span>
        </div>
      </div>

      {/* Audit Entries List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {auditLog.map((log) => (
          <div
            key={log.id}
            style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '14px',
              padding: '0.9rem 1.15rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.75rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div 
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '10px',
                  background: '#e0f2fe',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <History size={16} color="#0891b2" />
              </div>

              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#1e1b4b' }}>
                  {log.action}
                </div>
                <div style={{ fontSize: '0.78rem', color: '#475569' }}>
                  টার্গেট: <strong style={{ color: '#0891b2' }}>{log.target}</strong>
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'right', fontSize: '0.75rem', color: '#64748b' }}>
              <div>অ্যাক্টর: <strong>{log.actor || diagnosticCenter.name}</strong></div>
              <div style={{ color: '#0891b2', fontWeight: '700' }}>{log.timestamp}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
