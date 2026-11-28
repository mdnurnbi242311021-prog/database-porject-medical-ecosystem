import React, { useState } from 'react';
import { 
  Bell, 
  Search, 
  Globe, 
  HelpCircle, 
  LogOut, 
  ShieldCheck, 
  FlaskConical, 
  Menu, 
  X,
  ChevronDown, 
  Building2, 
  Sparkles,
  Bot,
  UserCheck,
  Stethoscope
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function DiagnosticHeader({ 
  activeTab, 
  setActiveTab, 
  onOpenNotifications, 
  onOpenAIAssistant, 
  onOpenProfile, 
  onSwitchToHome, 
  onSwitchToPatient,
  onSwitchToDoctor,
  currentLang,
  setCurrentLang
}) {
  const { diagnosticCenter, notifications = [], currentUser, language, toggleLanguage, t } = useEcosystem();
  const activeLang = language || currentLang || 'bn';
  const isEn = activeLang === 'en';
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const activeCenter = diagnosticCenter || (currentUser?.role === 'diagnostic' ? currentUser : null);
  const centerName = activeCenter?.name || (isEn ? 'Diagnostic & Pathology Lab' : 'ডায়াগনস্টিক ল্যাবরেটরি পোর্টাল');
  const centerLicense = activeCenter?.licenseNo || 'DGHS-LAB-PENDING';
  const centerAddress = activeCenter?.address || (isEn ? 'Bangladesh' : 'বাংলাদেশ');

  const unreadCount = (notifications || []).filter(n => n.unread).length;

  const navLinks = [
    { id: 'dashboard', label: 'ড্যাশবোর্ড', labelEn: 'Dashboard' },
    { id: 'patients', label: 'রোগী অনুসন্ধান', labelEn: 'Patients' },
    { id: 'requests', label: 'টেস্ট রিকোয়েস্ট', labelEn: 'Requests', badge: 'New' },
    { id: 'walkin', label: 'ওয়াক-ইন টেস্ট', labelEn: 'Walk-in' },
    { id: 'kanban', label: 'ওয়ার্কফ্লো বোর্ড', labelEn: 'Kanban' },
    { id: 'samples', label: 'নমুনা সংগ্রহ', labelEn: 'Samples' },
    { id: 'processing', label: 'ল্যাব প্রসেসিং', labelEn: 'Processing' },
    { id: 'report-builder', label: 'রিপোর্ট তৈরি', labelEn: 'Report Builder', isHighlight: true },
    { id: 'reports', label: 'রিপোর্ট হিস্ট্রি', labelEn: 'Reports' },
    { id: 'catalog', label: 'টেস্ট ক্যাটালগ', labelEn: 'Catalog' },
    { id: 'billing', label: 'বিলিং ও ইনভয়েস', labelEn: 'Billing' },
    { id: 'staff', label: 'স্টাফ', labelEn: 'Staff' },
    { id: 'analytics', label: 'অ্যানালিটিক্স', labelEn: 'Analytics' },
    { id: 'audit-log', label: 'অডিট লগ', labelEn: 'Audit Log' }
  ];

  return (
    <header 
      style={{
        background: 'rgba(255, 255, 255, 0.96)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(6, 182, 212, 0.2)',
        position: 'sticky',
        top: 0,
        zIndex: 900,
        boxShadow: '0 4px 20px rgba(6, 182, 212, 0.05)'
      }}
    >
      {/* Top Header Row */}
      <div 
        style={{
          padding: '0.75rem 1.75rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          borderBottom: '1px solid #f1f5f9'
        }}
      >
        {/* Left Logo & Diagnostic Center Profile */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            style={{
              background: '#e0f2fe',
              border: 'none',
              borderRadius: '10px',
              padding: '0.45rem',
              color: '#0369a1',
              cursor: 'pointer',
              display: 'none'
            }}
            className="mobile-diagnostic-menu-btn"
          >
            {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div 
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #0891b2, #7928ca)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(8, 145, 178, 0.35)'
              }}
            >
              <FlaskConical size={22} color="#ffffff" />
            </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <h1 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#1e1b4b', lineHeight: 1.2 }}>
                    {centerName}
                  </h1>
                  <span 
                    style={{
                      fontSize: '0.65rem',
                      fontWeight: '800',
                      padding: '0.15rem 0.45rem',
                      borderRadius: '999px',
                      background: activeCenter?.verificationStatus === 'VERIFIED' ? '#d1fae5' : '#fef3c7',
                      color: activeCenter?.verificationStatus === 'VERIFIED' ? '#065f46' : '#92400e',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    <ShieldCheck size={11} />
                    {activeCenter?.verificationStatus === 'VERIFIED' ? 'DGHS VERIFIED' : 'PENDING'}
                  </span>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#0891b2', fontWeight: '600' }}>
                  {centerLicense} • {centerAddress}
                </div>
              </div>
          </div>
        </div>

        {/* Right Tools: Language, AI Lab Assistant, Notifications, Profile Dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          
          {/* AI Lab Assistant Trigger Button */}
          <button
            onClick={onOpenAIAssistant}
            style={{
              background: 'linear-gradient(135deg, #7928ca, #d946ef)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '999px',
              padding: '0.45rem 1rem',
              fontSize: '0.8rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              boxShadow: '0 4px 12px rgba(121, 40, 202, 0.3)'
            }}
          >
            <Sparkles size={14} />
            <span className="hide-on-xs">AI Lab Assistant</span>
          </button>

          {/* Role Switching Shortcut Pill */}
          <div style={{ display: 'flex', gap: '0.3rem' }} className="hide-on-mobile-roles">
            <button
              onClick={onSwitchToPatient}
              style={{
                background: '#f3e8ff',
                color: '#7928ca',
                border: '1px solid rgba(147, 51, 234, 0.25)',
                borderRadius: '8px',
                padding: '0.35rem 0.65rem',
                fontSize: '0.75rem',
                fontWeight: '700',
                cursor: 'pointer'
              }}
              title="রোগী পোর্টাল প্রিভিউ"
            >
              রোগী
            </button>
            <button
              onClick={onSwitchToDoctor}
              style={{
                background: '#e0f2fe',
                color: '#0369a1',
                border: '1px solid rgba(2, 132, 199, 0.25)',
                borderRadius: '8px',
                padding: '0.35rem 0.65rem',
                fontSize: '0.75rem',
                fontWeight: '700',
                cursor: 'pointer'
              }}
              title="ডাক্তার পোর্টাল প্রিভিউ"
            >
              ডাক্তার
            </button>
          </div>

          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            style={{
              background: '#f8fafc',
              border: '1px solid #cbd5e1',
              borderRadius: '10px',
              padding: '0.35rem 0.7rem',
              fontSize: '0.75rem',
              fontWeight: '700',
              color: '#334155',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem'
            }}
          >
            <Globe size={13} color="#0891b2" />
            <span>{isEn ? 'বাংলা (BN)' : 'English (EN)'}</span>
          </button>

          {/* Notifications Bell */}
          <button
            onClick={onOpenNotifications}
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '12px',
              background: '#ffffff',
              border: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              position: 'relative'
            }}
            title="নোটিফিকেশন"
          >
            <Bell size={17} color="#475569" />
            {unreadCount > 0 && (
              <span 
                style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  background: '#0891b2',
                  color: '#ffffff',
                  fontSize: '0.62rem',
                  fontWeight: '800',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {unreadCount}
              </span>
            )}
          </button>

          {/* Profile & Dropdown */}
          <div style={{ position: 'relative' }}>
            <div 
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: '#f8fafc',
                padding: '0.3rem 0.6rem',
                borderRadius: '999px',
                border: '1px solid #e2e8f0',
                cursor: 'pointer'
              }}
            >
              {diagnosticCenter?.avatar ? (
                <img 
                  src={diagnosticCenter.avatar} 
                  alt={diagnosticCenter?.name || 'Lab'} 
                  style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} 
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(diagnosticCenter?.name || 'L')}`;
                  }}
                />
              ) : (
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#059669', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '0.85rem' }}>
                  {(diagnosticCenter?.name || 'L').charAt(0)}
                </div>
              )}
              <span style={{ fontSize: '0.68rem', background: '#e0f2fe', color: '#0369a1', padding: '0.1rem 0.4rem', borderRadius: '4px', fontWeight: '800' }}>
                LAB ADMIN
              </span>
              <ChevronDown size={14} color="#64748b" />
            </div>

            {profileDropdownOpen && (
              <div 
                style={{
                  position: 'absolute',
                  top: '46px',
                  right: 0,
                  width: '210px',
                  background: '#ffffff',
                  borderRadius: '16px',
                  boxShadow: '0 15px 35px rgba(0,0,0,0.15)',
                  border: '1px solid #e2e8f0',
                  padding: '0.5rem',
                  zIndex: 1000
                }}
              >
                <button 
                  onClick={() => { onOpenProfile(); setProfileDropdownOpen(false); }}
                  style={{ width: '100%', padding: '0.55rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', background: 'transparent', fontSize: '0.85rem', fontWeight: '600', color: '#334155', cursor: 'pointer', borderRadius: '8px', textAlign: 'left' }}
                >
                  <Building2 size={15} /> সেন্টার প্রোফাইল
                </button>
                <div style={{ height: '1px', background: '#e2e8f0', margin: '0.3rem 0' }} />
                <button 
                  onClick={onSwitchToHome}
                  style={{ width: '100%', padding: '0.55rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', background: 'transparent', fontSize: '0.85rem', fontWeight: '700', color: '#dc2626', cursor: 'pointer', borderRadius: '8px', textAlign: 'left' }}
                >
                  <LogOut size={15} /> পোর্টাল থেকে প্রস্থান
                </button>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Navigation Sub-Bar (Center Navigation Horizontal Row) */}
      <nav 
        style={{
          padding: '0.35rem 1.75rem',
          display: 'flex',
          gap: '0.3rem',
          overflowX: 'auto',
          background: '#fcfaff',
          borderBottom: '1px solid #f1f5f9',
          scrollbarWidth: 'none'
        }}
        className={`diagnostic-nav-bar ${mobileNavOpen ? 'mobile-show' : ''}`}
      >
        {navLinks.map((link) => {
          const isActive = activeTab === link.id;
          return (
            <button
              key={link.id}
              onClick={() => {
                setActiveTab(link.id);
                setMobileNavOpen(false);
              }}
              style={{
                padding: '0.45rem 0.85rem',
                borderRadius: '10px',
                border: 'none',
                background: isActive 
                  ? 'linear-gradient(135deg, #0891b2, #0284c7)' 
                  : link.isHighlight 
                  ? '#f3e8ff' 
                  : 'transparent',
                color: isActive ? '#ffffff' : link.isHighlight ? '#7928ca' : '#475569',
                fontSize: '0.82rem',
                fontWeight: isActive || link.isHighlight ? '800' : '600',
                cursor: 'pointer',
                transition: 'all 0.2s',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
              className="diag-nav-btn"
            >
              <span>{isEn ? link.labelEn : link.label}</span>
              {link.badge && (
                <span style={{ fontSize: '0.62rem', background: isActive ? 'rgba(255,255,255,0.25)' : '#fee2e2', color: isActive ? '#ffffff' : '#dc2626', padding: '0.05rem 0.35rem', borderRadius: '999px', fontWeight: '800' }}>
                  {link.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <style>{`
        .diag-nav-btn:hover {
          background: rgba(8, 145, 178, 0.08) !important;
          color: #0891b2 !important;
        }
        @media (max-width: 1023px) {
          .mobile-diagnostic-menu-btn {
            display: block !important;
          }
          .hide-on-mobile-roles {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}
