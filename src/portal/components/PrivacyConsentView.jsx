import React from 'react';
import { Lock, ShieldCheck, CheckCircle2, XCircle, AlertTriangle, Info } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function PrivacyConsentView() {
  const { privacyConsent, toggleConsent } = useEcosystem();

  return (
    <div style={{ padding: '0.5rem 0' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.3rem' }}>
          প্রাইভেসি ও কনসেন্ট সেন্টার (Privacy & Consent)
        </h2>
        <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
          আপনার মেডিকেল রেকর্ড, রিপোর্ট ও প্রেসক্রিপশন কাদের সাথে শেয়ার করা রয়েছে তা নিয়ন্ত্রণ করুন।
        </p>
      </div>

      <div 
        style={{
          background: '#f3e8ff',
          border: '1px solid rgba(168, 85, 247, 0.3)',
          borderRadius: '16px',
          padding: '1rem 1.25rem',
          marginBottom: '1.5rem',
          display: 'flex',
          gap: '0.75rem',
          alignItems: 'center'
        }}
      >
        <ShieldCheck size={24} color="#7928ca" />
        <div style={{ fontSize: '0.85rem', color: '#581c87', lineHeight: 1.5 }}>
          <strong>এনক্রিপ্টেড সম্মতি কন্ট্রোল:</strong> আপনি যেকোনো সময় যেকোনো ডাক্তার বা ডায়াগনস্টিক ল্যাবের এক্সেস প্রত্যাহার (Revoke) বা অনুমোদন (Allow) করতে পারেন।
        </div>
      </div>

      {/* Permissions List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {privacyConsent.map((perm) => (
          <div
            key={perm.id}
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              border: '1px solid #e2e8f0',
              padding: '1.25rem 1.5rem',
              boxShadow: '0 4px 12px rgba(0,0,0,0.02)',
              display: 'grid',
              gridTemplateColumns: '1.4fr 1fr auto',
              gap: '1rem',
              alignItems: 'center'
            }}
            className="privacy-row"
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                <Lock size={16} color={perm.status === 'ACTIVE' ? '#10b981' : '#dc2626'} />
                <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1e1b4b' }}>
                  {perm.org}
                </h4>
              </div>
              <div style={{ fontSize: '0.82rem', color: '#64748b' }}>
                উদ্দেশ্য: <strong>{perm.purpose}</strong>
              </div>
            </div>

            <div style={{ fontSize: '0.78rem', color: '#475569' }}>
              <div>অনুমোদনের তারিখ: {perm.grantedDate}</div>
              <div>মেয়াদ: {perm.expiry}</div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'flex-end' }}>
              <span 
                style={{
                  fontSize: '0.75rem',
                  fontWeight: '800',
                  padding: '0.2rem 0.6rem',
                  borderRadius: '999px',
                  background: perm.status === 'ACTIVE' ? '#d1fae5' : '#fee2e2',
                  color: perm.status === 'ACTIVE' ? '#065f46' : '#dc2626'
                }}
              >
                {perm.status === 'ACTIVE' ? 'ACTIVE (অনুমোদিত)' : 'REVOKED (স্থগিত)'}
              </span>

              <button
                onClick={() => toggleConsent(perm.id)}
                style={{
                  background: perm.status === 'ACTIVE' ? '#fef2f2' : '#ecfdf5',
                  border: `1px solid ${perm.status === 'ACTIVE' ? '#fecaca' : '#a7f3d0'}`,
                  color: perm.status === 'ACTIVE' ? '#dc2626' : '#059669',
                  borderRadius: '10px',
                  padding: '0.45rem 0.85rem',
                  fontSize: '0.78rem',
                  fontWeight: '800',
                  cursor: 'pointer'
                }}
              >
                {perm.status === 'ACTIVE' ? 'Revoke এক্সেস' : 'Allow এক্সেস'}
              </button>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 640px) {
          .privacy-row {
            grid-template-columns: 1fr !important;
            align-items: flex-start !important;
          }
        }
      `}</style>
    </div>
  );
}
