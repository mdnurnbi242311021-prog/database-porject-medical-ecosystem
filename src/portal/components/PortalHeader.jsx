import React, { useState } from 'react';
import { 
  Bell, 
  Search, 
  Globe, 
  Menu, 
  AlertTriangle, 
  ChevronDown, 
  User, 
  Settings, 
  LogOut, 
  ShieldCheck,
  Stethoscope
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function PortalHeader({ 
  onToggleMobileMenu, 
  onOpenNotifications, 
  onOpenSOS, 
  onSwitchToDoctor, 
  onLogout,
  onNavigate 
}) {
  const { patient, currentUser, notifications, language, toggleLanguage, t } = useEcosystem();
  const isEn = language === 'en';
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const activePatient = (currentUser && (currentUser.role === 'patient' || currentUser.healthcareId)) ? currentUser : (patient || currentUser || {});
  const unreadCount = (notifications || []).filter(n => n.unread).length;

  const [headerSearch, setHeaderSearch] = useState('');

  const handleHeaderSearchSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const q = headerSearch.trim();
    if (!q) return;
    if (q.toUpperCase().startsWith('ME-BD') || q.toUpperCase().startsWith('MEBD') || q.length >= 6) {
      if (onNavigate) onNavigate('id-card');
    } else {
      if (onNavigate) onNavigate('records');
    }
  };

  return (
    <header 
      className="portal-header-wrapper"
      style={{
        background: 'rgba(255, 255, 255, 0.94)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(139, 92, 246, 0.15)',
        padding: '0.65rem 1.25rem',
        position: 'sticky',
        top: 0,
        zIndex: 900,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 4px 20px rgba(109, 40, 217, 0.04)',
        gap: '0.5rem',
        maxWidth: '100vw',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}
    >
      {/* LEFT: Mobile Menu Button + Patient Identity Info */}
      <div className="portal-header-left" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', minWidth: 0, flexShrink: 1 }}>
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

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 0 }}>
          <img 
            src={activePatient?.avatar || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250'} 
            alt={activePatient?.name || 'Patient'} 
            className="portal-header-avatar"
            style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #7928ca', flexShrink: 0 }} 
          />
          <div style={{ minWidth: 0, overflow: 'hidden' }}>
            <h1 className="portal-header-patient-name" style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1e1b4b', lineHeight: 1.15, margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {activePatient?.name || (isEn ? 'Patient Profile' : 'রোগী প্রোফাইল')}
            </h1>
            <div className="portal-header-hid" style={{ fontSize: '0.72rem', color: '#7928ca', fontWeight: '800', fontFamily: 'monospace', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              ID: {activePatient?.healthcareId || 'ME-BD-XXXXXX'}
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT ACTIONS: Search, Language, Emergency SOS, Notification, Profile */}
      <div className="portal-header-right" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexShrink: 0 }}>
        
        {/* Search bar (desktop only) */}
        <form 
          onSubmit={handleHeaderSearchSubmit}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            background: '#f8fafc',
            border: '1px solid #cbd5e1',
            borderRadius: '999px',
            padding: '0.35rem 0.8rem',
            width: '180px'
          }}
          className="hide-mobile-search"
        >
          <Search size={14} color="#94a3b8" />
          <input 
            type="text"
            placeholder={isEn ? "Search ID..." : "ID বা রেকর্ড..."}
            value={headerSearch}
            onChange={(e) => setHeaderSearch(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              fontSize: '0.78rem',
              width: '100%',
              fontFamily: 'inherit'
            }}
          />
        </form>

        {/* Global Language Toggle Button */}
        <button
          onClick={toggleLanguage}
          className="portal-lang-btn"
          style={{
            background: 'rgba(255, 255, 255, 0.95)',
            border: '1.5px solid rgba(168, 85, 247, 0.35)',
            borderRadius: '999px',
            padding: '0.3rem 0.65rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            fontSize: '0.74rem',
            fontWeight: '800',
            color: '#581c87',
            cursor: 'pointer',
            boxShadow: '0 2px 6px rgba(121, 40, 202, 0.08)',
            transition: 'all 0.2s',
            whiteSpace: 'nowrap'
          }}
          title={isEn ? "বাংলায় পরিবর্তন করুন" : "Switch to English"}
        >
          <Globe size={12} color="#7928ca" />
          <span>{isEn ? 'বাংলা' : 'EN'}</span>
        </button>

        {/* EMERGENCY SOS BUTTON */}
        <button
          onClick={onOpenSOS}
          className="portal-sos-btn animate-pulse-glow"
          style={{
            background: 'linear-gradient(135deg, #ef4444, #dc2626)',
            color: '#ffffff',
            border: 'none',
            borderRadius: '999px',
            padding: '0.35rem 0.75rem',
            fontSize: '0.75rem',
            fontWeight: '800',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            boxShadow: '0 4px 12px rgba(239, 68, 68, 0.35)',
            letterSpacing: '0.02em',
            whiteSpace: 'nowrap'
          }}
        >
          <AlertTriangle size={13} color="#ffffff" />
          <span>SOS</span>
        </button>

        {/* Switch to Doctor Workspace shortcut (desktop only) */}
        <button
          onClick={onSwitchToDoctor}
          className="portal-doctor-switch-btn hide-mobile-item"
          style={{
            background: '#f3e8ff',
            color: '#7928ca',
            border: '1px solid rgba(147, 51, 234, 0.25)',
            borderRadius: '999px',
            padding: '0.35rem 0.75rem',
            fontSize: '0.75rem',
            fontWeight: '700',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
            whiteSpace: 'nowrap'
          }}
          title={isEn ? "Preview Doctor Workspace" : "ডাক্তার পোর্টাল প্রিভিউ দেখুন"}
        >
          <Stethoscope size={14} />
          <span>{isEn ? 'Doctor' : 'ডাক্তার'}</span>
        </button>

        {/* Notification Bell */}
        <button
          onClick={onOpenNotifications}
          className="portal-notif-btn"
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '10px',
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
          <Bell size={16} color="#475569" />
          {unreadCount > 0 && (
            <span 
              style={{
                position: 'absolute',
                top: '-3px',
                right: '-3px',
                background: '#ef4444',
                color: '#ffffff',
                fontSize: '0.58rem',
                fontWeight: '800',
                width: '15px',
                height: '15px',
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

        {/* Profile Avatar & Dropdown */}
        <div style={{ position: 'relative' }}>
          <div 
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="portal-profile-dropdown-btn"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              background: '#f8fafc',
              padding: '0.25rem 0.5rem',
              borderRadius: '999px',
              border: '1px solid #e2e8f0',
              cursor: 'pointer'
            }}
          >
            {activePatient?.avatar ? (
              <img 
                src={activePatient.avatar} 
                alt="Avatar" 
                style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }} 
              />
            ) : (
              <div 
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #7928ca, #0284c7)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: '800'
                }}
              >
                {activePatient?.name ? activePatient.name.charAt(0).toUpperCase() : 'P'}
              </div>
            )}
            <span className="hide-mobile-item" style={{ fontSize: '0.76rem', fontWeight: '800', color: '#1e1b4b', maxWidth: '80px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {activePatient?.name || 'User'}
            </span>
            <ChevronDown size={12} color="#64748b" />
          </div>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div 
              style={{
                position: 'absolute',
                top: '46px',
                right: 0,
                width: '200px',
                background: '#ffffff',
                borderRadius: '16px',
                boxShadow: '0 15px 35px rgba(0,0,0,0.15)',
                border: '1px solid #e2e8f0',
                padding: '0.5rem',
                zIndex: 1000
              }}
            >
              <button 
                onClick={() => { onNavigate('profile'); setDropdownOpen(false); }}
                style={{ width: '100%', padding: '0.55rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', background: 'transparent', fontSize: '0.85rem', fontWeight: '600', color: '#334155', cursor: 'pointer', borderRadius: '8px', textAlign: 'left' }}
                className="dropdown-item-hover"
              >
                <User size={15} /> আমার প্রোফাইল
              </button>
              <button 
                onClick={() => { onNavigate('settings'); setDropdownOpen(false); }}
                style={{ width: '100%', padding: '0.55rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', background: 'transparent', fontSize: '0.85rem', fontWeight: '600', color: '#334155', cursor: 'pointer', borderRadius: '8px', textAlign: 'left' }}
                className="dropdown-item-hover"
              >
                <Settings size={15} /> সেটিংস
              </button>
            </div>
          )}
        </div>

        {/* Dedicated Upper Bar Logout Option */}
        <button
          onClick={onLogout}
          className="portal-header-logout-btn"
          style={{
            background: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
            border: '1.5px solid #f87171',
            color: '#b91c1c',
            borderRadius: '999px',
            padding: '0.35rem 0.75rem',
            fontSize: '0.75rem',
            fontWeight: '800',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
            boxShadow: '0 2px 6px rgba(220, 38, 38, 0.12)',
            transition: 'all 0.2s ease',
            whiteSpace: 'nowrap'
          }}
          title={isEn ? "Logout" : "লগআউট করুন"}
        >
          <LogOut size={14} color="#b91c1c" />
          <span>{isEn ? 'Logout' : 'লগআউট'}</span>
        </button>

      </div>

      <style>{`
        @media (max-width: 1023px) {
          .mobile-menu-trigger {
            display: block !important;
          }
        }
        @media (max-width: 768px) {
          .hide-mobile-search {
            display: none !important;
          }
        }
        @media (max-width: 480px) {
          .hide-on-xs {
            display: none !important;
          }
        }
        .dropdown-item-hover:hover {
          background: #f3e8ff !important;
          color: #7928ca !important;
        }
      `}</style>
    </header>
  );
}
