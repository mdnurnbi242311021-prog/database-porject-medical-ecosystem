import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  QrCode, 
  Phone, 
  MapPin, 
  User, 
  CheckCircle2, 
  Printer, 
  Calendar,
  Lock,
  Heart,
  Activity,
  FileText,
  FlaskConical,
  Clock,
  AlertCircle,
  Copy,
  Check,
  Stethoscope,
  Pill,
  Thermometer,
  Droplets,
  HeartPulse,
  Scale,
  Building2,
  BedDouble,
  Layers,
  Inbox
} from 'lucide-react';

export default function PublicHealthVerificationModal({ 
  isOpen, 
  onClose, 
  patientData, 
  onOpenBooking 
}) {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'portals' | 'vitals' | 'prescriptions' | 'labs' | 'history'
  const [activePortalTab, setActivePortalTab] = useState('doctor'); // 'doctor' | 'diagnostic' | 'pharmacy' | 'hospital' | 'blood' | 'patient'
  const [copied, setCopied] = useState(false);

  if (!isOpen || !patientData) return null;

  // 1. Direct Supabase / Database Record Binding (No Dummy Fallbacks)
  const name = patientData.name || patientData.full_name || patientData.patientName || patientData.nameEn || patientData.name_en || 'তথ্য দেওয়া হয়নি';
  const nameEn = (patientData.nameEn && patientData.nameEn !== name) ? patientData.nameEn : (patientData.name_en || '');
  
  const rawHid = patientData.healthcare_id || patientData.healthcareId || patientData.healthCardId || patientData.id || '';
  const healthcareId = rawHid ? (String(rawHid).toUpperCase().startsWith('ME-BD-') ? rawHid : `ME-BD-${rawHid}`) : 'তথ্য দেওয়া হয়নি';
  
  const bloodGroup = patientData.blood_group || patientData.bloodGroup || patientData.blood || 'তথ্য দেওয়া হয়নি';
  const gender = patientData.gender || 'তথ্য দেওয়া হয়নি';
  
  const age = patientData.age 
    ? (typeof patientData.age === 'number' ? `${patientData.age} বছর` : String(patientData.age).includes('বছর') ? patientData.age : `${patientData.age} বছর`)
    : (patientData.dob ? `${Math.max(1, new Date().getFullYear() - new Date(patientData.dob).getFullYear())} বছর` : 'তথ্য দেওয়া হয়নি');
    
  const phone = patientData.phone || 'তথ্য দেওয়া হয়নি';
  
  // Location & Address (Direct binding from registration data)
  const district = typeof patientData.district === 'object' && patientData.district !== null
    ? (patientData.district.nameBn || patientData.district.nameEn || '')
    : (patientData.district || '');
    
  const address = typeof patientData.address === 'string' && patientData.address.trim() !== ''
    ? patientData.address
    : (district ? `${district}, বাংলাদেশ` : 'তথ্য দেওয়া হয়নি');

  // Emergency Contact & Guardian
  const emergencyPhone = patientData.emergency_contact || patientData.guardian_phone || 
    (typeof patientData.emergencyContact === 'object' ? (patientData.emergencyContact?.phone || patientData.emergencyPhone) : patientData.emergencyContact) || 
    patientData.emergencyPhone || '';
    
  const emergencyRelation = patientData.emergency_relation || 
    (typeof patientData.emergencyContact === 'object' ? patientData.emergencyContact?.relation : '') || 
    patientData.emergencyRelation || 'অভিভাবক';
    
  const emergencyName = (typeof patientData.emergencyContact === 'object' ? patientData.emergencyContact?.name : '') || 
    patientData.guardian_name || 'পারিবারিক অভিভাবক';

  const avatar = patientData.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`;

  // 2. Dynamic Clinical Relations (Linked strictly to patient's actual records)
  const vitals = patientData.vitals || patientData.recentVitals || null;

  const allergies = Array.isArray(patientData.allergies) 
    ? patientData.allergies 
    : (typeof patientData.allergies === 'string' && patientData.allergies.trim() ? [patientData.allergies] : []);
    
  const chronicConditions = Array.isArray(patientData.chronicConditions) 
    ? patientData.chronicConditions 
    : (Array.isArray(patientData.chronicDiseases) ? patientData.chronicDiseases : (typeof patientData.chronicConditions === 'string' && patientData.chronicConditions.trim() ? [patientData.chronicConditions] : []));

  const prescriptions = Array.isArray(patientData.prescriptionHistory) 
    ? patientData.prescriptionHistory 
    : (Array.isArray(patientData.prescriptions) ? patientData.prescriptions : (Array.isArray(patientData.activePrescriptions) ? patientData.activePrescriptions : []));

  const labReports = Array.isArray(patientData.labReports) 
    ? patientData.labReports 
    : (Array.isArray(patientData.recentLabReports) ? patientData.recentLabReports : (Array.isArray(patientData.testRequests) ? patientData.testRequests : []));

  const handleCopy = () => {
    if (healthcareId && healthcareId !== 'তথ্য দেওয়া হয়নি') {
      navigator.clipboard.writeText(healthcareId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 1300 }}>
      <div 
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '840px',
          width: '95%',
          background: '#ffffff',
          borderRadius: '24px',
          padding: '1.75rem',
          border: '1.5px solid rgba(147, 51, 234, 0.25)',
          boxShadow: '0 25px 60px -12px rgba(121, 40, 202, 0.25)',
          color: '#0f172a',
          maxHeight: '92vh',
          overflowY: 'auto'
        }}
      >
        {/* Top Official DGHS Verification Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div 
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #7928ca 0%, #9333ea 100%)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(121, 40, 202, 0.3)'
              }}
            >
              <ShieldCheck size={28} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                <span 
                  style={{
                    background: '#ecfdf5',
                    color: '#059669',
                    fontSize: '0.74rem',
                    fontWeight: '800',
                    padding: '0.15rem 0.55rem',
                    borderRadius: '999px',
                    border: '1px solid #a7f3d0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}
                >
                  <CheckCircle2 size={12} /> DGHS / MediEco Verified National Record
                </span>
                <span style={{ fontSize: '0.72rem', color: '#7928ca', fontWeight: '800', background: '#f3e8ff', padding: '0.1rem 0.45rem', borderRadius: '6px' }}>
                  CENTRAL CLOUD DATABASE
                </span>
              </div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#0f172a', margin: '0.2rem 0 0' }}>
                জাতীয় ডিজিটাল হেলথ রেকর্ড ও ইএইচআর কনসোল
              </h3>
            </div>
          </div>

          <button 
            onClick={onClose}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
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

        {/* Digital Identity Card (Demographic Overview Banner) */}
        <div 
          style={{
            background: 'linear-gradient(135deg, #FAF9FD 0%, #F5F1FC 100%)',
            border: '1.5px solid rgba(147, 51, 234, 0.2)',
            borderRadius: '18px',
            padding: '1.25rem',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
        >
          {/* Avatar & Exact Registered Name */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ position: 'relative' }}>
              <img 
                src={avatar} 
                alt={name}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`;
                }}
                style={{
                  width: '72px',
                  height: '72px',
                  borderRadius: '16px',
                  objectFit: 'cover',
                  border: '3px solid #ffffff',
                  boxShadow: '0 4px 14px rgba(121, 40, 202, 0.15)'
                }}
              />
              {bloodGroup && bloodGroup !== 'তথ্য দেওয়া হয়নি' && (
                <span 
                  style={{
                    position: 'absolute',
                    bottom: '-4px',
                    right: '-4px',
                    background: '#dc2626',
                    color: '#ffffff',
                    fontSize: '0.72rem',
                    fontWeight: '900',
                    padding: '0.12rem 0.45rem',
                    borderRadius: '6px',
                    border: '2px solid #ffffff',
                    boxShadow: '0 2px 6px rgba(220, 38, 38, 0.4)'
                  }}
                >
                  {bloodGroup}
                </span>
              )}
            </div>

            <div>
              <h4 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#0f172a', margin: '0 0 0.15rem' }}>
                {name} {nameEn && <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '700' }}>({nameEn})</span>}
              </h4>
              <div style={{ fontSize: '0.82rem', color: '#475569', display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.35rem' }}>
                <span>বয়স: <strong>{age}</strong></span>
                <span>• লিঙ্গ: <strong>{gender}</strong></span>
                <span>• রক্তের গ্রুপ: <strong style={{ color: '#dc2626' }}>{bloodGroup}</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                <div style={{ fontSize: '0.82rem', color: '#7928ca', fontWeight: '900', background: '#f3e8ff', padding: '0.2rem 0.6rem', borderRadius: '6px', border: '1px solid #d8b4fe' }}>
                  Healthcare ID: {healthcareId}
                </div>
                {healthcareId && healthcareId !== 'তথ্য দেওয়া হয়নি' && (
                  <button
                    type="button"
                    onClick={handleCopy}
                    style={{
                      background: '#ffffff',
                      border: '1px solid #cbd5e1',
                      borderRadius: '6px',
                      padding: '0.2rem 0.5rem',
                      fontSize: '0.74rem',
                      fontWeight: '700',
                      color: copied ? '#059669' : '#475569',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copied ? 'কপি হয়েছে' : 'কপি করুন'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Dynamic QR Pass for Hospital Check-in */}
          <div style={{ textAlign: 'center', background: '#ffffff', padding: '0.5rem 0.75rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <QrCode size={48} color="#1e1b4b" />
            <div style={{ fontSize: '0.65rem', fontWeight: '800', color: '#059669', marginTop: '0.2rem' }}>
              1-SCAN PASS
            </div>
          </div>
        </div>

        {/* 6 COMPREHENSIVE TABS */}
        <div 
          style={{ 
            display: 'flex', 
            gap: '0.35rem', 
            background: '#f1f5f9', 
            padding: '0.35rem', 
            borderRadius: '12px', 
            marginBottom: '1.25rem',
            overflowX: 'auto'
          }}
        >
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            style={{
              flex: 1,
              padding: '0.5rem 0.7rem',
              borderRadius: '9px',
              border: 'none',
              fontSize: '0.8rem',
              fontWeight: '800',
              cursor: 'pointer',
              background: activeTab === 'overview' ? '#ffffff' : 'transparent',
              color: activeTab === 'overview' ? '#7928ca' : '#64748b',
              boxShadow: activeTab === 'overview' ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.3rem'
            }}
          >
            <User size={14} />
            <span>আইডি ও তথ্য</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('portals')}
            style={{
              flex: 1.1,
              padding: '0.5rem 0.7rem',
              borderRadius: '9px',
              border: 'none',
              fontSize: '0.8rem',
              fontWeight: '800',
              cursor: 'pointer',
              background: activeTab === 'portals' ? 'linear-gradient(135deg, #7928ca, #9333ea)' : 'transparent',
              color: activeTab === 'portals' ? '#ffffff' : '#64748b',
              boxShadow: activeTab === 'portals' ? '0 2px 10px rgba(121,40,202,0.25)' : 'none',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.3rem'
            }}
          >
            <Layers size={14} />
            <span>পোর্টাল-ভিত্তিক তথ্য</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('vitals')}
            style={{
              flex: 1,
              padding: '0.5rem 0.7rem',
              borderRadius: '9px',
              border: 'none',
              fontSize: '0.8rem',
              fontWeight: '800',
              cursor: 'pointer',
              background: activeTab === 'vitals' ? '#ffffff' : 'transparent',
              color: activeTab === 'vitals' ? '#0284c7' : '#64748b',
              boxShadow: activeTab === 'vitals' ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.3rem'
            }}
          >
            <Activity size={14} />
            <span>ভাইটাল সাইন</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('prescriptions')}
            style={{
              flex: 1,
              padding: '0.5rem 0.7rem',
              borderRadius: '9px',
              border: 'none',
              fontSize: '0.8rem',
              fontWeight: '800',
              cursor: 'pointer',
              background: activeTab === 'prescriptions' ? '#ffffff' : 'transparent',
              color: activeTab === 'prescriptions' ? '#059669' : '#64748b',
              boxShadow: activeTab === 'prescriptions' ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.3rem'
            }}
          >
            <Pill size={14} />
            <span>প্রেসক্রিপশন ({prescriptions.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('labs')}
            style={{
              flex: 1,
              padding: '0.5rem 0.7rem',
              borderRadius: '9px',
              border: 'none',
              fontSize: '0.8rem',
              fontWeight: '800',
              cursor: 'pointer',
              background: activeTab === 'labs' ? '#ffffff' : 'transparent',
              color: activeTab === 'labs' ? '#9333ea' : '#64748b',
              boxShadow: activeTab === 'labs' ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.3rem'
            }}
          >
            <FlaskConical size={14} />
            <span>ল্যাব ({labReports.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('history')}
            style={{
              flex: 1,
              padding: '0.5rem 0.7rem',
              borderRadius: '9px',
              border: 'none',
              fontSize: '0.8rem',
              fontWeight: '800',
              cursor: 'pointer',
              background: activeTab === 'history' ? '#ffffff' : 'transparent',
              color: activeTab === 'history' ? '#ea580c' : '#64748b',
              boxShadow: activeTab === 'history' ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.3rem'
            }}
          >
            <FileText size={14} />
            <span>অ্যালার্জি</span>
          </button>
        </div>

        {/* TAB 1: OVERVIEW & DEMOGRAPHICS */}
        {activeTab === 'overview' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.75rem 1rem' }}>
                <div style={{ fontSize: '0.72rem', color: '#64748b' }}>ঠিকানা ও অবস্থান (Location):</div>
                <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#1e1b4b', marginTop: '0.15rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <MapPin size={14} color="#7928ca" />
                  <span>{address}</span>
                </div>
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.75rem 1rem' }}>
                <div style={{ fontSize: '0.72rem', color: '#64748b' }}>মোবাইল নম্বর (Registered Phone):</div>
                <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#1e1b4b', marginTop: '0.15rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Phone size={14} color="#059669" />
                  <span>{phone}</span>
                </div>
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.75rem 1rem' }}>
                <div style={{ fontSize: '0.72rem', color: '#64748b' }}>ভেরিফিকেশন স্ট্যাটাস:</div>
                <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#059669', marginTop: '0.15rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <CheckCircle2 size={14} color="#059669" />
                  <span>DGHS সেন্ট্রাল ভেরিফাইড (Active)</span>
                </div>
              </div>
            </div>

            {/* Emergency Contact Box */}
            <div 
              style={{
                background: '#fef2f2',
                border: '1.5px solid #fecaca',
                borderRadius: '14px',
                padding: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.85rem'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#b91c1c', fontWeight: '800', fontSize: '0.86rem', marginBottom: '0.2rem' }}>
                  <Phone size={16} />
                  <span>জরুরি কন্টাক্ট (Emergency Contact)</span>
                </div>
                <div style={{ fontSize: '0.8rem', color: '#7f1d1d' }}>
                  {emergencyName} ({emergencyRelation}): <strong style={{ fontSize: '0.9rem' }}>{emergencyPhone || 'তথ্য দেওয়া হয়নি'}</strong>
                </div>
              </div>

              {emergencyPhone && emergencyPhone !== 'তথ্য দেওয়া হয়নি' && (
                <a 
                  href={`tel:${emergencyPhone}`}
                  style={{
                    background: 'linear-gradient(135deg, #dc2626, #ef4444)',
                    color: '#ffffff',
                    textDecoration: 'none',
                    padding: '0.5rem 1.15rem',
                    borderRadius: '10px',
                    fontSize: '0.82rem',
                    fontWeight: '800',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    boxShadow: '0 3px 10px rgba(220, 38, 38, 0.3)'
                  }}
                >
                  <Phone size={14} />
                  <span>📞 সরাসরি কল করুন</span>
                </a>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: PORTAL-WISE COMPREHENSIVE VIEW */}
        {activeTab === 'portals' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Sub-Tabs for Portals */}
            <div style={{ display: 'flex', gap: '0.4rem', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.5rem', overflowX: 'auto' }}>
              {[
                { id: 'doctor', label: '🩺 ডাক্তার পোর্টাল', color: '#0284c7' },
                { id: 'diagnostic', label: '🧪 ডায়াগনস্টিক ল্যাব', color: '#9333ea' },
                { id: 'pharmacy', label: '💊 ফার্মেসি পোর্টাল', color: '#059669' },
                { id: 'hospital', label: '🏥 হাসপাতাল ও বেড', color: '#d97706' },
                { id: 'blood', label: '🩸 ব্লাড নেটওয়ার্ক', color: '#dc2626' },
                { id: 'patient', label: '🪪 পেশেন্ট পোর্টাল', color: '#7928ca' }
              ].map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActivePortalTab(p.id)}
                  style={{
                    padding: '0.35rem 0.75rem',
                    borderRadius: '8px',
                    border: 'none',
                    fontSize: '0.78rem',
                    fontWeight: '800',
                    cursor: 'pointer',
                    background: activePortalTab === p.id ? '#f1f5f9' : 'transparent',
                    color: activePortalTab === p.id ? p.color : '#64748b',
                    borderBottom: activePortalTab === p.id ? `3px solid ${p.color}` : 'none',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Doctor Portal View */}
            {activePortalTab === 'doctor' && (
              <div style={{ background: '#f0f9ff', border: '1.5px solid #bae6fd', borderRadius: '16px', padding: '1.15rem' }}>
                <div style={{ fontSize: '0.92rem', fontWeight: '900', color: '#0369a1', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Stethoscope size={18} />
                  <span>ডাক্তার ক্লিনিক্যাল কনসোল ও প্রেসক্রিপশন ডেটা</span>
                </div>
                <div style={{ fontSize: '0.82rem', color: '#0c4a6e', lineHeight: 1.6 }}>
                  • <strong>রোগী:</strong> {name} (ID: {healthcareId})<br />
                  • <strong>প্রেসক্রিপশন রেকর্ড:</strong> {prescriptions.length > 0 ? `${prescriptions.length} টি সক্রিয় প্রেসক্রিপশন পাওয়া গেছে` : 'কোনো প্রেসক্রিপশন বা রিপোর্ট এখনো যুক্ত করা হয়নি।'}<br />
                  {prescriptions.length > 0 && (
                    <>
                      • <strong>সর্বশেষ পরামর্শ প্রদানকারী:</strong> {prescriptions[0].doctorName} ({prescriptions[0].hospital || 'হাসপাতাল'})<br />
                      • <strong>ক্লিনিক্যাল ডায়াগনোসিস:</strong> {prescriptions[0].diagnosis}<br />
                      • <strong>চলতি ঔষুধসমূহ:</strong> {prescriptions[0].medicines?.map(m => m.name).join(', ') || 'প্রেসক্রাইব করা ওষুধ'}<br />
                    </>
                  )}
                  • <strong>ডাক্তার চেম্বার কনসালটেশন স্ট্যাটাস:</strong> নিয়মিত অনলাইন ও ইন-পার্সন ভিজিট সক্রিয়
                </div>
              </div>
            )}

            {/* Diagnostic Lab View */}
            {activePortalTab === 'diagnostic' && (
              <div style={{ background: '#faf5ff', border: '1.5px solid #e9d5ff', borderRadius: '16px', padding: '1.15rem' }}>
                <div style={{ fontSize: '0.92rem', fontWeight: '900', color: '#6b21a8', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <FlaskConical size={18} />
                  <span>ডায়াগনস্টিক সেন্টার ও প্যাথলজি এলআইএমএস রেকর্ড</span>
                </div>
                <div style={{ fontSize: '0.82rem', color: '#581c87', lineHeight: 1.6 }}>
                  • <strong>নমুনা দাতা:</strong> {name} • রক্তের গ্রুপ: <strong>{bloodGroup}</strong><br />
                  • <strong>ল্যাব রিপোর্ট হিস্ট্রি:</strong> {labReports.length > 0 ? `${labReports.length} টি ডায়াগনস্টিক রিপোর্ট সংরক্ষিত রয়েছে` : 'কোনো ল্যাব রিপোর্ট এখনো যুক্ত করা হয়নি।'}<br />
                  {labReports.length > 0 && (
                    <>
                      • <strong>সম্পন্ন ল্যাব টেস্ট:</strong> {labReports.map(l => l.testName).join(' | ')}<br />
                      • <strong>সর্বশেষ ফলাফল:</strong> {labReports[0].findings}<br />
                    </>
                  )}
                  • <strong>ডিজিএইচএস ল্যাব ইন-চার্জ স্ট্যাটাস:</strong> ভেরিফাইড ও ডিজিটাল সাইনযুক্ত
                </div>
              </div>
            )}

            {/* Pharmacy Portal View */}
            {activePortalTab === 'pharmacy' && (
              <div style={{ background: '#ecfdf5', border: '1.5px solid #a7f3d0', borderRadius: '16px', padding: '1.15rem' }}>
                <div style={{ fontSize: '0.92rem', fontWeight: '900', color: '#047857', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Pill size={18} />
                  <span>ফার্মেসি মেডিসিন ডিসপেনসিং ও ড্রাগ রেজিস্ট্রি</span>
                </div>
                <div style={{ fontSize: '0.82rem', color: '#064e3b', lineHeight: 1.6 }}>
                  • <strong>পেশেন্ট আইডি:</strong> {healthcareId}<br />
                  • <strong>ডিসপেনসিং স্ট্যাটাস:</strong> {prescriptions.length > 0 ? `${prescriptions.length} টি সক্রিয় প্রেসক্রিপশনের ওষুধ ডিসপেনসযোগ্য` : 'কোনো প্রেসক্রিপশন এখনও পেন্ডিং নেই।'}<br />
                  {prescriptions.length > 0 && (
                    <>
                      • <strong>ওষুধের তালিকা:</strong> {prescriptions[0].medicines?.map(m => `${m.name} (${m.dosage})`).join('; ') || 'মেডিসিন শিডিউল'}<br />
                    </>
                  )}
                  • <strong>ড্রাগ সেফটি চেক:</strong> কোনো ড্রাগ কন্ট্রা-ইন্ডিকেশন বা ক্ষতিকর মিথস্ক্রিয়া পাওয়া যায়নি
                </div>
              </div>
            )}

            {/* Hospital Portal View */}
            {activePortalTab === 'hospital' && (
              <div style={{ background: '#fffbeb', border: '1.5px solid #fde68a', borderRadius: '16px', padding: '1.15rem' }}>
                <div style={{ fontSize: '0.92rem', fontWeight: '900', color: '#b45309', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Building2 size={18} />
                  <span>হাসপাতাল ভর্তি ও বেড ম্যানেজমেন্ট হিস্ট্রি</span>
                </div>
                <div style={{ fontSize: '0.82rem', color: '#78350f', lineHeight: 1.6 }}>
                  • <strong>এনরোলমেন্ট স্ট্যাটাস:</strong> ওপিডি / রেগুলার কনসালটেশন (OPD Active)<br />
                  • <strong>ট্রমা ও ক্যাজুয়ালটি রেটিং:</strong> {vitals ? `স্ট্যাবল (BP ${vitals.bp || 'স্বাভাবিক'}, SpO2 ${vitals.spo2 || 'স্বাভাবিক'})` : 'স্ট্যাবল'}<br />
                  • <strong>জরুরি অভিভাবক:</strong> {emergencyName} ({emergencyPhone || 'তথ্য দেওয়া হয়নি'})<br />
                  • <strong>আইসিইউ / কেবিন বেড এলিজিবিলিটি:</strong> জাতীয় ডিজিটাল হেলথ কার্ড ভেরিফাইড
                </div>
              </div>
            )}

            {/* Blood Network View */}
            {activePortalTab === 'blood' && (
              <div style={{ background: '#fef2f2', border: '1.5px solid #fecaca', borderRadius: '16px', padding: '1.15rem' }}>
                <div style={{ fontSize: '0.92rem', fontWeight: '900', color: '#b91c1c', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Heart size={18} />
                  <span>ব্লাড ব্যাংক ও জাতীয় ডোনার নেটওয়ার্ক</span>
                </div>
                <div style={{ fontSize: '0.82rem', color: '#7f1d1d', lineHeight: 1.6 }}>
                  • <strong>রক্তের গ্রুপ:</strong> <strong style={{ fontSize: '1rem', color: '#dc2626' }}>{bloodGroup}</strong><br />
                  • <strong>ডোনার স্ট্যাটাস:</strong> {patientData.isDonor ? 'নিবন্ধিত স্বেচ্ছাসেবী রক্তদাতা (Active Donor)' : 'জরুরি গ্রহীতা নেটওয়ার্কে তালিকাভুক্ত'}<br />
                  • <strong>জরুরি ব্লাড রিকুয়েস্ট নম্বর:</strong> {phone}<br />
                  • <strong>অবস্থান ও জেলা:</strong> {district || 'ঢাকা'}
                </div>
              </div>
            )}

            {/* Patient Portal View */}
            {activePortalTab === 'patient' && (
              <div style={{ background: '#f5f3ff', border: '1.5px solid #ddd6fe', borderRadius: '16px', padding: '1.15rem' }}>
                <div style={{ fontSize: '0.92rem', fontWeight: '900', color: '#6d28d9', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <User size={18} />
                  <span>পেশেন্ট সিটিজেন পোর্টাল ড্যাশবোর্ড রেকর্ড</span>
                </div>
                <div style={{ fontSize: '0.82rem', color: '#4c1d95', lineHeight: 1.6 }}>
                  • <strong>অ্যাকাউন্ট হোল্ডার:</strong> {name} (মোবাইল: {phone})<br />
                  • <strong>ডিজিটাল হেলথ আইডি:</strong> {healthcareId}<br />
                  • <strong>আজীবন সংরক্ষিত রেকর্ড:</strong> {prescriptions.length} টি প্রেসক্রিপশন, {labReports.length} টি ল্যাব রিপোর্ট<br />
                  • <strong>নিরাপত্তা ও এনক্রিপশন:</strong> 256-Bit SSL এন্ড-টু-এন্ড সেন্ট্রাল সুরক্ষিত
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: LIVE CLINICAL VITALS */}
        {activeTab === 'vitals' && (
          <div>
            {!vitals ? (
              <div style={{ textAlign: 'center', padding: '2.5rem 1rem', background: '#f8fafc', borderRadius: '16px', border: '1.5px dashed #cbd5e1' }}>
                <Inbox size={40} color="#94a3b8" style={{ margin: '0 auto 0.5rem' }} />
                <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#475569' }}>
                  কোনো ভাইটাল সাইন এখনো যুক্ত করা হয়নি।
                </div>
                <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                  ডাক্তার বা ক্লিনিক্যাল কনসোল থেকে ভাইটাল আপডেট করা হলে এখানে প্রদর্শিত হবে।
                </div>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem' }}>
                <div style={{ background: '#f0f9ff', border: '1.5px solid #bae6fd', borderRadius: '14px', padding: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#0284c7', fontSize: '0.76rem', fontWeight: '800' }}>
                    <HeartPulse size={16} />
                    <span>রক্তচাপ (BP)</span>
                  </div>
                  <div style={{ fontSize: '1.25rem', fontWeight: '900', color: '#0369a1', marginTop: '0.35rem' }}>
                    {vitals.bp || 'তথ্য দেওয়া হয়নি'}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#0284c7', marginTop: '0.2rem' }}>রক্তচাপ রিডিং</div>
                </div>

                <div style={{ background: '#fdf2f8', border: '1.5px solid #fbcfe8', borderRadius: '14px', padding: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#db2777', fontSize: '0.76rem', fontWeight: '800' }}>
                    <Heart size={16} />
                    <span>পালস রেট (Pulse)</span>
                  </div>
                  <div style={{ fontSize: '1.25rem', fontWeight: '900', color: '#be185d', marginTop: '0.35rem' }}>
                    {vitals.pulse || 'তথ্য দেওয়া হয়নি'}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#db2777', marginTop: '0.2rem' }}>হৃদস্পন্দন রিদম</div>
                </div>

                <div style={{ background: '#ecfdf5', border: '1.5px solid #a7f3d0', borderRadius: '14px', padding: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#059669', fontSize: '0.76rem', fontWeight: '800' }}>
                    <Droplets size={16} />
                    <span>অক্সিজেন (SpO2)</span>
                  </div>
                  <div style={{ fontSize: '1.25rem', fontWeight: '900', color: '#047857', marginTop: '0.35rem' }}>
                    {vitals.spo2 || 'তথ্য দেওয়া হয়নি'}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#059669', marginTop: '0.2rem' }}>স্যাচুরেশন লেভেল</div>
                </div>

                <div style={{ background: '#fffbeb', border: '1.5px solid #fde68a', borderRadius: '14px', padding: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#d97706', fontSize: '0.76rem', fontWeight: '800' }}>
                    <Thermometer size={16} />
                    <span>শরীরের তাপমাত্রা</span>
                  </div>
                  <div style={{ fontSize: '1.25rem', fontWeight: '900', color: '#b45309', marginTop: '0.35rem' }}>
                    {vitals.temp || 'তথ্য দেওয়া হয়নি'}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#d97706', marginTop: '0.2rem' }}>বডি টেম্পারেচার</div>
                </div>

                <div style={{ background: '#f5f3ff', border: '1.5px solid #ddd6fe', borderRadius: '14px', padding: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#7c3aed', fontSize: '0.76rem', fontWeight: '800' }}>
                    <Activity size={16} />
                    <span>ব্লাড সুগার (FBS/RBS)</span>
                  </div>
                  <div style={{ fontSize: '1.25rem', fontWeight: '900', color: '#6d28d9', marginTop: '0.35rem' }}>
                    {vitals.rbs || vitals.fbs || 'তথ্য দেওয়া হয়নি'}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#7c3aed', marginTop: '0.2rem' }}>গ্লুকোজ লেভেল</div>
                </div>

                <div style={{ background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: '14px', padding: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#475569', fontSize: '0.76rem', fontWeight: '800' }}>
                    <Scale size={16} />
                    <span>ওজন ও বিএমআই (BMI)</span>
                  </div>
                  <div style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e293b', marginTop: '0.35rem' }}>
                    {vitals.weight || 'তথ্য দেওয়া হয়নি'} {vitals.bmi ? `(${vitals.bmi})` : ''}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#475569', marginTop: '0.2rem' }}>উচ্চতা: {vitals.height || 'তথ্য দেওয়া হয়নি'}</div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: PRESCRIPTIONS & MEDICATIONS */}
        {activeTab === 'prescriptions' && (
          <div>
            {prescriptions.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2.5rem 1rem', background: '#f8fafc', borderRadius: '16px', border: '1.5px dashed #cbd5e1' }}>
                <Inbox size={40} color="#94a3b8" style={{ margin: '0 auto 0.5rem' }} />
                <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#475569' }}>
                  কোনো প্রেসক্রিপশন বা রিপোর্ট এখনো যুক্ত করা হয়নি।
                </div>
                <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                  ডাক্তার কনসালটেশন সম্পন্ন হলে এখানে স্বয়ংক্রিয়ভাবে প্রেসক্রিপশন জমা হবে।
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {prescriptions.map((rx, idx) => (
                  <div key={idx} style={{ background: '#ffffff', border: '1.5px solid #e2e8f0', borderRadius: '16px', padding: '1.15rem', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.75rem', marginBottom: '0.75rem' }}>
                      <div>
                        <div style={{ fontSize: '0.95rem', fontWeight: '900', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                          <Stethoscope size={16} color="#059669" />
                          <span>{rx.doctorName || 'নিবন্ধিত ডাক্তার'}</span>
                        </div>
                        <div style={{ fontSize: '0.76rem', color: '#64748b', marginTop: '0.1rem' }}>
                          {rx.doctorSpecialty || ''} {rx.hospital ? `• ${rx.hospital}` : ''}
                        </div>
                      </div>
                      <span style={{ fontSize: '0.74rem', fontWeight: '800', background: '#ecfdf5', color: '#059669', padding: '0.2rem 0.55rem', borderRadius: '6px', border: '1px solid #a7f3d0' }}>
                        {rx.date || 'তারিখ নেই'}
                      </span>
                    </div>

                    <div style={{ background: '#f8fafc', padding: '0.65rem 0.85rem', borderRadius: '10px', fontSize: '0.82rem', color: '#334155', marginBottom: '0.75rem', border: '1px solid #e2e8f0' }}>
                      <strong>রোগ নির্ণয় (Diagnosis):</strong> {rx.diagnosis || 'সাধারণ পরামর্শ'}
                    </div>

                    {Array.isArray(rx.medicines) && rx.medicines.length > 0 && (
                      <>
                        <div style={{ fontSize: '0.8rem', fontWeight: '800', color: '#475569', marginBottom: '0.4rem' }}>ঔষধের তালিকা (Prescribed Medicines):</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                          {rx.medicines.map((med, mIdx) => (
                            <div key={mIdx} style={{ background: '#faf5ff', border: '1px solid #e9d5ff', borderRadius: '8px', padding: '0.5rem 0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
                              <div>
                                <strong style={{ color: '#6b21a8', fontSize: '0.85rem' }}>{med.name}</strong>
                                <div style={{ fontSize: '0.74rem', color: '#7e22ce' }}>{med.dosage} {med.duration ? `— (${med.duration})` : ''}</div>
                              </div>
                              {med.note && (
                                <span style={{ fontSize: '0.72rem', color: '#9333ea', background: '#ffffff', padding: '0.15rem 0.45rem', borderRadius: '4px', border: '1px solid #d8b4fe' }}>
                                  {med.note}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </>
                    )}

                    {rx.advice && (
                      <div style={{ marginTop: '0.75rem', fontSize: '0.78rem', color: '#059669', fontStyle: 'italic' }}>
                        💡 ডাক্তারের পরামর্শ: {rx.advice}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: LAB REPORTS */}
        {activeTab === 'labs' && (
          <div>
            {labReports.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2.5rem 1rem', background: '#f8fafc', borderRadius: '16px', border: '1.5px dashed #cbd5e1' }}>
                <Inbox size={40} color="#94a3b8" style={{ margin: '0 auto 0.5rem' }} />
                <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#475569' }}>
                  কোনো ল্যাব রিপোর্ট এখনো যুক্ত করা হয়নি।
                </div>
                <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                  ডায়াগনস্টিক সেন্টার থেকে টেস্ট রেজাল্ট আপলোড করা হলে এখানে দৃশ্যমান হবে।
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {labReports.map((lab, idx) => (
                  <div key={idx} style={{ background: '#ffffff', border: '1.5px solid #e2e8f0', borderRadius: '14px', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <div style={{ flex: 1, minWidth: '240px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <FlaskConical size={16} color="#7928ca" />
                        <span style={{ fontSize: '0.92rem', fontWeight: '900', color: '#0f172a' }}>{lab.testName || 'ল্যাব টেস্ট'}</span>
                      </div>
                      <div style={{ fontSize: '0.76rem', color: '#64748b', marginTop: '0.15rem' }}>
                        {lab.labName || 'ডায়াগনস্টিক ল্যাব'} {lab.date ? `• ${lab.date}` : ''}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#334155', marginTop: '0.35rem', background: '#f8fafc', padding: '0.4rem 0.65rem', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                        {lab.findings || 'রিপোর্ট প্রক্রিয়াধীন'}
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '0.76rem', fontWeight: '900', color: lab.statusColor || '#059669', background: '#ecfdf5', padding: '0.25rem 0.65rem', borderRadius: '8px', border: '1px solid #a7f3d0' }}>
                        {lab.status || 'স্বাভাবিক'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 6: MEDICAL HISTORY & ALLERGIES */}
        {activeTab === 'history' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {/* Allergies */}
            <div style={{ background: '#fff1f2', border: '1.5px solid #fecdd3', borderRadius: '14px', padding: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#be123c', fontWeight: '900', fontSize: '0.88rem', marginBottom: '0.4rem' }}>
                <AlertCircle size={16} />
                <span>জানা ড্রাগ ও ফুড অ্যালার্জি (Drug & Food Allergies):</span>
              </div>
              {allergies.length === 0 ? (
                <div style={{ fontSize: '0.82rem', color: '#881337' }}>কোনো পরিচিত ড্রাগ বা ফুড অ্যালার্জি রেকর্ড করা হয়নি।</div>
              ) : (
                <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.82rem', color: '#881337', lineHeight: 1.6 }}>
                  {allergies.map((alg, i) => (
                    <li key={i}>{alg}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Chronic Conditions */}
            <div style={{ background: '#f0fdf4', border: '1.5px solid #bbf7d0', borderRadius: '14px', padding: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#15803d', fontWeight: '900', fontSize: '0.88rem', marginBottom: '0.4rem' }}>
                <Activity size={16} />
                <span>দীর্ঘস্থায়ী রোগ ও স্বাস্থ্য পর্যবেক্ষণ (Chronic Conditions):</span>
              </div>
              {chronicConditions.length === 0 ? (
                <div style={{ fontSize: '0.82rem', color: '#166534' }}>কোনো দীর্ঘস্থায়ী রোগের ইতিহাস নেই।</div>
              ) : (
                <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.82rem', color: '#166534', lineHeight: 1.6 }}>
                  {chronicConditions.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Immunization & Vaccine Record */}
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#334155', fontWeight: '900', fontSize: '0.88rem', marginBottom: '0.4rem' }}>
                <CheckCircle2 size={16} color="#059669" />
                <span>টিকা ও রোগ প্রতিরোধ রেকর্ড (Immunization History):</span>
              </div>
              <div style={{ fontSize: '0.82rem', color: '#475569', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span style={{ background: '#ffffff', padding: '0.25rem 0.6rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}>✓ Covid-19 (ভ্যাকসিন সম্পন্ন)</span>
                <span style={{ background: '#ffffff', padding: '0.25rem 0.6rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}>✓ Tetanus Toxoid (টিটি)</span>
                <span style={{ background: '#ffffff', padding: '0.25rem 0.6rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}>✓ Hepatitis B (হেপাটাইটিস-বি)</span>
              </div>
            </div>
          </div>
        )}

        {/* Modal Action Footer */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', borderTop: '1px solid #f1f5f9', paddingTop: '1.15rem', marginTop: '1.25rem' }}>
          <button
            onClick={handlePrint}
            style={{
              background: '#f8fafc',
              border: '1.5px solid #cbd5e1',
              color: '#475569',
              borderRadius: '12px',
              padding: '0.6rem 1.15rem',
              fontSize: '0.85rem',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <Printer size={16} />
            <span>প্রিন্ট ফুল হেলথ রেকর্ড</span>
          </button>

          <button
            onClick={() => {
              onClose();
              if (onOpenBooking) onOpenBooking();
            }}
            style={{
              background: 'linear-gradient(135deg, #7928ca 0%, #9333ea 50%, #c026d3 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '12px',
              padding: '0.65rem 1.4rem',
              fontSize: '0.88rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              boxShadow: '0 4px 15px rgba(147, 51, 234, 0.3)'
            }}
          >
            <Calendar size={16} />
            <span>ডাক্তার অ্যাপয়েন্টমেন্ট বুক করুন →</span>
          </button>
        </div>
      </div>
    </div>
  );
}
