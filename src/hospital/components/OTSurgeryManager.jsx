import React, { useState } from 'react';
import { 
  Scissors, 
  Clock, 
  User, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Calendar, 
  Plus, 
  Activity,
  ShieldCheck 
} from 'lucide-react';

export default function OTSurgeryManager({ otSurgeries = [] }) {
  const [surgeries, setSurgeries] = useState(otSurgeries);
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  const otRooms = [
    { name: 'Modular OT-01 (General & Laparoscopic)', status: 'AVAILABLE', currentProc: 'None' },
    { name: 'Modular OT-02 (Cardiac & Vascular)', status: 'IN_USE', currentProc: 'Coronary Angioplasty (PCI)' },
    { name: 'Modular OT-03 (Orthopedics & Neuro)', status: 'AVAILABLE', currentProc: 'None' },
    { name: 'Cath Lab OT-01 (Interventional Cardiology)', status: 'SCHEDULED', currentProc: 'Pacemaker Implantation at 02:30 PM' }
  ];

  const handleUpdateStatus = (id, newStatus) => {
    setSurgeries(prev => prev.map(s => s.id === id ? { ...s, status: newStatus } : s));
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
            অপারেশন থিয়েটার ও সার্জারি
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            অপারেশন থিয়েটার (OT) শিডিউল ও সার্জারি ওয়ার্কফ্লো
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            মডুলার ওটি রুম প্রাপ্যতা, অ্যানেস্থেসিয়া ক্লিয়ারেন্স, সার্জিক্যাল টিম ও রিকভারি স্ট্যাটাস ট্র্যাকিং।
          </p>
        </div>

        <button
          onClick={() => setShowScheduleModal(true)}
          className="btn-primary-gradient"
          style={{ padding: '0.6rem 1.25rem', fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
        >
          <Plus size={16} />
          <span>নতুন ওটি সার্জারি শিডিউল</span>
        </button>
      </div>

      {/* 2. OT Rooms Status Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
        {otRooms.map((room, idx) => {
          const isAvail = room.status === 'AVAILABLE';
          const isInUse = room.status === 'IN_USE';

          return (
            <div 
              key={idx}
              style={{
                background: '#ffffff',
                borderRadius: '16px',
                padding: '1.25rem',
                border: `1.5px solid ${isAvail ? '#a7f3d0' : isInUse ? '#fecdd3' : '#bae6fd'}`,
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h4 style={{ fontSize: '0.92rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                  {room.name}
                </h4>
                <span 
                  style={{
                    background: isAvail ? '#ecfdf5' : isInUse ? '#fee2e2' : '#e0f2fe',
                    color: isAvail ? '#059669' : isInUse ? '#dc2626' : '#0284c7',
                    padding: '0.15rem 0.5rem',
                    borderRadius: '999px',
                    fontSize: '0.68rem',
                    fontWeight: '800'
                  }}
                >
                  {room.status}
                </span>
              </div>
              <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.5rem' }}>
                বর্তমান অবস্থা: <strong>{room.currentProc}</strong>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Surgeries Workflow Table */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
          overflow: 'hidden'
        }}
      >
        <div style={{ padding: '1.25rem', borderBottom: '1px solid #f1f5f9' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
            আজকের নির্ধারিত সার্জারি তালিকা (Scheduled Surgeries)
          </h3>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', textAlign: 'left', color: '#475569' }}>
                <th style={{ padding: '0.85rem 1rem' }}>রোগীর নাম ও আইডি</th>
                <th style={{ padding: '0.85rem 1rem' }}>সার্জিক্যাল প্রসিডিউর</th>
                <th style={{ padding: '0.85rem 1rem' }}>সার্জন ও অ্যানেস্থেটিস্ট</th>
                <th style={{ padding: '0.85rem 1rem' }}>ওটি রুম ও সময়</th>
                <th style={{ padding: '0.85rem 1rem' }}>ওয়ার্কফ্লো স্ট্যাটাস</th>
                <th style={{ padding: '0.85rem 1rem', textAlign: 'right' }}>স্ট্যাটাস পরিবর্তন</th>
              </tr>
            </thead>
            <tbody>
              {surgeries.map((surg) => {
                const isRecovery = surg.status === 'RECOVERY';
                const isScheduled = surg.status === 'SCHEDULED';

                return (
                  <tr key={surg.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <div style={{ fontWeight: '800', color: '#1e1b4b' }}>{surg.patientName}</div>
                      <div style={{ fontSize: '0.7rem', color: '#7928ca' }}>{surg.healthcareId}</div>
                    </td>

                    <td style={{ padding: '0.85rem 1rem', fontWeight: '800', color: '#0284c7' }}>
                      {surg.procedure}
                    </td>

                    <td style={{ padding: '0.85rem 1rem' }}>
                      <div style={{ color: '#1e1b4b', fontWeight: '700' }}>{surg.surgeon}</div>
                      <div style={{ fontSize: '0.7rem', color: '#64748b' }}>অ্যানেস্থেসিয়া: {surg.anesthetist}</div>
                    </td>

                    <td style={{ padding: '0.85rem 1rem' }}>
                      <div style={{ fontWeight: '700', color: '#1e1b4b' }}>{surg.otRoom}</div>
                      <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{surg.scheduledDate} (গড়: {surg.expectedDuration})</div>
                    </td>

                    <td style={{ padding: '0.85rem 1rem' }}>
                      <span 
                        style={{
                          background: isRecovery ? '#ecfdf5' : '#fffbeb',
                          color: isRecovery ? '#059669' : '#d97706',
                          border: `1px solid ${isRecovery ? '#a7f3d0' : '#fde68a'}`,
                          padding: '0.2rem 0.55rem',
                          borderRadius: '999px',
                          fontSize: '0.7rem',
                          fontWeight: '800'
                        }}
                      >
                        {surg.status}
                      </span>
                    </td>

                    <td style={{ padding: '0.85rem 1rem', textAlign: 'right' }}>
                      <select
                        value={surg.status}
                        onChange={(e) => handleUpdateStatus(surg.id, e.target.value)}
                        style={{ padding: '0.3rem 0.6rem', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.75rem', fontWeight: '700' }}
                      >
                        <option value="SCHEDULED">SCHEDULED</option>
                        <option value="PRE_OP">PRE_OP</option>
                        <option value="IN_SURGERY">IN_SURGERY</option>
                        <option value="RECOVERY">RECOVERY</option>
                        <option value="COMPLETED">COMPLETED</option>
                      </select>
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
