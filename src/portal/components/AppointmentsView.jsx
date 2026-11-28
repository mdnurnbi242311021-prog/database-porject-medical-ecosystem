import React, { useState } from 'react';
import { Calendar, Clock, Video, Edit3, Trash2, Save, X } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function AppointmentsView({ onNavigateToDoctors }) {
  const { appointments, cancelAppointment, updateAppointmentDetails, deleteAppointment } = useEcosystem();
  const [activeTab, setActiveTab] = useState('upcoming'); // 'upcoming', 'completed', 'cancelled'
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ date: '', time: '', symptoms: '' });
  const [feedback, setFeedback] = useState('');

  const showFeedback = (msg) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 3500);
  };

  const filtered = (appointments || []).filter((a) => {
    if (!a) return false;
    const st = String(a.status || '').toLowerCase();
    if (activeTab === 'upcoming') return ['upcoming', 'waiting', 'confirmed', 'in-consultation'].includes(st);
    if (activeTab === 'completed') return st === 'completed';
    if (activeTab === 'cancelled') return st === 'cancelled' || st === 'rejected';
    return true;
  });

  const startEdit = (apt) => {
    setEditingId(apt.id);
    setEditForm({
      date: apt.date || '',
      time: apt.time || '',
      symptoms: apt.symptoms || apt.complaint || '',
    });
  };

  const handleSaveEdit = async (aptId) => {
    await updateAppointmentDetails(aptId, {
      date: editForm.date,
      time: editForm.time,
      symptoms: editForm.symptoms,
    });
    setEditingId(null);
    showFeedback('অ্যাপয়েন্টমেন্ট সফলভাবে আপডেট (UPDATE) হয়ে MongoDB Atlas-এ সেভ হয়েছে!');
  };

  const handlePermanentDelete = async (apt) => {
    if (!window.confirm(`আপনি কি "${apt.doctorName}" এর অ্যাপয়েন্টমেন্টটি স্থায়ীভাবে ডিলিট করতে চান?`)) return;
    await deleteAppointment(apt.id);
    showFeedback('অ্যাপয়েন্টমেন্টটি MongoDB Atlas থেকে স্থায়ীভাবে ডিলিট (DELETE) হয়েছে!');
  };

  return (
    <div style={{ padding: '0.5rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.3rem' }}>
            আমার অ্যাপয়েন্টমেন্টসমূহ (Appointments — Full CRUD)
          </h2>
          <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
            আপনার সমস্ত শিডিউলকৃত ও পূর্ববর্তী কনসালটেশনের তালিকা (Create, Read, Update &amp; Delete সরাসরি MongoDB Atlas-এ সংযুক্ত)।
          </p>
        </div>

        <button
          onClick={onNavigateToDoctors}
          className="btn-primary-gradient"
          style={{ padding: '0.55rem 1.25rem', fontSize: '0.85rem' }}
        >
          <span>+ নতুন অ্যাপয়েন্টমেন্ট</span>
        </button>
      </div>

      {feedback && (
        <div
          style={{
            marginBottom: '1rem',
            padding: '0.75rem 1rem',
            borderRadius: '12px',
            background: '#ecfdf5',
            border: '1px solid #10b981',
            color: '#065f46',
            fontWeight: '700',
            fontSize: '0.85rem',
          }}
        >
          ✓ {feedback}
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.4rem', background: '#ffffff', padding: '0.35rem', borderRadius: '14px', border: '1px solid #e2e8f0', width: 'fit-content', marginBottom: '1.5rem' }}>
        {[
          { id: 'upcoming', label: 'আসন্ন (Upcoming)' },
          { id: 'completed', label: 'সম্পন্ন (Completed)' },
          { id: 'cancelled', label: 'বাতিল (Cancelled)' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '0.45rem 1.1rem',
              borderRadius: '10px',
              border: 'none',
              background: activeTab === tab.id ? 'linear-gradient(135deg, #7928ca, #9333ea)' : 'transparent',
              color: activeTab === tab.id ? '#ffffff' : '#64748b',
              fontWeight: activeTab === tab.id ? '800' : '600',
              fontSize: '0.85rem',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Appointment Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filtered.length === 0 ? (
          <div style={{ background: '#ffffff', borderRadius: '20px', padding: '3.5rem', textAlign: 'center', border: '1px dashed #cbd5e1' }}>
            <Calendar size={36} color="#94a3b8" style={{ margin: '0 auto 0.75rem auto' }} />
            <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1e1b4b' }}>
              আপনার কোনো পূর্বনির্ধারিত অ্যাপয়েন্টমেন্ট নেই।
            </h4>
            <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1.25rem' }}>
              প্রয়োজনে নতুন বিশেষজ্ঞ ডাক্তারের সিরিয়াল বুক করতে পারেন।
            </p>
            <button onClick={onNavigateToDoctors} className="btn-primary-gradient" style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}>
              ডাক্তার খুঁজুন →
            </button>
          </div>
        ) : (
          filtered.map((apt) => (
            <div
              key={apt.id}
              style={{
                background: '#ffffff',
                borderRadius: '20px',
                border: '1px solid #e2e8f0',
                padding: '1.4rem 1.6rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.9rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.02)',
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.2fr 1fr auto',
                  gap: '1.25rem',
                  alignItems: 'center',
                }}
                className="apt-full-row"
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                    <h4 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#1e1b4b' }}>{apt.doctorName}</h4>
                    <span style={{ fontSize: '0.7rem', background: '#f3e8ff', color: '#7928ca', padding: '0.1rem 0.4rem', borderRadius: '6px', fontWeight: '700' }}>
                      {apt.queueNo || 'Q-01'}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#7928ca', fontWeight: '700', marginBottom: '0.4rem' }}>
                    {apt.doctorSpecialty}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                    স্থান: {apt.location}
                  </div>
                  {apt.symptoms && (
                    <div style={{ fontSize: '0.76rem', color: '#475569', marginTop: '0.2rem' }}>
                      সমস্যা: {apt.symptoms}
                    </div>
                  )}
                </div>

                <div style={{ fontSize: '0.82rem', color: '#475569', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Calendar size={14} color="#7928ca" />
                    <span>তারিখ: <strong>{apt.date}</strong></span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Clock size={14} color="#ec4899" />
                    <span>সময়: <strong>{apt.time}</strong></span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#059669', fontWeight: '700' }}>
                    ধরণ: {apt.type}
                  </div>
                </div>

                <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '0.4rem', alignItems: 'flex-end' }}>
                  {['Upcoming', 'Waiting', 'Confirmed'].includes(apt.status) && (
                    <>
                      {apt.isOnline && apt.consultationLink ? (
                        <a
                          href={apt.consultationLink}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            background: 'linear-gradient(135deg, #10b981, #059669)',
                            color: '#ffffff',
                            borderRadius: '10px',
                            padding: '0.5rem 0.9rem',
                            fontSize: '0.78rem',
                            fontWeight: '800',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            textDecoration: 'none',
                          }}
                        >
                          <Video size={14} />
                          <span>ভিডিও কল শুরু</span>
                        </a>
                      ) : (
                        <span style={{ fontSize: '0.75rem', background: '#d1fae5', color: '#065f46', padding: '0.2rem 0.6rem', borderRadius: '6px', fontWeight: '700' }}>
                          {apt.status}
                        </span>
                      )}

                      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                        <button
                          onClick={() => startEdit(apt)}
                          style={{
                            background: '#fffbeb',
                            border: '1px solid #fcd34d',
                            color: '#b45309',
                            borderRadius: '8px',
                            padding: '0.35rem 0.65rem',
                            fontSize: '0.74rem',
                            fontWeight: '700',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                          }}
                        >
                          <Edit3 size={12} />
                          <span>আপডেট (Edit)</span>
                        </button>

                        <button
                          onClick={() => cancelAppointment(apt.id)}
                          style={{
                            background: '#fef2f2',
                            border: '1px solid #fecaca',
                            color: '#dc2626',
                            borderRadius: '8px',
                            padding: '0.35rem 0.65rem',
                            fontSize: '0.74rem',
                            fontWeight: '700',
                            cursor: 'pointer',
                          }}
                        >
                          বাতিল
                        </button>
                      </div>
                    </>
                  )}

                  {apt.status === 'Completed' && (
                    <span style={{ fontSize: '0.75rem', background: '#f1f5f9', color: '#475569', padding: '0.25rem 0.6rem', borderRadius: '6px', fontWeight: '700' }}>
                      Completed ✓
                    </span>
                  )}

                  {apt.status === 'Cancelled' && (
                    <span style={{ fontSize: '0.75rem', background: '#fee2e2', color: '#dc2626', padding: '0.25rem 0.6rem', borderRadius: '6px', fontWeight: '700' }}>
                      Cancelled ✕
                    </span>
                  )}

                  <button
                    onClick={() => handlePermanentDelete(apt)}
                    style={{
                      background: '#fee2e2',
                      border: '1px solid #fca5a5',
                      color: '#991b1b',
                      borderRadius: '8px',
                      padding: '0.3rem 0.65rem',
                      fontSize: '0.72rem',
                      fontWeight: '800',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                    }}
                  >
                    <Trash2 size={12} />
                    <span>স্থায়ী ডিলিট (Delete)</span>
                  </button>
                </div>
              </div>

              {/* Inline Update Form */}
              {editingId === apt.id && (
                <div
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #cbd5e1',
                    borderRadius: '14px',
                    padding: '1rem',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    gap: '0.75rem',
                    alignItems: 'end',
                  }}
                >
                  <div>
                    <label style={{ fontSize: '0.72rem', fontWeight: '700', color: '#475569', display: 'block', marginBottom: '0.25rem' }}>
                      নতুন তারিখ (Date)
                    </label>
                    <input
                      type="date"
                      value={editForm.date}
                      onChange={(e) => setEditForm((p) => ({ ...p, date: e.target.value }))}
                      style={{ width: '100%', padding: '0.45rem 0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.72rem', fontWeight: '700', color: '#475569', display: 'block', marginBottom: '0.25rem' }}>
                      নতুন সময় (Time)
                    </label>
                    <input
                      type="text"
                      value={editForm.time}
                      onChange={(e) => setEditForm((p) => ({ ...p, time: e.target.value }))}
                      placeholder="e.g. 05:30 PM"
                      style={{ width: '100%', padding: '0.45rem 0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.72rem', fontWeight: '700', color: '#475569', display: 'block', marginBottom: '0.25rem' }}>
                      উপসর্গ / নোট (Symptoms)
                    </label>
                    <input
                      type="text"
                      value={editForm.symptoms}
                      onChange={(e) => setEditForm((p) => ({ ...p, symptoms: e.target.value }))}
                      style={{ width: '100%', padding: '0.45rem 0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <button
                      onClick={() => handleSaveEdit(apt.id)}
                      style={{
                        background: '#059669',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '0.5rem 0.85rem',
                        fontSize: '0.78rem',
                        fontWeight: '800',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                      }}
                    >
                      <Save size={13} />
                      <span>সেভ</span>
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      style={{
                        background: '#e2e8f0',
                        color: '#334155',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '0.5rem 0.7rem',
                        fontSize: '0.78rem',
                        fontWeight: '700',
                        cursor: 'pointer',
                      }}
                    >
                      <X size={13} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <style>{`
        @media (max-width: 640px) {
          .apt-full-row {
            grid-template-columns: 1fr !important;
            align-items: flex-start !important;
          }
        }
      `}</style>
    </div>
  );
}
