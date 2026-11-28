import React, { useState } from 'react';
import { 
  Heart, 
  Award, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  ShieldCheck, 
  AlertCircle, 
  Printer, 
  Download, 
  Info,
  TrendingUp 
} from 'lucide-react';

export default function MyDonationsWorkspace({
  donorProfile,
  donorHistory = [],
  onUpdateAvailability
}) {
  const [isAvailable, setIsAvailable] = useState(donorProfile?.availability === 'AVAILABLE');
  const [unavailableReason, setUnavailableReason] = useState(donorProfile?.unavailableReason || '');
  const [showReasonModal, setShowReasonModal] = useState(false);

  const handleToggle = (newStatus) => {
    if (!newStatus) {
      setShowReasonModal(true);
    } else {
      setIsAvailable(true);
      setUnavailableReason('');
      onUpdateAvailability('AVAILABLE', '');
    }
  };

  const handleConfirmUnavailable = (reason) => {
    setIsAvailable(false);
    setUnavailableReason(reason);
    onUpdateAvailability('UNAVAILABLE', reason);
    setShowReasonModal(false);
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
          <span className="demo-tag" style={{ background: '#ecfdf5', color: '#059669', borderColor: '#a7f3d0' }}>
            ডোনার ব্যক্তিগত ড্যাশবোর্ড
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            আমার রক্তদান পোর্টাল ও ডোনার স্ট্যাটাস (My Donations)
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            রক্তদানের প্রস্তুতি স্ট্যাটাস টগল, যোগ্যতার কাউন্টডাউন, অর্জিত ব্যাজ ও ডিজিটাল সার্টিফিকেট।
          </p>
        </div>

        {/* Availability Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: '#f8fafc', padding: '0.5rem 1rem', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: '800', color: isAvailable ? '#059669' : '#d97706' }}>
            {isAvailable ? '● রক্তদানে প্রস্তুত (Available)' : '● সাময়িক স্থগিত (Unavailable)'}
          </span>

          <button
            onClick={() => handleToggle(!isAvailable)}
            style={{
              background: isAvailable ? '#059669' : '#cbd5e1',
              color: '#ffffff',
              border: 'none',
              borderRadius: '999px',
              padding: '0.35rem 0.85rem',
              fontSize: '0.74rem',
              fontWeight: '800',
              cursor: 'pointer'
            }}
          >
            {isAvailable ? 'স্থগিত করুন' : 'প্রস্তুত করুন'}
          </button>
        </div>
      </div>

      {/* 2. Donor Impact & Badges Banner */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: '1.5rem' }}>
        
        {/* Impact Card */}
        <div 
          style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #faf5ff 100%)',
            borderRadius: '18px',
            padding: '1.75rem',
            border: '1px solid #d8b4fe',
            boxShadow: '0 4px 16px rgba(121, 40, 202, 0.04)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1.25rem'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#7928ca', fontWeight: '800', fontSize: '0.82rem' }}>
              <TrendingUp size={16} />
              <span>আপনার রক্তদানের সামাজিক অবদান (Donor Impact)</span>
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1e1b4b', margin: '0.4rem 0 0' }}>
              "Your verified donations have contributed to the blood network."
            </h3>
            <p style={{ margin: '0.3rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
              আপনার প্রতিটি রক্তদান স্বাস্থ্যসেবা ব্যবস্থার সংকট মোকাবিলায় প্রত্যক্ষ ভূমিকা রাখছে।
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem', background: '#ffffff', padding: '1rem', borderRadius: '14px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
            <div>
              <div style={{ fontSize: '0.7rem', color: '#64748b' }}>যাচাইকৃত রক্তদান</div>
              <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#dc2626' }}>{donorProfile?.totalDonations || 4} বার</div>
            </div>
            <div>
              <div style={{ fontSize: '0.7rem', color: '#64748b' }}>জীবন রক্ষায় সহায়তা</div>
              <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#059669' }}>{donorProfile?.bloodImpact?.livesSupported || 12} জন</div>
            </div>
            <div>
              <div style={{ fontSize: '0.7rem', color: '#64748b' }}>সংযুক্ত হাসপাতাল</div>
              <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#0284c7' }}>{donorProfile?.bloodImpact?.hospitalsSupported || 3} টি</div>
            </div>
          </div>
        </div>

        {/* Badges Progression */}
        <div 
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            padding: '1.75rem',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                অর্জিত ডোনার ব্যাজ (Donor Badges)
              </h4>
              <span style={{ background: '#fef3c7', color: '#d97706', padding: '0.15rem 0.5rem', borderRadius: '6px', fontSize: '0.68rem', fontWeight: '900' }}>
                {donorProfile?.badge || 'Silver Hero 🥈'}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
              {[
                { name: '🥉 Bronze Donor', target: '১–৩ বার রক্তদান', unlocked: true },
                { name: '🥈 Silver Hero', target: '৪–৭ বার রক্তদান', unlocked: true },
                { name: '🥇 Gold Champion', target: '৮–১৪ বার রক্তদান', unlocked: false },
                { name: '💎 Platinum Life Saver', target: '১৫+ বার রক্তদান', unlocked: false }
              ].map((badge, i) => (
                <div 
                  key={i} 
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.45rem 0.75rem',
                    borderRadius: '8px',
                    background: badge.unlocked ? '#ecfdf5' : '#f8fafc',
                    border: `1px solid ${badge.unlocked ? '#a7f3d0' : '#f1f5f9'}`,
                    fontSize: '0.74rem'
                  }}
                >
                  <strong style={{ color: badge.unlocked ? '#059669' : '#64748b' }}>{badge.name}</strong>
                  <span style={{ fontSize: '0.68rem', color: '#94a3b8' }}>{badge.unlocked ? '✓ অর্জিত' : badge.target}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ fontSize: '0.68rem', color: '#94a3b8', marginTop: '0.75rem' }}>
            * ব্যাজসমূহ শুধুমাত্র ভেরিফায়েড হাসপাতাল রক্তদানের ইতিহাসের ভিত্তিতে স্বয়ংক্রিয়ভাবে প্রদান করা হয়।
          </div>
        </div>

      </div>

      {/* 3. Preliminary Eligibility Status */}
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#ecfdf5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ShieldCheck size={22} />
          </div>
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              প্রাথমিক রক্তদান যোগ্যতা রিমাইন্ডার (Preliminary Eligibility Reminder)
            </h4>
            <div style={{ fontSize: '0.76rem', color: '#64748b', marginTop: '0.15rem' }}>
              সর্বশেষ রক্তদান: <strong>{donorProfile?.lastDonationDate || '১৫ জানুয়ারি, ২০২৫'}</strong> • পরবর্তী প্রস্তাবিত তারিখ: <strong style={{ color: '#059669' }}>{donorProfile?.bloodImpact?.nextEligibleDate || '১৫ এপ্রিল, ২০২৫ (উন্মুক্ত)'}</strong>
            </div>
          </div>
        </div>

        <div style={{ fontSize: '0.72rem', color: '#64748b', maxWidth: '380px', textAlign: 'right' }}>
          <em>"Preliminary system reminder — final eligibility is determined during donor screening at the blood center."</em>
        </div>
      </div>

      {/* 4. Past Donations Timeline */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '1.75rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)'
        }}
      >
        <h3 style={{ fontSize: '1.1rem', fontWeight: '900', color: '#1e1b4b', margin: '0 0 1rem 0' }}>
          আমার রক্তদানের ইতিহাস ও সার্টিফাইড রেকর্ড ({donorHistory.length} টি)
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {donorHistory.map(rec => (
            <div
              key={rec.id}
              style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '14px',
                padding: '1.1rem 1.25rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <strong style={{ fontSize: '0.92rem', color: '#1e1b4b' }}>{rec.location}</strong>
                  <span style={{ background: '#ecfdf5', color: '#059669', padding: '0.15rem 0.45rem', borderRadius: '4px', fontSize: '0.68rem', fontWeight: '800' }}>
                    {rec.status}
                  </span>
                </div>
                <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.2rem' }}>
                  তারিখ: {rec.date} • রোগী/উদ্দেশ্য: {rec.patientName} • ভেরিফাই করেছেন: {rec.verifiedBy}
                </div>
                <div style={{ fontSize: '0.7rem', color: '#7928ca', fontWeight: '700', marginTop: '0.2rem' }}>
                  সনদ নম্বর: {rec.certificateNo}
                </div>
              </div>

              <button
                onClick={() => window.print()}
                style={{
                  background: '#ffffff',
                  border: '1px solid #cbd5e1',
                  borderRadius: '8px',
                  padding: '0.45rem 0.85rem',
                  fontSize: '0.76rem',
                  fontWeight: '800',
                  color: '#334155',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}
              >
                <Printer size={13} />
                <span>সার্টিফিকেট প্রিন্ট</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Unavailable Reason Modal */}
      {showReasonModal && (
        <div className="modal-overlay" onClick={() => setShowReasonModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '420px', padding: '1.75rem' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', margin: '0 0 0.5rem 0' }}>
              সাময়িক স্থগিতের কারণ নির্বাচন করুন
            </h3>
            <p style={{ fontSize: '0.78rem', color: '#64748b', margin: '0 0 1rem 0' }}>
              (আপনার ব্যক্তিগত কারণ অন্যদের কাছে সম্পূর্ণ গোপন রাখা হবে)
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {['ভ্রমণে আছি (Traveling)', 'ব্যস্ততা (Busy)', 'সম্প্রতি রক্তদান করেছি (Recently Donated)', 'ব্যক্তিগত কারণ (Personal Reason)', 'অন্যান্য (Other)'].map((r, idx) => (
                <button
                  key={idx}
                  onClick={() => handleConfirmUnavailable(r)}
                  style={{
                    textAlign: 'left',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    background: '#f8fafc',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                    color: '#334155',
                    cursor: 'pointer'
                  }}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
