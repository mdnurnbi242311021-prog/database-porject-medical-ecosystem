import React, { useState } from 'react';
import { 
  Pill, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ShieldCheck, 
  User, 
  HelpCircle,
  XCircle 
} from 'lucide-react';

export default function MedicationAdminRecord({ 
  marRecords = [], 
  onAdministerMedication,
  admissions = []
}) {
  const [records, setRecords] = useState(marRecords);
  const [nurseName, setNurseName] = useState('সিনিয়র নার্স নাসরিন আক্তার');

  const handleMarkGiven = (id) => {
    onAdministerMedication(id, nurseName);
    setRecords(prev => prev.map(m => m.id === id ? {
      ...m,
      status: 'GIVEN',
      administeredTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      nurse: nurseName
    } : m));
  };

  const handleMarkHeld = (id, reason) => {
    setRecords(prev => prev.map(m => m.id === id ? {
      ...m,
      status: 'HELD',
      notes: reason || 'ক্লিনিক্যাল কারণে সাময়িক স্থগিত'
    } : m));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* 1. Header */}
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
          <span className="demo-tag" style={{ background: '#f3e8ff', color: '#7928ca', borderColor: '#d8b4fe' }}>
            ক্লিনিক্যাল পেশেন্ট সেফটি
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            মেডিকেশন অ্যাডমিনিস্ট্রেশন রেকর্ড (Inpatient MAR Chart)
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            চিকিৎসকের প্রেসক্রিপশন অনুযায়ী সঠিক সময়ে ইনপেশেন্ট ওষুধ প্রয়োগ, ডোজ, রুট ও নার্সিং ভেরিফিকেশন।
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#f8fafc', padding: '0.4rem 0.85rem', borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '0.78rem' }}>
          <User size={14} color="#7928ca" />
          <span>দায়িত্বরত নার্স: <strong>{nurseName}</strong></span>
        </div>
      </div>

      {/* 2. MAR Table */}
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
                <th style={{ padding: '0.85rem 1rem' }}>রোগীর নাম ও আইডি</th>
                <th style={{ padding: '0.85rem 1rem' }}>ওষুধ ও ডোজ (Medicine & Dose)</th>
                <th style={{ padding: '0.85rem 1rem' }}>প্রয়োগের রুট</th>
                <th style={{ padding: '0.85rem 1rem' }}>নির্ধারিত সময়</th>
                <th style={{ padding: '0.85rem 1rem' }}>প্রয়োগের সময় ও নার্স</th>
                <th style={{ padding: '0.85rem 1rem' }}>স্ট্যাটাস</th>
                <th style={{ padding: '0.85rem 1rem', textAlign: 'right' }}>কার্যক্রম (Action)</th>
              </tr>
            </thead>
            <tbody>
              {records.map((mar) => {
                const isGiven = mar.status === 'GIVEN';
                const isScheduled = mar.status === 'SCHEDULED';
                const isHeld = mar.status === 'HELD';

                return (
                  <tr key={mar.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <div style={{ fontWeight: '800', color: '#1e1b4b' }}>{mar.patientName}</div>
                      <div style={{ fontSize: '0.7rem', color: '#7928ca' }}>{mar.admissionId}</div>
                    </td>

                    <td style={{ padding: '0.85rem 1rem' }}>
                      <div style={{ fontWeight: '800', color: '#1e1b4b' }}>{mar.medicine}</div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b' }}>ডোজ: {mar.dose} • ফ্রিকোয়েন্সি: {mar.frequency}</div>
                    </td>

                    <td style={{ padding: '0.85rem 1rem' }}>
                      <span 
                        style={{
                          background: '#f1f5f9',
                          color: '#334155',
                          padding: '0.15rem 0.5rem',
                          borderRadius: '6px',
                          fontSize: '0.72rem',
                          fontWeight: '700'
                        }}
                      >
                        {mar.route}
                      </span>
                    </td>

                    <td style={{ padding: '0.85rem 1rem', fontWeight: '800', color: '#0284c7' }}>
                      {mar.scheduledTime}
                    </td>

                    <td style={{ padding: '0.85rem 1rem' }}>
                      {isGiven ? (
                        <div>
                          <div style={{ fontWeight: '800', color: '#059669' }}>{mar.administeredTime}</div>
                          <div style={{ fontSize: '0.7rem', color: '#64748b' }}>নার্স: {mar.nurse}</div>
                        </div>
                      ) : (
                        <span style={{ color: '#94a3b8', fontSize: '0.74rem' }}>এখনও প্রয়োগ করা হয়নি</span>
                      )}
                    </td>

                    <td style={{ padding: '0.85rem 1rem' }}>
                      <span 
                        style={{
                          background: isGiven ? '#ecfdf5' : isScheduled ? '#fffbeb' : '#fee2e2',
                          color: isGiven ? '#059669' : isScheduled ? '#d97706' : '#dc2626',
                          border: `1px solid ${isGiven ? '#a7f3d0' : isScheduled ? '#fde68a' : '#fecaca'}`,
                          padding: '0.2rem 0.55rem',
                          borderRadius: '999px',
                          fontSize: '0.7rem',
                          fontWeight: '800'
                        }}
                      >
                        {isGiven ? 'GIVEN ✓' : isScheduled ? 'SCHEDULED ⏳' : 'HELD'}
                      </span>
                    </td>

                    <td style={{ padding: '0.85rem 1rem', textAlign: 'right' }}>
                      {isScheduled && (
                        <div style={{ display: 'flex', gap: '0.35rem', justifyContent: 'flex-end' }}>
                          <button
                            onClick={() => handleMarkGiven(mar.id)}
                            style={{
                              background: '#059669',
                              color: '#ffffff',
                              border: 'none',
                              borderRadius: '8px',
                              padding: '0.35rem 0.75rem',
                              fontSize: '0.74rem',
                              fontWeight: '800',
                              cursor: 'pointer'
                            }}
                          >
                            প্রয়োগ নিশ্চিত করুন (Give)
                          </button>

                          <button
                            onClick={() => handleMarkHeld(mar.id, 'Doctor Order')}
                            style={{
                              background: '#f8fafc',
                              border: '1px solid #cbd5e1',
                              borderRadius: '8px',
                              padding: '0.35rem 0.6rem',
                              fontSize: '0.72rem',
                              fontWeight: '700',
                              color: '#475569',
                              cursor: 'pointer'
                            }}
                          >
                            স্থগিত (Hold)
                          </button>
                        </div>
                      )}

                      {isGiven && (
                        <span style={{ fontSize: '0.72rem', color: '#059669', fontWeight: '800', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.25rem' }}>
                          <CheckCircle2 size={13} />
                          <span>সম্পন্ন</span>
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
