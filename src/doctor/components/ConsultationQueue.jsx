import React, { useState } from 'react';
import { 
  Users, 
  Clock, 
  PlayCircle, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  Eye, 
  ArrowRight, 
  Video, 
  FileText,
  Check,
  X,
  Calendar
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function ConsultationQueue({ onStartConsultation }) {
  const { 
    doctorQueue = [], 
    queue = [], 
    appointments = [],
    updateQueueStatus, 
    acceptAppointment, 
    rejectAppointment, 
    setActiveConsultationPatient 
  } = useEcosystem();

  const [filter, setFilter] = useState('all'); // 'all', 'Waiting', 'Confirmed', 'In-Consultation', 'Completed', 'Cancelled'
  const [rejectModalPatient, setRejectModalPatient] = useState(null);
  const [rejectReason, setRejectReason] = useState('চিকিৎসক জরুরি অপারেশনে ব্যস্ত আছেন');

  const safeQueue = doctorQueue.length > 0 ? doctorQueue : queue;
  const filteredQueue = safeQueue.filter(p => {
    if (filter === 'all') return true;
    if (filter === 'Waiting') return p.status === 'Waiting' || p.status === 'Upcoming' || p.status === 'Confirmed';
    return p.status === filter;
  });

  const handleStart = (patient) => {
    if (updateQueueStatus) updateQueueStatus(patient.id, 'In-Consultation');
    if (setActiveConsultationPatient) setActiveConsultationPatient(patient);
    if (onStartConsultation) {
      onStartConsultation(patient);
    }
  };

  const handleAccept = (p) => {
    if (acceptAppointment) {
      acceptAppointment(p.appointmentId || p.id);
    } else if (updateQueueStatus) {
      updateQueueStatus(p.id, 'Waiting');
    }
  };

  const handleConfirmReject = () => {
    if (!rejectModalPatient) return;
    if (rejectAppointment) {
      rejectAppointment(rejectModalPatient.appointmentId || rejectModalPatient.id, rejectReason);
    } else if (updateQueueStatus) {
      updateQueueStatus(rejectModalPatient.id, 'Cancelled');
    }
    setRejectModalPatient(null);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'In-Consultation':
        return <span style={{ background: '#f3e8ff', color: '#7928ca', padding: '0.25rem 0.6rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: '800', border: '1px solid #e9d5ff' }}>In-Consultation ⚙</span>;
      case 'Waiting':
      case 'Upcoming':
        return <span style={{ background: '#fef3c7', color: '#92400e', padding: '0.25rem 0.6rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: '800', border: '1px solid #fde68a' }}>Waiting (অপেক্ষমান)</span>;
      case 'Confirmed':
        return <span style={{ background: '#ecfdf5', color: '#059669', padding: '0.25rem 0.6rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: '800', border: '1px solid #a7f3d0' }}>Confirmed (গৃহীত ✓)</span>;
      case 'Completed':
        return <span style={{ background: '#d1fae5', color: '#065f46', padding: '0.25rem 0.6rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: '800', border: '1px solid #6ee7b7' }}>Completed ✓</span>;
      case 'Cancelled':
      case 'Rejected':
        return <span style={{ background: '#fee2e2', color: '#dc2626', padding: '0.25rem 0.6rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: '800', border: '1px solid #fecaca' }}>Cancelled ✕</span>;
      default:
        return <span style={{ background: '#f1f5f9', color: '#475569', padding: '0.25rem 0.6rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: '800' }}>{status || 'Pending'}</span>;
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
        marginBottom: '1.75rem'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ fontSize: '0.78rem', fontWeight: '800', color: '#0284c7', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            DAILY OUTPATIENT MANAGEMENT & APPOINTMENTS
          </div>
          <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#1e1b4b', margin: '0.2rem 0 0 0' }}>
            Today's Patient Queue <span style={{ fontSize: '0.95rem', color: '#64748b', fontWeight: '600' }}>(আজকের সিরিয়াল ও অ্যাপয়েন্টমেন্ট)</span>
          </h3>
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', gap: '0.35rem', background: '#f8fafc', padding: '0.25rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
          {[
            { id: 'all', label: 'All (সব)' },
            { id: 'Waiting', label: 'Waiting / Confirmed' },
            { id: 'In-Consultation', label: 'In-Consultation' },
            { id: 'Completed', label: 'Completed' },
            { id: 'Cancelled', label: 'Cancelled' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              style={{
                padding: '0.35rem 0.75rem',
                borderRadius: '8px',
                border: 'none',
                background: filter === tab.id ? '#ffffff' : 'transparent',
                color: filter === tab.id ? '#0284c7' : '#64748b',
                fontWeight: filter === tab.id ? '800' : '600',
                fontSize: '0.78rem',
                cursor: 'pointer',
                boxShadow: filter === tab.id ? '0 2px 5px rgba(0,0,0,0.06)' : 'none'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Queue List Table/Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {filteredQueue.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b', background: '#f8fafc', borderRadius: '16px', border: '1px dashed #cbd5e1' }}>
            <Calendar size={32} color="#94a3b8" style={{ margin: '0 auto 0.5rem auto' }} />
            <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#334155' }}>
              এই ফিল্টারে কোনো অ্যাপয়েন্টমেন্ট বা সিরিয়াল পাওয়া যায়নি।
            </div>
            <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.2rem' }}>
              রোগী অ্যাপয়েন্টমেন্ট বুক করলে তা সাথে সাথে এখানে প্রদর্শিত হবে।
            </div>
          </div>
        ) : (
          filteredQueue.map(p => (
            <div
              key={p.id}
              style={{
                background: p.status === 'In-Consultation' ? '#f0f9ff' : '#f8fafc',
                border: p.status === 'In-Consultation' ? '1.5px solid #0284c7' : '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '1.15rem 1.4rem',
                display: 'grid',
                gridTemplateColumns: '80px 1.4fr 1fr 1fr auto',
                gap: '1rem',
                alignItems: 'center'
              }}
              className="queue-row"
            >
              {/* Token No */}
              <div 
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '14px',
                  background: p.status === 'In-Consultation' ? '#0284c7' : '#ffffff',
                  color: p.status === 'In-Consultation' ? '#ffffff' : '#1e1b4b',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '900',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
                  border: '1px solid #e2e8f0'
                }}
              >
                <span style={{ fontSize: '0.65rem', opacity: 0.8 }}>TOKEN</span>
                <span style={{ fontSize: '1.1rem', lineHeight: 1 }}>{p.token || p.queueNo || 'Q-01'}</span>
              </div>

              {/* Patient Info */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
                    {p.name}
                  </h4>
                  <span style={{ fontSize: '0.72rem', color: '#64748b' }}>({p.age || '৩০'}y, {p.gender || 'সাধারণ'})</span>
                </div>
                <div style={{ fontSize: '0.78rem', color: '#0284c7', fontWeight: '700', fontFamily: 'monospace', marginTop: '0.15rem' }}>
                  {p.healthcareId}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.15rem' }}>
                  কারণ: <strong>{p.complaint || 'সাধারণ স্বাস্থ্য পরীক্ষা'}</strong>
                </div>
              </div>

              {/* Timing */}
              <div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>নির্ধারিত সময়:</div>
                <div style={{ fontSize: '0.88rem', fontWeight: '700', color: '#1e1b4b' }}>{p.time || '১০:০০ AM'}</div>
                <div style={{ fontSize: '0.72rem', color: p.isOnline ? '#059669' : '#7928ca', fontWeight: '700', marginTop: '0.1rem' }}>
                  {p.isOnline ? '🌐 ভিডিও কনসালটেশন' : '🏥 চেম্বার ভিজিট'}
                </div>
              </div>

              {/* Status */}
              <div>
                {getStatusBadge(p.status)}
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', justifyContent: 'flex-end' }}>
                {(p.status === 'Waiting' || p.status === 'Upcoming' || p.status === 'Confirmed') && (
                  <>
                    <button
                      onClick={() => handleAccept(p)}
                      title="অ্যাপয়েন্টমেন্ট গ্রহণ করুন"
                      style={{
                        background: '#ecfdf5',
                        color: '#059669',
                        border: '1px solid #a7f3d0',
                        borderRadius: '8px',
                        padding: '0.45rem 0.65rem',
                        fontSize: '0.75rem',
                        fontWeight: '800',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                      }}
                    >
                      <Check size={14} />
                      <span>গ্রহণ</span>
                    </button>

                    <button
                      onClick={() => setRejectModalPatient(p)}
                      title="অ্যাপয়েন্টমেন্ট বাতিল করুন"
                      style={{
                        background: '#fff1f2',
                        color: '#e11d48',
                        border: '1px solid #fecdd3',
                        borderRadius: '8px',
                        padding: '0.45rem 0.65rem',
                        fontSize: '0.75rem',
                        fontWeight: '800',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                      }}
                    >
                      <X size={14} />
                      <span>বাতিল</span>
                    </button>

                    <button
                      onClick={() => handleStart(p)}
                      style={{
                        background: 'linear-gradient(135deg, #0284c7, #0369a1)',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '10px',
                        padding: '0.55rem 0.9rem',
                        fontSize: '0.82rem',
                        fontWeight: '800',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        boxShadow: '0 3px 10px rgba(2, 132, 199, 0.3)'
                      }}
                    >
                      <PlayCircle size={15} />
                      <span>Start Consultation</span>
                    </button>
                  </>
                )}

                {p.status === 'In-Consultation' && (
                  <button
                    onClick={() => handleStart(p)}
                    style={{
                      background: 'linear-gradient(135deg, #7928ca, #9333ea)',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '10px',
                      padding: '0.55rem 1rem',
                      fontSize: '0.82rem',
                      fontWeight: '800',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem'
                    }}
                  >
                    <FileText size={15} />
                    <span>ওয়ার্কস্পেস ওপেন</span>
                  </button>
                )}

                {p.status === 'Completed' && (
                  <button
                    onClick={() => handleStart(p)}
                    style={{
                      background: '#f1f5f9',
                      border: '1px solid #cbd5e1',
                      color: '#334155',
                      borderRadius: '8px',
                      padding: '0.4rem 0.8rem',
                      fontSize: '0.78rem',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    Rx রিভিউ
                  </button>
                )}

                {(p.status === 'Cancelled' || p.status === 'Rejected') && (
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontStyle: 'italic' }}>
                    বাতিলকৃত
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Reject Appointment Modal */}
      {rejectModalPatient && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10000,
            padding: '1rem'
          }}
        >
          <div 
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              width: '100%',
              maxWidth: '440px',
              padding: '1.75rem',
              boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#fee2e2', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <XCircle size={20} />
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#991b1b', margin: 0 }}>
                অ্যাপয়েন্টমেন্ট বাতিল নিশ্চিত করুন
              </h3>
            </div>

            <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>
              রোগী: <strong>{rejectModalPatient.name}</strong> ({rejectModalPatient.healthcareId}) এর অ্যাপয়েন্টমেন্ট বাতিল করতে চান? রোগীকে কারণসহ নোটিফিকেশন পাঠানো হবে।
            </p>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                বাতিলের কারণ:
              </label>
              <input 
                type="text"
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem', outline: 'none' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
              <button
                onClick={() => setRejectModalPatient(null)}
                style={{ padding: '0.55rem 1.1rem', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#ffffff', color: '#64748b', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}
              >
                ফিরে যান
              </button>
              <button
                onClick={handleConfirmReject}
                style={{ padding: '0.55rem 1.3rem', borderRadius: '10px', border: 'none', background: '#dc2626', color: '#ffffff', fontSize: '0.85rem', fontWeight: '800', cursor: 'pointer' }}
              >
                বাতিল নিশ্চিত করুন
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .queue-row {
            grid-template-columns: 1fr !important;
            align-items: flex-start !important;
          }
        }
      `}</style>
    </div>
  );
}
