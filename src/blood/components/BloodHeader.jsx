import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  Bot, 
  Plus, 
  Droplet, 
  Flame, 
  ShieldCheck, 
  User, 
  Globe, 
  LogOut,
  Sparkles,
  ChevronDown,
  Menu
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function BloodHeader({
  donorProfile,
  emergencyCount = 0,
  notifications = [],
  lang = 'bn',
  setLang,
  onOpenAI,
  onOpenEmergencyModal,
  onSelectTab,
  onLogout,
  onToggleMobileMenu
}) {
  const { language, toggleLanguage, t } = useEcosystem();
  const activeLang = language || lang || 'bn';
  const isEn = activeLang === 'en';
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const unreadCount = notifications.filter(n => n.unread).length;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSelectTab('find-donor');
    }
  };

  return (
    <header
      className="blood-header"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 30,
        background: 'rgba(255, 255, 255, 0.94)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid #e2e8f0',
        padding: '0.65rem 1.25rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '0.65rem',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.02)',
        maxWidth: '100vw',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}
    >
      {/* 1. Brand / Title Area + Mobile Menu */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', minWidth: 0, flexShrink: 1 }}>
        <button 
          onClick={onToggleMobileMenu}
          className="mobile-menu-btn"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#1e1b4b',
            cursor: 'pointer',
            padding: '0.3rem',
            borderRadius: '8px',
            display: 'none',
            flexShrink: 0
          }}
        >
          <Menu size={20} />
        </button>

        <div 
          className="blood-header-icon"
          style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)',
            flexShrink: 0
          }}
        >
          <Droplet size={20} />
        </div>

        <div style={{ minWidth: 0, overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <h1 className="blood-header-title" style={{ fontSize: '1.05rem', fontWeight: '900', color: '#1e1b4b', margin: 0, letterSpacing: '-0.02em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              Blood Network
            </h1>
            <span 
              className="hide-mobile-item"
              style={{
                background: '#fee2e2',
                color: '#dc2626',
                border: '1px solid #fecaca',
                padding: '0.1rem 0.4rem',
                borderRadius: '999px',
                fontSize: '0.62rem',
                fontWeight: '800',
                display: 'flex',
                alignItems: 'center',
                gap: '0.2rem',
                whiteSpace: 'nowrap'
              }}
            >
              <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#dc2626', animation: 'pulse 1.5s infinite' }} />
              <span>LIVE</span>
            </span>
          </div>
          <p className="hide-mobile-item" style={{ margin: '0.05rem 0 0', fontSize: '0.7rem', color: '#64748b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            রক্ত দিন, জীবন বাঁচান • 24/7 Verified Donor Network
          </p>
        </div>
      </div>

      {/* 2. Search & Emergency Action Bar */}
      <div className="blood-header-center" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, maxWidth: '420px' }}>
        <form onSubmit={handleSearchSubmit} className="hide-mobile-search" style={{ position: 'relative', width: '100%' }}>
          <input 
            type="text"
            placeholder="রক্তের গ্রুপ (O+, B-), এলাকা..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '0.4rem 0.8rem 0.4rem 2rem',
              borderRadius: '999px',
              border: '1px solid #e2e8f0',
              background: '#f8fafc',
              fontSize: '0.78rem',
              outline: 'none',
              transition: 'all 0.2s',
              boxSizing: 'border-box'
            }}
          />
          <Search 
            size={13} 
            color="#94a3b8" 
            style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} 
          />
        </form>

        {/* Emergency Blood Request Button (Desktop only, mobile has it in hero card) */}
        <button
          onClick={onOpenEmergencyModal}
          className="blood-emergency-btn hide-mobile-item"
          style={{
            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            color: '#ffffff',
            border: 'none',
            borderRadius: '999px',
            padding: '0.35rem 0.8rem',
            fontSize: '0.75rem',
            fontWeight: '800',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
            whiteSpace: 'nowrap',
            boxShadow: '0 4px 12px rgba(239, 68, 68, 0.35)',
            transition: 'transform 0.15s'
          }}
        >
          <Flame size={14} />
          <span>রক্তের অনুরোধ</span>
        </button>
      </div>

      {/* 3. Utility Controls: AI, Notifications, Language, Donor Profile */}
      <div className="blood-header-right" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexShrink: 0 }}>
        
        {/* AI Blood Assistant Launcher (desktop only) */}
        <button
          onClick={onOpenAI}
          className="blood-ai-btn hide-mobile-item"
          style={{
            background: 'linear-gradient(135deg, #f3e8ff 0%, #e0e7ff 100%)',
            color: '#7928ca',
            border: '1px solid #d8b4fe',
            borderRadius: '10px',
            padding: '0.35rem 0.7rem',
            fontSize: '0.74rem',
            fontWeight: '800',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
            boxShadow: '0 2px 6px rgba(121, 40, 202, 0.1)',
            whiteSpace: 'nowrap'
          }}
        >
          <Bot size={14} />
          <span>AI সহকারী</span>
          <Sparkles size={11} color="#ec4899" />
        </button>

        {/* Notifications Bell */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="blood-bell-btn"
            style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '10px',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              position: 'relative'
            }}
          >
            <Bell size={15} color="#475569" />
            {unreadCount > 0 && (
              <span 
                style={{
                  position: 'absolute',
                  top: '-3px',
                  right: '-3px',
                  background: '#ef4444',
                  color: '#ffffff',
                  fontSize: '0.6rem',
                  fontWeight: '900',
                  borderRadius: '999px',
                  padding: '0.05rem 0.25rem',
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
                width: '280px',
                background: '#ffffff',
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.12)',
                padding: '0.85rem',
                zIndex: 100
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.4rem' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: '800', color: '#1e1b4b' }}>নোটিফিকেশনসমূহ</span>
                <span style={{ fontSize: '0.68rem', color: '#7928ca', fontWeight: '700' }}>সবগুলো পড়ুন</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '250px', overflowY: 'auto' }}>
                {notifications.slice(0, 4).map(n => (
                  <div key={n.id} style={{ background: '#f8fafc', padding: '0.5rem 0.65rem', borderRadius: '8px', fontSize: '0.72rem', border: '1px solid #f1f5f9' }}>
                    <div style={{ fontWeight: '800', color: '#1e1b4b' }}>{n.title}</div>
                    <div style={{ fontSize: '0.68rem', color: '#64748b', marginTop: '0.15rem' }}>{n.desc}</div>
                    <div style={{ fontSize: '0.62rem', color: '#94a3b8', marginTop: '0.2rem' }}>{n.time}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Language Switch */}
        <button
          onClick={toggleLanguage}
          className="portal-lang-btn"
          style={{
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '999px',
            padding: '0.25rem 0.55rem',
            fontSize: '0.72rem',
            fontWeight: '800',
            color: '#334155',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            whiteSpace: 'nowrap'
          }}
          title={isEn ? "বাংলায় পরিবর্তন করুন" : "Switch to English"}
        >
          <Globe size={12} color="#ef4444" />
          <span>{isEn ? 'BN' : 'EN'}</span>
        </button>

        {/* Donor Profile Avatar Badge */}
        <div 
          onClick={() => onSelectTab('profile')}
          className="blood-header-profile-pill"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            padding: '0.25rem 0.55rem 0.25rem 0.35rem',
            borderRadius: '999px',
            cursor: 'pointer',
            minWidth: 0,
            flexShrink: 0
          }}
        >
          <div 
            style={{
              width: '26px',
              height: '26px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '900',
              fontSize: '0.68rem',
              flexShrink: 0
            }}
          >
            {donorProfile?.bloodGroup || 'O+'}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#1e1b4b', lineHeight: 1.1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '80px' }}>
              {donorProfile?.name || 'করিম হাসান'}
            </span>
            <span className="hide-mobile-item" style={{ fontSize: '0.62rem', color: donorProfile?.availability === 'AVAILABLE' ? '#059669' : '#d97706', fontWeight: '700' }}>
              ● {donorProfile?.availability === 'AVAILABLE' ? 'প্রস্তুত' : 'স্থগিত'}
            </span>
          </div>
        </div>

      </div>
    </header>
  );
}
