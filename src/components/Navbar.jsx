import React, { useState, useEffect } from 'react';
import { 
  Stethoscope,
  Activity, 
  Search, 
  Calendar, 
  Droplet, 
  Bot, 
  Menu, 
  X, 
  Globe, 
  UserCheck, 
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ShieldAlert,
  LogOut,
  User,
  ChevronRight
} from 'lucide-react';
import { useEcosystem } from '../context/EcosystemContext';

export default function Navbar({ 
  onOpenAuth, 
  onNavigateToPortal,
  onOpenDoctorSearch, 
  onOpenBloodNetwork, 
  onOpenHealthcareID,
  onOpenAIModal,
  onOpenSOS,
  currentLang,
  setLang
}) {
  const { currentUser, logoutUser, language, toggleLanguage, t } = useEcosystem();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeLang = language || currentLang || 'bn';

  // Authenticated user determination: strictly tied to active currentUser session
  const activeUser = currentUser;
  const isLoggedIn = !!currentUser;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getRoleMeta = (role) => {
    const r = (role || 'patient').toLowerCase();
    switch (r) {
      case 'doctor':
        return {
          title: activeLang === 'bn' ? 'চিকিৎসক পোর্টাল' : 'Doctor Portal',
          portalKey: 'doctor-portal',
          badgeColor: '#0284c7',
          badgeBg: '#e0f2fe',
          icon: '🩺'
        };
      case 'diagnostic':
      case 'lab':
        return {
          title: activeLang === 'bn' ? 'ল্যাব পোর্টাল' : 'Diagnostic Portal',
          portalKey: 'diagnostic-portal',
          badgeColor: '#0891b2',
          badgeBg: '#cffafe',
          icon: '🧪'
        };
      case 'pharmacy':
        return {
          title: activeLang === 'bn' ? 'ফার্মেসি পোর্টাল' : 'Pharmacy Portal',
          portalKey: 'pharmacy-portal',
          badgeColor: '#059669',
          badgeBg: '#d1fae5',
          icon: '💊'
        };
      case 'hospital':
        return {
          title: activeLang === 'bn' ? 'হাসপাতাল পোর্টাল' : 'Hospital Portal',
          portalKey: 'hospital-portal',
          badgeColor: '#7c3aed',
          badgeBg: '#ede9fe',
          icon: '🏥'
        };
      case 'blood':
      case 'donor':
        return {
          title: activeLang === 'bn' ? 'রক্ত নেটওয়ার্ক' : 'Blood Portal',
          portalKey: 'blood-portal',
          badgeColor: '#dc2626',
          badgeBg: '#fee2e2',
          icon: '🩸'
        };
      case 'admin':
        return {
          title: activeLang === 'bn' ? 'অ্যাডমিন পোর্টাল' : 'Admin Portal',
          portalKey: 'admin-portal',
          badgeColor: '#475569',
          badgeBg: '#f1f5f9',
          icon: '🛡️'
        };
      case 'patient':
      default:
        return {
          title: activeLang === 'bn' ? 'রোগী পোর্টাল' : 'Patient Portal',
          portalKey: 'patient-portal',
          badgeColor: '#7928ca',
          badgeBg: '#f3e8ff',
          icon: '👤'
        };
    }
  };

  const roleMeta = getRoleMeta(activeUser?.role);

  const handleLogout = async () => {
    if (logoutUser) await logoutUser();
    if (onNavigateToPortal) onNavigateToPortal('home');
    setMobileMenuOpen(false);
  };

  const handleToggleLang = () => {
    if (toggleLanguage) toggleLanguage();
    if (setLang) setLang(activeLang === 'bn' ? 'en' : 'bn');
  };

  return (
    <header 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 900,
        transition: 'all 0.35s ease',
        background: isScrolled ? 'rgba(255, 255, 255, 0.96)' : 'rgba(255, 255, 255, 0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: isScrolled ? '1px solid rgba(139, 92, 246, 0.18)' : '1px solid rgba(226, 232, 240, 0.7)',
        boxShadow: isScrolled ? '0 10px 30px -10px rgba(109, 40, 217, 0.12)' : '0 2px 10px rgba(0,0,0,0.02)',
        padding: isScrolled ? '0.5rem 0' : '0.65rem 0'
      }}
    >
      <div 
        className="app-container navbar-grid" 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'auto 1fr auto',
          alignItems: 'center', 
          width: '100%',
          gap: '0.75rem',
          position: 'relative'
        }}
      >
        
        {/* ========================================================
            LEFT SIDE: Emergency SOS Button (Left Aligned)
            ======================================================== */}
        <div style={{ display: 'flex', alignItems: 'center', justifySelf: 'start', flexShrink: 0 }}>
          <button
            onClick={onOpenSOS}
            style={{
              background: 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '999px',
              padding: '0.35rem 0.75rem',
              fontSize: '0.75rem',
              fontWeight: '900',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              boxShadow: '0 3px 10px rgba(220, 38, 38, 0.28)',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap',
              flexShrink: 0
            }}
            title={activeLang === 'bn' ? "জাতীয় জরুরি স্বাস্থ্যসেবা ও অ্যাম্বুলেন্স ডিসপ্যাচ" : "National Emergency Healthcare & Ambulance Dispatch"}
          >
            <ShieldAlert size={14} />
            <span>{activeLang === 'bn' ? '🚨 SOS জরুরি' : '🚨 SOS'}</span>
          </button>
        </div>

        {/* ========================================================
            CENTER: Spacious Logo
            ======================================================== */}
        <a 
          href="#" 
          onClick={(e) => {
            e.preventDefault();
            if (onNavigateToPortal) onNavigateToPortal('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            gap: '0.65rem', 
            textDecoration: 'none',
            color: 'inherit',
            justifySelf: 'center'
          }}
        >
          {/* Logo Stethoscope Icon */}
          <div 
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '11px',
              background: 'linear-gradient(135deg, #7928ca 0%, #d946ef 50%, #06b6d4 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 6px 16px -3px rgba(121, 40, 202, 0.4)',
              position: 'relative',
              overflow: 'hidden',
              flexShrink: 0
            }}
          >
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4), transparent 70%)' }} />
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Stethoscope size={18} color="#ffffff" strokeWidth={2.4} />
            </div>
          </div>

          {/* Letters */}
          <div style={{ textAlign: 'left' }}>
            <div 
              className="navbar-logo-text"
              style={{ 
                fontFamily: 'var(--font-display)',
                fontSize: '1.15rem', 
                fontWeight: '900', 
                lineHeight: 1.1,
                letterSpacing: '0.08em',
                color: '#1e1b4b',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem'
              }}
            >
              <span>MEDICAL</span>
              <span style={{ 
                background: 'linear-gradient(135deg, #7928ca, #ec4899)', 
                WebkitBackgroundClip: 'text', 
                WebkitTextFillColor: 'transparent'
              }}>
                ECOSYSTEM
              </span>
            </div>
            <div className="navbar-logo-sub" style={{ fontSize: '0.58rem', color: '#64748b', fontWeight: '800', letterSpacing: '0.14em', textTransform: 'uppercase', marginTop: '0.1rem', display: 'flex', gap: '0.5rem' }}>
              <span>CONNECTED</span>
              <span>HEALTHCARE</span>
              <span>BD</span>
            </div>
          </div>
        </a>

        {/* ========================================================
            RIGHT SIDE ACTIONS: Language Switch & User Profile / Login
            ======================================================== */}
        <div style={{ display: 'flex', alignItems: 'center', justifySelf: 'end', gap: '0.45rem', flexShrink: 0 }}>
          
          {/* Language Switch */}
          <button
            onClick={handleToggleLang}
            style={{
              background: 'rgba(255, 255, 255, 0.95)',
              border: '1.2px solid rgba(168, 85, 247, 0.35)',
              borderRadius: '999px',
              padding: '0.28rem 0.65rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
              fontSize: '0.76rem',
              fontWeight: '800',
              color: '#581c87',
              cursor: 'pointer',
              boxShadow: '0 2px 6px rgba(121, 40, 202, 0.06)',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap'
            }}
            title={activeLang === 'bn' ? "Switch to English" : "বাংলায় দেখুন"}
          >
            <Globe size={13} color="#7928ca" />
            <span>{activeLang === 'bn' ? 'English' : 'বাংলা'}</span>
          </button>

          {/* Desktop Authenticated Profile or Login/Register */}
          <div className="desktop-only" style={{ alignItems: 'center', gap: '0.4rem' }}>
            {isLoggedIn ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <button
                  type="button"
                  onClick={() => {
                    if (onNavigateToPortal) {
                      onNavigateToPortal(roleMeta.portalKey);
                    }
                  }}
                  style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    border: `1.5px solid ${roleMeta.badgeColor || '#0284c7'}`,
                    borderRadius: '999px',
                    padding: '0.22rem 0.6rem 0.22rem 0.3rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
                    transition: 'all 0.2s',
                    textAlign: 'left',
                    maxWidth: '185px'
                  }}
                  title={activeLang === 'bn' ? `${activeUser.name} - ড্যাশবোর্ডে প্রবেশ করুন` : `${activeUser.name} - Access Dashboard`}
                >
                  <div style={{ position: 'relative', width: '26px', height: '26px', flexShrink: 0 }}>
                    <img
                      src={activeUser.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(activeUser.name || 'U')}`}
                      alt={activeUser.name || 'User'}
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: `1.5px solid ${roleMeta.badgeColor || '#0284c7'}`
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '-1px',
                        right: '-1px',
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        background: '#10b981',
                        border: '1.5px solid #ffffff'
                      }}
                    />
                  </div>

                  <div style={{ minWidth: 0, overflow: 'hidden' }}>
                    <div 
                      style={{ 
                        fontSize: '0.76rem', 
                        fontWeight: '800', 
                        color: '#1e1b4b', 
                        lineHeight: 1.1,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {activeUser.name || 'ব্যবহারকারী'}
                    </div>
                    <div style={{ fontSize: '0.62rem', color: roleMeta.badgeColor, fontWeight: '700', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {roleMeta.icon} {roleMeta.title}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  style={{
                    background: '#fee2e2',
                    border: '1px solid #fecaca',
                    borderRadius: '999px',
                    padding: '0.35rem 0.65rem',
                    fontSize: '0.74rem',
                    fontWeight: '800',
                    color: '#dc2626',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.2rem',
                    transition: 'all 0.2s',
                    whiteSpace: 'nowrap'
                  }}
                  title={activeLang === 'bn' ? "লগআউট" : "Logout"}
                >
                  <LogOut size={12} />
                  <span>{activeLang === 'bn' ? 'লগআউট' : 'Logout'}</span>
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => onOpenAuth('patient', 'login')}
                  style={{
                    background: 'transparent',
                    border: '1.5px solid rgba(147, 51, 234, 0.4)',
                    borderRadius: '999px',
                    padding: '0.35rem 0.85rem',
                    fontSize: '0.78rem',
                    fontWeight: '800',
                    color: '#581c87',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    whiteSpace: 'nowrap'
                  }}
                >
                  <UserCheck size={13} />
                  <span>{activeLang === 'bn' ? 'লগইন' : 'Login'}</span>
                </button>

                <button
                  onClick={() => onOpenAuth('patient', 'register')}
                  className="btn-primary-gradient"
                  style={{
                    padding: '0.35rem 0.95rem',
                    fontSize: '0.78rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    whiteSpace: 'nowrap'
                  }}
                >
                  <Sparkles size={13} />
                  <span>{activeLang === 'bn' ? 'রেজিস্ট্রেশন' : 'Register'}</span>
                  <ArrowRight size={13} />
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'rgba(243, 232, 255, 0.9)',
              border: '1px solid rgba(192, 132, 252, 0.4)',
              borderRadius: '10px',
              padding: '0.35rem',
              color: '#581c87',
              cursor: 'pointer'
            }}
            className="mobile-toggle-btn mobile-only"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div 
          style={{
            background: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(20px)',
            borderTop: '1px solid rgba(226, 232, 240, 0.8)',
            padding: '1.25rem 1.25rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)',
            maxHeight: '85vh',
            overflowY: 'auto'
          }}
        >
          {/* User Section in Mobile */}
          {isLoggedIn ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div 
                onClick={() => {
                  if (onNavigateToPortal) onNavigateToPortal(roleMeta.portalKey);
                  setMobileMenuOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: '#f8fafc',
                  border: '1.5px solid #e2e8f0',
                  borderRadius: '14px',
                  padding: '0.75rem 1rem',
                  cursor: 'pointer'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <img
                    src={activeUser.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(activeUser.name || 'U')}`}
                    alt={activeUser.name}
                    style={{ width: '38px', height: '38px', borderRadius: '50%', border: `2px solid ${roleMeta.badgeColor}` }}
                  />
                  <div>
                    <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#1e1b4b' }}>{activeUser.name}</div>
                    <div style={{ fontSize: '0.74rem', color: roleMeta.badgeColor, fontWeight: '700' }}>
                      {roleMeta.icon} {roleMeta.title}
                    </div>
                  </div>
                </div>
                <ChevronRight size={18} color="#94a3b8" />
              </div>

              <button
                onClick={handleLogout}
                style={{
                  background: '#fee2e2',
                  border: '1px solid #fecaca',
                  borderRadius: '12px',
                  padding: '0.65rem',
                  color: '#dc2626',
                  fontWeight: '800',
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem'
                }}
              >
                <LogOut size={16} />
                <span>{activeLang === 'bn' ? 'লগআউট করুন' : 'Logout'}</span>
              </button>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
              <button
                onClick={() => { onOpenAuth('patient', 'login'); setMobileMenuOpen(false); }}
                style={{
                  background: '#f3e8ff',
                  border: '1.5px solid #d8b4fe',
                  borderRadius: '12px',
                  padding: '0.7rem',
                  color: '#7928ca',
                  fontWeight: '800',
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  textAlign: 'center'
                }}
              >
                {activeLang === 'bn' ? 'লগইন' : 'Login'}
              </button>
              <button
                onClick={() => { onOpenAuth('patient', 'register'); setMobileMenuOpen(false); }}
                className="btn-primary-gradient"
                style={{
                  borderRadius: '12px',
                  padding: '0.7rem',
                  fontSize: '0.88rem',
                  textAlign: 'center',
                  justifyContent: 'center'
                }}
              >
                {activeLang === 'bn' ? 'রেজিস্ট্রেশন' : 'Register'}
              </button>
            </div>
          )}

          {/* Portal Navigation Links in Mobile Drawer */}
          <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem' }}>
            <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
              {activeLang === 'bn' ? 'বিশেষায়িত স্বাস্থ্যসেবা পোর্টালসমূহ' : 'Healthcare Portals'}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              {[
                { key: 'patient-portal', name: 'রোগী পোর্টাল', nameEn: 'Patient Portal', icon: '👤', bg: '#f3e8ff', color: '#7928ca' },
                { key: 'doctor-portal', name: 'চিকিৎসক পোর্টাল', nameEn: 'Doctor Portal', icon: '🩺', bg: '#e0f2fe', color: '#0284c7' },
                { key: 'diagnostic-portal', name: 'ল্যাব পোর্টাল', nameEn: 'Lab Portal', icon: '🧪', bg: '#cffafe', color: '#0891b2' },
                { key: 'hospital-portal', name: 'হাসপাতাল', nameEn: 'Hospital', icon: '🏥', bg: '#ede9fe', color: '#7c3aed' },
                { key: 'pharmacy-portal', name: 'ফার্মেসি', nameEn: 'Pharmacy', icon: '💊', bg: '#d1fae5', color: '#059669' },
                { key: 'blood-portal', name: 'রক্ত নেটওয়ার্ক', nameEn: 'Blood Network', icon: '🩸', bg: '#fee2e2', color: '#dc2626' }
              ].map(p => (
                <button
                  key={p.key}
                  onClick={() => {
                    if (onNavigateToPortal) onNavigateToPortal(p.key);
                    setMobileMenuOpen(false);
                  }}
                  style={{
                    background: p.bg,
                    border: 'none',
                    borderRadius: '10px',
                    padding: '0.55rem 0.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.78rem',
                    fontWeight: '800',
                    color: p.color,
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                >
                  <span>{p.icon}</span>
                  <span>{activeLang === 'bn' ? p.name : p.nameEn}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
