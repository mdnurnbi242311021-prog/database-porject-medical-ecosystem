import React, { useState, useRef } from 'react';
import { 
  ShieldCheck, 
  Download, 
  Share2, 
  Printer, 
  Check, 
  Copy, 
  User, 
  Calendar, 
  Droplets, 
  MapPin, 
  Phone,
  RotateCw,
  Sparkles,
  QrCode,
  CreditCard,
  Building2,
  Award,
  Eye,
  Layers,
  HeartHandshake
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import DynamicQRCode from '../../utils/qrCodeGenerator';

export default function DigitalHealthcareIDCard({ onExpandView }) {
  const { patient, currentUser, language, t } = useEcosystem();
  const isEn = language === 'en';

  const [isFlipped, setIsFlipped] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [shared, setShared] = useState(false);
  const [copied, setCopied] = useState(false);

  const cardRef = useRef(null);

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

  const activePatient = (currentUser && (currentUser.role === 'patient' || currentUser.healthcareId)) ? currentUser : (patient || currentUser || {});
  const healthcareId = toSafeString(activePatient?.healthcareId, 'ME-BD-XXXXXXXX');
  const patientName = toSafeString(activePatient?.name, 'নিবন্ধিত নাগরিক');
  const patientNameEn = toSafeString(activePatient?.nameEn, '');
  const avatarUrl = typeof activePatient?.avatar === 'string' && activePatient.avatar ? activePatient.avatar : `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(patientName)}`;
  const bloodGroup = toSafeString(activePatient?.bloodGroup, 'B+');
  const dob = toSafeString(activePatient?.dob, '১৫/০৪/১৯৯২');
  const gender = toSafeString(activePatient?.gender, 'পুরুষ (Male)');
  const phone = toSafeString(activePatient?.phone, '01711000001');
  const emergencyPhone = toSafeString(activePatient?.emergencyContact || activePatient?.emergencyPhone, '01819000002');
  const address = typeof activePatient?.location === 'object' && activePatient?.location !== null
    ? toSafeString(activePatient.location.name || activePatient.location.district || activePatient.location.address, 'ধানমন্ডি, ঢাকা-১২০৯')
    : typeof activePatient?.address === 'object' && activePatient?.address !== null
    ? toSafeString(activePatient.address.name || activePatient.address.district, 'ধানমন্ডি, ঢাকা-১২০৯')
    : toSafeString(activePatient?.address || activePatient?.district, 'বাড়ি #২৪, রোড #৭/এ, ধানমন্ডি, ঢাকা-১২০৯');
  
  const isDonor = !!(activePatient?.isDonor || activePatient?.bloodDonationOptIn);
  const nidNumber = toSafeString(activePatient?.nid || activePatient?.nidNo, '5928104829104');

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => {
      setDownloaded(false);
      window.print();
    }, 400);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Digital Healthcare Smart Card - ${patientName}`,
        text: `Patient: ${patientName} | Healthcare ID: ${healthcareId} | Blood: ${bloodGroup}`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(`National Healthcare ID: ${healthcareId} (${patientName})`);
      setShared(true);
      setTimeout(() => setShared(false), 2200);
    }
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(healthcareId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      className="glass-card smart-id-card-wrapper"
      style={{
        background: '#ffffff',
        borderRadius: '26px',
        padding: '2rem',
        border: '1.5px solid #e2e8f0',
        boxShadow: '0 12px 35px -8px rgba(109, 40, 217, 0.12)',
        marginBottom: '1.75rem'
      }}
    >
      {/* 1. Header Section with Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.85rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.2rem' }}>
            <span style={{ background: '#ecfdf5', color: '#059669', border: '1px solid #a7f3d0', fontSize: '0.74rem', fontWeight: '800', padding: '0.15rem 0.55rem', borderRadius: '999px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <ShieldCheck size={13} />
              <span>DGHS ভেরিফায়েড ডিজিটাল হেলথ কার্ড</span>
            </span>
            <span style={{ fontSize: '0.75rem', color: '#7928ca', fontWeight: '800' }}>
              ● লাইভ স্মার্ট চিপ এনক্রিপ্টেড
            </span>
          </div>
          <h3 style={{ fontSize: '1.45rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
            {isEn ? 'National Smart Healthcare ID Card' : 'জাতীয় ডিজিটাল হেলথকেয়ার স্মার্ট কার্ড (Healthcare ID)'}
          </h3>
        </div>

        {/* Action Buttons: Flip, Print, Download, Copy */}
        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
          
          {/* Flip Card Toggle */}
          <button
            type="button"
            onClick={() => setIsFlipped(!isFlipped)}
            style={{
              background: '#f1f5f9',
              border: '1.5px solid #cbd5e1',
              borderRadius: '10px',
              padding: '0.45rem 0.85rem',
              fontSize: '0.82rem',
              fontWeight: '800',
              color: '#1e293b',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              transition: 'all 0.2s'
            }}
          >
            <RotateCw size={15} color="#7928ca" />
            <span>{isFlipped ? (isEn ? 'View Front Side' : 'সম্মুখভাগ দেখুন') : (isEn ? 'View Back Side' : 'কার্ড উল্টান (পিছনভাগ)')}</span>
          </button>

          {/* Copy ID */}
          <button
            type="button"
            onClick={handleCopy}
            style={{
              background: '#f8fafc',
              border: '1.5px solid #cbd5e1',
              borderRadius: '10px',
              padding: '0.45rem 0.85rem',
              fontSize: '0.82rem',
              fontWeight: '700',
              color: '#334155',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            {copied ? <Check size={14} color="#10b981" /> : <Copy size={14} color="#64748b" />}
            <span>{copied ? 'কপি হয়েছে' : 'ID কপি'}</span>
          </button>

          {/* Print Card (Primary CTA) */}
          <button
            type="button"
            onClick={handlePrint}
            style={{
              background: 'linear-gradient(135deg, #0284c7, #0891b2)',
              border: 'none',
              borderRadius: '10px',
              padding: '0.45rem 1rem',
              fontSize: '0.82rem',
              fontWeight: '800',
              color: '#ffffff',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              boxShadow: '0 3px 10px rgba(2, 132, 199, 0.3)'
            }}
          >
            <Printer size={15} />
            <span>{isEn ? 'Print Healthcare ID' : 'স্মার্ট হেলথকেয়ার আইডি প্রিন্ট 🖨️'}</span>
          </button>

          {/* Download */}
          <button
            type="button"
            onClick={handleDownload}
            style={{
              background: '#f8fafc',
              border: '1.5px solid #cbd5e1',
              borderRadius: '10px',
              padding: '0.45rem 0.85rem',
              fontSize: '0.82rem',
              fontWeight: '700',
              color: '#334155',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            <Download size={14} color="#64748b" />
            <span>{downloaded ? 'প্রিন্ট রেডি' : 'ডাউনলোড'}</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          2. SMART NID CARD CANVAS (SCREEN DISPLAY & HIGH-RESOLUTION PRINT CONTAINER)
          ========================================================================= */}
      <div 
        ref={cardRef} 
        className="smart-nid-print-container"
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          perspective: '1200px',
          padding: '1rem 0'
        }}
      >
        
        {/* ========================================================
            CARD WRAPPER WITH 3D FLIP ANIMATION
            ======================================================== */}
        <div 
          className={`smart-card-flipper ${isFlipped ? 'flipped' : ''}`}
          style={{
            width: '100%',
            maxWidth: '520px',
            minHeight: '320px',
            position: 'relative',
            transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
            transformStyle: 'preserve-3d'
          }}
        >

          {/* --------------------------------------------------------
              CARD FRONT SIDE (সম্মুখভাগ - SMART NID DESIGN)
              -------------------------------------------------------- */}
          <div 
            className="smart-card-front"
            style={{
              width: '100%',
              minHeight: '320px',
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #044e3a 0%, #065f46 40%, #047857 75%, #059669 100%)',
              color: '#ffffff',
              padding: '1.4rem 1.6rem',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 20px 40px -10px rgba(4, 78, 58, 0.45), inset 0 0 0 1.5px rgba(255, 255, 255, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif",
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden'
            }}
          >
            {/* Guilloche & Security Pattern Background Overlay */}
            <div 
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.08) 1px, transparent 1px), radial-gradient(circle at 0% 100%, rgba(254, 240, 138, 0.12) 0%, transparent 50%)',
                backgroundSize: '16px 16px, 100% 100%',
                pointerEvents: 'none'
              }}
            />

            {/* Holographic Watermark Circle */}
            <div 
              style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                width: '160px',
                height: '160px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(250, 204, 21, 0.2) 0%, transparent 70%)',
                pointerEvents: 'none'
              }}
            />

            {/* TOP HEADER: Government Seal & Card Title */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255, 255, 255, 0.25)', paddingBottom: '0.65rem', position: 'relative', zIndex: 2 }}>
              
              {/* Left: Bangladesh Government Health Emblem */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(254, 240, 138, 0.15)', border: '1px solid rgba(254, 240, 138, 0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <ShieldCheck size={20} color="#fef08a" />
                </div>

                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: '900', color: '#fef08a', letterSpacing: '0.02em', lineHeight: 1.15 }}>
                    গণপ্রজাতন্ত্রী বাংলাদেশ সরকার
                  </div>
                  <div style={{ fontSize: '0.62rem', color: '#e2e8f0', letterSpacing: '0.04em', opacity: 0.9 }}>
                    Government of the People's Republic of Bangladesh
                  </div>
                </div>
              </div>

              {/* Right: National Smart Card Badge */}
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.68rem', fontWeight: '900', color: '#fef08a', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  জাতীয় স্বাস্থ্য স্মার্ট কার্ড
                </div>
                <div style={{ fontSize: '0.58rem', color: '#cbd5e1', fontWeight: '700' }}>
                  NATIONAL HEALTH SMART CARD
                </div>
              </div>
            </div>

            {/* MIDDLE BODY: Chip + Photo + Patient Data + QR Code */}
            <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: '1rem', alignItems: 'center', margin: '0.75rem 0', position: 'relative', zIndex: 2 }}>
              
              {/* Column 1: Portrait Photo & Gold Smart Chip */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                
                {/* Photo with Security Border */}
                <div 
                  style={{
                    width: '84px',
                    height: '100px',
                    borderRadius: '10px',
                    border: '2.5px solid #fef08a',
                    overflow: 'hidden',
                    background: '#ffffff',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                    position: 'relative'
                  }}
                >
                  <img 
                    src={avatarUrl} 
                    alt={patientName} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    onError={(e) => {
                      e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(patientName)}`;
                    }}
                  />
                  {/* Holographic Security Overlay Ribbon */}
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(220, 38, 38, 0.85)', color: '#ffffff', fontSize: '0.52rem', fontWeight: '900', textAlign: 'center', padding: '1px 0', letterSpacing: '0.04em' }}>
                    DGHS VERIFIED
                  </div>
                </div>

                {/* Golden Electronic EMV Microchip */}
                <div 
                  style={{
                    width: '36px',
                    height: '28px',
                    borderRadius: '5px',
                    background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #d97706 100%)',
                    border: '1px solid #78350f',
                    boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.6), 0 2px 4px rgba(0,0,0,0.25)',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gridTemplateRows: '1fr 1fr',
                    gap: '2px',
                    padding: '2px'
                  }}
                  title="Electronic Health Data Microchip"
                >
                  <div style={{ border: '0.5px solid #92400e', borderRadius: '2px' }} />
                  <div style={{ border: '0.5px solid #92400e', borderRadius: '2px' }} />
                  <div style={{ border: '0.5px solid #92400e', borderRadius: '2px' }} />
                  <div style={{ border: '0.5px solid #92400e', borderRadius: '2px' }} />
                </div>

              </div>

              {/* Column 2: Personal Details in Bengali & English */}
              <div style={{ fontSize: '0.76rem', lineHeight: 1.45, color: '#f8fafc' }}>
                <div>
                  <span style={{ color: '#a7f3d0', fontSize: '0.65rem', fontWeight: '700' }}>নাম / Name: </span>
                  <strong style={{ fontSize: '0.96rem', color: '#ffffff', display: 'block', lineHeight: 1.2 }}>
                    {patientName}
                  </strong>
                  {patientNameEn && (
                    <span style={{ fontSize: '0.74rem', color: '#fef08a', fontWeight: '600' }}>
                      {patientNameEn}
                    </span>
                  )}
                </div>

                <div style={{ marginTop: '0.3rem' }}>
                  <span style={{ color: '#a7f3d0', fontSize: '0.65rem', fontWeight: '700' }}>জন্ম তারিখ / DOB: </span>
                  <strong>{dob}</strong>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginTop: '0.25rem' }}>
                  <div>
                    <span style={{ color: '#a7f3d0', fontSize: '0.65rem', fontWeight: '700' }}>রক্তের গ্রুপ: </span>
                    <span style={{ background: '#dc2626', color: '#ffffff', padding: '0.1rem 0.45rem', borderRadius: '4px', fontWeight: '900', fontSize: '0.78rem' }}>
                      {bloodGroup}
                    </span>
                  </div>
                  <div>
                    <span style={{ color: '#a7f3d0', fontSize: '0.65rem', fontWeight: '700' }}>লিঙ্গ: </span>
                    <strong>{gender}</strong>
                  </div>
                </div>

                <div style={{ marginTop: '0.35rem' }}>
                  <span style={{ color: '#fef08a', fontSize: '0.62rem', fontWeight: '800', letterSpacing: '0.04em' }}>HEALTHCARE ID NO:</span>
                  <div style={{ fontSize: '1.05rem', fontWeight: '900', color: '#fef08a', fontFamily: 'monospace', letterSpacing: '0.06em' }}>
                    {healthcareId}
                  </div>
                </div>
              </div>

              {/* Column 3: Scannable Dynamic QR Code & Digital Signature */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', height: '100%', gap: '0.5rem' }}>
                <div 
                  style={{
                    background: '#ffffff',
                    padding: '5px',
                    borderRadius: '10px',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.25)',
                    border: '1.5px solid #fef08a'
                  }}
                >
                  <DynamicQRCode value={`https://medicalecosystem.gov.bd/patient?id=${healthcareId}&blood=${bloodGroup}`} size={70} fgColor="#044e3a" bgColor="#ffffff" />
                </div>

                {/* Patient Own Dynamic Digital Signature Stamp */}
                <div style={{ textAlign: 'center', maxWidth: '105px', minHeight: '34px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end' }}>
                  {activePatient?.signature ? (
                    <div 
                      style={{
                        background: 'rgba(255, 255, 255, 0.96)',
                        borderRadius: '6px',
                        padding: '2px 6px',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.25)',
                        border: '1px solid #fef08a',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        maxWidth: '95px',
                        minHeight: '26px',
                        margin: '0 auto 2px auto'
                      }}
                    >
                      <img 
                        src={activePatient.signature} 
                        alt={patientName} 
                        style={{ 
                          maxHeight: '24px', 
                          maxWidth: '85px', 
                          objectFit: 'contain',
                          display: 'block'
                        }} 
                      />
                    </div>
                  ) : (
                    <div style={{ fontFamily: "'Brush Script MT', 'Dancing Script', 'Segoe Script', cursive", fontSize: '1.05rem', color: '#fef08a', lineHeight: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', paddingBottom: '2px' }}>
                      {patientNameEn || patientName}
                    </div>
                  )}
                  <div style={{ width: '65px', height: '1px', background: '#fef08a', margin: '2px auto' }} />
                  <div style={{ fontSize: '0.54rem', color: '#a7f3d0', fontWeight: '700' }}>
                    স্বাক্ষর / Signature
                  </div>
                </div>
              </div>

            </div>

            {/* BOTTOM FOOTER BAR */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255, 255, 255, 0.25)', paddingTop: '0.45rem', fontSize: '0.62rem', color: '#e2e8f0', position: 'relative', zIndex: 2 }}>
              <div>
                <span>DGHS Health Reg: <strong>2026-BD-{String(healthcareId).slice(-6)}</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span style={{ color: '#fef08a', fontWeight: '800' }}>ইস্যু: {new Date().toLocaleDateString('bn-BD')}</span>
                <span>•</span>
                <span>মেয়াদ: আজীবন (Lifetime)</span>
              </div>
            </div>

          </div>


          {/* --------------------------------------------------------
              CARD BACK SIDE (পিছনভাগ - ADDRESS & MEDICAL PASSPORT)
              -------------------------------------------------------- */}
          <div 
            className="smart-card-back"
            style={{
              width: '100%',
              minHeight: '320px',
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #064e3b 0%, #0f766e 50%, #115e59 100%)',
              color: '#ffffff',
              padding: '1.4rem 1.6rem',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              overflow: 'hidden',
              boxShadow: '0 20px 40px -10px rgba(6, 78, 59, 0.45), inset 0 0 0 1.5px rgba(255, 255, 255, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif",
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)'
            }}
          >
            {/* Magnetic Stripe Simulator */}
            <div style={{ position: 'absolute', top: '15px', left: 0, right: 0, height: '36px', background: '#0f172a', borderTop: '1px solid #334155', borderBottom: '1px solid #334155' }} />

            {/* Notice Section below Magnetic Strip */}
            <div style={{ marginTop: '42px', fontSize: '0.68rem', color: '#e2e8f0', lineHeight: 1.35, borderBottom: '1px dashed rgba(255,255,255,0.2)', paddingBottom: '0.5rem' }}>
              <p style={{ margin: 0, fontWeight: '600' }}>
                এই কার্ডটি গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের জাতীয় মেডিকেল ইকোসিস্টেমের সুরক্ষিত ডিজিটাল সম্পত্তি। কার্ডটি হস্তান্তরযোগ্য নয়। কার্ডটি পাওয়া গেলে নিকটস্থ স্বাস্থ্য কমপ্লেক্স বা জাতীয় জরুরি স্বাস্থ্য সেবা ১৬২৬৩ নম্বরে যোগাযোগ করুন।
              </p>
            </div>

            {/* Back Information Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem', fontSize: '0.75rem', margin: '0.4rem 0' }}>
              <div>
                <div style={{ color: '#a7f3d0', fontSize: '0.65rem', fontWeight: '700' }}>স্থায়ী ঠিকানা / Address:</div>
                <strong style={{ color: '#ffffff', fontSize: '0.78rem', display: 'block', lineHeight: 1.25 }}>
                  {address}
                </strong>
              </div>

              <div>
                <div style={{ color: '#a7f3d0', fontSize: '0.65rem', fontWeight: '700' }}>জরুরি যোগাযোগ / Emergency:</div>
                <strong style={{ color: '#fef08a', fontSize: '0.82rem', fontFamily: 'monospace' }}>
                  {emergencyPhone} (পারিবারিক)
                </strong>
              </div>

              <div>
                <div style={{ color: '#a7f3d0', fontSize: '0.65rem', fontWeight: '700' }}>রক্তদাতা স্ট্যাটাস (Blood Donor):</div>
                <span style={{ background: isDonor ? '#dc2626' : '#334155', color: '#ffffff', padding: '0.1rem 0.45rem', borderRadius: '4px', fontWeight: '800', fontSize: '0.7rem' }}>
                  {isDonor ? 'স্বেচ্ছাসেবী রক্তদাতা (Active Donor)' : 'নিবন্ধন করা হয়নি'}
                </span>
              </div>

              <div>
                <div style={{ color: '#a7f3d0', fontSize: '0.65rem', fontWeight: '700' }}>স্মার্ট NID রেফারেন্স নম্বর:</div>
                <strong style={{ color: '#fef08a', fontSize: '0.78rem', fontFamily: 'monospace' }}>
                  {nidNumber}
                </strong>
              </div>
            </div>

            {/* Bottom Barcode & Machine Readable Health Code */}
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.15)' }}>
              {/* Simulated 1D Barcode */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '2px', height: '24px', alignItems: 'stretch', marginBottom: '3px' }}>
                {[3,1,2,4,1,3,2,1,4,2,3,1,2,4,1,3,2,1,4,2,1,3,4,2,1,3,2,4,1,3,2,4,1,2,3,4,1,2].map((w, i) => (
                  <div key={i} style={{ width: `${w}px`, background: '#ffffff' }} />
                ))}
              </div>
              <div style={{ textAlign: 'center', fontSize: '0.64rem', color: '#fef08a', fontFamily: 'monospace', letterSpacing: '0.15em', fontWeight: '700' }}>
                IDBGD{String(healthcareId).replace(/[^0-9]/g, '')}&lt;&lt;9204154M3208198BDG&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;6
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* =========================================================================
          PRINT ONLY STYLES & DUAL-SIDE LAYOUT
          ========================================================================= */}
      <style>{`
        /* Flip card 3D Transform rules */
        .smart-card-flipper.flipped {
          transform: rotateY(180deg);
        }

        /* Standard Screen Styles */
        @media screen {
          .smart-nid-print-container {
            user-select: none;
          }
        }

        /* PRINT STYLES: Renders BOTH Front & Back sides perfectly on physical Paper */
        @media print {
          body * {
            visibility: hidden;
          }
          .smart-id-card-wrapper,
          .smart-id-card-wrapper * {
            visibility: visible;
          }
          .smart-id-card-wrapper {
            position: absolute;
            left: 0;
            top: 0;
            width: 100% !important;
            padding: 0 !important;
            border: none !important;
            box-shadow: none !important;
          }
          .smart-nid-print-container {
            display: block !important;
            perspective: none !important;
          }
          .smart-card-flipper {
            transform: none !important;
            display: flex !important;
            flex-direction: column !important;
            gap: 20px !important;
            max-width: 100% !important;
          }
          .smart-card-front,
          .smart-card-back {
            position: relative !important;
            transform: none !important;
            backface-visibility: visible !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            width: 85.6mm !important;
            height: 53.98mm !important;
            max-width: 85.6mm !important;
            min-height: 53.98mm !important;
            margin: 0 auto 15px auto !important;
            border-radius: 8px !important;
            page-break-inside: avoid !important;
          }
        }
      `}</style>
    </div>
  );
}
