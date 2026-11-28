import React, { useState } from 'react';
import { 
  Users, 
  Clock, 
  CheckCircle2, 
  FlaskConical, 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  AlertCircle, 
  ArrowUpRight,
  Search,
  QrCode,
  FileText,
  UserCheck,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function DoctorDashboardOverview({ onNavigate }) {
  const { doctorQueue = [], queue = [], testRequests = [], doctor = {}, patient = {} } = useEcosystem();

  const [searchIdInput, setSearchIdInput] = useState('');

  const safeQueue = doctorQueue.length > 0 ? doctorQueue : queue;
  const totalPatients = safeQueue.length;
  const waitingCount = safeQueue.filter(p => p.status === 'Waiting' || p.status === 'Upcoming' || p.status === 'Confirmed').length;
  const inConsultationCount = safeQueue.filter(p => p.status === 'In-Consultation').length;
  const completedCount = safeQueue.filter(p => p.status === 'Completed').length;
  const pendingLabCount = (testRequests || []).filter(t => t.status === 'PROCESSING' || t.status === 'PENDING').length;

  const handleQuickSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchIdInput.trim()) return;
    if (onNavigate) {
      onNavigate('lookup', searchIdInput.trim());
    }
  };

  const statCards = [
    {
      title: "Today's Queue (আজকের মোট সিরিয়াল)",
      count: totalPatients,
      sub: 'নির্ধারিত রোগী',
      icon: Users,
      color: '#0284c7',
      bg: '#e0f2fe',
      tab: 'queue'
    },
    {
      title: 'Waiting in Lobby (অপেক্ষমান)',
      count: waitingCount,
      sub: 'বর্তমানে সিরিয়ালে আছেন',
      icon: Clock,
      color: '#f59e0b',
      bg: '#fef3c7',
      tab: 'queue'
    },
    {
      title: 'In-Consultation (চলমান)',
      count: inConsultationCount,
      sub: 'ক্লিনিক্যাল চেম্বারে আছেন',
      icon: TrendingUp,
      color: '#7928ca',
      bg: '#f3e8ff',
      tab: 'clinical'
    },
    {
      title: 'Completed (সম্পন্ন হয়েছে)',
      count: completedCount,
      sub: 'প্রেসক্রিপশন ইস্যু করা হয়েছে',
      icon: CheckCircle2,
      color: '#10b981',
      bg: '#d1fae5',
      tab: 'queue'
    },
    {
      title: 'Pending Lab Reviews (রিভিউ বাকি)',
      count: pendingLabCount,
      sub: 'ডায়াগনস্টিক রিপোর্ট প্রস্তুত হচ্ছে',
      icon: FlaskConical,
      color: '#ec4899',
      bg: '#fce7f3',
      tab: 'test-orders'
    }
  ];

  return (
    <div style={{ marginBottom: '1.75rem' }}>
      
      {/* Top Banner Greeting — Redesigned with Doctor Photo, Prominent Name, Chamber Sitting Details & Right-Side Appointment Number */}
      <div 
        className="glass-card"
        style={{
          background: 'linear-gradient(135deg, #ffffff 0%, #f0f9ff 45%, #f5f3ff 100%)',
          borderRadius: '24px',
          padding: '1.75rem 2rem',
          border: '1.5px solid #bae6fd',
          boxShadow: '0 12px 32px -8px rgba(2, 132, 199, 0.15)',
          display: 'grid',
          gridTemplateColumns: 'minmax(320px, 1.4fr) minmax(280px, 1fr)',
          gap: '1.75rem',
          alignItems: 'center',
          marginBottom: '1.5rem'
        }}
      >
        {/* LEFT COLUMN: Doctor Photo, Big Name, Specialty & Chamber Locations */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.25rem' }}>
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <img 
              src={doctor?.avatar || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300'} 
              alt={doctor?.name || 'Doctor'} 
              style={{
                width: '84px',
                height: '84px',
                borderRadius: '22px',
                objectFit: 'cover',
                border: '3px solid #0284c7',
                boxShadow: '0 8px 20px rgba(2, 132, 199, 0.25)',
                background: '#ffffff'
              }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(doctor?.name || 'Doctor')}`;
              }}
            />
            <span 
              style={{
                position: 'absolute',
                bottom: '-6px',
                right: '-6px',
                background: '#10b981',
                color: '#ffffff',
                borderRadius: '50%',
                width: '24px',
                height: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid #ffffff',
                boxShadow: '0 2px 6px rgba(0,0,0,0.15)'
              }}
              title="Verified BMDC Practitioner"
            >
              <ShieldCheck size={14} />
            </span>
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.72rem', background: '#dcfce7', color: '#15803d', padding: '0.2rem 0.6rem', borderRadius: '999px', fontWeight: '800', border: '1px solid #bbf7d0', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
                চেম্বার সেশন সক্রিয় (Chamber Active)
              </span>
              <span style={{ fontSize: '0.74rem', background: '#e0f2fe', color: '#0369a1', padding: '0.2rem 0.6rem', borderRadius: '999px', fontWeight: '800', border: '1px solid #bae6fd' }}>
                BMDC: {doctor?.bmdcReg || 'BMDC-88412'}
              </span>
            </div>

            {/* Doctor Name Prominently in Big Bold Font */}
            <h2 style={{ fontSize: '1.95rem', fontWeight: '900', color: '#1e1b4b', lineHeight: 1.15, margin: '0 0 0.35rem 0', letterSpacing: '-0.02em' }}>
              {doctor?.name?.startsWith('ডাঃ') ? doctor.name : `ডাঃ ${doctor?.name || 'তানভীর আহমেদ'}`}
            </h2>

            {/* Degrees & Specialty */}
            <div style={{ fontSize: '0.88rem', fontWeight: '700', color: '#0284c7', marginBottom: '0.65rem' }}>
              {doctor?.degree || 'MBBS, FCPS (মেডিসিন), MD (কার্ডিওলজি)'} • {doctor?.specialty || 'কার্ডিওলজি ও ইন্টারনাল মেডিসিন স্পেশালিস্ট'}
            </div>

            {/* Chamber Sitting Locations (কোথায় বসেন) */}
            <div style={{ background: 'rgba(255, 255, 255, 0.85)', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '0.65rem 0.85rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <div style={{ fontSize: '0.8rem', color: '#334155', display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                <span style={{ fontWeight: '800', color: '#0369a1' }}>🏥 চেম্বার ১:</span>
                <span><strong>{doctor?.chamber1Hospital || 'সেন্ট্রাল হসপিটাল, ধানমন্ডি'}</strong> ({doctor?.chamber1Room || 'রুম #১০৪, নিচতলা'})</span>
                <span style={{ color: '#64748b' }}>• সময়: <strong>{doctor?.chamber1Hours || 'প্রতিদিন বিকাল ০৫:০০ - রাত ০৯:০০'}</strong></span>
              </div>

              <div style={{ fontSize: '0.8rem', color: '#334155', display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                <span style={{ fontWeight: '800', color: '#7928ca' }}>🏥 চেম্বার ২:</span>
                <span><strong>{doctor?.chamber2Hospital || 'পপুলার ডায়াগনস্টিক, উত্তরা'}</strong> ({doctor?.chamber2Room || 'চেম্বার #২০৫'})</span>
                <span style={{ color: '#64748b' }}>• সময়: <strong>{doctor?.chamber2Hours || 'শনি, সোম, বুধ (সন্ধ্যা ০৬:৩০ - রাত ০৯:৩০)'}</strong></span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Appointment Hotline Number, Serial Count & Quick Action Buttons */}
        <div 
          style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
            border: '1.5px solid #e2e8f0',
            borderRadius: '20px',
            padding: '1.25rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1rem',
            boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
          }}
        >
          {/* Hotline & Appointment Number Box */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                সিরিয়াল ও বুকিং হটলাইন (APPOINTMENT)
              </span>
              <span style={{ fontSize: '0.68rem', background: '#fef3c7', color: '#92400e', fontWeight: '800', padding: '0.15rem 0.45rem', borderRadius: '6px' }}>
                ⚡ ২৪/৭ রেজিস্ট্রি
              </span>
            </div>

            <div style={{ fontSize: '1.35rem', fontWeight: '900', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.4rem', fontFamily: 'monospace' }}>
              <span style={{ color: '#0284c7' }}>📞</span> {doctor?.emergencyPhone || doctor?.phone || '01711-000001'}
            </div>

            <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '0.2rem' }}>
              চেম্বার হেল্পডেস্ক: <strong>01912-535804</strong> • অনলাইন সিরিয়াল ও মেসেজ সক্রিয়
            </div>
          </div>

          {/* Today's Queue Quick Metric */}
          <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '0.5rem 0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#166534' }}>
              আজকের নির্ধারিত রোগী সিরিয়াল:
            </span>
            <span style={{ fontSize: '0.95rem', fontWeight: '900', color: '#15803d' }}>
              {totalPatients} জন
            </span>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => onNavigate('availability')}
              style={{
                flex: 1,
                minWidth: '140px',
                background: '#ffffff',
                color: '#0284c7',
                border: '1.5px solid #bae6fd',
                borderRadius: '12px',
                padding: '0.6rem 0.9rem',
                fontSize: '0.82rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.35rem',
                boxShadow: '0 2px 6px rgba(2, 132, 199, 0.08)'
              }}
            >
              <Calendar size={15} />
              <span>আমার সময়সূচি</span>
            </button>

            <button
              onClick={() => onNavigate('clinical')}
              style={{
                flex: 1,
                minWidth: '150px',
                background: 'linear-gradient(135deg, #0284c7, #7928ca)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '12px',
                padding: '0.6rem 1rem',
                fontSize: '0.84rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.35rem',
                boxShadow: '0 4px 14px rgba(2, 132, 199, 0.35)'
              }}
            >
              <span>ক্লিনিক্যাল চেম্বারে যান</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================================
          CRITICAL: QUICK PATIENT HEALTHCARE ID SEARCH BAR
          ========================================================================= */}
      <div 
        className="glass-card"
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          padding: '1.5rem 1.75rem',
          border: '1.5px solid #bae6fd',
          boxShadow: '0 10px 25px -5px rgba(2, 132, 199, 0.08)',
          marginBottom: '1.5rem'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #0284c7, #38bdf8)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Search size={18} color="#ffffff" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
                রোগীর Healthcare ID দিয়ে দ্রুত অনুসন্ধান (Quick Patient Search)
              </h3>
              <p style={{ fontSize: '0.78rem', color: '#64748b', margin: 0 }}>
                জাতীয় হেলথকেয়ার আইডি, প্রেসক্রিপশন বা মোবাইল নম্বর দিয়ে যেকোনো রোগীর পূর্ণাঙ্গ EMR ও ল্যাব রিপোর্ট দেখুন
              </p>
            </div>
          </div>

          <span style={{ fontSize: '0.74rem', background: '#e0f2fe', color: '#0369a1', padding: '0.2rem 0.65rem', borderRadius: '999px', fontWeight: '800' }}>
            National EMR Ready
          </span>
        </div>

        {/* Search Input Form */}
        <form onSubmit={handleQuickSearchSubmit} style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '280px', position: 'relative' }}>
            <Search size={18} color="#0284c7" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Healthcare ID দিন (যেমন: ME-BD-99482110 / ME-BD-53580471 অথবা মোবাইল নম্বর)..."
              value={searchIdInput}
              onChange={(e) => setSearchIdInput(e.target.value)}
              style={{
                width: '100%',
                padding: '0.85rem 1rem 0.85rem 2.75rem',
                borderRadius: '14px',
                border: '1.5px solid #cbd5e1',
                fontSize: '0.95rem',
                fontWeight: '600',
                color: '#1e1b4b',
                background: '#f8fafc',
                outline: 'none',
                transition: 'all 0.2s'
              }}
              onFocus={(e) => { e.target.style.borderColor = '#0284c7'; e.target.style.background = '#ffffff'; }}
              onBlur={(e) => { e.target.style.borderColor = '#cbd5e1'; e.target.style.background = '#f8fafc'; }}
            />
          </div>

          <button
            type="submit"
            style={{
              background: 'linear-gradient(135deg, #0284c7, #0369a1)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '14px',
              padding: '0.85rem 1.6rem',
              fontSize: '0.92rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: '0 4px 12px rgba(2, 132, 199, 0.25)',
              transition: 'all 0.2s'
            }}
          >
            <UserCheck size={18} />
            <span>রোগী অনুসন্ধান ও EMR প্রিভিউ</span>
          </button>
        </form>

        {/* Quick Suggestion Chips */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.85rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: '700' }}>কুইক সার্চ আইডি:</span>
          {[
            { id: 'ME-BD-99482110', label: 'আরিফুল ইসলাম (ME-BD-99482110)' },
            { id: patient?.healthcareId || 'ME-BD-53580471', label: `${patient?.name || 'বর্তমান রোগী'} (${patient?.healthcareId || 'ME-BD-53580471'})` },
            { id: '01711000001', label: 'মোবাইল: 01711000001' }
          ].map((chip, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setSearchIdInput(chip.id);
                if (onNavigate) onNavigate('lookup', chip.id);
              }}
              style={{
                background: '#f1f5f9',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                padding: '0.2rem 0.55rem',
                fontSize: '0.72rem',
                color: '#0284c7',
                fontWeight: '700',
                cursor: 'pointer',
                transition: 'all 0.15s'
              }}
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>

      {/* Top Stat Cards Grid */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem'
        }}
      >
        {statCards.map((st, idx) => {
          const IconC = st.icon;
          return (
            <div
              key={idx}
              onClick={() => onNavigate(st.tab)}
              style={{
                background: '#ffffff',
                borderRadius: '20px',
                padding: '1.25rem',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 12px rgba(0,0,0,0.02)',
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '130px'
              }}
              className="doc-stat-card"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div 
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '12px',
                    background: st.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <IconC size={20} color={st.color} />
                </div>

                <span style={{ fontSize: '1.65rem', fontWeight: '900', color: '#1e1b4b' }}>
                  {st.count}
                </span>
              </div>

              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#1e1b4b', lineHeight: 1.2, marginBottom: '0.15rem' }}>
                  {st.title}
                </div>
                <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                  {st.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .doc-stat-card:hover {
          transform: translateY(-4px);
          border-color: #38bdf8;
          box-shadow: 0 10px 20px -5px rgba(2, 132, 199, 0.15);
        }
      `}</style>
    </div>
  );
}
