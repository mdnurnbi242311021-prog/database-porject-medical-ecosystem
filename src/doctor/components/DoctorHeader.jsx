import React, { useState } from 'react';
import { 
  Bell, 
  Search, 
  Menu, 
  ChevronDown, 
  User, 
  Settings, 
  LogOut, 
  ShieldCheck, 
  Bot, 
  Sparkles,
  HeartHandshake,
  UserCheck,
  Globe
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function DoctorHeader({ 
  onToggleMobileMenu, 
  onOpenNotifications, 
  onOpenAICopilot, 
  onSwitchToPatient, 
  onLogout,
  onPatientSearch 
}) {
  const { doctor, notifications, language, toggleLanguage, t } = useEcosystem();
  const isEn = language === 'en';
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');

  const unreadCount = (notifications || []).filter(n => n?.unread).length;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onPatientSearch) {
      onPatientSearch(searchInput);
    }
  };

  return (
    <header 
      style={{
        background: 'rgba(255, 255, 255, 0.94)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(2, 132, 199, 0.15)',
        padding: '0.85rem 1.75rem',
        position: 'sticky',
        top: 0,
        zIndex: 900,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 4px 20px rgba(2, 132, 199, 0.04)'
      }}
    >
      {/* Left: Doctor Profile Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          onClick={onToggleMobileMenu}
          style={{
            background: '#e0f2fe',
            border: 'none',
            borderRadius: '10px',
            padding: '0.5rem',
            color: '#0284c7',
            cursor: 'pointer',
            display: 'none'
          }}
          className="mobile-menu-trigger"
        >
          <Menu size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <img 
            src={doctor?.avatar || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=250'} 
            alt={doctor?.name || 'Doctor'} 
            style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #0284c7' }} 
          />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h1 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#1e1b4b', lineHeight: 1.2 }}>
                {doctor?.name?.startsWith('ডাঃ') ? doctor.name : `ডাঃ ${doctor?.name || 'চিকিৎসক'}`}
              </h1>
              <span 
                style={{
                  fontSize: '0.68rem',
                  fontWeight: '800',
                  padding: '0.15rem 0.5rem',
                  borderRadius: '999px',
                  background: doctor?.verificationStatus === 'VERIFIED' ? '#d1fae5' : '#fef3c7',
                  color: doctor?.verificationStatus === 'VERIFIED' ? '#065f46' : '#92400e',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}
              >
                <ShieldCheck size={12} />
                {doctor?.verificationStatus === 'VERIFIED' ? `BMDC VERIFIED (${doctor?.bmdcReg || 'BMDC-A'})` : 'PENDING VERIFICATION'}
              </span>
            </div>
            <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: '500' }}>
              {doctor?.specialty || 'জেনারেল ফিজিশিয়ান'} • {doctor?.hospital || 'মেডিকেল ইকোসিস্টেম হাসপাতাল'}
            </div>
          </div>
        </div>
      </div>

      {/* Right Tools: Patient Search, AI Copilot, Switch to Patient, Profile */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
        
        {/* Quick Patient ID Search Bar */}
        <form 
          onSubmit={handleSearchSubmit}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            background: '#f8fafc',
            border: '1px solid #cbd5e1',
            borderRadius: '999px',
            padding: '0.4rem 0.9rem',
            width: '230px'
          }}
          className="hide-mobile-search"
        >
          <Search size={15} color="#0284c7" />
          <input 
            type="text"
            placeholder={isEn ? "Search patient by ID / Phone..." : "রোগী ID / ফোন খুঁজুন..."}
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              fontSize: '0.82rem',
              width: '100%',
              fontFamily: 'inherit'
            }}
          />
        </form>

        {/* Global Language Toggle Button */}
        <button
          onClick={toggleLanguage}
          style={{
            background: 'rgba(255, 255, 255, 0.95)',
            border: '1.5px solid rgba(168, 85, 247, 0.35)',
            borderRadius: '999px',
            padding: '0.35rem 0.75rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            fontSize: '0.78rem',
            fontWeight: '800',
            color: '#581c87',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(121, 40, 202, 0.08)',
            transition: 'all 0.2s',
            whiteSpace: 'nowrap'
          }}
          title={isEn ? "বাংলায় পরিবর্তন করুন (Switch to Bangla)" : "ইংরেজিতে পরিবর্তন করুন (Switch to English)"}
        >
          <Globe size={13} color="#7928ca" />
          <span>{isEn ? 'বাংলা (BN)' : 'English (EN)'}</span>
        </button>

        {/* AI Clinical Assistant Trigger */}
        <button
          onClick={onOpenAICopilot}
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
          <span className="hide-on-xs">{isEn ? 'AI Copilot' : 'এআই কোপাইলট'}</span>
        </button>

        {/* Switch to Patient Portal */}
        <button
          onClick={onSwitchToPatient}
          style={{
            background: '#f3e8ff',
            color: '#7928ca',
            border: '1px solid rgba(147, 51, 234, 0.25)',
            borderRadius: '999px',
            padding: '0.45rem 0.9rem',
            fontSize: '0.8rem',
            fontWeight: '700',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem'
          }}
          title={isEn ? "Preview Patient Portal" : "রোগী পোর্টাল প্রিভিউ দেখুন"}
        >
          <UserCheck size={14} />
          <span className="hide-on-xs">{isEn ? 'Patient Portal' : 'রোগী পোর্টাল'}</span>
        </button>

        {/* Notification Bell */}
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
        >
          <Bell size={18} color="#475569" />
          {unreadCount > 0 && (
            <span 
              style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                background: '#0284c7',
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

        {/* Doctor Avatar */}
        <div style={{ position: 'relative' }}>
          <div 
            onClick={() => setDropdownOpen(!dropdownOpen)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              background: '#f8fafc',
              padding: '0.3rem 0.6rem',
              borderRadius: '999px',
              border: '1px solid #e2e8f0',
              cursor: 'pointer'
            }}
          >
            {doctor?.avatar ? (
              <img 
                src={doctor.avatar} 
                alt={doctor?.name || 'Doctor'} 
                style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} 
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(doctor?.name || 'D')}`;
                }}
              />
            ) : (
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#0284c7', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '0.9rem' }}>
                {(doctor?.name || 'D').charAt(0)}
              </div>
            )}
            <div style={{ textAlign: 'left' }} className="hide-on-xs">
              <div style={{ fontSize: '0.8rem', fontWeight: '800', color: '#1e1b4b', lineHeight: 1.1 }}>
                {doctor?.name || 'চিকিৎসক'}
              </div>
              <span style={{ fontSize: '0.65rem', background: '#e0f2fe', color: '#0369a1', padding: '0.05rem 0.35rem', borderRadius: '4px', fontWeight: '800' }}>
                DOCTOR
              </span>
            </div>
            <ChevronDown size={14} color="#64748b" />
          </div>

          {dropdownOpen && (
            <div 
              style={{
                position: 'absolute',
                top: '46px',
                right: 0,
                width: '190px',
                background: '#ffffff',
                borderRadius: '16px',
                boxShadow: '0 15px 35px rgba(0,0,0,0.15)',
                border: '1px solid #e2e8f0',
                padding: '0.5rem',
                zIndex: 1000
              }}
            >
              <button 
                onClick={onLogout}
                style={{ width: '100%', padding: '0.55rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', background: 'transparent', fontSize: '0.85rem', fontWeight: '700', color: '#dc2626', cursor: 'pointer', borderRadius: '8px', textAlign: 'left' }}
              >
                <LogOut size={15} /> লগআউট
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
