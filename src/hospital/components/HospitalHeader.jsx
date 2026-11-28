import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  Bot, 
  Globe, 
  LogOut, 
  Building2, 
  Flame, 
  ShieldCheck, 
  User, 
  CheckCircle2, 
  ChevronDown, 
  Bed, 
  Activity,
  AlertTriangle,
  Home
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function HospitalHeader({
  hospitalProfile,
  emergencyCount = 3,
  notifications = [],
  lang = 'bn',
  setLang,
  onOpenAI,
  onSelectTab,
  onOpenEmergency,
  onSwitchToHome,
  onLogout
}) {
  const { language, toggleLanguage, logoutUser, t } = useEcosystem();
  const activeLang = language || lang || 'bn';
  const isEn = activeLang === 'en';
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const unreadCount = notifications.filter(n => n.unread).length;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (searchQuery.toUpperCase().startsWith('ME-BD') || searchQuery.toLowerCase().includes('saima') || searchQuery.toLowerCase().includes('সাইমা')) {
      onSelectTab('patients');
    } else if (searchQuery.toUpperCase().startsWith('ICU') || searchQuery.toUpperCase().startsWith('CCU') || searchQuery.toUpperCase().startsWith('BED')) {
      onSelectTab('beds');
    } else if (searchQuery.toUpperCase().startsWith('EMG') || searchQuery.toLowerCase().includes('emergency')) {
      onSelectTab('emergency');
    } else {
      onSelectTab('admissions');
    }
  };

  const isPending = Boolean(
    hospitalProfile &&
    (
      hospitalProfile.verificationStatus === 'PENDING_APPROVAL' ||
      hospitalProfile.verificationStatus === 'PENDING_VERIFICATION' ||
      hospitalProfile.verificationStatus === 'PENDING' ||
      hospitalProfile.is_verified === false ||
      hospitalProfile.isVerified === false
    )
  );

  return (
    <header 
      style={{
        background: '#ffffff',
        borderBottom: '1.5px solid #e2e8f0',
        padding: '0.65rem 1.5rem',
        position: 'sticky',
        top: 0,
        zIndex: 40,
        boxShadow: '0 2px 12px rgba(0, 0, 0, 0.03)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        flexWrap: 'wrap'
      }}
    >
      {/* 1. Left Greeting & Subtitle */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div 
          style={{ 
            width: '38px', 
            height: '38px', 
            borderRadius: '12px', 
            background: 'linear-gradient(135deg, #2563eb, #3b82f6)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            color: '#ffffff',
            boxShadow: '0 3px 10px rgba(37, 99, 235, 0.25)',
            flexShrink: 0
          }}
        >
          <Building2 size={20} />
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
            <h1 style={{ fontSize: '1.08rem', fontWeight: '900', color: '#0f172a', margin: 0, letterSpacing: '-0.01em' }}>
              {lang === 'bn' ? `স্বাগতম, ${hospitalProfile?.name || 'RAJSHAHI MEDICAL HOSPITAL'}` : `Welcome, ${hospitalProfile?.nameEn || hospitalProfile?.name || 'RAJSHAHI MEDICAL HOSPITAL'}`}
            </h1>
            
            <span 
              style={{
                background: '#ecfeff',
                color: '#0891b2',
                border: '1px solid #a5f3fc',
                fontSize: '0.65rem',
                fontWeight: '800',
                padding: '0.12rem 0.45rem',
                borderRadius: '6px'
              }}
            >
              TERTIARY CARE
            </span>

            {isPending ? (
              <span 
                style={{
                  background: '#fffbeb',
                  color: '#b45309',
                  border: '1px solid #fde68a',
                  fontSize: '0.65rem',
                  fontWeight: '800',
                  padding: '0.12rem 0.45rem',
                  borderRadius: '6px'
                }}
              >
                🟡 DGHS পেন্ডিং
              </span>
            ) : (
              <span 
                style={{
                  background: '#ecfdf5',
                  color: '#059669',
                  border: '1px solid #a7f3d0',
                  fontSize: '0.65rem',
                  fontWeight: '800',
                  padding: '0.12rem 0.45rem',
                  borderRadius: '6px'
                }}
              >
                ✓ DGHS ভেরিফায়েড
              </span>
            )}
          </div>
          
          <div style={{ margin: '0.1rem 0 0 0', fontSize: '0.72rem', color: '#64748b' }}>
            DGHS কোড: <strong style={{ color: '#2563eb' }}>{hospitalProfile?.licenseNo || hospitalProfile?.identifier || 'HIS-102557'}</strong> • জরুরি সেবা, আইসিইউ ও ইন-পেশেন্ট কেয়ার
          </div>
        </div>
      </div>

      {/* 2. Center & Right Controls (Merged with Homepage and Logout) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
        
        {/* Global Search */}
        <form onSubmit={handleSearchSubmit} style={{ position: 'relative', width: '200px' }}>
          <input 
            type="text"
            placeholder={lang === 'bn' ? 'Healthcare ID / বেড...' : 'Search ID, Bed...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '0.42rem 0.75rem 0.42rem 2rem',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              fontSize: '0.76rem',
              outline: 'none',
              background: '#f8fafc',
              transition: 'all 0.2s'
            }}
          />
          <Search 
            size={13} 
            color="#94a3b8" 
            style={{ position: 'absolute', left: '8px', top: '50%', transform: 'translateY(-50%)' }} 
          />
        </form>

        {/* Emergency Alert Indicator */}
        <button
          onClick={onOpenEmergency}
          style={{
            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            color: '#ffffff',
            border: 'none',
            borderRadius: '10px',
            padding: '0.42rem 0.75rem',
            fontSize: '0.74rem',
            fontWeight: '800',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
            boxShadow: '0 3px 10px rgba(239, 68, 68, 0.3)',
            animation: 'pulseGlow 2s infinite'
          }}
        >
          <Flame size={14} />
          <span>ইমার্জেন্সি ({emergencyCount})</span>
        </button>

        {/* AI Hospital Assistant */}
        <button
          onClick={onOpenAI}
          style={{
            background: 'linear-gradient(135deg, #7928ca 0%, #3b82f6 100%)',
            color: '#ffffff',
            border: 'none',
            borderRadius: '10px',
            padding: '0.42rem 0.8rem',
            fontSize: '0.74rem',
            fontWeight: '800',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            boxShadow: '0 3px 10px rgba(121, 40, 202, 0.25)'
          }}
        >
          <Bot size={14} />
          <span>AI সহকারী</span>
        </button>

        {/* Language Toggle */}
        <button
          onClick={toggleLanguage}
          style={{
            background: '#f8fafc',
            border: '1px solid #cbd5e1',
            borderRadius: '10px',
            padding: '0.42rem 0.65rem',
            fontSize: '0.72rem',
            fontWeight: '800',
            color: '#334155',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem'
          }}
        >
          <Globe size={13} color="#7928ca" />
          <span>{isEn ? 'বাংলা' : 'EN'}</span>
        </button>

        {/* Notification Bell */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              background: '#f8fafc',
              border: '1px solid #cbd5e1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              position: 'relative'
            }}
          >
            <Bell size={16} color="#475569" />
            {unreadCount > 0 && (
              <span 
                style={{
                  position: 'absolute',
                  top: '-3px',
                  right: '-3px',
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  background: '#ef4444',
                  color: '#ffffff',
                  fontSize: '0.6rem',
                  fontWeight: '900',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1.5px solid #ffffff'
                }}
              >
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div 
              style={{
                position: 'absolute',
                top: '40px',
                right: 0,
                width: '300px',
                background: '#ffffff',
                borderRadius: '14px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 10px 30px rgba(0,0,0,0.12)',
                padding: '0.85rem',
                zIndex: 60
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.4rem' }}>
                <span style={{ fontWeight: '800', fontSize: '0.8rem', color: '#1e1b4b' }}>হাসপাতাল নোটিফিকেশন</span>
                <span style={{ fontSize: '0.68rem', color: '#7928ca', fontWeight: '700' }}>{unreadCount} টি নতুন</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '240px', overflowY: 'auto' }}>
                {notifications.slice(0, 5).map(n => (
                  <div key={n.id} style={{ padding: '0.45rem', borderRadius: '8px', background: n.unread ? '#f3e8ff' : '#f8fafc', fontSize: '0.72rem' }}>
                    <div style={{ fontWeight: '800', color: '#1e1b4b' }}>{n.title}</div>
                    <div style={{ color: '#64748b', fontSize: '0.68rem', marginTop: '0.1rem' }}>{n.desc}</div>
                    <div style={{ color: '#94a3b8', fontSize: '0.62rem', marginTop: '0.15rem' }}>{n.time}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Merged Homepage Button */}
        <button
          onClick={onSwitchToHome}
          style={{
            background: '#faf5ff',
            color: '#7928ca',
            border: '1.2px solid #e9d5ff',
            borderRadius: '10px',
            padding: '0.42rem 0.75rem',
            fontSize: '0.74rem',
            fontWeight: '800',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            transition: 'all 0.2s',
            boxShadow: '0 2px 6px rgba(121, 40, 202, 0.05)'
          }}
          title="হোমপেজে ফিরে যান"
        >
          <Home size={14} color="#7928ca" />
          <span>হোমপেজ</span>
        </button>

        {/* Merged Logout Button */}
        <button
          onClick={() => {
            if (logoutUser) logoutUser();
            if (onLogout) onLogout();
            else if (onSwitchToHome) onSwitchToHome();
          }}
          style={{
            background: '#fef2f2',
            color: '#dc2626',
            border: '1.2px solid #fecaca',
            borderRadius: '10px',
            padding: '0.42rem 0.75rem',
            fontSize: '0.74rem',
            fontWeight: '800',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            transition: 'all 0.2s',
            boxShadow: '0 2px 6px rgba(220, 38, 38, 0.05)'
          }}
          title="লগআউট বা অন্য পোর্টালে পরিবর্তন"
        >
          <LogOut size={14} />
          <span>লগআউট</span>
        </button>

      </div>

      <style>{`
        @keyframes pulseGlow {
          0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); }
          70% { box-shadow: 0 0 0 8px rgba(239, 68, 68, 0); }
          100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
        }
      `}</style>
    </header>
  );
}
