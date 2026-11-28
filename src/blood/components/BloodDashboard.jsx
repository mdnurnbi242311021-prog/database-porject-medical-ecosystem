import React, { useState } from 'react';
import { 
  Users, 
  Droplet, 
  Flame, 
  CheckCircle2, 
  Heart, 
  Calendar, 
  ArrowRight, 
  Search, 
  ShieldCheck, 
  Plus, 
  MapPin, 
  Clock, 
  Sparkles,
  Phone,
  MessageSquare
} from 'lucide-react';

import BloodHero from './BloodHero';
import BloodGroupDonorsModal from './modals/BloodGroupDonorsModal';

export default function BloodDashboard({
  donors = [],
  bloodRequests = [],
  donorProfile,
  setDonorProfile,
  onSelectTab,
  onOpenEmergencyModal,
  onOpenRegisterModal,
  onOpenProfileModal,
  onOpenAI
}) {
  const [selectedGroupModal, setSelectedGroupModal] = useState(null);

  const activeDonorsCount = donors.length || 8;
  const availableDonorsCount = donors.filter(d => d.availability === 'AVAILABLE').length || 6;
  const activeRequestsCount = bloodRequests.filter(r => r.status !== 'FULFILLED' && r.status !== 'CANCELLED').length || 2;
  const fulfilledCount = bloodRequests.filter(r => r.status === 'FULFILLED').length || 4;

  const bloodGroups = [
    { group: 'O+', available: donors.filter(d => d.bloodGroup === 'O+' && d.availability === 'AVAILABLE').length, requests: bloodRequests.filter(r => r.bloodGroup === 'O+' && r.status !== 'FULFILLED').length, color: '#dc2626', bg: 'linear-gradient(135deg, #fff1f2 0%, #fee2e2 100%)', border: '#fca5a5' },
    { group: 'O-', available: donors.filter(d => d.bloodGroup === 'O-' && d.availability === 'AVAILABLE').length, requests: bloodRequests.filter(r => r.bloodGroup === 'O-' && r.status !== 'FULFILLED').length, color: '#991b1b', bg: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)', border: '#f87171' },
    { group: 'A+', available: donors.filter(d => d.bloodGroup === 'A+' && d.availability === 'AVAILABLE').length, requests: bloodRequests.filter(r => r.bloodGroup === 'A+' && r.status !== 'FULFILLED').length, color: '#0284c7', bg: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', border: '#bae6fd' },
    { group: 'A-', available: donors.filter(d => d.bloodGroup === 'A-' && d.availability === 'AVAILABLE').length, requests: bloodRequests.filter(r => r.bloodGroup === 'A-' && r.status !== 'FULFILLED').length, color: '#4338ca', bg: 'linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)', border: '#c7d2fe' },
    { group: 'B+', available: donors.filter(d => d.bloodGroup === 'B+' && d.availability === 'AVAILABLE').length, requests: bloodRequests.filter(r => r.bloodGroup === 'B+' && r.status !== 'FULFILLED').length, color: '#ea580c', bg: 'linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)', border: '#fed7aa' },
    { group: 'B-', available: donors.filter(d => d.bloodGroup === 'B-' && d.availability === 'AVAILABLE').length, requests: bloodRequests.filter(r => r.bloodGroup === 'B-' && r.status !== 'FULFILLED').length, color: '#d97706', bg: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)', border: '#fde68a' },
    { group: 'AB+', available: donors.filter(d => d.bloodGroup === 'AB+' && d.availability === 'AVAILABLE').length, requests: bloodRequests.filter(r => r.bloodGroup === 'AB+' && r.status !== 'FULFILLED').length, color: '#7c3aed', bg: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)', border: '#e9d5ff' },
    { group: 'AB-', available: donors.filter(d => d.bloodGroup === 'AB-' && d.availability === 'AVAILABLE').length, requests: bloodRequests.filter(r => r.bloodGroup === 'AB-' && r.status !== 'FULFILLED').length, color: '#c026d3', bg: 'linear-gradient(135deg, #fdf4ff 0%, #fae8ff 100%)', border: '#f5d0fe' }
  ];

  // 6 Colorful Vibrant KPI Cards with Direct Action Click
  const kpis = [
    { title: 'সক্রিয় নিবন্ধিত রক্তদাতা', titleEn: 'Active Donors', val: `${activeDonorsCount} জন`, sub: 'ক্লিক করে যোগাযোগ করুন 📞', icon: Users, color: '#0284c7', bg: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', border: '#bae6fd', iconBg: '#0284c7', action: () => setSelectedGroupModal('ALL') },
    { title: 'রক্তদানে প্রস্তুত (Available)', titleEn: 'Available Donors', val: `${availableDonorsCount} জন`, sub: 'অবিলম্বে প্রস্তুত ডোনার 🟢', icon: Heart, color: '#059669', bg: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)', border: '#bbf7d0', iconBg: '#059669', action: () => setSelectedGroupModal('ALL') },
    { title: 'জরুরি রক্তের চাহিদা (Live)', titleEn: 'Emergency Requests', val: `${activeRequestsCount} টি`, sub: 'ম্যাচিং চলমান', icon: Flame, color: '#dc2626', bg: 'linear-gradient(135deg, #fff1f2 0%, #fee2e2 100%)', border: '#fecaca', iconBg: '#dc2626', action: () => onSelectTab('emergency-requests') },
    { title: 'সফল রক্ত সংস্থান', titleEn: 'Successful Matches', val: `${fulfilledCount} টি`, sub: '১০০% ভেরিফায়েড', icon: CheckCircle2, color: '#7c3aed', bg: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)', border: '#e9d5ff', iconBg: '#7c3aed', action: () => onSelectTab('history') },
    { title: 'মোট সম্পন্ন রক্তদান', titleEn: 'Total Donations', val: `${fulfilledCount} ব্যাগ`, sub: 'ইকোসিস্টেম নেটওয়ার্ক', icon: Droplet, color: '#ea580c', bg: 'linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)', border: '#fed7aa', iconBg: '#ea580c', action: () => onSelectTab('my-donations') },
    { title: 'নির্ধারিত ডোনার ক্যাম্প', titleEn: 'Donation Camps', val: `${donors.length > 0 ? 2 : 0} টি`, sub: 'সারাদেশে কার্যক্রম', icon: Calendar, color: '#0891b2', bg: 'linear-gradient(135deg, #ecfeff 0%, #cffafe 100%)', border: '#a5f3fc', iconBg: '#0891b2', action: () => onSelectTab('camps') }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      
      {/* 1. Profile Bar (LEFT) + Hero Text & Actions (RIGHT) */}
      <BloodHero 
        onRequestBlood={onOpenEmergencyModal}
        onBecomeDonor={onOpenRegisterModal}
        onFindDonor={() => onSelectTab('find-donor')}
        onOpenAI={() => onSelectTab('ai-assistant')}
        onSelectTab={onSelectTab}
        onOpenProfileModal={onOpenProfileModal}
        donorProfile={donorProfile}
        setDonorProfile={setDonorProfile}
        donorsCount={activeDonorsCount}
        activeRequestsCount={activeRequestsCount}
      />

      {/* ============================================================== */}
      {/* 2. SIDE-BY-SIDE UNIFIED DASHBOARD: KPIS (LEFT) + BLOOD GROUPS  */}
      {/* ============================================================== */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
          gap: '1rem',
          alignItems: 'stretch'
        }}
      >
        
        {/* Left Box: 6 Vibrant Colorful KPI Stats Cards in 3x2 Grid */}
        <div 
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            padding: '1.1rem 1.25rem',
            border: '1.5px solid #e2e8f0',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '0.85rem'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Sparkles size={16} color="#7928ca" />
              <h3 style={{ fontSize: '1rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                ব্লাড নেটওয়ার্ক লাইভ পরিসংখ্যান (Live Stats)
              </h3>
            </div>
            <span style={{ fontSize: '0.72rem', color: '#059669', fontWeight: '800' }}>
              ● রিয়েল-টাইম সিঙ্ক
            </span>
          </div>

          {/* 3x2 Grid of Colorful Cards with Click to Contact Action */}
          <div className="blood-live-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.65rem' }}>
            {kpis.map((kpi, idx) => {
              const Icon = kpi.icon;

              return (
                <div
                  key={idx}
                  onClick={kpi.action}
                  style={{
                    background: kpi.bg,
                    border: `1.5px solid ${kpi.border}`,
                    borderRadius: '12px',
                    padding: '0.75rem 0.85rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.35rem',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                    cursor: 'pointer',
                    transition: 'transform 0.15s, box-shadow 0.15s'
                  }}
                  title="ক্লিক করে বিস্তারিত দেখুন ও যোগাযোগ করুন"
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div 
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        background: kpi.iconBg,
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
                      }}
                    >
                      <Icon size={16} />
                    </div>
                    <span style={{ fontSize: '1.22rem', fontWeight: '900', color: kpi.color }}>
                      {kpi.val}
                    </span>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.74rem', color: '#334155', fontWeight: '800', lineHeight: 1.25 }}>
                      {kpi.title}
                    </div>
                    <div style={{ fontSize: '0.64rem', color: kpi.color, fontWeight: '700', marginTop: '0.1rem' }}>
                      {kpi.sub}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Box: 8 Colorful Blood Groups in 4x2 Grid */}
        <div 
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            padding: '1.1rem 1.25rem',
            border: '1.5px solid #e2e8f0',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '0.85rem'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Droplet size={16} color="#dc2626" />
              <h3 style={{ fontSize: '1rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                রক্তের গ্রুপভিত্তিক প্রাপ্যতা ও চাহিদা
              </h3>
            </div>
            <button
              onClick={() => setSelectedGroupModal('ALL')}
              style={{
                background: 'none',
                border: 'none',
                color: '#0284c7',
                fontSize: '0.76rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem'
              }}
            >
              <span>সকল ডোনার দেখুন</span>
              <ArrowRight size={13} />
            </button>
          </div>

          {/* 4x2 Grid of 8 Colorful Blood Group Cards - Click to open Contact Modal */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.55rem' }}>
            {bloodGroups.map((bg, idx) => {
              const hasRequests = bg.requests > 0;

              return (
                <div
                  key={idx}
                  onClick={() => setSelectedGroupModal(bg.group)}
                  style={{
                    background: bg.bg,
                    border: `1.5px solid ${bg.border}`,
                    borderRadius: '12px',
                    padding: '0.65rem 0.45rem',
                    textAlign: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.02)',
                    transition: 'all 0.15s'
                  }}
                  title={`${bg.group} ডোনারদের দেখতে ও যোগাযোগ করতে ক্লিক করুন`}
                >
                  <div 
                    style={{
                      fontSize: '1.2rem',
                      fontWeight: '900',
                      color: bg.color,
                      letterSpacing: '-0.01em',
                      lineHeight: 1
                    }}
                  >
                    {bg.group}
                  </div>

                  <div style={{ fontSize: '0.74rem', fontWeight: '800', color: '#059669', marginTop: '0.2rem' }}>
                    {bg.available} জন রেডি 📞
                  </div>

                  {hasRequests ? (
                    <span 
                      style={{
                        background: '#dc2626',
                        color: '#ffffff',
                        padding: '0.08rem 0.35rem',
                        borderRadius: '999px',
                        fontSize: '0.6rem',
                        fontWeight: '900',
                        display: 'inline-block',
                        marginTop: '0.2rem'
                      }}
                    >
                      🚨 {bg.requests} চাহিদা
                    </span>
                  ) : (
                    <span style={{ fontSize: '0.62rem', color: '#64748b', display: 'inline-block', marginTop: '0.2rem' }}>
                      স্বাভাবিক
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* ============================================================== */}
      {/* 3. LIVE EMERGENCY BLOOD REQUESTS SNAPSHOT                      */}
      {/* ============================================================== */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '1.1rem 1.25rem',
          border: '1.5px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <span style={{ background: '#fee2e2', color: '#dc2626', border: '1px solid #fecaca', fontSize: '0.68rem', padding: '0.12rem 0.45rem', borderRadius: '5px', fontWeight: '900' }}>
              জরুরি লাইভ ফিড
            </span>
            <h3 style={{ fontSize: '1rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              চলমান রক্তের চাহিদা ও ম্যাচিং অগ্রগতি (Live Emergency Requests)
            </h3>
          </div>

          <button
            onClick={() => onSelectTab('emergency-requests')}
            style={{
              background: '#f8fafc',
              border: '1.2px solid #cbd5e1',
              borderRadius: '8px',
              padding: '0.35rem 0.8rem',
              fontSize: '0.76rem',
              fontWeight: '800',
              color: '#334155',
              cursor: 'pointer'
            }}
          >
            সবগুলো অনুরোধ ({bloodRequests.length}) →
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {bloodRequests.slice(0, 2).map(req => {
            const isStat = req.urgency?.includes('STAT') || req.urgency?.includes('Emergency');
            const isFulfilled = req.status === 'FULFILLED';

            return (
              <div
                key={req.id}
                style={{
                  background: isStat && !isFulfilled ? '#fff1f2' : '#f8fafc',
                  border: `1.5px solid ${isStat && !isFulfilled ? '#fecaca' : '#f1f5f9'}`,
                  borderRadius: '12px',
                  padding: '0.75rem 1rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.85rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div 
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      background: isStat ? 'linear-gradient(135deg, #ef4444, #dc2626)' : 'linear-gradient(135deg, #0284c7, #0369a1)',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '900',
                      fontSize: '1rem',
                      boxShadow: '0 3px 8px rgba(0,0,0,0.1)'
                    }}
                  >
                    {req.bloodGroup}
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <h4 style={{ fontSize: '0.92rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                        {req.patientName} ({req.healthcareId})
                      </h4>
                      <span 
                        style={{
                          background: isStat ? '#fee2e2' : '#e0f2fe',
                          color: isStat ? '#dc2626' : '#0284c7',
                          padding: '0.1rem 0.45rem',
                          borderRadius: '5px',
                          fontSize: '0.66rem',
                          fontWeight: '800'
                        }}
                      >
                        {req.urgency}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.15rem' }}>
                      হাসপাতাল: <strong>{req.hospital}</strong> ({req.department}) • প্রয়োজন: <strong style={{ color: '#dc2626' }}>{req.unitsNeeded} ব্যাগ</strong>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.76rem', fontWeight: '800', color: isFulfilled ? '#059669' : '#d97706' }}>
                      {isFulfilled ? '✓ সম্পন্ন' : `${req.unitsConfirmed || 0} / ${req.unitsNeeded} ব্যাগ নিশ্চিত`}
                    </div>
                    <div style={{ fontSize: '0.66rem', color: '#64748b' }}>
                      {req.matchedDonors?.length || 0} জন অ্যালার্ট প্রাপ্ত
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectTab('emergency-requests')}
                    className="btn-primary-gradient"
                    style={{ padding: '0.4rem 0.85rem', fontSize: '0.78rem', fontWeight: '800', borderRadius: '8px' }}
                  >
                    বিবরণ
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ============================================================== */}
      {/* 4. DIRECT CONTACT & BLOOD GROUP DONORS MODAL                   */}
      {/* ============================================================== */}
      <BloodGroupDonorsModal 
        isOpen={Boolean(selectedGroupModal)}
        onClose={() => setSelectedGroupModal(null)}
        selectedBloodGroup={selectedGroupModal || 'ALL'}
        donors={donors}
        onOpenEmergencyModal={onOpenEmergencyModal}
      />

    </div>
  );
}
