import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  Bot, 
  Globe, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  Pill, 
  AlertCircle,
  X,
  ChevronDown,
  LogOut
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function PharmacyHeader({ 
  pharmacyProfile, 
  lang, 
  setLang, 
  onOpenAI, 
  onOpenSearch, 
  notifications = [],
  onSelectTab,
  onLogout
}) {
  const { language, toggleLanguage, t } = useEcosystem();
  const activeLang = language || lang || 'bn';
  const isEn = activeLang === 'en';
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const unreadCount = notifications.filter(n => n.unread).length;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim() && onOpenSearch) {
      onOpenSearch(searchQuery);
    }
  };

  return (
    <header 
      style={{
        background: 'rgba(255, 255, 255, 0.92)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
        padding: '0.85rem 1.75rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: '36px',
        zIndex: 80,
        boxShadow: '0 4px 20px -6px rgba(0, 0, 0, 0.03)'
      }}
    >
      {/* Left: Greeting & Center Info */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <h1 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
            {lang === 'bn' ? `স্বাগতম, ${pharmacyProfile?.name || 'মডেল ফার্মেসি'}` : `Welcome back, ${pharmacyProfile?.nameEn || 'Model Pharmacy'}`}
          </h1>
          <span 
            style={{
              background: '#ecfdf5',
              border: '1px solid #6ee7b7',
              color: '#059669',
              padding: '0.15rem 0.6rem',
              borderRadius: '999px',
              fontSize: '0.72rem',
              fontWeight: '800',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem'
            }}
          >
            <ShieldCheck size={13} />
            <span>DGDA MODEL PHARMACY</span>
          </span>
        </div>
        <p style={{ margin: '0.15rem 0 0', fontSize: '0.78rem', color: '#64748b', fontWeight: '500' }}>
          {lang === 'bn' 
            ? 'প্রেসক্রিপশন যাচাই, ডিজিটাল ডিসপেন্সিং, ইনভেন্টরি ও হোম ডেলিভারি এক ক্লিকে পরিচালনা করুন।'
            : 'Manage prescriptions, medicines, inventory and orders from one place.'}
        </p>
      </div>

      {/* Right: Quick Search, Notifications, AI Assistant, Language, Profile, Logout */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
        
        {/* Global Search Bar */}
        <form onSubmit={handleSearchSubmit} style={{ position: 'relative' }}>
          <input 
            type="text"
            placeholder={lang === 'bn' ? 'ওষুধ, প্রেসক্রিপশন বা রোগী খুঁজুন...' : 'Search medicine, Rx or patient...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              background: '#f8fafc',
              border: '1px solid #cbd5e1',
              borderRadius: '999px',
              padding: '0.45rem 1rem 0.45rem 2.2rem',
              fontSize: '0.82rem',
              width: '210px',
              outline: 'none',
              transition: 'all 0.2s'
            }}
          />
          <Search size={14} color="#94a3b8" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
        </form>

        {/* AI Pharmacist Shortcut */}
        <button
          onClick={onOpenAI}
          style={{
            background: 'linear-gradient(135deg, #7928ca 0%, #06b6d4 100%)',
            color: '#ffffff',
            border: 'none',
            borderRadius: '999px',
            padding: '0.45rem 0.95rem',
            fontSize: '0.82rem',
            fontWeight: '800',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            boxShadow: '0 4px 14px rgba(121, 40, 202, 0.3)',
            transition: 'all 0.2s'
          }}
          className="ai-pulse-btn"
        >
          <Bot size={16} />
          <span>{lang === 'bn' ? 'AI ফার্মাসিস্ট' : 'AI Pharmacist'}</span>
          <Sparkles size={13} color="#fef08a" />
        </button>

        {/* Notification Bell with Drawer Toggle */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: '#f1f5f9',
              border: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              position: 'relative'
            }}
          >
            <Bell size={16} color="#334155" />
            {unreadCount > 0 && (
              <span 
                style={{
                  position: 'absolute',
                  top: '-2px',
                  right: '-2px',
                  background: '#ef4444',
                  color: '#ffffff',
                  fontSize: '0.65rem',
                  fontWeight: '900',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 5px rgba(239, 68, 68, 0.4)'
                }}
              >
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notification Drawer Dropdown */}
          {showNotifications && (
            <div 
              style={{
                position: 'absolute',
                top: '46px',
                right: '0',
                width: '320px',
                background: '#ffffff',
                borderRadius: '16px',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.15)',
                border: '1px solid #e2e8f0',
                padding: '1rem',
                zIndex: 100
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.5rem' }}>
                <div style={{ fontWeight: '800', fontSize: '0.9rem', color: '#1e1b4b' }}>
                  {lang === 'bn' ? 'ফার্মেসি নোটিফিকেশন' : 'Pharmacy Notifications'} ({notifications.length})
                </div>
                <button 
                  onClick={() => setShowNotifications(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
                >
                  <X size={16} />
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', maxHeight: '280px', overflowY: 'auto' }}>
                {notifications.length === 0 ? (
                  <div style={{ textAlign: 'center', color: '#94a3b8', fontSize: '0.8rem', padding: '1rem' }}>
                    কোনো নতুন নোটিফিকেশন নেই।
                  </div>
                ) : (
                  notifications.map((notif, idx) => (
                    <div 
                      key={notif.id || idx}
                      style={{
                        padding: '0.6rem',
                        borderRadius: '8px',
                        background: notif.unread ? '#f0fdf4' : '#f8fafc',
                        borderLeft: notif.unread ? '3px solid #10b981' : '3px solid transparent'
                      }}
                    >
                      <div style={{ fontSize: '0.8rem', fontWeight: '800', color: '#1e1b4b' }}>
                        {notif.title}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '0.15rem' }}>
                        {notif.desc}
                      </div>
                      <div style={{ fontSize: '0.65rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                        {notif.time}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Language Switch */}
        <button
          onClick={toggleLanguage}
          style={{
            background: '#ffffff',
            border: '1px solid #cbd5e1',
            borderRadius: '999px',
            padding: '0.35rem 0.75rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            fontSize: '0.8rem',
            fontWeight: '700',
            color: '#475569',
            cursor: 'pointer'
          }}
          title={isEn ? "বাংলায় পরিবর্তন করুন (Switch to Bangla)" : "ইংরেজিতে পরিবর্তন করুন (Switch to English)"}
        >
          <Globe size={13} color="#059669" />
          <span>{isEn ? 'বাংলা (BN)' : 'English (EN)'}</span>
        </button>

        {/* Pharmacy Avatar */}
        <div 
          onClick={() => onSelectTab && onSelectTab('profile')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            padding: '0.3rem 0.65rem 0.3rem 0.35rem',
            borderRadius: '999px',
            cursor: 'pointer'
          }}
          title="View Pharmacy Profile"
        >
          <img 
            src={pharmacyProfile?.avatar || "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&q=80&w=300"} 
            alt="Pharmacy Logo"
            style={{ width: '26px', height: '26px', borderRadius: '50%', objectFit: 'cover' }}
          />
          <span style={{ fontSize: '0.76rem', fontWeight: '800', color: '#1e1b4b' }}>
            {lang === 'bn' ? (pharmacyProfile?.name || 'মেডইকো কেয়ার') : (pharmacyProfile?.nameEn || 'MedEco Care')}
          </span>
          <ChevronDown size={12} color="#64748b" />
        </div>

        {/* Logout Button */}
        <button
          onClick={onLogout}
          style={{
            background: '#fee2e2',
            border: '1px solid #fecaca',
            color: '#dc2626',
            borderRadius: '999px',
            padding: '0.4rem 0.85rem',
            fontSize: '0.78rem',
            fontWeight: '800',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            boxShadow: '0 2px 6px rgba(220, 38, 38, 0.1)',
            transition: 'all 0.2s',
            whiteSpace: 'nowrap'
          }}
          title={lang === 'bn' ? "ফার্মেসি পোর্টাল থেকে লগআউট করুন" : "Logout from Pharmacy Portal"}
        >
          <LogOut size={13} />
          <span>{lang === 'bn' ? 'লগআউট' : 'Logout'}</span>
        </button>

      </div>
    </header>
  );
}
