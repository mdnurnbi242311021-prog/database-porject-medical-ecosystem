import React, { useState } from 'react';
import { 
  UserCog, 
  Plus, 
  ShieldCheck, 
  Mail, 
  Phone, 
  Key, 
  User, 
  CheckCircle2 
} from 'lucide-react';

export default function HospitalStaffManager({ hospitalStaff = [] }) {
  const [staffList, setStaffList] = useState(hospitalStaff);

  const roleColors = {
    'Hospital Administrator': { bg: '#fef3c7', color: '#d97706', border: '#fde68a' },
    'Doctor': { bg: '#e0f2fe', color: '#0284c7', border: '#bae6fd' },
    'Nurse': { bg: '#ecfdf5', color: '#059669', border: '#a7f3d0' },
    'Ward Master': { bg: '#f3e8ff', color: '#7928ca', border: '#d8b4fe' },
    'Billing Officer': { bg: '#f1f5f9', color: '#475569', border: '#cbd5e1' }
  };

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
            ভূমিকাভিত্তিক অনুমতি স্তর (RBAC)
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            হাসপাতাল স্টাফ ও রোল পারমিশন ব্যবস্থাপনা
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            হাসপাতাল পরিচালক, চিকিৎসক, নার্স, ওয়ার্ড মাস্টার ও বিলিং কর্মকর্তাদের সুনির্দিষ্ট এক্সেস কন্ট্রোল।
          </p>
        </div>

        <button
          className="btn-primary-gradient"
          style={{ padding: '0.6rem 1.25rem', fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
        >
          <Plus size={16} />
          <span>নতুন স্টাফ যুক্ত করুন</span>
        </button>
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
        {staffList.map(st => {
          const badgeStyle = roleColors[st.role] || roleColors['Billing Officer'];

          return (
            <div 
              key={st.id}
              style={{
                background: '#ffffff',
                borderRadius: '18px',
                padding: '1.4rem',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div 
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '12px',
                        background: 'linear-gradient(135deg, #0284c7 0%, #0891b2 100%)',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '800'
                      }}
                    >
                      <User size={20} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                        {st.name}
                      </h4>
                      <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                        আইডি / রেজি: <strong>{st.regNo}</strong>
                      </div>
                    </div>
                  </div>

                  <span 
                    style={{
                      background: badgeStyle.bg,
                      color: badgeStyle.color,
                      border: `1px solid ${badgeStyle.border}`,
                      padding: '0.2rem 0.55rem',
                      borderRadius: '999px',
                      fontSize: '0.7rem',
                      fontWeight: '800'
                    }}
                  >
                    {st.roleBn}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.76rem', color: '#475569', background: '#f8fafc', padding: '0.75rem', borderRadius: '10px', border: '1px solid #f1f5f9' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Mail size={13} color="#64748b" />
                    <span>{st.email}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Phone size={13} color="#64748b" />
                    <span>{st.phone}</span>
                  </div>
                </div>

                {/* Permissions Matrix */}
                <div style={{ marginTop: '0.85rem' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Key size={12} />
                    <span>অনুমোদিত পারমিশন:</span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                    {st.permissions?.map((perm, idx) => (
                      <span 
                        key={idx}
                        style={{
                          background: '#f1f5f9',
                          color: '#334155',
                          padding: '0.15rem 0.45rem',
                          borderRadius: '6px',
                          fontSize: '0.68rem',
                          fontWeight: '700'
                        }}
                      >
                        ✓ {perm}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem' }}>
                <span style={{ fontSize: '0.72rem', color: '#059669', fontWeight: '700' }}>
                  ● সক্রিয় অ্যাকাউন্ট (Active)
                </span>
                <button
                  style={{
                    background: 'none',
                    border: '1px solid #cbd5e1',
                    borderRadius: '6px',
                    padding: '0.3rem 0.6rem',
                    fontSize: '0.72rem',
                    fontWeight: '700',
                    color: '#475569',
                    cursor: 'pointer'
                  }}
                >
                  অনুমতি পরিবর্তন
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
