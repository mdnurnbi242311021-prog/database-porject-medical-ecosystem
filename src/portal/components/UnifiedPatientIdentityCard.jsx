import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Camera, 
  Edit3, 
  QrCode, 
  Download, 
  Share2, 
  Printer, 
  Check, 
  Copy, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  User, 
  Heart, 
  AlertCircle, 
  ExternalLink,
  Sparkles,
  Droplets,
  Activity,
  Scale,
  Zap,
  CreditCard
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import DynamicQRCode from '../../utils/qrCodeGenerator';
import ProfilePhotoUploadModal from './modals/ProfilePhotoUploadModal';
import EditPatientProfileModal from './modals/EditPatientProfileModal';

export default function UnifiedPatientIdentityCard({ onOpenFullID, onOpenTrends }) {
  const { patient, currentUser, vitals = [], language } = useEcosystem();
  const isEn = language === 'en';

  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [shared, setShared] = useState(false);

  function toSafeString(val, fallback = '') {
    if (val === null || val === undefined) return fallback;
    if (typeof val === 'string') return val;
    if (typeof val === 'number' || typeof val === 'boolean') return String(val);
    if (typeof val === 'object') {
      if (Array.isArray(val)) {
        return val.map(item => toSafeString(item)).filter(Boolean).join(', ') || fallback;
      }
      const candidate = val.name || val.district || val.address || val.title || val.value || val.label || val.id || '';
      if (candidate) return toSafeString(candidate, fallback);
      try {
        const vals = Object.values(val).filter(v => typeof v === 'string' || typeof v === 'number');
        if (vals.length > 0) return vals.join(', ');
      } catch {}
      return fallback;
    }
    return String(val);
  }

  // Derive active authenticated patient entity
  const activePatient = (currentUser && (currentUser.role === 'patient' || currentUser.healthcareId)) ? currentUser : (patient || currentUser || {});

  const healthcareId = toSafeString(activePatient?.healthcareId, 'ME-BD-XXXXXXXX');
  const patientName = toSafeString(activePatient?.name, 'নিবন্ধিত নাগরিক');
  const patientNameEn = toSafeString(activePatient?.nameEn, '');
  const avatarUrl = typeof activePatient?.avatar === 'string' && activePatient.avatar ? activePatient.avatar : `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(patientName)}`;

  // Height, Weight, BMI & Blood Pressure
  const height = toSafeString(activePatient?.heightCm || activePatient?.height, '175');
  const weight = toSafeString(activePatient?.weightKg || activePatient?.weight, '70');
  
  const bpVital = (vitals || []).find(v => v.type && v.type.toLowerCase().includes('blood pressure'));
  const bpValue = bpVital ? toSafeString(bpVital.value, '120/80 mmHg') : '120/80 mmHg';

  const bmiData = (() => {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    if (!h || !w || h <= 0 || w <= 0) return { value: '22.9', category: isEn ? 'Normal' : 'স্বাভাবিক' };
    const hM = h / 100;
    const val = (w / (hM * hM)).toFixed(1);
    let category = isEn ? 'Normal' : 'স্বাভাবিক';
    if (val < 18.5) category = isEn ? 'Underweight' : 'কম ওজন';
    else if (val >= 25 && val <= 29.9) category = isEn ? 'Overweight' : 'অতিরিক্ত ওজন';
    else if (val >= 30) category = isEn ? 'Obese' : 'স্থূলতা';
    return { value: val, category };
  })();

  // Copy Healthcare ID
  const handleCopyId = () => {
    navigator.clipboard?.writeText(healthcareId);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Download ID Simulation
  const handleDownloadId = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2200);
  };

  // Share ID Simulation
  const handleShareId = () => {
    if (navigator.share) {
      navigator.share({
        title: `Digital Healthcare ID - ${patientName}`,
        text: `Patient: ${patientName} | Healthcare ID: ${healthcareId}`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(`Healthcare ID: ${healthcareId} (${patientName})`);
      setShared(true);
      setTimeout(() => setShared(false), 2200);
    }
  };

  // Print ID
  const handlePrintId = () => {
    window.print();
  };

  return (
    <>
      <div 
        className="glass-card unified-identity-card"
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.96) 0%, rgba(240, 253, 244, 0.94) 45%, rgba(254, 242, 242, 0.92) 100%)',
          borderRadius: '26px',
          padding: '1.75rem 2rem',
          border: '2.5px solid #005a3e',
          boxShadow: '0 16px 45px -8px rgba(0, 75, 50, 0.28), 0 0 0 1px #064e3b',
          marginBottom: '1.75rem',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* ========================================================
            FULL-CARD BANGLADESH FLAG WATERMARK (গোটা কার্ড জুড়ে বাংলাদেশ পতাকা জলছাপ)
            ======================================================== */}
        <div 
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            opacity: 0.17,
            zIndex: 0,
            overflow: 'hidden'
          }}
        >
          <svg 
            viewBox="0 0 100 60" 
            preserveAspectRatio="none"
            width="100%" 
            height="100%" 
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Emerald Green Bottle Field */}
            <rect width="100" height="60" fill="#006a4e" />
            {/* Crimson Red Sun Watermark */}
            <circle cx="45" cy="30" r="22" fill="#f42a41" />
          </svg>
        </div>

        {/* Subtle decorative glow */}
        <div 
          style={{
            position: 'absolute',
            top: '-40px',
            right: '10%',
            width: '260px',
            height: '260px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(244, 42, 65, 0.14) 0%, rgba(0, 106, 78, 0.08) 50%, transparent 70%)',
            pointerEvents: 'none'
          }}
        />

        <div 
          style={{
            position: 'absolute',
            bottom: '-40px',
            left: '5%',
            width: '260px',
            height: '260px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 106, 78, 0.14) 0%, transparent 70%)',
            pointerEvents: 'none'
          }}
        />

        {/* ========================================================
            DESKTOP VIEW (> 768px): FULL 3-COLUMN LAYOUT
            ======================================================== */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'auto 1fr auto',
            gap: '2rem',
            alignItems: 'center'
          }}
          className="identity-grid-layout desktop-identity-view"
        >
          {/* LEFT COLUMN: PROFILE PHOTO & CAMERA TRIGGER */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.6rem' }} className="identity-photo-col">
            <div style={{ position: 'relative' }}>
              <div 
                style={{
                  width: '115px',
                  height: '115px',
                  borderRadius: '50%',
                  padding: '4px',
                  background: 'linear-gradient(135deg, #7928ca 0%, #ec4899 100%)',
                  boxShadow: '0 8px 25px rgba(121, 40, 202, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <img 
                  src={avatarUrl}
                  alt={patientName}
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    background: '#ffffff'
                  }}
                  onError={(e) => {
                    e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(patientName)}`;
                  }}
                />
              </div>

              {/* Change Photo Trigger Button */}
              <button
                type="button"
                onClick={() => setIsPhotoModalOpen(true)}
                title="ছবি পরিবর্তন করুন (Change Photo)"
                style={{
                  position: 'absolute',
                  bottom: '2px',
                  right: '2px',
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: '#7928ca',
                  color: '#ffffff',
                  border: '2.5px solid #ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                  transition: 'transform 0.15s'
                }}
              >
                <Camera size={16} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsPhotoModalOpen(true)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#7928ca',
                fontSize: '0.74rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '3px'
              }}
            >
              <span>ছবি পরিবর্তন</span>
            </button>
          </div>

          {/* CENTER COLUMN: PATIENT IDENTITY & BASIC INFORMATION */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', minWidth: 0 }}>
            
            {/* Top Identity Row: Name + Healthcare ID + Verified Pill */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.25rem' }}>
                <span 
                  style={{
                    background: '#dcfce7',
                    color: '#15803d',
                    padding: '0.2rem 0.65rem',
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    fontWeight: '800',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <ShieldCheck size={13} />
                  <span>ভেরিফায়েড স্বাস্থ্য আইডি (Verified ID)</span>
                </span>

                <div 
                  onClick={handleCopyId}
                  title="কপি করতে ক্লিক করুন"
                  style={{
                    background: 'rgba(121, 40, 202, 0.08)',
                    color: '#7928ca',
                    padding: '0.2rem 0.65rem',
                    borderRadius: '8px',
                    fontSize: '0.78rem',
                    fontWeight: '800',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}
                >
                  <span>ID: {healthcareId}</span>
                  {isCopied ? <Check size={12} color="#16a34a" /> : <Copy size={12} />}
                </div>
              </div>

              {/* Full Name */}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.6rem', flexWrap: 'wrap' }}>
                <h2 style={{ fontSize: '1.65rem', fontWeight: '900', color: '#1e1b4b', margin: 0, lineHeight: 1.2 }}>
                  {patientName}
                </h2>
                {patientNameEn && (
                  <span style={{ fontSize: '0.95rem', color: '#64748b', fontWeight: '600' }}>
                    ({patientNameEn})
                  </span>
                )}
              </div>
            </div>

            {/* Basic Information Grid */}
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '0.6rem 1.2rem',
                fontSize: '0.8rem',
                color: '#475569',
                marginTop: '0.25rem'
              }}
            >
              {/* DOB / Age */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Calendar size={14} color="#7928ca" />
                <span>
                  <strong>জন্ম:</strong> {toSafeString(activePatient?.dob, 'যোগ করা হয়নি')} 
                  {activePatient?.age ? ` (${toSafeString(activePatient.age)} বছর)` : ''}
                </span>
              </div>

              {/* Gender */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <User size={14} color="#7928ca" />
                <span><strong>লিঙ্গ:</strong> {toSafeString(activePatient?.gender, 'যোগ করা হয়নি')}</span>
              </div>

              {/* Blood Group */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Droplets size={14} color="#dc2626" />
                <span>
                  <strong>রক্তের গ্রুপ:</strong>{' '}
                  <span style={{ color: activePatient?.bloodGroup ? '#dc2626' : '#64748b', fontWeight: '800', background: activePatient?.bloodGroup ? '#fee2e2' : '#f1f5f9', padding: '0.1rem 0.45rem', borderRadius: '6px' }}>
                    {toSafeString(activePatient?.bloodGroup, 'যোগ করা হয়নি')}
                  </span>
                </span>
              </div>

              {/* Phone */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Phone size={14} color="#7928ca" />
                <span><strong>মোবাইল:</strong> {toSafeString(activePatient?.phone, 'যোগ করা হয়নি')}</span>
              </div>

              {/* Email */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Mail size={14} color="#7928ca" />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  <strong>ইমেইল:</strong> {toSafeString(activePatient?.email, 'যোগ করা হয়নি')}
                </span>
              </div>

              {/* Location / Address */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <MapPin size={14} color="#ef4444" />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  <strong>ঠিকানা:</strong>{' '}
                  {typeof activePatient?.location === 'object' && activePatient?.location !== null
                    ? toSafeString(activePatient.location.name || activePatient.location.district || activePatient.location.address, 'ঠিকানা নির্ধারিত হয়নি')
                    : typeof activePatient?.address === 'object' && activePatient?.address !== null
                    ? toSafeString(activePatient.address.name || activePatient.address.district, 'ঠিকানা নির্ধারিত হয়নি')
                    : toSafeString(activePatient?.address || activePatient?.district, 'ঠিকানা নির্ধারিত হয়নি')}
                </span>
              </div>
            </div>

            {/* Physical Profile Metrics Row (উচ্চতা, ওজন, BMI) */}
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                gap: '0.55rem',
                margin: '0.25rem 0'
              }}
            >
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '0.45rem 0.65rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Activity size={16} color="#16a34a" />
                <div>
                  <div style={{ fontSize: '0.65rem', color: '#166534', fontWeight: '700' }}>{isEn ? 'Height' : 'উচ্চতা'}</div>
                  <div style={{ fontSize: '0.92rem', fontWeight: '900', color: '#15803d' }}>{height} cm</div>
                </div>
              </div>

              <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '12px', padding: '0.45rem 0.65rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Scale size={16} color="#2563eb" />
                <div>
                  <div style={{ fontSize: '0.65rem', color: '#1e40af', fontWeight: '700' }}>{isEn ? 'Weight' : 'ওজন'}</div>
                  <div style={{ fontSize: '0.92rem', fontWeight: '900', color: '#1d4ed8' }}>{weight} kg</div>
                </div>
              </div>

              <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '12px', padding: '0.45rem 0.65rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Zap size={16} color="#d97706" />
                <div>
                  <div style={{ fontSize: '0.65rem', color: '#92400e', fontWeight: '700' }}>BMI</div>
                  <div style={{ fontSize: '0.92rem', fontWeight: '900', color: '#b45309' }}>{bmiData.value} <span style={{ fontSize: '0.68rem', fontWeight: '700' }}>({bmiData.category})</span></div>
                </div>
              </div>
            </div>

            {/* Profile Action Buttons */}
            <div style={{ marginTop: '0.4rem', display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(true)}
                style={{
                  background: '#ffffff',
                  border: '1.5px solid #7928ca',
                  color: '#7928ca',
                  padding: '0.45rem 1rem',
                  borderRadius: '12px',
                  fontSize: '0.8rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  boxShadow: '0 2px 8px rgba(121, 40, 202, 0.08)'
                }}
              >
                <Edit3 size={14} />
                <span>{isEn ? 'Edit Profile' : 'প্রোফাইল সম্পাদনা'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenFullID}
                style={{
                  background: 'linear-gradient(135deg, #047857 0%, #059669 100%)',
                  border: 'none',
                  color: '#ffffff',
                  padding: '0.45rem 1rem',
                  borderRadius: '12px',
                  fontSize: '0.8rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  boxShadow: '0 3px 10px rgba(5, 150, 105, 0.25)'
                }}
              >
                <CreditCard size={14} />
                <span>HEALTHCARE ID 🖨️</span>
              </button>
            </div>

          </div>

          {/* RIGHT COLUMN: DYNAMIC DIGITAL QR CODE & ACTIONS */}
          <div 
            style={{
              background: '#ffffff',
              border: '1.5px solid #e2e8f0',
              borderRadius: '20px',
              padding: '1.25rem 1.15rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              boxShadow: '0 8px 25px rgba(0,0,0,0.04)',
              minWidth: '190px'
            }}
            className="identity-qr-col"
          >
            <div 
              style={{
                padding: '6px',
                background: '#ffffff',
                border: '1px solid #f1f5f9',
                borderRadius: '14px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
              }}
            >
              <DynamicQRCode value={healthcareId} size={110} fgColor="#1e1b4b" bgColor="#ffffff" />
            </div>

            <div style={{ textAlign: 'center', marginTop: '0.5rem' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: '900', color: '#1e1b4b', letterSpacing: '0.03em' }}>
                {healthcareId}
              </div>
              <div style={{ fontSize: '0.66rem', color: '#64748b', marginTop: '0.1rem' }}>
                স্ক্যান করে রোগী শনাক্ত করুন
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.35rem', marginTop: '0.75rem', width: '100%', justifyContent: 'center' }}>
              <button
                type="button"
                onClick={handleDownloadId}
                title="ডাউনলোড আইডি কার্ড"
                style={{
                  flex: 1,
                  padding: '0.35rem',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#f8fafc',
                  color: '#334155',
                  fontSize: '0.72rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '3px'
                }}
              >
                {downloaded ? <Check size={12} color="#16a34a" /> : <Download size={12} />}
                <span>{downloaded ? 'সংরক্ষিত' : 'Save'}</span>
              </button>

              <button
                type="button"
                onClick={handleShareId}
                title="শেয়ার করুন"
                style={{
                  flex: 1,
                  padding: '0.35rem',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#f8fafc',
                  color: '#334155',
                  fontSize: '0.72rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '3px'
                }}
              >
                {shared ? <Check size={12} color="#16a34a" /> : <Share2 size={12} />}
                <span>{shared ? 'কপি' : 'Share'}</span>
              </button>

              <button
                type="button"
                onClick={handlePrintId}
                title="প্রিন্ট করুন"
                style={{
                  padding: '0.35rem 0.5rem',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#f8fafc',
                  color: '#334155',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Printer size={13} />
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================
            MOBILE VIEW (< 768px): SLEEK COMPACT CARD (PHOTO + QR SIDE BY SIDE)
            ======================================================== */}
        <div className="mobile-identity-view" style={{ display: 'none', flexDirection: 'column', gap: '0.75rem' }}>
          
          {/* Top Row: Photo & QR Code Side-by-Side (পাশাপাশি) with Key Details & BD Flag Watermark */}
          <div 
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.65rem',
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.96) 0%, rgba(240, 253, 244, 0.94) 50%, rgba(254, 242, 242, 0.92) 100%)',
              padding: '0.75rem 0.85rem',
              borderRadius: '16px',
              border: '2px solid #005a3e',
              boxShadow: '0 6px 20px rgba(0, 75, 50, 0.22)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Full Capsule Bangladesh Flag Watermark (জলছাপ) */}
            <div 
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                opacity: 0.17,
                zIndex: 0,
                overflow: 'hidden'
              }}
            >
              <svg viewBox="0 0 100 60" preserveAspectRatio="none" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <rect width="100" height="60" fill="#006a4e" />
                <circle cx="45" cy="30" r="22" fill="#f42a41" />
              </svg>
            </div>

            {/* 1. Left: Profile Photo */}
            <div style={{ position: 'relative', flexShrink: 0, zIndex: 1 }}>
              <div 
                style={{
                  width: '62px',
                  height: '62px',
                  borderRadius: '50%',
                  padding: '2.5px',
                  background: 'linear-gradient(135deg, #006a4e 0%, #f42a41 100%)',
                  boxShadow: '0 4px 12px rgba(0, 106, 78, 0.25)'
                }}
              >
                <img 
                  src={avatarUrl}
                  alt={patientName}
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    background: '#ffffff'
                  }}
                  onError={(e) => {
                    e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(patientName)}`;
                  }}
                />
              </div>
              <button
                type="button"
                onClick={() => setIsPhotoModalOpen(true)}
                style={{
                  position: 'absolute',
                  bottom: '-2px',
                  right: '-2px',
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: '#7928ca',
                  color: '#ffffff',
                  border: '2px solid #ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <Camera size={12} />
              </button>
            </div>

            {/* 2. Center: Patient Name & Healthcare ID */}
            <div style={{ flex: 1, minWidth: 0, zIndex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.15rem' }}>
                <span style={{ background: '#dcfce7', color: '#15803d', fontSize: '0.6rem', fontWeight: '800', padding: '0.1rem 0.35rem', borderRadius: '999px', display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
                  <ShieldCheck size={10} /> Verified
                </span>
                {activePatient?.bloodGroup && (
                  <span style={{ background: '#fee2e2', color: '#dc2626', fontSize: '0.62rem', fontWeight: '900', padding: '0.1rem 0.35rem', borderRadius: '6px' }}>
                    {activePatient.bloodGroup}
                  </span>
                )}
              </div>
              <h3 style={{ fontSize: '0.98rem', fontWeight: '900', color: '#1e1b4b', margin: '0 0 0.15rem 0', lineHeight: 1.15, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {patientName}
              </h3>
              <div 
                onClick={handleCopyId}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '3px',
                  background: 'rgba(121, 40, 202, 0.08)',
                  color: '#7928ca',
                  padding: '0.15rem 0.4rem',
                  borderRadius: '6px',
                  fontSize: '0.68rem',
                  fontWeight: '800',
                  fontFamily: 'monospace',
                  cursor: 'pointer'
                }}
              >
                <span>{healthcareId}</span>
                {isCopied ? <Check size={10} color="#16a34a" /> : <Copy size={10} />}
              </div>
            </div>

            {/* 3. Right: QR Code Box Side-by-Side (পাশাপাশি) */}
            <div 
              style={{
                flexShrink: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.2rem',
                background: '#faf5ff',
                padding: '0.3rem 0.4rem',
                borderRadius: '12px',
                border: '1px solid #e9d5ff',
                zIndex: 1
              }}
            >
              <DynamicQRCode value={healthcareId} size={56} fgColor="#1e1b4b" bgColor="transparent" />
              <div style={{ display: 'flex', gap: '0.3rem' }}>
                <button
                  type="button"
                  onClick={handleDownloadId}
                  title="ডাউনলোড"
                  style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '4px', padding: '0.15rem 0.3rem', fontSize: '0.58rem', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                >
                  <Download size={10} color="#64748b" />
                </button>
                <button
                  type="button"
                  onClick={handleShareId}
                  title="শেয়ার"
                  style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '4px', padding: '0.15rem 0.3rem', fontSize: '0.58rem', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                >
                  <Share2 size={10} color="#64748b" />
                </button>
              </div>
            </div>

          </div>

          {/* Details Row: Phone, Age, Gender & Location */}
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '0.35rem 0.5rem',
              fontSize: '0.72rem',
              color: '#475569',
              background: 'rgba(255, 255, 255, 0.7)',
              padding: '0.5rem 0.65rem',
              borderRadius: '12px',
              border: '1px solid #f1f5f9'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              <Phone size={12} color="#7928ca" />
              <span>{toSafeString(activePatient?.phone, 'ফোন নেই')}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              <User size={12} color="#7928ca" />
              <span>{toSafeString(activePatient?.gender, 'সাধারণ')}{activePatient?.age ? ` • ${toSafeString(activePatient.age)} বছর` : ''}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', gridColumn: 'span 2', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              <MapPin size={12} color="#ef4444" />
              <span>{toSafeString(activePatient?.district || activePatient?.address, 'ঠিকানা নির্ধারিত হয়নি')}</span>
            </div>
          </div>

          {/* Vitals Row: 3 Compact Micro-Tiles (উচ্চতা, ওজন, BMI) */}
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '0.35rem'
            }}
          >
            <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '0.35rem 0.4rem', textAlign: 'center' }}>
              <div style={{ fontSize: '0.58rem', color: '#166534', fontWeight: '700' }}>উচ্চতা</div>
              <div style={{ fontSize: '0.8rem', fontWeight: '900', color: '#15803d' }}>{height} cm</div>
            </div>
            <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '0.35rem 0.4rem', textAlign: 'center' }}>
              <div style={{ fontSize: '0.58rem', color: '#1e40af', fontWeight: '700' }}>ওজন</div>
              <div style={{ fontSize: '0.8rem', fontWeight: '900', color: '#1d4ed8' }}>{weight} kg</div>
            </div>
            <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '10px', padding: '0.35rem 0.4rem', textAlign: 'center' }}>
              <div style={{ fontSize: '0.58rem', color: '#92400e', fontWeight: '700' }}>BMI</div>
              <div style={{ fontSize: '0.8rem', fontWeight: '900', color: '#b45309' }}>{bmiData.value}</div>
            </div>
          </div>

          {/* Action Buttons Row: Edit Profile + Healthcare ID Card */}
          <div style={{ display: 'flex', gap: '0.45rem', marginTop: '0.15rem' }}>
            <button
              type="button"
              onClick={() => setIsEditModalOpen(true)}
              style={{
                flex: 1,
                background: '#ffffff',
                border: '1.5px solid #7928ca',
                color: '#7928ca',
                padding: '0.45rem 0.6rem',
                borderRadius: '10px',
                fontSize: '0.75rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.3rem'
              }}
            >
              <Edit3 size={13} />
              <span>প্রোফাইল এডিট</span>
            </button>

            <button
              type="button"
              onClick={onOpenFullID}
              style={{
                flex: 1.4,
                background: 'linear-gradient(135deg, #047857 0%, #059669 100%)',
                border: 'none',
                color: '#ffffff',
                padding: '0.45rem 0.6rem',
                borderRadius: '10px',
                fontSize: '0.75rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.3rem',
                boxShadow: '0 3px 10px rgba(5, 150, 105, 0.2)'
              }}
            >
              <CreditCard size={13} />
              <span>HEALTHCARE ID 🖨️</span>
            </button>
          </div>

        </div>
      </div>

      {/* Modals */}
      <ProfilePhotoUploadModal 
        isOpen={isPhotoModalOpen} 
        onClose={() => setIsPhotoModalOpen(false)} 
      />

      <EditPatientProfileModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
      />

      {/* Responsive Stacking CSS */}
      <style>{`
        @media (max-width: 900px) {
          .identity-grid-layout {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .identity-photo-col {
            margin: 0 auto;
          }
          .identity-qr-col {
            width: 100%;
            max-width: 280px;
            margin: 0 auto;
          }
        }
      `}</style>
    </>
  );
}
