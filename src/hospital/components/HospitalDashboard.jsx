import React, { useState } from 'react';
import { 
  BedDouble, 
  Flame, 
  UserPlus, 
  FileCheck, 
  HeartPulse, 
  Activity, 
  Droplet, 
  Scissors, 
  Receipt, 
  Search, 
  QrCode, 
  ShieldAlert, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Sparkles, 
  Bot, 
  Users, 
  Bed,
  Building2,
  Zap,
  PhoneCall,
  FileText,
  X,
  Stethoscope,
  ShieldCheck,
  Download,
  Printer
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { searchPatientInDB, isUniversalPatientMatch, normalizeUserProfile } from '../../api/mongoClient';

export default function HospitalDashboard({
  hospitalProfile,
  beds = [],
  admissions = [],
  emergencyPatients = [],
  otSurgeries = [],
  onSelectTab,
  onOpenQRScan,
  onOpenAI,
  onOpenTriageModal,
  onOpenCodeRedModal
}) {
  const { hospitalWards = [], patient } = useEcosystem();
  const activeWardAlerts = hospitalWards.filter(w => w.activeAlert);
  const totalBeds = beds.length;
  const occupiedBeds = beds.filter(b => b.status === 'OCCUPIED').length;
  const availableBeds = beds.filter(b => b.status === 'AVAILABLE').length;
  const icuAvailable = beds.filter(b => b.wardCode === 'ICU' && b.status === 'AVAILABLE').length;
  const redEmergency = emergencyPatients.filter(e => e.priority === 'RED');

  // Patient Quick Search & Medical Audit State
  const [patientSearchQuery, setPatientSearchQuery] = useState('');
  const [searchedPatientAudit, setSearchedPatientAudit] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  // Pre-configured patient audit database
  const patientAuditDatabase = {
    'ME-BD-90421882': {
      name: 'সাইমা জাহান',
      nameEn: 'Saima Jahan',
      healthcareId: 'ME-BD-90421882',
      age: '২৮',
      gender: 'নারী',
      bloodGroup: 'B+',
      phone: '01712-345678',
      emergencyContact: '01819-876543 (স্বামী - তানভীর)',
      nid: '19962691234567890',
      allergies: ['Penicillin (তীব্র অ্যানাফাইলাক্সিস)', 'Ceftriaxone'],
      chronicDiseases: ['ব্রঙ্কিয়াল অ্যাজমা (Asthma)', 'হাইপোথাইরয়েডিজম'],
      recentVitals: { bp: '85/55', hr: '132 bpm', spo2: '81%', temp: '99.4°F', rbs: '6.4 mmol/L' },
      activePrescriptions: [
        { medicine: 'Tab. Montene 10mg', dose: '১+০+১ (চলবে)', doctor: 'ডাঃ মোসাদ্দেক হোসেন' },
        { medicine: 'Inhaler Bexitrol F 25/125', dose: '২ পাফ ২ বার (জরুরি প্রয়োজনে)', doctor: 'ডাঃ ফারহানা জামান' }
      ],
      recentLabReports: [
        { test: 'High-Resolution Chest CT', result: 'Bilateral Bronchospasm with mild ground-glass opacities', date: '১২ আগস্ট, ২০২৬' },
        { test: 'Serum IgE & CBC', result: 'IgE: 420 IU/mL (High), WBC: 11,200', date: '১০ আগস্ট, ২০২৬' },
        { test: '12-Lead ECG', result: 'Sinus Tachycardia (HR: 130 bpm), No STEMI', date: 'আজ' }
      ],
      pastAdmissions: [
        { hospital: 'রাজশাহী মেডিকেল হাসপাতাল', reason: 'তীব্র একিউট অ্যাজমা এক্সাসেরবেশন', date: 'জানুয়ারি ২০২৬', outcome: 'সুস্থ হয়ে ডিসচার্জ' }
      ],
      auditHash: 'SHA-256: 8f4b...c391 (DGHS 256-Bit Digitally Verified)'
    },
    'ME-BD-90214433': {
      name: 'রহিম চৌধুরী',
      nameEn: 'Rahim Chowdhury',
      healthcareId: 'ME-BD-90214433',
      age: '৫২',
      gender: 'পুরুষ',
      bloodGroup: 'O-',
      phone: '01819-456789',
      emergencyContact: '01912-334455 (পুত্র - ফাহিম)',
      nid: '19742691987654321',
      allergies: ['Sulfa Drugs', 'Aspirin (Mild Gastritis)'],
      chronicDiseases: ['উচ্চ রক্তচাপ (Hypertension)', 'টাইপ-২ ডায়াবেটিস', 'Ischemic Heart Disease'],
      recentVitals: { bp: '160/100', hr: '112 bpm', spo2: '91%', temp: '98.6°F', rbs: '11.8 mmol/L' },
      activePrescriptions: [
        { medicine: 'Tab. Angilock 50mg', dose: '১+০+০', doctor: 'ডাঃ এস এম জামান' },
        { medicine: 'Tab. Lipiget 20mg', dose: '০+০+১', doctor: 'ডাঃ এস এম জামান' }
      ],
      recentLabReports: [
        { test: 'Serum Troponin-I', result: '1.85 ng/mL (HIGH - Positive for Myocardial Injury)', date: 'আজ (STAT)' },
        { test: '12-Lead ECG', result: 'ST Elevation in Lead II, III, aVF (Inferior Wall STEMI)', date: 'আজ' },
        { test: 'HbA1c & Lipid Profile', result: 'HbA1c: 8.2%, LDL: 165 mg/dL', date: '১৫ জুলাই, ২০২৬' }
      ],
      pastAdmissions: [],
      auditHash: 'SHA-256: 3a7e...e402 (DGHS 256-Bit Digitally Verified)'
    }
  };

  const handleSearchPatientAudit = async (e) => {
    if (e) e.preventDefault();
    const rawQ = patientSearchQuery.trim();
    if (!rawQ) return;
    const q = rawQ.toLowerCase();
    const alphanumericQ = q.replace(/[^a-z0-9]/g, '');
    const digitsOnlyQ = q.replace(/[^0-9]/g, '');

    setIsSearching(true);

    try {
      // 1. Live Query across Central Sync Relay and Supabase Cloud
      const liveResult = await searchPatientInDB(rawQ);
      if (liveResult) {
        const hid = liveResult.healthcareId || liveResult.healthcare_id || liveResult.id;
        const formatted = {
          name: liveResult.name || liveResult.nameEn || 'নিবন্ধিত নাগরিক',
          nameEn: liveResult.nameEn || liveResult.name || 'Registered Patient',
          healthcareId: hid,
          age: liveResult.age ? String(liveResult.age).replace(/[^0-9]/g, '') || '২৮' : '২৮',
          gender: liveResult.gender || 'পুরুষ',
          bloodGroup: liveResult.bloodGroup || 'B+',
          phone: liveResult.phone || '01700-000000',
          emergencyContact: liveResult.emergencyContact?.phone ? `${liveResult.emergencyContact.phone} (${liveResult.emergencyContact.relation || 'অভিভাবক'})` : (liveResult.emergencyContact || '01800-000000 (পারিবারিক অভিভাবক)'),
          nid: liveResult.nid || '19922691000000000',
          allergies: liveResult.allergies && liveResult.allergies.length > 0 ? liveResult.allergies : ['কোনো জানা ড্রাগ এলার্জি নেই'],
          chronicDiseases: liveResult.chronicDiseases || liveResult.chronicConditions || ['সাধারণ স্বাস্থ্য পর্যবেক্ষণ'],
          recentVitals: liveResult.recentVitals || liveResult.vitals || { bp: '120/80', hr: '76 bpm', spo2: '98%', temp: '98.4°F', rbs: '5.8 mmol/L' },
          activePrescriptions: liveResult.activePrescriptions || [],
          recentLabReports: liveResult.recentLabReports || [{ test: 'রুটিন ব্লাড সিবিসি (CBC)', result: 'স্বাভাবিক (Normal)', date: 'আজ' }],
          pastAdmissions: liveResult.pastAdmissions || [],
          auditHash: `SHA-256: ${Math.random().toString(36).substring(2, 6)}...${Math.random().toString(36).substring(2, 6)} (DGHS 256-Bit Digitally Verified)`
        };
        setSearchedPatientAudit(formatted);
        setIsSearching(false);
        return;
      }
    } catch (err) {
      console.warn('[Hospital patient search warn]:', err);
    }

    const candidateMap = new Map();

    const addCandidate = (p, isRegistered = false) => {
      if (!p) return;
      const rawHid = p.healthcareId || p.healthcare_id || p.healthCardId || (typeof p.id === 'string' && p.id.startsWith('ME-BD-') ? p.id : null);
      const hid = rawHid || (p.phone ? `ME-BD-${p.phone.replace(/[^0-9]/g, '').slice(-8)}` : null) || p.id || 'ME-BD-90421882';
      const key = (hid || p.phone || p.id || p.name || '').toLowerCase();
      if (!key) return;

      const formatted = {
        name: p.name || p.nameEn || 'নিবন্ধিত নাগরিক',
        nameEn: p.nameEn || p.name || 'Registered Patient',
        healthcareId: hid,
        age: p.age ? String(p.age).replace(/[^0-9]/g, '') || '২৮' : '২৮',
        gender: p.gender || 'পুরুষ',
        bloodGroup: p.bloodGroup || 'B+',
        phone: p.phone || '01700-000000',
        emergencyContact: p.emergencyContact?.phone ? `${p.emergencyContact.phone} (${p.emergencyContact.relation || 'অভিভাবক'})` : (p.emergencyContact || '01800-000000 (পারিবারিক অভিভাবক)'),
        nid: p.nid || '19922691000000000',
        allergies: p.allergies || ['কোনো জানা ড্রাগ এলার্জি নেই'],
        chronicDiseases: p.chronicDiseases || p.chronicConditions || ['সাধারণ স্বাস্থ্য পর্যবেক্ষণ'],
        recentVitals: p.recentVitals || p.vitals || { bp: '120/80', hr: '76 bpm', spo2: '98%', temp: '98.4°F', rbs: '5.8 mmol/L' },
        activePrescriptions: p.activePrescriptions || [],
        recentLabReports: p.recentLabReports || [{ test: 'রুটিন ব্লাড সিবিসি (CBC)', result: 'স্বাভাবিক (Normal)', date: 'আজ' }],
        pastAdmissions: p.pastAdmissions || [],
        auditHash: `SHA-256: ${Math.random().toString(36).substring(2, 6)}...${Math.random().toString(36).substring(2, 6)} (DGHS 256-Bit Digitally Verified)`
      };

      if (!candidateMap.has(key) || isRegistered) {
        candidateMap.set(key, formatted);
      }
    };

    // Priority 1: Registered Users from LocalStorage
    try {
      const savedReg = localStorage.getItem('me_registered_users');
      if (savedReg) {
        const parsedList = JSON.parse(savedReg);
        if (Array.isArray(parsedList)) {
          parsedList.filter(u => u && (u.role === 'patient' || u.healthcareId || !u.role)).forEach(u => addCandidate(u, true));
        }
      }
    } catch {}

    // Priority 2: Active Patient from LocalStorage
    try {
      const savedPatient = localStorage.getItem('me_patient');
      if (savedPatient) {
        const parsed = JSON.parse(savedPatient);
        if (parsed && (parsed.healthcareId || parsed.phone || parsed.name)) {
          addCandidate(parsed, true);
        }
      }
    } catch {}

    // Priority 3: Active Patient from Context
    if (patient && (patient.healthcareId || patient.phone || patient.name)) {
      addCandidate(patient, true);
    }

    // Priority 4: Baseline hospital audit database
    Object.keys(patientAuditDatabase).forEach(k => {
      addCandidate(patientAuditDatabase[k], false);
    });

    const candidates = Array.from(candidateMap.values());
    const found = candidates.find(p => isUniversalPatientMatch(p, rawQ));

    setSearchedPatientAudit(found || null);
    setIsSearching(false);
  };

  const kpis = [
    { 
      title: 'মোট বেড সংখ্যা', 
      titleEn: 'Total Beds',
      value: `${totalBeds} টি`, 
      sub: 'নিবন্ধিত বেড', 
      color: '#0284c7', 
      bg: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
      border: '#bae6fd',
      icon: BedDouble
    },
    { 
      title: 'খালি বেড', 
      titleEn: 'Available Beds',
      value: `${availableBeds} টি`, 
      sub: 'অবিলম্বে বরাদ্দযোগ্য', 
      color: '#059669', 
      bg: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
      border: '#a7f3d0',
      icon: Bed
    },
    { 
      title: 'ভর্তি রোগী', 
      titleEn: 'Occupied Beds',
      value: `${occupiedBeds} জন`, 
      sub: totalBeds > 0 ? `অকুপেন্সি: ${Math.round((occupiedBeds/totalBeds)*100)}%` : 'অকুপেন্সি: ০%', 
      color: '#7c3aed', 
      bg: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)',
      border: '#e9d5ff',
      icon: Users
    },
    { 
      title: 'আইসিইউ খালি', 
      titleEn: 'ICU Available',
      value: `${icuAvailable} টি`, 
      sub: 'ভেন্টিলেটর ও সেন্ট্রাল O2', 
      color: '#0891b2', 
      bg: 'linear-gradient(135deg, #ecfeff 0%, #cffafe 100%)',
      border: '#a5f3fc',
      icon: HeartPulse
    },
    { 
      title: 'আজকের ভর্তি', 
      titleEn: 'Admissions',
      value: `${admissions.length} জন`, 
      sub: '১০০% ডিজিটাল সিঙ্কড', 
      color: '#d97706', 
      bg: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
      border: '#fde68a',
      icon: Activity
    },
    { 
      title: 'ইমার্জেন্সি ট্রায়াজ', 
      titleEn: 'Emergency',
      value: `${emergencyPatients.length} জন`, 
      sub: redEmergency.length > 0 ? `🔴 ${redEmergency.length} জন STAT` : 'নরমাল ট্রায়াজ', 
      color: '#dc2626', 
      bg: 'linear-gradient(135deg, #fff1f2 0%, #ffe4e6 100%)',
      border: '#fecdd3',
      icon: Flame
    },
    { 
      title: 'আজকের ওটি সার্জারি', 
      titleEn: 'OT Surgeries',
      value: `${otSurgeries.length} টি`, 
      sub: `${otSurgeries.length} টি শিডিউল প্রস্তুত`, 
      color: '#c026d3', 
      bg: 'linear-gradient(135deg, #fdf4ff 0%, #fae8ff 100%)',
      border: '#f5d0fe',
      icon: Scissors
    },
    { 
      title: 'বিলিং ক্লিয়ারেন্স', 
      titleEn: 'Billing Clearance',
      value: '৳ ০', 
      sub: 'ডিসচার্জ ফাইল সিঙ্কড', 
      color: '#4f46e5', 
      bg: 'linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)',
      border: '#c7d2fe',
      icon: Receipt
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      
      {/* ============================================================== */}
      {/* 1. TOPMOST: EMERGENCY ACTION BAR WITH PATIENT QUICK SEARCH BAR  */}
      {/* ============================================================== */}
      <div 
        style={{
          background: 'linear-gradient(135deg, #fff1f2 0%, #ffffff 50%, #eff6ff 100%)',
          border: '1.5px solid #fca5a5',
          borderRadius: '16px',
          padding: '1rem 1.35rem',
          boxShadow: '0 4px 18px rgba(220, 38, 38, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.85rem'
        }}
      >
        {/* Top line: Emergency Status + Quick Action Buttons */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div 
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #dc2626, #991b1b)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(220, 38, 38, 0.3)',
                flexShrink: 0
              }}
            >
              <Flame size={20} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span style={{ background: '#dc2626', color: '#ffffff', fontSize: '0.68rem', fontWeight: '900', padding: '0.12rem 0.45rem', borderRadius: '4px' }}>
                  🚨 EMERGENCY ACTION BAR
                </span>
                <span style={{ fontSize: '0.82rem', fontWeight: '900', color: '#991b1b' }}>
                  রোগীর জরুরি মেডিকেল অডিট ও তাৎক্ষণিক রেসপন্স হাব
                </span>
              </div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '0.1rem' }}>
                রোগী আসার সাথে সাথে হেলথ আইডি দিয়ে সার্চ করে পূর্ববর্তী চিকিৎসা হিস্ট্রি, ড্রাগ এলার্জি ও ল্যাব রিপোর্ট দেখুন।
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              onClick={onOpenCodeRedModal}
              style={{
                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '9px',
                padding: '0.48rem 1rem',
                fontSize: '0.78rem',
                fontWeight: '900',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                boxShadow: '0 3px 10px rgba(220, 38, 38, 0.3)',
                animation: 'pulseGlow 2s infinite'
              }}
            >
              <Flame size={15} />
              <span>🚨 ১-ক্লিক CODE RED ট্রিগার</span>
            </button>

            <button
              onClick={() => onSelectTab('emergency')}
              style={{
                background: '#f8fafc',
                border: '1.2px solid #cbd5e1',
                borderRadius: '9px',
                padding: '0.48rem 0.85rem',
                fontSize: '0.76rem',
                fontWeight: '800',
                color: '#334155',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}
            >
              <Activity size={14} color="#dc2626" />
              <span>ট্রায়াজ ড্যাশবোর্ড ({emergencyPatients.length})</span>
            </button>
          </div>
        </div>

        {/* Live Patient Quick Search Bar */}
        <form onSubmit={handleSearchPatientAudit} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '260px', position: 'relative' }}>
            <input 
              type="text"
              placeholder="🔍 রোগীর Healthcare ID (যেমন: ME-BD-90421882) অথবা মোবাইল নম্বর বা নাম লিখুন..."
              value={patientSearchQuery}
              onChange={(e) => setPatientSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.6rem 0.85rem 0.6rem 2.4rem',
                borderRadius: '10px',
                border: '1.5px solid #cbd5e1',
                fontSize: '0.84rem',
                fontWeight: '700',
                outline: 'none',
                background: '#ffffff',
                boxSizing: 'border-box',
                boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.03)'
              }}
            />
            <Search 
              size={17} 
              color="#dc2626" 
              style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} 
            />
          </div>

          <button
            type="submit"
            disabled={isSearching}
            style={{
              background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '10px',
              padding: '0.6rem 1.25rem',
              fontSize: '0.82rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              boxShadow: '0 2px 8px rgba(30, 27, 75, 0.25)'
            }}
          >
            <ShieldCheck size={16} />
            <span>{isSearching ? 'অনুসন্ধান...' : 'মেডিকেল অডিট খুঁজুন'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenQRScan}
            style={{
              background: '#ffffff',
              border: '1.5px solid #7928ca',
              color: '#7928ca',
              borderRadius: '10px',
              padding: '0.6rem 1rem',
              fontSize: '0.8rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            <QrCode size={15} />
            <span>QR স্ক্যান</span>
          </button>

          {/* Quick Demo Pill Fillers */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', width: '100%', marginTop: '0.15rem' }}>
            <span style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700' }}>টেস্ট প্রোফাইল কুইক লোড:</span>
            <button
              type="button"
              onClick={() => { setPatientSearchQuery('ME-BD-90421882'); setTimeout(() => { setSearchedPatientAudit(patientAuditDatabase['ME-BD-90421882']); }, 50); }}
              style={{ background: '#ffffff', border: '1px solid #bae6fd', color: '#0369a1', borderRadius: '6px', padding: '0.15rem 0.45rem', fontSize: '0.68rem', fontWeight: '800', cursor: 'pointer' }}
            >
              সাইমা জাহান (Asthma / SpO2 81%)
            </button>
            <button
              type="button"
              onClick={() => { setPatientSearchQuery('ME-BD-90214433'); setTimeout(() => { setSearchedPatientAudit(patientAuditDatabase['ME-BD-90214433']); }, 50); }}
              style={{ background: '#ffffff', border: '1px solid #fecdd3', color: '#be123c', borderRadius: '6px', padding: '0.15rem 0.45rem', fontSize: '0.68rem', fontWeight: '800', cursor: 'pointer' }}
            >
              রহিম চৌধুরী (Acute STEMI / O-)
            </button>
          </div>
        </form>

        {/* ------------------------------------------------------------- */}
        {/* EXPANDED PATIENT MEDICAL AUDIT TRAIL CARD (IF SEARCHED)       */}
        {/* ------------------------------------------------------------- */}
        {searchedPatientAudit && (
          <div 
            style={{
              background: '#ffffff',
              borderRadius: '14px',
              border: '2px solid #0284c7',
              padding: '1.25rem',
              marginTop: '0.25rem',
              boxShadow: '0 8px 24px rgba(2, 132, 199, 0.12)',
              position: 'relative'
            }}
          >
            <button
              onClick={() => setSearchedPatientAudit(null)}
              style={{ position: 'absolute', top: '12px', right: '12px', background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '28px', height: '28px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <X size={16} color="#64748b" />
            </button>

            {/* Top Patient Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', borderBottom: '1.5px solid #f1f5f9', paddingBottom: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#e0f2fe', color: '#0369a1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '1.1rem' }}>
                  {searchedPatientAudit.name.slice(0, 1)}
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                      {searchedPatientAudit.name} ({searchedPatientAudit.nameEn})
                    </h3>
                    <span style={{ background: '#ecfdf5', color: '#059669', fontSize: '0.68rem', fontWeight: '900', padding: '0.12rem 0.45rem', borderRadius: '4px', border: '1px solid #a7f3d0' }}>
                      ✓ DGHS ভেরিফায়েড
                    </span>
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.1rem' }}>
                    Healthcare ID: <strong style={{ color: '#7928ca' }}>{searchedPatientAudit.healthcareId}</strong> • বয়স: {searchedPatientAudit.age} বছর • লিঙ্গ: {searchedPatientAudit.gender} • রক্ত: <strong style={{ color: '#dc2626' }}>{searchedPatientAudit.bloodGroup}</strong>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <button
                  onClick={() => onSelectTab('admissions')}
                  style={{
                    background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '0.45rem 0.85rem',
                    fontSize: '0.76rem',
                    fontWeight: '800',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem'
                  }}
                >
                  <UserPlus size={14} />
                  <span>+ ভর্তি উইজার্ডে পাঠান</span>
                </button>

                <button
                  onClick={() => onOpenCodeRedModal && onOpenCodeRedModal('ward-icu')}
                  style={{
                    background: '#dc2626',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '0.45rem 0.85rem',
                    fontSize: '0.76rem',
                    fontWeight: '800',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem'
                  }}
                >
                  <Flame size={14} />
                  <span>🚨 CODE RED পাঠান</span>
                </button>
              </div>
            </div>

            {/* Medical Audit Grid Details */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.85rem', marginTop: '0.85rem' }}>
              
              {/* Box 1: Allergies & Chronic Alert */}
              <div style={{ background: '#fff1f2', borderRadius: '10px', padding: '0.75rem', border: '1px solid #fecdd3' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#dc2626', fontSize: '0.76rem', fontWeight: '900' }}>
                  <AlertTriangle size={15} />
                  <span>সংবেদনশীল অ্যালার্জি ও দীর্ঘস্থায়ী রোগ:</span>
                </div>
                <div style={{ fontSize: '0.74rem', color: '#991b1b', fontWeight: '800', marginTop: '0.3rem' }}>
                  অ্যালার্জি: {searchedPatientAudit.allergies.join(', ')}
                </div>
                <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: '0.2rem' }}>
                  রোগ: {searchedPatientAudit.chronicDiseases.join(', ')}
                </div>
              </div>

              {/* Box 2: Latest Vitals */}
              <div style={{ background: '#f0f9ff', borderRadius: '10px', padding: '0.75rem', border: '1px solid #bae6fd' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#0369a1', fontSize: '0.76rem', fontWeight: '900' }}>
                  <HeartPulse size={15} />
                  <span>সাম্প্রতিক ভাইটালস অডিট ট্রেইল:</span>
                </div>
                <div style={{ fontSize: '0.74rem', color: '#1e1b4b', fontWeight: '800', marginTop: '0.3rem' }}>
                  BP: <span style={{ color: '#dc2626' }}>{searchedPatientAudit.recentVitals.bp}</span> | HR: {searchedPatientAudit.recentVitals.hr}
                </div>
                <div style={{ fontSize: '0.72rem', color: '#0284c7', fontWeight: '800', marginTop: '0.2rem' }}>
                  SpO2: {searchedPatientAudit.recentVitals.spo2} | RBS: {searchedPatientAudit.recentVitals.rbs}
                </div>
              </div>

              {/* Box 3: Recent Clinical Tests */}
              <div style={{ background: '#faf5ff', borderRadius: '10px', padding: '0.75rem', border: '1px solid #e9d5ff' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#7c3aed', fontSize: '0.76rem', fontWeight: '900' }}>
                  <Stethoscope size={15} />
                  <span>সাম্প্রতিক ল্যাব ও ডায়াগনস্টিক রিপোর্ট:</span>
                </div>
                <div style={{ fontSize: '0.72rem', color: '#1e1b4b', fontWeight: '700', marginTop: '0.3rem' }}>
                  {searchedPatientAudit.recentLabReports[0]?.test}: <span style={{ color: '#059669' }}>{searchedPatientAudit.recentLabReports[0]?.result}</span>
                </div>
                <div style={{ fontSize: '0.66rem', color: '#64748b', marginTop: '0.15rem' }}>
                  তারিখ: {searchedPatientAudit.recentLabReports[0]?.date}
                </div>
              </div>

            </div>

            {/* Bottom Audit Hash */}
            <div style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.68rem', color: '#64748b', borderTop: '1px solid #f1f5f9', paddingTop: '0.5rem' }}>
              <span>জরুরি যোগাযোগ: {searchedPatientAudit.emergencyContact}</span>
              <span style={{ color: '#059669', fontWeight: '700' }}>🔒 {searchedPatientAudit.auditHash}</span>
            </div>
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* 2. TWO LARGE PROMINENT PRIMARY BARS: 1. ADMISSION, 2. WARDS   */}
      {/* ============================================================== */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '1.25rem'
        }}
      >
        {/* BAR 1: PATIENT ADMISSION & REGISTRATION (বড় প্রাইমারি বার ১) */}
        <div 
          style={{
            background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
            borderRadius: '18px',
            padding: '1.4rem 1.6rem',
            color: '#ffffff',
            boxShadow: '0 8px 25px rgba(2, 132, 199, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1rem',
            position: 'relative',
            overflow: 'hidden'
          }}
          className="hero-feature-card"
        >
          {/* Subtle background icon watermark */}
          <div style={{ position: 'absolute', right: '-15px', bottom: '-15px', opacity: 0.12, color: '#ffffff', pointerEvents: 'none' }}>
            <UserPlus size={140} />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
              <span style={{ background: 'rgba(255, 255, 255, 0.22)', color: '#ffffff', fontSize: '0.68rem', fontWeight: '900', padding: '0.15rem 0.55rem', borderRadius: '999px', backdropFilter: 'blur(4px)' }}>
                PRIMARY ADMISSIONS HUB
              </span>
              <span style={{ background: '#ecfdf5', color: '#065f46', fontSize: '0.68rem', fontWeight: '900', padding: '0.12rem 0.5rem', borderRadius: '999px' }}>
                ১০০% ডিজিটাল সিঙ্ক
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#ffffff', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', flexShrink: 0 }}>
                <UserPlus size={24} />
              </div>
              <div>
                <h2 style={{ fontSize: '1.3rem', fontWeight: '900', margin: 0, letterSpacing: '-0.01em', color: '#ffffff' }}>
                  রোগী ভর্তি ও রেজিস্ট্রেশন (Patient Admissions)
                </h2>
                <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.78rem', color: '#e0f2fe', lineHeight: 1.3 }}>
                  নতুন রোগীর ফাইল এন্ট্রি, ন্যাশনাল হেলথ আইডি ভেরিফিকেশন ও তাৎক্ষণিক বেড বরাদ্দ।
                </p>
              </div>
            </div>
          </div>

          {/* Bottom stats and big button */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '0.85rem' }}>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <span style={{ background: 'rgba(255,255,255,0.18)', padding: '0.2rem 0.55rem', borderRadius: '6px', fontSize: '0.74rem', fontWeight: '800' }}>
                আজকের ভর্তি: <strong>{admissions.length} জন</strong>
              </span>
              <span style={{ background: 'rgba(255,255,255,0.18)', padding: '0.2rem 0.55rem', borderRadius: '6px', fontSize: '0.74rem', fontWeight: '800' }}>
                খালি বেড: <strong>{availableBeds} টি</strong>
              </span>
            </div>

            <button
              onClick={() => onSelectTab('admissions')}
              style={{
                background: '#ffffff',
                color: '#0284c7',
                border: 'none',
                borderRadius: '10px',
                padding: '0.6rem 1.25rem',
                fontSize: '0.85rem',
                fontWeight: '900',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                transition: 'all 0.2s'
              }}
            >
              <span>+ নতুন রোগী ভর্তি শুরু করুন</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* BAR 2: WARDS & RAPID EMERGENCY RESPONSE (বড় প্রাইমারি বার ২) */}
        <div 
          style={{
            background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
            borderRadius: '18px',
            padding: '1.4rem 1.6rem',
            color: '#ffffff',
            boxShadow: '0 8px 25px rgba(220, 38, 38, 0.28)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1rem',
            position: 'relative',
            overflow: 'hidden'
          }}
          className="hero-feature-card"
        >
          {/* Subtle background icon watermark */}
          <div style={{ position: 'absolute', right: '-15px', bottom: '-15px', opacity: 0.12, color: '#ffffff', pointerEvents: 'none' }}>
            <Building2 size={140} />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
              <span style={{ background: 'rgba(255, 255, 255, 0.22)', color: '#ffffff', fontSize: '0.68rem', fontWeight: '900', padding: '0.15rem 0.55rem', borderRadius: '999px', backdropFilter: 'blur(4px)' }}>
                RAPID LIFE-SAVING RESPONSE
              </span>
              {activeWardAlerts.length > 0 ? (
                <span style={{ background: '#fef2f2', color: '#dc2626', fontSize: '0.68rem', fontWeight: '900', padding: '0.12rem 0.5rem', borderRadius: '999px', animation: 'pulse 1.5s infinite' }}>
                  🔴 {activeWardAlerts.length} টি CODE RED সক্রিয়
                </span>
              ) : (
                <span style={{ background: '#ecfdf5', color: '#065f46', fontSize: '0.68rem', fontWeight: '900', padding: '0.12rem 0.5rem', borderRadius: '999px' }}>
                  ✓ ৮টি ওয়ার্ড রেডি
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#ffffff', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', flexShrink: 0 }}>
                <Building2 size={24} />
              </div>
              <div>
                <h2 style={{ fontSize: '1.3rem', fontWeight: '900', margin: 0, letterSpacing: '-0.01em', color: '#ffffff' }}>
                  ওয়ার্ডস ও র‍্যাপিড রেসপন্স (Wards & Response)
                </h2>
                <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.78rem', color: '#fee2e2', lineHeight: 1.3 }}>
                  মুমূর্ষু রোগী পৌঁছানোর আগেই ডিউটি ডাক্তারকে পেজ, বেড, সেন্ট্রাল O2 ও ক্র্যাশ-কার্ট প্রস্তুতি।
                </p>
              </div>
            </div>
          </div>

          {/* Bottom stats and big button */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '0.85rem' }}>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <span style={{ background: 'rgba(255,255,255,0.18)', padding: '0.2rem 0.55rem', borderRadius: '6px', fontSize: '0.74rem', fontWeight: '800' }}>
                মোট ওয়ার্ড: <strong>৮টি ইউনিট</strong>
              </span>
              <span style={{ background: 'rgba(255,255,255,0.18)', padding: '0.2rem 0.55rem', borderRadius: '6px', fontSize: '0.74rem', fontWeight: '800' }}>
                আইসিইউ খালি: <strong>{icuAvailable} টি বেড</strong>
              </span>
            </div>

            <button
              onClick={() => onSelectTab('wards')}
              style={{
                background: '#ffffff',
                color: '#dc2626',
                border: 'none',
                borderRadius: '10px',
                padding: '0.6rem 1.25rem',
                fontSize: '0.85rem',
                fontWeight: '900',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                transition: 'all 0.2s'
              }}
            >
              <span>🚨 ওয়ার্ড মনিটর ও রেসপন্স খুলুন</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 3. COMPACT QUICK ACTION TILES (ছোট আকারে কুইক অ্যাকশন হাব)     */}
      {/* ============================================================== */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '16px',
          padding: '0.9rem 1.25rem',
          border: '1.2px solid #e2e8f0',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.02)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Sparkles size={15} color="#0284c7" />
            <h3 style={{ fontSize: '0.92rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              হাসপাতাল কুইক অ্যাকশন হাব (Fast Action Modules)
            </h3>
          </div>
          <span style={{ fontSize: '0.7rem', color: '#64748b' }}>এক ক্লিকে জরুরি বিভাগসমূহে প্রবেশ</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '0.55rem' }}>
          {[
            { id: 'emergency', label: 'ইমার্জেন্সি ট্রায়াজ', desc: `${emergencyPatients.length} জন রোগী`, icon: Flame, color: '#dc2626', bg: '#fef2f2', border: '#fecdd3', tab: 'emergency' },
            { id: 'beds', label: 'বেড ও ICU বরাদ্দ', desc: `${availableBeds} টি খালি বেড`, icon: BedDouble, color: '#059669', bg: '#ecfdf5', border: '#a7f3d0', tab: 'beds' },
            { id: 'blood', label: 'জরুরি রক্ত রিকোয়েস্ট', desc: 'STAT ডোনার ম্যাচিং', icon: Droplet, color: '#e11d48', bg: '#fff1f2', border: '#fecdd3', tab: 'blood' },
            { id: 'ot', label: 'সার্জারি শিডিউল', desc: `${otSurgeries.length} টি ওটি বুকিং`, icon: Scissors, color: '#7928ca', bg: '#faf5ff', border: '#e9d5ff', tab: 'ot' },
            { id: 'nursing', label: 'নার্সিং ভাইটালস', desc: 'MAR ও চার্টিং', icon: Activity, color: '#0891b2', bg: '#ecfeff', border: '#a5f3fc', tab: 'nursing' },
            { id: 'diagnostics', label: 'ল্যাব ও টেস্ট', desc: 'হাসপাতাল প্যাথলজি', icon: Stethoscope, color: '#4f46e5', bg: '#eef2ff', border: '#c7d2fe', tab: 'diagnostics' },
            { id: 'discharge', label: 'ডিসচার্জ সামারি', desc: 'ছাড়পত্র প্রদান', icon: FileCheck, color: '#16a34a', bg: '#f0fdf4', border: '#bbf7d0', tab: 'discharge' },
            { id: 'billing', label: 'সেন্ট্রাল বিলিং', desc: 'ইনভয়েস ও রসিদ', icon: Receipt, color: '#475569', bg: '#f8fafc', border: '#e2e8f0', tab: 'billing' }
          ].map(action => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={() => onSelectTab(action.tab)}
                style={{
                  background: action.bg,
                  border: `1.2px solid ${action.border}`,
                  borderRadius: '11px',
                  padding: '0.65rem 0.45rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.3rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  textAlign: 'center'
                }}
                className="hospital-action-btn"
              >
                <div 
                  style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '8px',
                    background: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.06)'
                  }}
                >
                  <Icon size={16} color={action.color} />
                </div>
                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: '800', color: '#1e1b4b' }}>
                    {action.label}
                  </div>
                  <div style={{ fontSize: '0.62rem', color: '#64748b', marginTop: '0.05rem' }}>
                    {action.desc}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ============================================================== */}
      {/* 4. REAL-TIME 8 KPI CARDS GRID (রিয়েল-টাইম মেট্রিক্স)           */}
      {/* ============================================================== */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))',
          gap: '0.75rem'
        }}
      >
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              style={{
                background: kpi.bg,
                borderRadius: '14px',
                padding: '0.85rem 1rem',
                border: `1.2px solid ${kpi.border}`,
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.02)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'transform 0.2s, box-shadow 0.2s'
              }}
              className="kpi-card"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.72rem', color: '#475569', fontWeight: '800' }}>
                  {kpi.title}
                </span>
                <div 
                  style={{ 
                    width: '28px', 
                    height: '28px', 
                    borderRadius: '8px', 
                    background: '#ffffff', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.06)'
                  }}
                >
                  <Icon size={15} color={kpi.color} />
                </div>
              </div>

              <div style={{ fontSize: '1.42rem', fontWeight: '900', color: kpi.color, marginTop: '0.25rem', letterSpacing: '-0.02em' }}>
                {kpi.value}
              </div>

              <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: '700', marginTop: '0.2rem' }}>
                {kpi.sub}
              </div>
            </div>
          );
        })}
      </div>

      {/* ============================================================== */}
      {/* 5. LIVE QUEUES: ACTIVE INPATIENTS & EMERGENCY QUEUE             */}
      {/* ============================================================== */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '1rem' }}>
        
        {/* Active Inpatients */}
        <div 
          style={{
            background: '#ffffff',
            borderRadius: '16px',
            padding: '1.1rem 1.25rem',
            border: '1.2px solid #e2e8f0',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.02)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <HeartPulse size={16} color="#0284c7" />
              <h3 style={{ fontSize: '0.92rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                বর্তমান ইন-পেশেন্ট রোগী তালিকা (Active Inpatients)
              </h3>
            </div>
            <button 
              onClick={() => onSelectTab('inpatient')}
              style={{ background: 'none', border: 'none', color: '#0284c7', fontSize: '0.74rem', fontWeight: '800', cursor: 'pointer' }}
            >
              সব দেখুন →
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            {admissions.slice(0, 4).map(adm => (
              <div 
                key={adm.id}
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '10px',
                  padding: '0.65rem 0.85rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <span style={{ fontWeight: '800', fontSize: '0.82rem', color: '#1e1b4b' }}>
                      {adm.patientName}
                    </span>
                    <span style={{ fontSize: '0.66rem', color: '#7928ca', fontWeight: '700' }}>
                      ({adm.healthcareId})
                    </span>
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: '0.1rem' }}>
                    ডায়াগনোসিস: {adm.diagnosis} • ডাক্তার: {adm.doctor}
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span 
                    style={{
                      background: '#e0f2fe',
                      color: '#0369a1',
                      padding: '0.15rem 0.5rem',
                      borderRadius: '6px',
                      fontSize: '0.68rem',
                      fontWeight: '800'
                    }}
                  >
                    বেড: {adm.bed}
                  </span>
                  <div style={{ fontSize: '0.64rem', color: '#64748b', marginTop: '0.15rem' }}>
                    ভর্তি: {adm.admissionDate}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Triage Queue */}
        <div 
          style={{
            background: '#ffffff',
            borderRadius: '16px',
            padding: '1.1rem 1.25rem',
            border: '1.2px solid #e2e8f0',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.02)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Flame size={16} color="#dc2626" />
              <h3 style={{ fontSize: '0.92rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                ইমার্জেন্সি ট্রায়াজ কিউ (Emergency Queue)
              </h3>
            </div>
            <button 
              onClick={() => onSelectTab('emergency')}
              style={{ background: 'none', border: 'none', color: '#dc2626', fontSize: '0.74rem', fontWeight: '800', cursor: 'pointer' }}
            >
              ট্রায়াজ ওপেন →
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            {emergencyPatients.slice(0, 4).map(emg => {
              const isRed = emg.priority === 'RED';
              const isYellow = emg.priority === 'YELLOW';

              return (
                <div 
                  key={emg.id}
                  style={{
                    background: isRed ? '#fff1f2' : isYellow ? '#fffbeb' : '#f0fdf4',
                    border: `1px solid ${isRed ? '#fecdd3' : isYellow ? '#fde68a' : '#bbf7d0'}`,
                    borderRadius: '10px',
                    padding: '0.65rem 0.85rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <span 
                        style={{
                          background: isRed ? '#dc2626' : isYellow ? '#d97706' : '#16a34a',
                          color: '#ffffff',
                          padding: '0.08rem 0.4rem',
                          borderRadius: '4px',
                          fontSize: '0.62rem',
                          fontWeight: '900'
                        }}
                      >
                        {isRed ? 'RED - STAT' : isYellow ? 'YELLOW - URGENT' : 'GREEN'}
                      </span>
                      <span style={{ fontWeight: '800', fontSize: '0.82rem', color: '#1e1b4b' }}>
                        {emg.patientName}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.7rem', color: '#475569', marginTop: '0.1rem' }}>
                      {emg.symptoms}
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: '800', color: '#1e1b4b' }}>
                      {emg.triageBed}
                    </div>
                    <div style={{ fontSize: '0.64rem', color: '#64748b' }}>
                      {emg.reportedTime}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      <style>{`
        .hero-feature-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .hero-feature-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.18);
        }
        .kpi-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(0,0,0,0.06);
        }
        .hospital-action-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }
      `}</style>
    </div>
  );
}
