import React from 'react';
import { 
  ArrowRight, 
  ShieldCheck, 
  QrCode, 
  Sparkles, 
  Heart, 
  Stethoscope,
  Users,
  UserCheck,
  Building2,
  FlaskConical,
  Droplet,
  FileCheck2
} from 'lucide-react';
import { useEcosystem } from '../context/EcosystemContext';

export default function FinalCTASection({ onOpenHealthcareID }) {
  const { 
    registeredUsers = [], 
    hospitalBeds = [], 
    testRequests = [], 
    prescriptions = [], 
    uploadedDocuments = [],
    t,
    language
  } = useEcosystem();

  const activeLang = language || 'bn';

  const realPatientCount = (registeredUsers || []).filter(u => u.role === 'patient').length;
  const realDoctorCount = (registeredUsers || []).filter(u => u.role === 'doctor').length;
  const realHospitalCount = (registeredUsers || []).filter(u => u.role === 'hospital').length;
  const realDiagnosticCount = (registeredUsers || []).filter(u => u.role === 'diagnostic').length;
  const realPharmacyCount = (registeredUsers || []).filter(u => u.role === 'pharmacy').length;
  const realDonorCount = (registeredUsers || []).filter(u => u.role === 'blood').length;
  const realRecordsCount = (prescriptions?.length || 0) + (testRequests?.length || 0) + (uploadedDocuments?.length || 0);

  const stats = [
    {
      value: `${realPatientCount}`,
      label: t('নিবন্ধিত রোগী', 'Registered Patients'),
      subtext: 'Verified Citizens',
      icon: Users,
      color: '#7928ca',
      bg: '#f3e8ff'
    },
    {
      value: `${realDoctorCount}`,
      label: t('নিবন্ধিত ডাক্তার', 'Registered Doctors'),
      subtext: 'BMDC Verified',
      icon: UserCheck,
      color: '#ec4899',
      bg: '#fce7f3'
    },
    {
      value: `${realHospitalCount}`,
      label: t('সংযুক্ত হাসপাতাল', 'Connected Hospitals'),
      subtext: 'Govt & Private HIS',
      icon: Building2,
      color: '#10b981',
      bg: '#d1fae5'
    },
    {
      value: `${realDiagnosticCount}`,
      label: t('ডায়াগনস্টিক ল্যাব', 'Diagnostic Labs'),
      subtext: 'Cloud Integrated',
      icon: FlaskConical,
      color: '#06b6d4',
      bg: '#cffafe'
    },
    {
      value: `${realDonorCount}`,
      label: t('নিবন্ধিত রক্তদাতা', 'Blood Donors'),
      subtext: '64 Districts Ready',
      icon: Droplet,
      color: '#ef4444',
      bg: '#fee2e2'
    },
    {
      value: `${realRecordsCount}`,
      label: t('মোট স্বাস্থ্য রেকর্ড', 'Clinical Records'),
      subtext: 'Encrypted & Synced',
      icon: FileCheck2,
      color: '#6366f1',
      bg: '#e0e7ff'
    }
  ];

  return (
    <section className="section-wrapper" style={{ paddingTop: '2.5rem', paddingBottom: '3.5rem' }}>
      <div className="app-container" style={{ maxWidth: '1380px', margin: '0 auto', padding: '0 1.25rem' }}>
        
        {/* =========================================================================
            PART 1: UNIFIED LIVE DATABASE STATISTICS
            ========================================================================= */}
        <div 
          style={{
            background: 'linear-gradient(180deg, #ffffff 0%, #faf8ff 100%)',
            borderRadius: '32px',
            padding: '3rem 2.5rem 2.5rem 2.5rem',
            border: '1.5px solid rgba(226, 232, 240, 0.9)',
            boxShadow: '0 15px 40px -10px rgba(121, 40, 202, 0.08)',
            marginBottom: '2.5rem'
          }}
        >
          {/* Header */}
          <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 2.25rem auto' }}>
            <div 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.35rem 0.95rem',
                borderRadius: '999px',
                background: '#ecfdf5',
                border: '1px solid #a7f3d0',
                fontSize: '0.78rem',
                fontWeight: '800',
                color: '#059669',
                marginBottom: '0.75rem'
              }}
            >
              <ShieldCheck size={14} />
              <span>{t('লাইভ ডাটাবেজ মেট্রিক্স (LIVE DATABASE STATISTICS)', 'LIVE DATABASE STATISTICS & METRICS')}</span>
            </div>

            <h2 style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)', fontWeight: '900', color: '#0f172a', margin: '0 0 0.5rem 0' }}>
              {activeLang === 'bn' ? (
                <>ইকোসিস্টেমের <span className="gradient-text-hero">প্রকৃত লাইভ পরিসংখ্যান</span></>
              ) : (
                <>Ecosystem <span className="gradient-text-hero">Live Real-time Statistics</span></>
              )}
            </h2>

            <p style={{ fontSize: '0.96rem', color: '#64748b', margin: 0, lineHeight: 1.6 }}>
              {t(
                'আমাদের নেটওয়ার্কে নিবন্ধিত প্রকৃত রোগী, ডাক্তার, হাসপাতাল ও রক্তদাতার লাইভ হিসাব।',
                'Live authenticated count of registered patients, doctors, hospitals, labs and blood donors in our network.'
              )}
            </p>
          </div>

          {/* 6 Real Database Stats Grid */}
          <div 
            className="stats-grid-container"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
              gap: '1.25rem'
            }}
          >
            {stats.map((s, idx) => {
              const IconC = s.icon;
              return (
                <div 
                  key={idx}
                  className="stat-card-box"
                  style={{
                    background: '#ffffff',
                    borderRadius: '20px',
                    padding: '1.5rem 1rem',
                    textAlign: 'center',
                    border: '1.5px solid #e2e8f0',
                    transition: 'all 0.25s ease',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.35rem',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = `0 12px 25px -5px ${s.color}25`;
                    e.currentTarget.style.borderColor = s.color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.02)';
                    e.currentTarget.style.borderColor = '#e2e8f0';
                  }}
                >
                  <div 
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '14px',
                      background: s.bg,
                      color: s.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '0.35rem'
                    }}
                  >
                    <IconC size={24} />
                  </div>

                  <div className="stat-card-value" style={{ fontSize: '1.85rem', fontWeight: '900', color: '#0f172a', lineHeight: 1 }}>
                    {s.value}
                  </div>

                  <div className="stat-card-label" style={{ fontSize: '0.86rem', fontWeight: '800', color: '#1e1b4b', marginTop: '0.2rem' }}>
                    {s.label}
                  </div>

                  <div className="stat-card-subtext" style={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: '600' }}>
                    {s.subtext}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* =========================================================================
            PART 2: COMPACT FINAL BRANDING & ID BANNER (IN SAME PAGE)
            ========================================================================= */}
        <div 
          style={{
            maxWidth: '960px',
            margin: '0 auto',
            background: 'linear-gradient(135deg, #7928ca 0%, #9333ea 40%, #ec4899 100%)',
            borderRadius: '28px',
            padding: '2.5rem 3rem',
            color: '#ffffff',
            boxShadow: '0 20px 50px -15px rgba(121, 40, 202, 0.35)',
            position: 'relative',
            overflow: 'hidden',
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.9fr',
            gap: '2.5rem',
            alignItems: 'center'
          }}
          className="cta-banner-grid final-cta-banner-box"
        >
          {/* Ambient Background Aura */}
          <div 
            style={{
              position: 'absolute',
              top: '-30%',
              right: '-10%',
              width: '400px',
              height: '400px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)',
              pointerEvents: 'none'
            }}
          />

          {/* Left Content */}
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.35rem 0.95rem',
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(10px)',
                borderRadius: '999px',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                fontSize: '0.78rem',
                fontWeight: '800',
                marginBottom: '1rem'
              }}
            >
              <Sparkles size={14} color="#ffffff" />
              <span>JOIN THE FUTURE OF HEALTHCARE</span>
            </div>

            <h2 
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.85rem, 3vw, 2.4rem)',
                fontWeight: '900',
                lineHeight: 1.22,
                marginBottom: '0.75rem',
                color: '#ffffff'
              }}
            >
              {activeLang === 'bn' ? (
                <>আপনার ডিজিটাল স্বাস্থ্যসেবার যাত্রা<br /><span style={{ color: '#fed7aa' }}>আজই শুরু করুন</span></>
              ) : (
                <>Start Your Digital Healthcare<br /><span style={{ color: '#fed7aa' }}>Journey Today</span></>
              )}
            </h2>

            <p style={{ fontSize: '1rem', color: '#f3e8ff', margin: 0, fontWeight: '600', lineHeight: 1.5 }}>
              {t('একটি Healthcare ID, অসংখ্য সম্ভাবনা।', 'One Healthcare ID, endless possibilities.')}
            </p>
          </div>

          {/* Right Visual: 3D Holographic ID Card */}
          <div 
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {/* Floating Decorative Medical Badge */}
            <div 
              style={{
                position: 'absolute',
                top: '-15px',
                left: '5%',
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: '#06b6d4',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 20px rgba(6, 182, 212, 0.4)',
                transform: 'rotate(-10deg)',
                zIndex: 3
              }}
            >
              <Stethoscope size={20} />
            </div>

            {/* 3D Smart Holographic ID Card */}
            <div 
              style={{
                width: '100%',
                maxWidth: '310px',
                background: 'rgba(255, 255, 255, 0.96)',
                backdropFilter: 'blur(20px)',
                borderRadius: '22px',
                padding: '1.4rem',
                color: '#1e1b4b',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.3)',
                border: '2px solid rgba(255, 255, 255, 0.9)',
                transform: 'rotate(2deg)',
                position: 'relative',
                zIndex: 2
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <ShieldCheck size={18} color="#7928ca" />
                  <span style={{ fontSize: '0.78rem', fontWeight: '900', color: '#1e1b4b', letterSpacing: '0.05em' }}>
                    HEALTHCARE ID
                  </span>
                </div>
                <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }} />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1rem' }}>
                <div 
                  style={{
                    width: '54px',
                    height: '54px',
                    background: '#f1f5f9',
                    borderRadius: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid #cbd5e1'
                  }}
                >
                  <QrCode size={32} color="#1e1b4b" />
                </div>
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: '900', color: '#1e1b4b', margin: '0 0 0.15rem 0' }}>
                    ডিজিটাল হেলথ কার্ড
                  </h4>
                  <div style={{ fontSize: '0.74rem', color: '#7928ca', fontWeight: '800', fontFamily: 'monospace' }}>
                    ME-BD-IDENTIFIER
                  </div>
                  <div style={{ fontSize: '0.64rem', color: '#64748b', marginTop: '0.1rem' }}>
                    সেন্ট্রাল ইকোসিস্টেম ভেরিফায়েড
                  </div>
                </div>
              </div>

              <div 
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '0.65rem',
                  borderTop: '1px solid #f1f5f9',
                  fontSize: '0.72rem'
                }}
              >
                <div>
                  <span style={{ color: '#64748b' }}>রক্তের গ্রুপ: </span>
                  <strong style={{ color: '#dc2626' }}>O+ (Positive)</strong>
                </div>
                <span style={{ color: '#16a34a', fontWeight: '800' }}>
                  সক্রিয় ও এনক্রিপ্টেড ✓
                </span>
              </div>
            </div>

            {/* Floating Heart Indicator */}
            <div 
              style={{
                position: 'absolute',
                bottom: '-10px',
                right: '5%',
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: '#ec4899',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 6px 16px rgba(236, 72, 153, 0.4)',
                transform: 'rotate(12deg)',
                zIndex: 3
              }}
            >
              <Heart size={18} fill="#ffffff" />
            </div>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .cta-banner-grid {
            grid-template-columns: 1fr !important;
            padding: 2.25rem 1.5rem !important;
            gap: 2rem !important;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
}
