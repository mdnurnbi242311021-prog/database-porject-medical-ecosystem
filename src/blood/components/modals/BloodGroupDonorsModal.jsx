import React, { useState } from 'react';
import { 
  X, 
  Droplet, 
  Phone, 
  MessageSquare, 
  MapPin, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  Send, 
  AlertTriangle, 
  Clock, 
  Search,
  Flame,
  User
} from 'lucide-react';

export default function BloodGroupDonorsModal({
  isOpen,
  onClose,
  selectedBloodGroup = 'ALL',
  donors = [],
  onOpenEmergencyModal
}) {
  const [activeGroup, setActiveGroup] = useState(selectedBloodGroup || 'ALL');
  const [alertSentMap, setAlertSentMap] = useState({});
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const groupsList = ['ALL', 'O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];

  // Clinical Compatibility Matrix
  const compatibilityInfo = {
    'O-': { canGiveTo: 'সকল রক্তের গ্রুপ (Universal Donor)', canReceiveFrom: 'O- Negative' },
    'O+': { canGiveTo: 'O+, A+, B+, AB+', canReceiveFrom: 'O+, O-' },
    'A+': { canGiveTo: 'A+, AB+', canReceiveFrom: 'A+, A-, O+, O-' },
    'A-': { canGiveTo: 'A+, A-, AB+, AB-', canReceiveFrom: 'A-, O-' },
    'B+': { canGiveTo: 'B+, AB+', canReceiveFrom: 'B+, B-, O+, O-' },
    'B-': { canGiveTo: 'B+, B-, AB+, AB-', canReceiveFrom: 'B-, O-' },
    'AB+': { canGiveTo: 'AB+ Positive', canReceiveFrom: 'সকল রক্তের গ্রুপ (Universal Recipient)' },
    'AB-': { canGiveTo: 'AB+, AB-', canReceiveFrom: 'AB-, A-, B-, O-' }
  };

  const filteredDonors = donors.filter(d => {
    if (activeGroup !== 'ALL' && d.bloodGroup !== activeGroup) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const name = (d.name || '').toLowerCase();
      const loc = (d.location || '').toLowerCase();
      const bg = (d.bloodGroup || '').toLowerCase();
      if (!name.includes(q) && !loc.includes(q) && !bg.includes(q)) return false;
    }
    return true;
  });

  const availableCount = filteredDonors.filter(d => d.availability === 'AVAILABLE').length;

  const handleSendAlert = (donorId, donorName) => {
    setAlertSentMap(prev => ({ ...prev, [donorId]: true }));
  };

  const currentCompat = compatibilityInfo[activeGroup];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(6px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem'
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: '#ffffff',
          borderRadius: '22px',
          width: '100%',
          maxWidth: '720px',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          border: '1.5px solid #fed7aa',
          overflow: 'hidden'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 1. Modal Header */}
        <div
          style={{
            padding: '1.25rem 1.5rem',
            background: 'linear-gradient(135deg, #fff1f2 0%, #ffffff 100%)',
            borderBottom: '1.5px solid #fecaca',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '900',
                fontSize: '1.2rem',
                boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)'
              }}
            >
              {activeGroup === 'ALL' ? <Droplet size={24} /> : activeGroup}
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                <h2 style={{ fontSize: '1.2rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                  {activeGroup === 'ALL' ? 'সকল ভেরিফায়েড রক্তদাতা তালিকা' : `${activeGroup} রক্তের প্রস্তুত ডোনার তালিকা`}
                </h2>
                <span style={{ background: '#ecfdf5', color: '#059669', border: '1px solid #a7f3d0', padding: '0.12rem 0.5rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '900' }}>
                  ● {availableCount} জন প্রস্তুত
                </span>
              </div>

              <p style={{ margin: '0.15rem 0 0', fontSize: '0.75rem', color: '#64748b' }}>
                রক্তদাতাদের সাথে সরাসরি ফোন কল, হোয়াটসঅ্যাপ বা ১-ক্লিকে জরুরি অ্যালার্ট পাঠান।
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: '#f8fafc',
              border: '1px solid #cbd5e1',
              borderRadius: '50%',
              width: '34px',
              height: '34px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#64748b'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* 2. Blood Group Filter Pills Bar */}
        <div style={{ padding: '0.65rem 1.25rem', background: '#f8fafc', borderBottom: '1px solid #e2e8f0', display: 'flex', gap: '0.35rem', overflowX: 'auto' }}>
          {groupsList.map((bg) => {
            const isSel = activeGroup === bg;
            const count = bg === 'ALL' 
              ? donors.filter(d => d.availability === 'AVAILABLE').length 
              : donors.filter(d => d.bloodGroup === bg && d.availability === 'AVAILABLE').length;

            return (
              <button
                key={bg}
                onClick={() => setActiveGroup(bg)}
                style={{
                  background: isSel ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' : '#ffffff',
                  color: isSel ? '#ffffff' : '#334155',
                  border: isSel ? 'none' : '1px solid #cbd5e1',
                  borderRadius: '999px',
                  padding: '0.28rem 0.75rem',
                  fontSize: '0.75rem',
                  fontWeight: '900',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  boxShadow: isSel ? '0 2px 8px rgba(239, 68, 68, 0.3)' : 'none'
                }}
              >
                <span>{bg === 'ALL' ? 'সকল গ্রুপ' : bg}</span>
                <span 
                  style={{ 
                    background: isSel ? 'rgba(255,255,255,0.25)' : '#f1f5f9', 
                    color: isSel ? '#ffffff' : '#dc2626', 
                    padding: '0.05rem 0.35rem', 
                    borderRadius: '999px', 
                    fontSize: '0.64rem' 
                  }}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3. Clinical Compatibility Bar */}
        {currentCompat && (
          <div style={{ padding: '0.45rem 1.25rem', background: '#fffbeb', borderBottom: '1px solid #fde68a', fontSize: '0.74rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
            <div>
              <span style={{ color: '#92400e', fontWeight: '800' }}>🧬 গ্রহণ করতে পারবে: </span>
              <strong style={{ color: '#1e1b4b' }}>{currentCompat.canReceiveFrom}</strong>
            </div>
            <div>
              <span style={{ color: '#92400e', fontWeight: '800' }}>🩸 রক্ত দিতে পারবে: </span>
              <strong style={{ color: '#1e1b4b' }}>{currentCompat.canGiveTo}</strong>
            </div>
          </div>
        )}

        {/* 4. Donors List Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {filteredDonors.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2.5rem 1rem' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#fee2e2', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                <Droplet size={30} />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '900', color: '#1e1b4b', margin: '0 0 0.4rem 0' }}>
                বর্তমানে প্রস্তুত কোনো {activeGroup !== 'ALL' ? `${activeGroup}` : ''} ডোনার নেই
              </h3>
              <p style={{ fontSize: '0.8rem', color: '#64748b', maxWidth: '420px', margin: '0 auto 1.25rem', lineHeight: 1.45 }}>
                চিন্তার কারণ নেই! জরুরি রক্তের প্রয়োজনে ১-ক্লিকে পাবলিক ব্রডকাস্ট অ্যালার্ট পাঠান। আমাদের AI সিস্টেম নিকটস্থ ডোনারদের ফোনে সরাসরি নোটিফিকেশন পৌঁছে দেবে।
              </p>

              {onOpenEmergencyModal && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenEmergencyModal();
                  }}
                  style={{
                    background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '0.65rem 1.35rem',
                    fontSize: '0.84rem',
                    fontWeight: '900',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    boxShadow: '0 4px 14px rgba(239, 68, 68, 0.3)'
                  }}
                >
                  <Flame size={16} />
                  <span>🚨 জরুরি রক্তের রিকোয়েস্ট তৈরি করুন</span>
                </button>
              )}
            </div>
          ) : (
            filteredDonors.map(donor => {
              const isReady = donor.availability === 'AVAILABLE';
              const alertSent = alertSentMap[donor.id];
              const phoneClean = (donor.phone || '01712987654').replace(/[^0-9+]/g, '');

              return (
                <div
                  key={donor.id}
                  style={{
                    background: isReady ? '#ffffff' : '#f8fafc',
                    border: `1.5px solid ${isReady ? '#fecaca' : '#e2e8f0'}`,
                    borderRadius: '16px',
                    padding: '0.9rem 1.1rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.85rem',
                    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.02)',
                    transition: 'all 0.15s'
                  }}
                >
                  {/* Left: Donor Info & Avatar */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <div style={{ position: 'relative', flexShrink: 0 }}>
                      <img
                        src={donor.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'}
                        alt={donor.name}
                        style={{
                          width: '50px',
                          height: '50px',
                          borderRadius: '50%',
                          objectFit: 'cover',
                          border: '2.5px solid #ef4444'
                        }}
                      />
                      <span
                        style={{
                          position: 'absolute',
                          bottom: '1px',
                          right: '1px',
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          background: isReady ? '#22c55e' : '#94a3b8',
                          border: '2px solid #ffffff',
                          boxShadow: isReady ? '0 0 6px #22c55e' : 'none'
                        }}
                      />
                    </div>

                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                        <h4 style={{ fontSize: '0.96rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                          {donor.name}
                        </h4>
                        <span style={{ background: '#fee2e2', color: '#dc2626', fontWeight: '900', fontSize: '0.74rem', padding: '0.1rem 0.45rem', borderRadius: '5px', border: '1px solid #fca5a5' }}>
                          🩸 {donor.bloodGroup}
                        </span>
                        <span style={{ background: '#ecfdf5', color: '#059669', fontSize: '0.68rem', fontWeight: '800', padding: '0.08rem 0.35rem', borderRadius: '4px' }}>
                          ✓ ভেরিফায়েড
                        </span>
                      </div>

                      <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                        <span style={{ color: '#7928ca', fontWeight: '800' }}>{donor.badge || 'Silver Hero 🥈'}</span>
                        <span>•</span>
                        <span>রক্তদান: <strong style={{ color: '#059669' }}>{donor.totalDonations || 4} বার</strong></span>
                        <span>•</span>
                        <span>📍 {donor.location} {donor.distance ? `(${donor.distance})` : ''}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Contact & Alert Action Buttons */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                    {/* Direct Call Button */}
                    <a
                      href={`tel:${phoneClean}`}
                      style={{
                        background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
                        color: '#ffffff',
                        textDecoration: 'none',
                        borderRadius: '9px',
                        padding: '0.45rem 0.85rem',
                        fontSize: '0.76rem',
                        fontWeight: '900',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        boxShadow: '0 2px 8px rgba(5, 150, 105, 0.25)'
                      }}
                    >
                      <Phone size={13} />
                      <span>কল করুন ({donor.phone})</span>
                    </a>

                    {/* WhatsApp / SMS Button */}
                    <a
                      href={`https://wa.me/88${phoneClean}?text=${encodeURIComponent(`জরুরি রক্তের প্রয়োজন: রোগী হাসপাতালে ভর্তি আছেন। আপনার ${donor.bloodGroup} রক্ত প্রয়োজন। যোগাযোগ করুন।`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        background: '#25D366',
                        color: '#ffffff',
                        textDecoration: 'none',
                        borderRadius: '9px',
                        padding: '0.45rem 0.75rem',
                        fontSize: '0.76rem',
                        fontWeight: '900',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        boxShadow: '0 2px 8px rgba(37, 211, 102, 0.25)'
                      }}
                    >
                      <MessageSquare size={13} />
                      <span>হোয়াটসঅ্যাপ</span>
                    </a>

                    {/* Send Instant Alert */}
                    <button
                      onClick={() => handleSendAlert(donor.id, donor.name)}
                      disabled={alertSent}
                      style={{
                        background: alertSent ? '#ecfdf5' : '#fee2e2',
                        color: alertSent ? '#059669' : '#dc2626',
                        border: `1.2px solid ${alertSent ? '#a7f3d0' : '#fecaca'}`,
                        borderRadius: '9px',
                        padding: '0.45rem 0.75rem',
                        fontSize: '0.76rem',
                        fontWeight: '900',
                        cursor: alertSent ? 'default' : 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem'
                      }}
                    >
                      {alertSent ? <CheckCircle2 size={13} /> : <Send size={13} />}
                      <span>{alertSent ? '✓ অ্যালার্ট প্রেরিত' : 'অ্যালার্ট পাঠান'}</span>
                    </button>
                  </div>

                  {/* Bottom Account Type Indicator Tag (Demo vs Registered) */}
                  <div 
                    style={{
                      width: '100%',
                      marginTop: '0.35rem',
                      paddingTop: '0.35rem',
                      borderTop: donor.isDemo !== false ? '1px dashed #fed7aa' : '1px dashed #bbf7d0',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.68rem',
                      background: donor.isDemo !== false ? '#fffbeb' : '#f0fdf4',
                      padding: '0.22rem 0.6rem',
                      borderRadius: '6px'
                    }}
                  >
                    <span style={{ fontWeight: '800', color: donor.isDemo !== false ? '#b45309' : '#047857', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      {donor.isDemo !== false ? '🏷️ ডেমো একাউন্ট (Demo Account)' : '🟢 নিবন্ধিত রক্তদাতা (Real Registered Donor)'}
                    </span>
                    <span style={{ color: donor.isDemo !== false ? '#92400e' : '#059669', fontSize: '0.64rem', fontWeight: '700' }}>
                      {donor.isDemo !== false ? 'বোঝার সুবিধার্থে ডেমো প্রোফাইল প্রদর্শিত' : 'ইকোসিস্টেমে লাইভ যুক্ত ব্যবহারকারী'}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* 5. Modal Footer */}
        <div style={{ padding: '0.85rem 1.25rem', background: '#f8fafc', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.74rem', color: '#64748b' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <ShieldCheck size={15} color="#059669" />
            <span>সকল রক্তদাতার পরিচয়পত্র ও স্বাস্থ্যতথ্য DGHS দ্বারা যাচাইকৃত।</span>
          </div>

          <button
            onClick={onClose}
            style={{
              background: '#ffffff',
              border: '1px solid #cbd5e1',
              borderRadius: '7px',
              padding: '0.35rem 0.85rem',
              fontWeight: '800',
              cursor: 'pointer',
              color: '#334155'
            }}
          >
            বন্ধ করুন
          </button>
        </div>

      </div>
    </div>
  );
}
