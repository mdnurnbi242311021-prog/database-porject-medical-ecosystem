import React, { useState } from 'react';
import { 
  Building2, 
  Flame, 
  BedDouble, 
  HeartPulse, 
  Activity, 
  PhoneCall, 
  Stethoscope, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  ShieldAlert, 
  UserPlus, 
  Zap, 
  Scissors, 
  Droplet, 
  Volume2, 
  VolumeX, 
  Users, 
  ArrowRight,
  Sparkles,
  CheckSquare,
  Square,
  Eye,
  X,
  PlusCircle,
  Maximize2,
  Layers,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function WardManagement({
  onOpenCodeRedModal,
  onSelectTab
}) {
  const {
    hospitalWards = [],
    addNewHospitalWard,
    extendWardBeds,
    pageWardDoctor,
    toggleWardChecklist,
    confirmWardTeamAndBedReady,
    admitRapidResponsePatient,
    cancelWardEmergencyAlert,
    playEmergencySirenAudio,
    playHospitalChimeAudio
  } = useEcosystem();

  const [selectedWardForDetail, setSelectedWardForDetail] = useState(null);
  const [filterType, setFilterType] = useState('ALL'); // 'ALL' | 'EMERGENCY' | 'ICU' | 'GENERAL'

  // Modals for Extending / Adding New Ward
  const [isAddWardModalOpen, setIsAddWardModalOpen] = useState(false);
  const [isExtendBedsModalOpen, setIsExtendBedsModalOpen] = useState(false);
  const [wardToExtendBeds, setWardToExtendBeds] = useState(null);
  const [additionalBedsCount, setAdditionalBedsCount] = useState(5);

  // New Ward Form State
  const banglaNumbers = ['০১', '০২', '০৩', '০৪', '০৫', '০৬', '০৭', '০৮', '০৯', '১০', '১১', '১২', '১৩', '১৪', '১৫', '১৬', '১৭', '১৮', '১৯', '২০'];
  const nextWardNo = banglaNumbers[hospitalWards.length] || `${hospitalWards.length + 1}`;

  const [newWardCode, setNewWardCode] = useState('BURNS');
  const [newWardNameBn, setNewWardNameBn] = useState('বার্ন ও প্লাস্টিক সার্জারি ইউনিট');
  const [newWardNameEn, setNewWardNameEn] = useState('Burn & Plastic Surgery Unit');
  const [newWardFloor, setNewWardFloor] = useState('৬ষ্ঠ তলা (উত্তর উইং)');
  const [newWardTotalBeds, setNewWardTotalBeds] = useState(12);
  const [newWardDoctor, setNewWardDoctor] = useState('ডাঃ সামিউল ইসলাম (প্লাস্টিক সার্জন)');
  const [newWardDoctorPhone, setNewWardDoctorPhone] = useState('01718-123456');
  const [newWardNurse, setNewWardNurse] = useState('নার্স তাহমিনা খাতুন');
  const [newWardCentralO2, setNewWardCentralO2] = useState(true);
  const [newWardVentilator, setNewWardVentilator] = useState(true);
  const [newWardDefibrillator, setNewWardDefibrillator] = useState(true);
  const [newWardColor, setNewWardColor] = useState('#e11d48');

  // Identify wards with active emergency alerts
  const activeAlertWards = hospitalWards.filter(w => w.activeAlert);

  // Filtered wards
  const filteredWards = hospitalWards.filter(w => {
    if (filterType === 'EMERGENCY') return Boolean(w.activeAlert);
    if (filterType === 'ICU') return w.code === 'ICU' || w.code === 'CCU' || w.code === 'PICU';
    if (filterType === 'GENERAL') return w.code !== 'ICU' && w.code !== 'CCU' && w.code !== 'PICU';
    return true;
  });

  const handleOpenWardActionPlan = (ward) => {
    setSelectedWardForDetail(ward);
  };

  const handlePageDoctor = (wardId, docName) => {
    pageWardDoctor(wardId, docName);
    if (selectedWardForDetail && selectedWardForDetail.id === wardId) {
      const updated = hospitalWards.find(w => w.id === wardId);
      if (updated) setSelectedWardForDetail(updated);
    }
  };

  const handleToggleCheck = (wardId, field, currentVal, extra = {}) => {
    toggleWardChecklist(wardId, field, !currentVal, extra);
  };

  const handleConfirmReady = (wardId) => {
    confirmWardTeamAndBedReady(wardId);
  };

  const handleAdmitPatient = (wardId) => {
    admitRapidResponsePatient(wardId);
    setSelectedWardForDetail(null);
  };

  const handleOpenExtendBeds = (ward, e) => {
    if (e) e.stopPropagation();
    setWardToExtendBeds(ward);
    setAdditionalBedsCount(5);
    setIsExtendBedsModalOpen(true);
  };

  const handleSaveExtendBeds = (e) => {
    e.preventDefault();
    if (!wardToExtendBeds) return;
    extendWardBeds(wardToExtendBeds.id, additionalBedsCount);
    setIsExtendBedsModalOpen(false);
    setWardToExtendBeds(null);
  };

  const handleSaveNewWard = (e) => {
    e.preventDefault();
    addNewHospitalWard({
      code: newWardCode,
      nameBn: newWardNameBn,
      nameEn: newWardNameEn,
      floor: newWardFloor,
      totalBeds: parseInt(newWardTotalBeds) || 10,
      inChargeDoctor: newWardDoctor,
      inChargeDoctorPhone: newWardDoctorPhone,
      dutyNurse: newWardNurse,
      hasCentralO2: newWardCentralO2,
      hasVentilator: newWardVentilator,
      hasDefibrillator: newWardDefibrillator,
      color: newWardColor
    });
    setIsAddWardModalOpen(false);
  };

  const presetWards = [
    { code: 'BURNS', nameBn: 'বার্ন ও প্লাস্টিক সার্জারি ইউনিট', nameEn: 'Burn & Plastic Surgery Unit', floor: '৬ষ্ঠ তলা (উত্তর উইং)', beds: 12, doc: 'ডাঃ সামিউল ইসলাম (প্লাস্টিক সার্জন)', o2: true, vent: true, def: true, color: '#e11d48' },
    { code: 'NEURO', nameBn: 'নিউরোসার্জারি ও স্ট্রোক কেয়ার ওয়ার্ড', nameEn: 'Neurosurgery & Stroke Unit', floor: '৫ম তলা (নিউরো ব্লক)', beds: 10, doc: 'ডাঃ নাজমুল হক (নিউরো সার্জন)', o2: true, vent: true, def: true, color: '#7c3aed' },
    { code: 'ORTHO', nameBn: 'অর্থোপেডিক ও ট্রমা কেয়ার ওয়ার্ড', nameEn: 'Orthopedic & Fracture Ward', floor: '২য় তলা (পূর্ব উইং)', beds: 18, doc: 'ডাঃ আহসান হাবীব (অর্থোপেডিক্স)', o2: true, vent: false, def: true, color: '#0284c7' },
    { code: 'ONCO', nameBn: 'অনকোলজি ও কেমোথেরাপি ডে-কেয়ার', nameEn: 'Oncology & Chemotherapy Ward', floor: '৪র্থ তলা (ক্যান্সার কেয়ার)', beds: 14, doc: 'ডাঃ মেহরীন তাসনিম (অনকোলজিস্ট)', o2: true, vent: false, def: false, color: '#059669' },
    { code: 'ISO', nameBn: 'আইসোলেশন ও ইনফেকশাস ডিজিজ ওয়ার্ড', nameEn: 'Isolation & Infectious Disease Ward', floor: '৭ম তলা (আইসোলেশন উইং)', beds: 8, doc: 'ডাঃ কামরুল হাসান (মেডিসিন)', o2: true, vent: true, def: true, color: '#d97706' }
  ];

  const applyPresetWard = (preset) => {
    setNewWardCode(preset.code);
    setNewWardNameBn(preset.nameBn);
    setNewWardNameEn(preset.nameEn);
    setNewWardFloor(preset.floor);
    setNewWardTotalBeds(preset.beds);
    setNewWardDoctor(preset.doc);
    setNewWardCentralO2(preset.o2);
    setNewWardVentilator(preset.vent);
    setNewWardDefibrillator(preset.def);
    setNewWardColor(preset.color);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      
      {/* 1. Header & Ward Extension Command Hub */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '1.25rem 1.6rem',
          border: '1.5px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
            <div 
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #1e1b4b, #312e81)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 10px rgba(30, 27, 75, 0.25)'
              }}
            >
              <Building2 size={22} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                  হাসপাতাল ওয়ার্ড ও ইমার্জেন্সি র‍্যাপিড রেসপন্স সিস্টেম
                </h2>
                {activeAlertWards.length > 0 ? (
                  <span 
                    style={{
                      background: '#fee2e2',
                      color: '#dc2626',
                      border: '1.2px solid #fca5a5',
                      padding: '0.15rem 0.55rem',
                      borderRadius: '999px',
                      fontSize: '0.72rem',
                      fontWeight: '900',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      animation: 'pulse 1.5s infinite'
                    }}
                  >
                    <Flame size={13} /> {activeAlertWards.length} টি সক্রিয় CODE RED!
                  </span>
                ) : (
                  <span 
                    style={{
                      background: '#ecfdf5',
                      color: '#059669',
                      border: '1.2px solid #a7f3d0',
                      padding: '0.15rem 0.55rem',
                      borderRadius: '999px',
                      fontSize: '0.72rem',
                      fontWeight: '800'
                    }}
                  >
                    ✓ সকল ওয়ার্ড সক্রিয়
                  </span>
                )}
              </div>
              <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.76rem', color: '#64748b' }}>
                ওয়ার্ড ভিত্তিক লাইভ বেড অকুপেন্সি, ডাক্তার রোস্টার এবং মুমূর্ষু রোগীর প্রি-অ্যারাইভাল একশন প্ল্যান।
              </p>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
          {/* Extend / Add Ward Button */}
          <button
            onClick={() => setIsAddWardModalOpen(true)}
            style={{
              background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '10px',
              padding: '0.55rem 1.15rem',
              fontSize: '0.82rem',
              fontWeight: '900',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              boxShadow: '0 3px 12px rgba(2, 132, 199, 0.3)'
            }}
          >
            <PlusCircle size={16} />
            <span>+ নতুন ওয়ার্ড যুক্ত / সম্প্রসারণ করুন</span>
          </button>

          <button
            onClick={playEmergencySirenAudio}
            style={{
              background: '#f8fafc',
              border: '1px solid #cbd5e1',
              borderRadius: '10px',
              padding: '0.55rem 0.85rem',
              fontSize: '0.76rem',
              fontWeight: '800',
              color: '#334155',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
            title="সাইরেন শব্দ পরীক্ষা করুন"
          >
            <Volume2 size={15} color="#dc2626" />
            <span>সাইরেন টেস্ট</span>
          </button>

          <button
            onClick={() => onOpenCodeRedModal && onOpenCodeRedModal('ward-icu')}
            style={{
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '10px',
              padding: '0.55rem 1.15rem',
              fontSize: '0.82rem',
              fontWeight: '900',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              boxShadow: '0 4px 14px rgba(220, 38, 38, 0.35)',
              animation: 'pulseGlow 2s infinite'
            }}
          >
            <Flame size={16} />
            <span>🚨 ১-ক্লিক CODE RED</span>
          </button>
        </div>
      </div>

      {/* 2. STAT Active Rapid Alert Banner (If any ward has incoming emergency) */}
      {activeAlertWards.length > 0 && (
        <div 
          style={{
            background: 'linear-gradient(135deg, #fff1f2 0%, #ffe4e6 50%, #fecdd3 100%)',
            border: '1.5px solid #ef4444',
            borderRadius: '12px',
            padding: '0.65rem 1rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.65rem',
            boxShadow: '0 4px 14px rgba(239, 68, 68, 0.12)',
            animation: 'alertGlow 2s infinite'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div 
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: '#dc2626',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(220, 38, 38, 0.3)',
                animation: 'pulse 1.2s infinite',
                flexShrink: 0
              }}
            >
              <Flame size={18} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
                <span style={{ background: '#dc2626', color: '#ffffff', fontSize: '0.64rem', fontWeight: '900', padding: '0.1rem 0.35rem', borderRadius: '4px' }}>
                  🚨 CODE RED
                </span>
                <span style={{ fontSize: '0.74rem', color: '#991b1b', fontWeight: '900' }}>
                  গন্তব্য: ওয়ার্ড নং {activeAlertWards[0].wardNo || '০১'} - {activeAlertWards[0].nameBn} ({activeAlertWards[0].floor})
                </span>
                <span style={{ background: '#fee2e2', color: '#991b1b', border: '1px solid #f87171', fontSize: '0.64rem', fontWeight: '800', padding: '0.08rem 0.35rem', borderRadius: '4px' }}>
                  পৌঁছাতে বাকি: ~{activeAlertWards[0].activeAlert.etaMinutes} মিনিট
                </span>
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: '900', color: '#991b1b', marginTop: '0.1rem' }}>
                রোগী: {activeAlertWards[0].activeAlert.patientName} ({activeAlertWards[0].activeAlert.healthcareId}) • {activeAlertWards[0].activeAlert.emergencyType} (SpO2: {activeAlertWards[0].activeAlert.vitals?.spo2})
              </div>
            </div>
          </div>

          <button
            onClick={() => handleOpenWardActionPlan(activeAlertWards[0])}
            style={{
              background: '#dc2626',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              padding: '0.45rem 0.85rem',
              fontSize: '0.76rem',
              fontWeight: '900',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              boxShadow: '0 2px 8px rgba(220, 38, 38, 0.25)'
            }}
          >
            <span>অগ্রিম প্রস্তুতি চেকলিস্ট</span>
            <ArrowRight size={13} />
          </button>
        </div>
      )}

      {/* 3. Filter Tabs + Ward Count */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {[
            { id: 'ALL', label: `সকল ওয়ার্ড (${hospitalWards.length} টি)` },
            { id: 'EMERGENCY', label: `🔴 জরুরি অ্যালার্টযুক্ত (${activeAlertWards.length})` },
            { id: 'ICU', label: 'আইসিইউ ও সিসিইউ' },
            { id: 'GENERAL', label: 'জেনারেল ও স্পেশালাইজড' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id)}
              style={{
                background: filterType === tab.id ? '#1e1b4b' : '#ffffff',
                color: filterType === tab.id ? '#ffffff' : '#475569',
                border: `1px solid ${filterType === tab.id ? '#1e1b4b' : '#cbd5e1'}`,
                borderRadius: '999px',
                padding: '0.32rem 0.75rem',
                fontSize: '0.72rem',
                fontWeight: '800',
                cursor: 'pointer',
                transition: 'all 0.15s'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: '700' }}>
          মোট শয্যা: <strong style={{ color: '#0284c7' }}>{hospitalWards.reduce((acc, w) => acc + w.totalBeds, 0)} টি</strong> • খালি শয্যা: <strong style={{ color: '#059669' }}>{hospitalWards.reduce((acc, w) => acc + w.availableBeds, 0)} টি</strong>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 4. MAIN WARD CARDS GRID (COMPACT, SLIM & WELL-PROPORTIONED)    */}
      {/* ============================================================== */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(285px, 1fr))',
          gap: '0.85rem'
        }}
      >
        {filteredWards.map((ward, idx) => {
          const hasAlert = Boolean(ward.activeAlert);
          const occupancyRate = ward.totalBeds > 0 ? Math.round((ward.occupiedBeds / ward.totalBeds) * 100) : 0;
          const wardNumberDisplay = ward.wardNo || banglaNumbers[idx] || `${idx + 1}`;

          return (
            <div
              key={ward.id}
              style={{
                background: hasAlert 
                  ? 'linear-gradient(135deg, #fff1f2 0%, #ffffff 80%)' 
                  : '#ffffff',
                borderRadius: '14px',
                border: hasAlert ? '1.5px solid #ef4444' : '1.2px solid #e2e8f0',
                boxShadow: hasAlert ? '0 4px 16px rgba(239, 68, 68, 0.15)' : '0 2px 8px rgba(0,0,0,0.02)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                transition: 'all 0.2s',
                animation: hasAlert ? 'emergencyBlink 2s infinite' : 'none',
                overflow: 'hidden'
              }}
              className="ward-card"
            >
              {/* ------------------------------------------------------------- */}
              {/* A. COMPACT WARD HEADING                                       */}
              {/* ------------------------------------------------------------- */}
              <div 
                style={{
                  background: hasAlert 
                    ? 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)' 
                    : 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
                  padding: '0.65rem 0.85rem',
                  borderBottom: hasAlert ? '1px solid #ef4444' : '1px solid #e2e8f0',
                  color: hasAlert ? '#ffffff' : '#1e1b4b'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.2rem' }}>
                  {/* WARD NO + CODE */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <span 
                      style={{
                        background: hasAlert ? '#ffffff' : '#1e1b4b',
                        color: hasAlert ? '#dc2626' : '#ffffff',
                        fontSize: '0.68rem',
                        fontWeight: '900',
                        padding: '0.12rem 0.45rem',
                        borderRadius: '4px'
                      }}
                    >
                      ওয়ার্ড নং: {wardNumberDisplay}
                    </span>
                    <span 
                      style={{
                        background: hasAlert ? 'rgba(255,255,255,0.2)' : '#e0e7ff',
                        color: hasAlert ? '#ffffff' : '#4338ca',
                        fontSize: '0.64rem',
                        fontWeight: '900',
                        padding: '0.1rem 0.35rem',
                        borderRadius: '4px'
                      }}
                    >
                      {ward.code}
                    </span>
                  </div>

                  {/* STATUS BADGE */}
                  {hasAlert ? (
                    <span 
                      style={{
                        background: '#ffffff',
                        color: '#dc2626',
                        fontSize: '0.62rem',
                        fontWeight: '900',
                        padding: '0.15rem 0.45rem',
                        borderRadius: '999px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.2rem',
                        animation: 'pulse 1.2s infinite'
                      }}
                    >
                      <Flame size={10} /> মুমূর্ষু রোগী আসছে
                    </span>
                  ) : (
                    <span 
                      style={{
                        background: '#ecfdf5',
                        color: '#059669',
                        fontSize: '0.62rem',
                        fontWeight: '800',
                        padding: '0.1rem 0.4rem',
                        borderRadius: '999px',
                        border: '1px solid #a7f3d0'
                      }}
                    >
                      🟢 স্বাভাবিক
                    </span>
                  )}
                </div>

                {/* WARD NAME */}
                <h3 
                  style={{
                    fontSize: '0.92rem',
                    fontWeight: '900',
                    color: hasAlert ? '#ffffff' : '#1e1b4b',
                    margin: '0.15rem 0 0 0',
                    lineHeight: '1.25'
                  }}
                >
                  {ward.nameBn}
                </h3>
                <div style={{ fontSize: '0.66rem', color: hasAlert ? '#fecaca' : '#64748b', marginTop: '0.1rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <span>{ward.nameEn}</span> • <strong>{ward.floor}</strong>
                </div>
              </div>

              {/* ------------------------------------------------------------- */}
              {/* B. COMPACT INFORMATION BODY                                   */}
              {/* ------------------------------------------------------------- */}
              <div style={{ padding: '0.75rem 0.85rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                
                {/* 1. Bed Capacity & Live Occupancy Meter */}
                <div style={{ background: '#f8fafc', padding: '0.45rem 0.65rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', fontWeight: '800', marginBottom: '0.25rem' }}>
                    <span style={{ color: '#475569' }}>বেড: <strong style={{ color: ward.availableBeds > 0 ? '#059669' : '#dc2626' }}>{ward.availableBeds} খালি</strong> / মোট {ward.totalBeds}</span>
                    <span style={{ color: '#64748b' }}>ভর্তি: {ward.occupiedBeds} ({occupancyRate}%)</span>
                  </div>
                  {/* Slim Progress Bar */}
                  <div style={{ width: '100%', height: '5px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
                    <div 
                      style={{
                        width: `${occupancyRate}%`,
                        height: '100%',
                        background: occupancyRate > 80 ? '#dc2626' : occupancyRate > 50 ? '#f59e0b' : '#059669',
                        borderRadius: '999px',
                        transition: 'width 0.3s'
                      }}
                    />
                  </div>
                </div>

                {/* 2. Medical Life Support & Facilities Badges */}
                <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap' }}>
                  {ward.hasCentralO2 && (
                    <span style={{ background: '#ecfeff', color: '#0891b2', border: '1px solid #a5f3fc', fontSize: '0.62rem', fontWeight: '800', padding: '0.08rem 0.35rem', borderRadius: '4px' }}>
                      ✓ সেন্ট্রাল O2
                    </span>
                  )}
                  {ward.hasVentilator && (
                    <span style={{ background: '#faf5ff', color: '#7c3aed', border: '1px solid #e9d5ff', fontSize: '0.62rem', fontWeight: '800', padding: '0.08rem 0.35rem', borderRadius: '4px' }}>
                      ✓ ভেন্টিলেটর
                    </span>
                  )}
                  {ward.hasDefibrillator && (
                    <span style={{ background: '#fffbeb', color: '#d97706', border: '1px solid #fde68a', fontSize: '0.62rem', fontWeight: '800', padding: '0.08rem 0.35rem', borderRadius: '4px' }}>
                      ✓ ডিফিব্রিলেটর
                    </span>
                  )}
                  <span style={{ background: '#f8fafc', color: '#475569', border: '1px solid #e2e8f0', fontSize: '0.62rem', fontWeight: '700', padding: '0.08rem 0.35rem', borderRadius: '4px' }}>
                    ✓ সাকশন ও নার্সিং
                  </span>
                </div>

                {/* 3. On-Duty Medical Team */}
                <div style={{ background: '#faf5ff', padding: '0.45rem 0.65rem', borderRadius: '8px', border: '1px solid #f3e8ff', fontSize: '0.68rem', lineHeight: '1.35' }}>
                  <div style={{ color: '#1e1b4b', fontWeight: '800' }}>
                    👨‍⚕️ {ward.inChargeDoctor}
                  </div>
                  <div style={{ color: '#64748b', fontSize: '0.64rem', marginTop: '0.08rem' }}>
                    👩‍⚕️ {ward.dutyNurse} • 📞 {ward.inChargeDoctorPhone}
                  </div>
                </div>

                {/* 4. Active Code Red Alert Banner (If Present) */}
                {hasAlert && (
                  <div 
                    style={{
                      background: '#fee2e2',
                      border: '1px solid #f87171',
                      borderRadius: '8px',
                      padding: '0.45rem 0.65rem'
                    }}
                  >
                    <div style={{ fontSize: '0.74rem', fontWeight: '900', color: '#991b1b' }}>
                      ⚠️ {ward.activeAlert.emergencyType}
                    </div>
                    <div style={{ fontSize: '0.68rem', color: '#b91c1c', marginTop: '0.08rem' }}>
                      রোগী: <strong>{ward.activeAlert.patientName}</strong> • SpO2: {ward.activeAlert.vitals?.spo2} • বাকি: ~{ward.activeAlert.etaMinutes} মি.
                    </div>
                  </div>
                )}

                {/* 5. Action Buttons Footer */}
                <div style={{ display: 'flex', gap: '0.35rem', marginTop: '0.15rem' }}>
                  {hasAlert ? (
                    <button
                      onClick={() => handleOpenWardActionPlan(ward)}
                      style={{
                        flex: 1,
                        background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '0.45rem 0.65rem',
                        fontSize: '0.76rem',
                        fontWeight: '900',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.3rem',
                        boxShadow: '0 2px 8px rgba(220, 38, 38, 0.25)'
                      }}
                    >
                      <Flame size={14} />
                      <span>প্রস্তুতি চেকলিস্ট খুলুন →</span>
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => onOpenCodeRedModal && onOpenCodeRedModal(ward.id)}
                        style={{
                          background: '#fef2f2',
                          color: '#dc2626',
                          border: '1px solid #fecaca',
                          borderRadius: '7px',
                          padding: '0.35rem 0.5rem',
                          fontSize: '0.68rem',
                          fontWeight: '800',
                          cursor: 'pointer'
                        }}
                        title="এই ওয়ার্ডে ইমার্জেন্সি রোগী পাঠান"
                      >
                        🚨 CODE RED
                      </button>

                      <button
                        onClick={() => handleOpenWardActionPlan(ward)}
                        style={{
                          flex: 1,
                          background: '#f8fafc',
                          color: '#334155',
                          border: '1px solid #cbd5e1',
                          borderRadius: '7px',
                          padding: '0.35rem 0.5rem',
                          fontSize: '0.68rem',
                          fontWeight: '800',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.25rem'
                        }}
                      >
                        <Eye size={12} />
                        <span>বিবরণ</span>
                      </button>

                      <button
                        onClick={(e) => handleOpenExtendBeds(ward, e)}
                        style={{
                          background: '#f0f9ff',
                          color: '#0284c7',
                          border: '1px solid #bae6fd',
                          borderRadius: '7px',
                          padding: '0.35rem 0.5rem',
                          fontSize: '0.68rem',
                          fontWeight: '800',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.2rem'
                        }}
                        title="এই ওয়ার্ডে আরও বেড বৃদ্ধি করুন"
                      >
                        <Maximize2 size={11} />
                        <span>+ বেড</span>
                      </button>
                    </>
                  )}
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* ============================================================== */}
      {/* 5. MODAL: ADD / EXTEND NEW HOSPITAL WARD                       */}
      {/* ============================================================== */}
      {isAddWardModalOpen && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(8px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          <div 
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              width: '100%',
              maxWidth: '750px',
              maxHeight: '92vh',
              overflowY: 'auto',
              border: '2px solid #0284c7',
              boxShadow: '0 25px 60px -15px rgba(2, 132, 199, 0.3)',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            {/* Modal Header */}
            <div 
              style={{
                background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                color: '#ffffff',
                padding: '1.25rem 1.75rem',
                borderTopLeftRadius: '18px',
                borderTopRightRadius: '18px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                position: 'sticky',
                top: 0,
                zIndex: 10
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#ffffff', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Building2 size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#ffffff' }}>
                    + নতুন হাসপাতাল ওয়ার্ড যুক্ত ও সম্প্রসারণ (Extend Ward)
                  </h3>
                  <span style={{ fontSize: '0.74rem', color: '#e0f2fe' }}>
                    পরবর্তী নির্ধারিত ক্রম: <strong>ওয়ার্ড নং: {nextWardNo}</strong>
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsAddWardModalOpen(false)}
                style={{ background: 'rgba(255, 255, 255, 0.2)', border: 'none', borderRadius: '50%', width: '34px', height: '34px', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Quick Presets Pills */}
            <form onSubmit={handleSaveNewWard} style={{ padding: '1.5rem 1.75rem', display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '900', color: '#1e1b4b', marginBottom: '0.4rem' }}>
                  কুইক ওয়ার্ড প্রি-সেট থেকে অটোফিল করুন (Quick Presets):
                </label>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {presetWards.map((p, i) => (
                    <button
                      type="button"
                      key={i}
                      onClick={() => applyPresetWard(p)}
                      style={{
                        background: newWardCode === p.code ? '#0284c7' : '#f1f5f9',
                        color: newWardCode === p.code ? '#ffffff' : '#334155',
                        border: `1px solid ${newWardCode === p.code ? '#0284c7' : '#cbd5e1'}`,
                        borderRadius: '8px',
                        padding: '0.35rem 0.65rem',
                        fontSize: '0.72rem',
                        fontWeight: '800',
                        cursor: 'pointer'
                      }}
                    >
                      {p.nameBn.split(' ')[0]} ({p.code})
                    </button>
                  ))}
                </div>
              </div>

              {/* Form Input Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.85rem' }}>
                <div>
                  <label style={{ fontSize: '0.74rem', fontWeight: '800', color: '#64748b' }}>ওয়ার্ডের নাম (বাংলা) *</label>
                  <input 
                    type="text"
                    value={newWardNameBn}
                    onChange={(e) => setNewWardNameBn(e.target.value)}
                    required
                    style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.82rem', fontWeight: '800', boxSizing: 'border-box' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.74rem', fontWeight: '800', color: '#64748b' }}>Ward Name (English)</label>
                  <input 
                    type="text"
                    value={newWardNameEn}
                    onChange={(e) => setNewWardNameEn(e.target.value)}
                    style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.82rem', boxSizing: 'border-box' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.74rem', fontWeight: '800', color: '#64748b' }}>ওয়ার্ড কোড (e.g. BURNS, NEURO) *</label>
                  <input 
                    type="text"
                    value={newWardCode}
                    onChange={(e) => setNewWardCode(e.target.value.toUpperCase())}
                    required
                    style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.82rem', fontWeight: '900', color: '#0284c7', boxSizing: 'border-box' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.74rem', fontWeight: '800', color: '#64748b' }}>অবস্থান / ফ্লোর *</label>
                  <input 
                    type="text"
                    value={newWardFloor}
                    onChange={(e) => setNewWardFloor(e.target.value)}
                    required
                    placeholder="৬ষ্ঠ তলা (দক্ষিণ উইং)"
                    style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.82rem', boxSizing: 'border-box' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.74rem', fontWeight: '800', color: '#64748b' }}>মোট শয্যা সংখ্যা (Bed Capacity) *</label>
                  <input 
                    type="number"
                    min="1"
                    max="100"
                    value={newWardTotalBeds}
                    onChange={(e) => setNewWardTotalBeds(Number(e.target.value))}
                    required
                    style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.85rem', fontWeight: '900', color: '#059669', boxSizing: 'border-box' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.74rem', fontWeight: '800', color: '#64748b' }}>ইন-চার্জ চিকিৎসক</label>
                  <input 
                    type="text"
                    value={newWardDoctor}
                    onChange={(e) => setNewWardDoctor(e.target.value)}
                    style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.82rem', boxSizing: 'border-box' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.74rem', fontWeight: '800', color: '#64748b' }}>ডিউটি ডাক্তারের ফোন</label>
                  <input 
                    type="text"
                    value={newWardDoctorPhone}
                    onChange={(e) => setNewWardDoctorPhone(e.target.value)}
                    style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.82rem', boxSizing: 'border-box' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.74rem', fontWeight: '800', color: '#64748b' }}>ইন-চার্জ নার্স</label>
                  <input 
                    type="text"
                    value={newWardNurse}
                    onChange={(e) => setNewWardNurse(e.target.value)}
                    style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.82rem', boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              {/* Equipment Switches */}
              <div style={{ background: '#f8fafc', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: '900', color: '#1e1b4b', marginBottom: '0.5rem' }}>
                  মেডিকেল সুবিধা ও লাইফ সাপোর্ট কনফিগারেশন:
                </div>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', fontWeight: '700', cursor: 'pointer' }}>
                    <input type="checkbox" checked={newWardCentralO2} onChange={(e) => setNewWardCentralO2(e.target.checked)} />
                    <span>সেন্ট্রাল অক্সিজেন (Central O2)</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', fontWeight: '700', cursor: 'pointer' }}>
                    <input type="checkbox" checked={newWardVentilator} onChange={(e) => setNewWardVentilator(e.target.checked)} />
                    <span>ভেন্টিলেটর (Ventilator)</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', fontWeight: '700', cursor: 'pointer' }}>
                    <input type="checkbox" checked={newWardDefibrillator} onChange={(e) => setNewWardDefibrillator(e.target.checked)} />
                    <span>ডিফিব্রিলেটর (Defibrillator)</span>
                  </label>
                </div>
              </div>

              {/* Submit Buttons */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => setIsAddWardModalOpen(false)}
                  style={{ background: '#f8fafc', border: '1.2px solid #cbd5e1', borderRadius: '10px', padding: '0.65rem 1.25rem', fontSize: '0.82rem', fontWeight: '800', cursor: 'pointer' }}
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  style={{
                    background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '0.65rem 1.5rem',
                    fontSize: '0.88rem',
                    fontWeight: '900',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    boxShadow: '0 4px 14px rgba(2, 132, 199, 0.35)'
                  }}
                >
                  <PlusCircle size={16} />
                  <span>+ ওয়ার্ডটি হাসপাতালে যুক্ত করুন</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 6. MODAL: EXTEND EXISTING WARD BEDS CAPACITY                    */}
      {/* ============================================================== */}
      {isExtendBedsModalOpen && wardToExtendBeds && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(8px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          <div 
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              width: '100%',
              maxWidth: '520px',
              border: '2px solid #0284c7',
              padding: '1.5rem',
              boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Maximize2 size={20} color="#0284c7" />
                <h3 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                  শয্যা সংখ্যা বৃদ্ধি (Extend Ward Beds)
                </h3>
              </div>
              <button
                onClick={() => { setIsExtendBedsModalOpen(false); setWardToExtendBeds(null); }}
                style={{ background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer' }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ background: '#f0f9ff', padding: '0.85rem', borderRadius: '10px', border: '1px solid #bae6fd', fontSize: '0.82rem' }}>
              <div>ওয়ার্ড: <strong>{wardToExtendBeds.nameBn} ({wardToExtendBeds.code})</strong></div>
              <div style={{ marginTop: '0.2rem', color: '#0369a1' }}>
                বর্তমান মোট বেড: <strong>{wardToExtendBeds.totalBeds} টি</strong> • খালি: <strong>{wardToExtendBeds.availableBeds} টি</strong>
              </div>
            </div>

            <form onSubmit={handleSaveExtendBeds} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.35rem' }}>
                  কতটি অতিরিক্ত বেড যুক্ত করতে চান?
                </label>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  {[2, 5, 10, 15].map(cnt => (
                    <button
                      type="button"
                      key={cnt}
                      onClick={() => setAdditionalBedsCount(cnt)}
                      style={{
                        flex: 1,
                        padding: '0.45rem',
                        borderRadius: '8px',
                        background: additionalBedsCount === cnt ? '#0284c7' : '#f8fafc',
                        color: additionalBedsCount === cnt ? '#ffffff' : '#334155',
                        border: `1.5px solid ${additionalBedsCount === cnt ? '#0284c7' : '#cbd5e1'}`,
                        fontSize: '0.82rem',
                        fontWeight: '900',
                        cursor: 'pointer'
                      }}
                    >
                      +{cnt} টি
                    </button>
                  ))}
                </div>
                <input 
                  type="number"
                  min="1"
                  max="50"
                  value={additionalBedsCount}
                  onChange={(e) => setAdditionalBedsCount(Number(e.target.value))}
                  required
                  style={{ width: '100%', padding: '0.55rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.9rem', fontWeight: '900', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem' }}>
                <button
                  type="button"
                  onClick={() => { setIsExtendBedsModalOpen(false); setWardToExtendBeds(null); }}
                  style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '9px', padding: '0.55rem 1rem', fontSize: '0.8rem', fontWeight: '800', cursor: 'pointer' }}
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  style={{
                    background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '9px',
                    padding: '0.55rem 1.25rem',
                    fontSize: '0.85rem',
                    fontWeight: '900',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}
                >
                  <CheckCircle2 size={16} />
                  <span>বেড সম্প্রসারণ নিশ্চিত করুন</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 7. DETAILED EMERGENCY PATIENT FILE & ACTION PLAN MODAL          */}
      {/* ============================================================== */}
      {selectedWardForDetail && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(8px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          <div 
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              width: '100%',
              maxWidth: '850px',
              maxHeight: '92vh',
              overflowY: 'auto',
              border: selectedWardForDetail.activeAlert ? '2px solid #ef4444' : '1.5px solid #e2e8f0',
              boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.3)',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            {/* Modal Header */}
            <div 
              style={{
                background: selectedWardForDetail.activeAlert 
                  ? 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)' 
                  : 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
                color: '#ffffff',
                padding: '1.25rem 1.75rem',
                borderTopLeftRadius: '18px',
                borderTopRightRadius: '18px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                position: 'sticky',
                top: 0,
                zIndex: 10
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <span style={{ background: 'rgba(255,255,255,0.2)', color: '#ffffff', fontSize: '0.68rem', fontWeight: '900', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>
                    ওয়ার্ড নং: {selectedWardForDetail.wardNo || '০১'} ({selectedWardForDetail.code})
                  </span>
                  <span style={{ fontSize: '0.78rem', color: '#e2e8f0', fontWeight: '700' }}>
                    {selectedWardForDetail.floor}
                  </span>
                  {selectedWardForDetail.activeAlert && (
                    <span style={{ background: '#fef2f2', color: '#dc2626', fontSize: '0.68rem', fontWeight: '900', padding: '0.12rem 0.45rem', borderRadius: '4px' }}>
                      🔴 CODE RED ACTIVE
                    </span>
                  )}
                </div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: '900', margin: '0.2rem 0 0', color: '#ffffff' }}>
                  {selectedWardForDetail.nameBn} — ইমার্জেন্সি কমান্ড ও প্রস্তুতি
                </h2>
              </div>

              <button
                onClick={() => setSelectedWardForDetail(null)}
                style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '1.5rem 1.75rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              
              {/* If Emergency Active Alert is Present */}
              {selectedWardForDetail.activeAlert ? (
                <>
                  {/* 1. Incoming Patient File (Health ID & Live Vitals) */}
                  <div 
                    style={{
                      background: '#fff1f2',
                      border: '1.5px solid #fecdd3',
                      borderRadius: '14px',
                      padding: '1.15rem',
                      boxShadow: '0 4px 12px rgba(239, 68, 68, 0.08)'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', borderBottom: '1px solid #fecaca', paddingBottom: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                        <HeartPulse size={18} color="#dc2626" />
                        <span style={{ fontSize: '0.92rem', fontWeight: '900', color: '#991b1b' }}>
                          আগত মুমূর্ষু রোগীর বিস্তারিত ফাইল (Emergency Patient File)
                        </span>
                      </div>
                      <span style={{ background: '#fee2e2', color: '#b91c1c', fontSize: '0.72rem', fontWeight: '900', padding: '0.15rem 0.5rem', borderRadius: '999px', border: '1px solid #f87171' }}>
                        পৌঁছাতে বাকি: ~{selectedWardForDetail.activeAlert.etaMinutes} মিনিট
                      </span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
                      <div>
                        <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700' }}>রোগীর নাম ও পরিচয়</div>
                        <div style={{ fontSize: '0.98rem', fontWeight: '900', color: '#1e1b4b' }}>
                          {selectedWardForDetail.activeAlert.patientName} ({selectedWardForDetail.activeAlert.age} বছর, {selectedWardForDetail.activeAlert.gender})
                        </div>
                        <div style={{ fontSize: '0.74rem', color: '#7928ca', fontWeight: '800' }}>
                          হেলথ আইডি: {selectedWardForDetail.activeAlert.healthcareId}
                        </div>
                      </div>

                      <div>
                        <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700' }}>রক্তের গ্রুপ ও ড্রাগ অ্যালার্জি</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.1rem' }}>
                          <span style={{ background: '#dc2626', color: '#ffffff', fontSize: '0.74rem', fontWeight: '900', padding: '0.1rem 0.45rem', borderRadius: '4px' }}>
                            {selectedWardForDetail.activeAlert.bloodGroup}
                          </span>
                          <span style={{ background: '#fef2f2', color: '#dc2626', border: '1px solid #fca5a5', fontSize: '0.72rem', fontWeight: '800', padding: '0.1rem 0.45rem', borderRadius: '4px' }}>
                            অ্যালার্জি: {selectedWardForDetail.activeAlert.allergies?.join(', ') || 'নেই'}
                          </span>
                        </div>
                      </div>

                      <div>
                        <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700' }}>তাৎক্ষণিক ভাইটালস (Incoming Vitals)</div>
                        <div style={{ fontSize: '0.76rem', fontWeight: '800', color: '#1e1b4b', marginTop: '0.1rem' }}>
                          BP: <strong style={{ color: '#dc2626' }}>{selectedWardForDetail.activeAlert.vitals?.bp}</strong> | HR: <strong style={{ color: '#b45309' }}>{selectedWardForDetail.activeAlert.vitals?.hr}</strong>
                        </div>
                        <div style={{ fontSize: '0.76rem', fontWeight: '900', color: '#0284c7' }}>
                          SpO2: {selectedWardForDetail.activeAlert.vitals?.spo2} (Low Hypoxia Alert)
                        </div>
                      </div>
                    </div>

                    {/* Pre-arrival clinical note */}
                    <div style={{ marginTop: '0.75rem', background: '#ffffff', padding: '0.65rem 0.85rem', borderRadius: '10px', border: '1px solid #fca5a5' }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: '800', color: '#991b1b' }}>
                        রিসেপশন / ট্রায়াজ ডেস্কের জরুরি নির্দেশনা:
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#334155', fontWeight: '600', marginTop: '0.15rem' }}>
                        {selectedWardForDetail.activeAlert.preArrivalNotes}
                      </div>
                    </div>
                  </div>

                  {/* 2. Ward Team Pre-arrival Action Plan Checklist */}
                  <div style={{ background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: '14px', padding: '1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Sparkles size={18} color="#0284c7" />
                        <h3 style={{ fontSize: '0.98rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                          ওয়ার্ড টিমের অগ্রিম করণীয় চেকলিস্ট (Pre-arrival Action Plan)
                        </h3>
                      </div>
                      <span style={{ fontSize: '0.72rem', color: '#64748b' }}>রোগী পৌঁছানোর আগেই সব প্রস্তুত করুন</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                      
                      {/* 1. Page Duty Doctor */}
                      <div 
                        style={{
                          background: selectedWardForDetail.activeAlert.checklist.doctorPaged ? '#f0fdf4' : '#ffffff',
                          border: `1.2px solid ${selectedWardForDetail.activeAlert.checklist.doctorPaged ? '#86efac' : '#cbd5e1'}`,
                          borderRadius: '12px',
                          padding: '0.85rem 1rem',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '0.75rem'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                          <div 
                            style={{
                              width: '34px',
                              height: '34px',
                              borderRadius: '8px',
                              background: selectedWardForDetail.activeAlert.checklist.doctorPaged ? '#16a34a' : '#4f46e5',
                              color: '#ffffff',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}
                          >
                            <Stethoscope size={18} />
                          </div>
                          <div>
                            <div style={{ fontSize: '0.85rem', fontWeight: '900', color: '#1e1b4b' }}>
                              ১. অন-ডিউটি বিশেষজ্ঞ চিকিৎসককে কল (Page Duty Doctor)
                            </div>
                            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                              ডিউটি ডাক্তার: <strong>{selectedWardForDetail.inChargeDoctor}</strong> ({selectedWardForDetail.inChargeDoctorPhone})
                            </div>
                          </div>
                        </div>

                        {selectedWardForDetail.activeAlert.checklist.doctorPaged ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#16a34a', fontWeight: '900', fontSize: '0.8rem' }}>
                            <CheckCircle2 size={18} />
                            <span>ডাক্তার পেজড ও রেসপন্ডেড ✓</span>
                          </div>
                        ) : (
                          <button
                            onClick={() => handlePageDoctor(selectedWardForDetail.id, selectedWardForDetail.inChargeDoctor)}
                            style={{
                              background: 'linear-gradient(135deg, #4f46e5 0%, #7928ca 100%)',
                              color: '#ffffff',
                              border: 'none',
                              borderRadius: '9px',
                              padding: '0.5rem 1rem',
                              fontSize: '0.78rem',
                              fontWeight: '800',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.35rem',
                              boxShadow: '0 3px 10px rgba(79, 70, 229, 0.25)'
                            }}
                          >
                            <PhoneCall size={14} />
                            <span>Page Doctor (তাৎক্ষণিক কল পাঠান)</span>
                          </button>
                        )}
                      </div>

                      {/* 2. Bed & Life Support Ready */}
                      <div 
                        style={{
                          background: selectedWardForDetail.activeAlert.checklist.bedLifeSupportReady ? '#f0fdf4' : '#ffffff',
                          border: `1.2px solid ${selectedWardForDetail.activeAlert.checklist.bedLifeSupportReady ? '#86efac' : '#cbd5e1'}`,
                          borderRadius: '12px',
                          padding: '0.85rem 1rem',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '0.75rem'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                          <div 
                            style={{
                              width: '34px',
                              height: '34px',
                              borderRadius: '8px',
                              background: selectedWardForDetail.activeAlert.checklist.bedLifeSupportReady ? '#16a34a' : '#0284c7',
                              color: '#ffffff',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}
                          >
                            <BedDouble size={18} />
                          </div>
                          <div>
                            <div style={{ fontSize: '0.85rem', fontWeight: '900', color: '#1e1b4b' }}>
                              ২. বেড, সেন্ট্রাল অক্সিজেন ও ভেন্টিলেটর প্রস্তুত
                            </div>
                            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                              বরাদ্দকৃত বেড: <strong>{selectedWardForDetail.activeAlert.checklist.assignedBedNo || `${selectedWardForDetail.code}-BED-02`}</strong> • O2 ফ্লো ও সাকশন প্রস্তুত
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => handleToggleCheck(selectedWardForDetail.id, 'bedLifeSupportReady', selectedWardForDetail.activeAlert.checklist.bedLifeSupportReady, { assignedBedNo: `${selectedWardForDetail.code}-BED-02` })}
                          style={{
                            background: selectedWardForDetail.activeAlert.checklist.bedLifeSupportReady ? '#16a34a' : '#ffffff',
                            color: selectedWardForDetail.activeAlert.checklist.bedLifeSupportReady ? '#ffffff' : '#0284c7',
                            border: `1.5px solid ${selectedWardForDetail.activeAlert.checklist.bedLifeSupportReady ? '#16a34a' : '#0284c7'}`,
                            borderRadius: '9px',
                            padding: '0.5rem 0.95rem',
                            fontSize: '0.78rem',
                            fontWeight: '800',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.35rem'
                          }}
                        >
                          {selectedWardForDetail.activeAlert.checklist.bedLifeSupportReady ? (
                            <>
                              <CheckCircle2 size={15} />
                              <span>বেড ও লাইফ সাপোর্ট প্রস্তুত ✓</span>
                            </>
                          ) : (
                            <span>বেড ও অক্সিজেন রেডি মার্ক করুন</span>
                          )}
                        </button>
                      </div>

                      {/* 3. Emergency Crash Cart & Drugs */}
                      <div 
                        style={{
                          background: selectedWardForDetail.activeAlert.checklist.crashCartReady ? '#f0fdf4' : '#ffffff',
                          border: `1.2px solid ${selectedWardForDetail.activeAlert.checklist.crashCartReady ? '#86efac' : '#cbd5e1'}`,
                          borderRadius: '12px',
                          padding: '0.85rem 1rem',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '0.75rem'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                          <div 
                            style={{
                              width: '34px',
                              height: '34px',
                              borderRadius: '8px',
                              background: selectedWardForDetail.activeAlert.checklist.crashCartReady ? '#16a34a' : '#d97706',
                              color: '#ffffff',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}
                          >
                            <Activity size={18} />
                          </div>
                          <div>
                            <div style={{ fontSize: '0.85rem', fontWeight: '900', color: '#1e1b4b' }}>
                              ৩. জরুরি ওষুধ ও ক্র্যাশ-কার্ট রেডি (Crash Cart & Stat Injections)
                            </div>
                            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                              জরুরি ইনজেকশন (Adrenaline, Atropine, IV Fluid), ডিফিব্রিলেটর ও জরুরি ক্যানুলা রেডি
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => handleToggleCheck(selectedWardForDetail.id, 'crashCartReady', selectedWardForDetail.activeAlert.checklist.crashCartReady)}
                          style={{
                            background: selectedWardForDetail.activeAlert.checklist.crashCartReady ? '#16a34a' : '#ffffff',
                            color: selectedWardForDetail.activeAlert.checklist.crashCartReady ? '#ffffff' : '#d97706',
                            border: `1.5px solid ${selectedWardForDetail.activeAlert.checklist.crashCartReady ? '#16a34a' : '#d97706'}`,
                            borderRadius: '9px',
                            padding: '0.5rem 0.95rem',
                            fontSize: '0.78rem',
                            fontWeight: '800',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.35rem'
                          }}
                        >
                          {selectedWardForDetail.activeAlert.checklist.crashCartReady ? (
                            <>
                              <CheckCircle2 size={15} />
                              <span>ক্র্যাশ-কার্ট রেডি ✓</span>
                            </>
                          ) : (
                            <span>ওষুধ ও ট্রলি রেডি মার্ক করুন</span>
                          )}
                        </button>
                      </div>

                    </div>

                    {/* Step 4 & 5 Final Confirmations */}
                    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.25rem' }}>
                      {/* Team & Bed Ready Button */}
                      <button
                        onClick={() => handleConfirmReady(selectedWardForDetail.id)}
                        disabled={selectedWardForDetail.activeAlert.checklist.teamAndBedReady}
                        style={{
                          flex: 1,
                          background: selectedWardForDetail.activeAlert.checklist.teamAndBedReady
                            ? 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)'
                            : 'linear-gradient(135deg, #059669 0%, #047857 100%)',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '12px',
                          padding: '0.85rem 1.25rem',
                          fontSize: '0.92rem',
                          fontWeight: '900',
                          cursor: selectedWardForDetail.activeAlert.checklist.teamAndBedReady ? 'default' : 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.5rem',
                          boxShadow: '0 4px 15px rgba(5, 150, 105, 0.3)'
                        }}
                      >
                        <CheckCircle2 size={18} />
                        <span>
                          {selectedWardForDetail.activeAlert.checklist.teamAndBedReady
                            ? `✓ Team & Bed 100% Ready (অ্যাডমিশন ডেস্ক অবহিত)`
                            : `Team & Bed Ready (টিম ও বেড প্রস্তুত নিশ্চিত করুন)`}
                        </span>
                      </button>

                      {/* Direct Admit to Bed Button */}
                      <button
                        onClick={() => handleAdmitPatient(selectedWardForDetail.id)}
                        style={{
                          flex: 1,
                          background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '12px',
                          padding: '0.85rem 1.25rem',
                          fontSize: '0.92rem',
                          fontWeight: '900',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.5rem',
                          boxShadow: '0 4px 15px rgba(30, 27, 75, 0.3)'
                        }}
                      >
                        <UserPlus size={18} />
                        <span>🏥 রোগী এসেছে — সরাসরি বেডে ভর্তি সম্পন্ন করুন →</span>
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                /* Normal Ward View */
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ background: '#f8fafc', borderRadius: '12px', padding: '1rem', border: '1px solid #e2e8f0' }}>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: '900', color: '#1e1b4b', margin: '0 0 0.5rem 0' }}>
                      ওয়ার্ড বেড স্ট্যাটাস ও টিম ওভারভিউ
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem', fontSize: '0.78rem' }}>
                      <div>ওয়ার্ড নং: <strong>{selectedWardForDetail.wardNo || '০১'}</strong></div>
                      <div>মোট বেড: <strong>{selectedWardForDetail.totalBeds} টি</strong></div>
                      <div>খালি বেড: <strong style={{ color: '#059669' }}>{selectedWardForDetail.availableBeds} টি</strong></div>
                      <div>ভর্তি রোগী: <strong style={{ color: '#7928ca' }}>{selectedWardForDetail.occupiedBeds} জন</strong></div>
                      <div>ডিউটি ডাক্তার: <strong>{selectedWardForDetail.inChargeDoctor}</strong></div>
                      <div>ডিউটি নার্স: <strong>{selectedWardForDetail.dutyNurse}</strong></div>
                      <div>অবস্থান: <strong>{selectedWardForDetail.floor}</strong></div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                    <button
                      onClick={() => {
                        const ward = selectedWardForDetail;
                        setSelectedWardForDetail(null);
                        handleOpenExtendBeds(ward);
                      }}
                      style={{
                        background: '#f0f9ff',
                        color: '#0284c7',
                        border: '1.5px solid #bae6fd',
                        borderRadius: '10px',
                        padding: '0.65rem 1.25rem',
                        fontSize: '0.82rem',
                        fontWeight: '800',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem'
                      }}
                    >
                      <Maximize2 size={15} />
                      <span>এই ওয়ার্ডে বেড বৃদ্ধি করুন</span>
                    </button>

                    <button
                      onClick={() => {
                        setSelectedWardForDetail(null);
                        if (onOpenCodeRedModal) onOpenCodeRedModal(selectedWardForDetail.id);
                      }}
                      style={{
                        background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '10px',
                        padding: '0.65rem 1.25rem',
                        fontSize: '0.82rem',
                        fontWeight: '900',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem'
                      }}
                    >
                      <Flame size={15} />
                      <span>এই ওয়ার্ডে নতুন CODE RED ট্রিগার করুন</span>
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes emergencyBlink {
          0% { border-color: #ef4444; box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); }
          50% { border-color: #dc2626; box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
          100% { border-color: #ef4444; box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); }
        }
        @keyframes alertGlow {
          0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); }
          70% { box-shadow: 0 0 0 12px rgba(239, 68, 68, 0); }
          100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
        }
        @keyframes pulseGlow {
          0% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.5); }
          70% { box-shadow: 0 0 0 10px rgba(220, 38, 38, 0); }
          100% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0); }
        }
        .ward-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
        }
      `}</style>
    </div>
  );
}
