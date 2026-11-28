import React from 'react';
import { 
  LayoutDashboard, 
  Search, 
  Flame, 
  Heart, 
  FileText, 
  Users, 
  History, 
  ShieldCheck, 
  Tent, 
  Bell, 
  Bot, 
  BarChart3, 
  ShieldAlert, 
  Lock, 
  User, 
  Settings, 
  LogOut,
  Droplet,
  Award,
  Sparkles 
} from 'lucide-react';

export default function BloodSidebar({
  activeTab = 'dashboard',
  setActiveTab,
  lang = 'bn',
  emergencyCount = 0,
  donorProfile,
  onOpenAI,
  onLogout,
  isMobileOpen = false,
  onCloseMobile
}) {
  const navItems = [
    { id: 'dashboard', labelBn: 'ড্যাশবোর্ড', labelEn: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', labelBn: 'আমার প্রোফাইল ও তথ্য', labelEn: 'My Profile & Info', icon: User, badge: 'Setup', badgeColor: '#059669' },
    { id: 'find-donor', labelBn: 'ডোনার খুঁজুন', labelEn: 'Find Donor', icon: Search, badge: 'AI Match' },
    { id: 'emergency-requests', labelBn: 'জরুরি রক্তের অনুরোধ', labelEn: 'Emergency Requests', icon: Flame, badge: `${emergencyCount} টি`, badgeColor: '#ef4444' },
    { id: 'my-donations', labelBn: 'আমার রক্তদান', labelEn: 'My Donations', icon: Heart, badge: 'Active' },
    { id: 'my-requests', labelBn: 'আমার রক্তের অনুরোধ', labelEn: 'My Blood Requests', icon: FileText },
    { id: 'donor-network', labelBn: 'ডোনার নেটওয়ার্ক', labelEn: 'Donor Network', icon: Users },
    { id: 'history', labelBn: 'রক্তদানের ইতিহাস', labelEn: 'Donation History', icon: History },
    { id: 'eligibility', labelBn: 'রক্তদানের যোগ্যতা', labelEn: 'Eligibility', icon: ShieldCheck },
    { id: 'camps', labelBn: 'রক্তদান ক্যাম্প', labelEn: 'Blood Camps', icon: Tent, badge: '2 টি' },
    { id: 'notifications', labelBn: 'নোটিফিকেশন', labelEn: 'Notifications', icon: Bell },
    { id: 'ai-assistant', labelBn: 'AI রক্ত সহকারী', labelEn: 'AI Blood Assistant', icon: Bot, isAi: true },
    { id: 'analytics', labelBn: 'অ্যানালিটিক্স', labelEn: 'Analytics', icon: BarChart3 },
    { id: 'moderation', labelBn: 'অ্যাডমিন ও ভেরিফিকেশন', labelEn: 'Moderation', icon: ShieldAlert },
    { id: 'audit-log', labelBn: 'ডিজিটাল অডিট লগ', labelEn: 'Audit Log', icon: Lock },
    { id: 'settings', labelBn: 'সেটিংস', labelEn: 'Settings', icon: Settings }
  ];

  return (
    <>
      {isMobileOpen && (
        <div 
          onClick={onCloseMobile}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.5)',
            backdropFilter: 'blur(4px)',
            zIndex: 998
          }}
        />
      )}
      <aside
        className={`blood-sidebar ${isMobileOpen ? 'mobile-open' : ''}`}
        style={{
          width: '230px',
          minWidth: '230px',
          background: '#ffffff',
          borderRight: '1px solid #e2e8f0',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%',
          boxShadow: '2px 0 12px rgba(0, 0, 0, 0.02)',
          zIndex: 999
        }}
      >
      {/* 1. Header / Logo */}
      <div style={{ padding: '0.85rem 1rem 0.75rem', borderBottom: '1px solid #f1f5f9' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <div 
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 3px 8px rgba(239, 68, 68, 0.25)'
            }}
          >
            <Droplet size={16} />
          </div>
          <div>
            <div style={{ fontSize: '0.62rem', fontWeight: '800', color: '#dc2626', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              MEDICAL ECOSYSTEM
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: '900', color: '#1e1b4b', lineHeight: 1.1 }}>
              Blood Network
            </div>
          </div>
        </div>
      </div>

      {/* 2. Navigation Items */}
      <div 
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '0.55rem 0.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.15rem'
        }}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'ai-assistant') {
                  onOpenAI();
                } else {
                  setActiveTab(item.id);
                }
              }}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.42rem 0.65rem',
                borderRadius: '8px',
                border: 'none',
                background: isActive 
                  ? 'linear-gradient(135deg, #eff6ff 0%, #fee2e2 100%)' 
                  : 'transparent',
                color: isActive ? '#dc2626' : '#475569',
                fontWeight: isActive ? '800' : '600',
                fontSize: '0.74rem',
                cursor: 'pointer',
                transition: 'all 0.15s',
                textAlign: 'left',
                borderLeft: isActive ? '3px solid #dc2626' : '3px solid transparent'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Icon size={14} color={isActive ? '#dc2626' : item.isAi ? '#7928ca' : '#64748b'} />
                <span>{lang === 'bn' ? item.labelBn : item.labelEn}</span>
              </div>

              {item.badge && (
                <span 
                  style={{
                    background: item.badgeColor ? `${item.badgeColor}15` : '#f1f5f9',
                    color: item.badgeColor || '#475569',
                    border: `1px solid ${item.badgeColor ? `${item.badgeColor}30` : '#e2e8f0'}`,
                    padding: '0.08rem 0.35rem',
                    borderRadius: '999px',
                    fontSize: '0.6rem',
                    fontWeight: '800'
                  }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* 3. Footer / Donor Profile Summary & Logout */}
      <div style={{ padding: '0.65rem 0.75rem', borderTop: '1px solid #f1f5f9', background: '#fafaf9' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.45rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Award size={14} color="#d97706" />
            <div style={{ fontSize: '0.68rem', color: '#1e1b4b', fontWeight: '800' }}>
              {donorProfile?.badge || 'Silver Hero 🥈'}
            </div>
          </div>
          <span style={{ fontSize: '0.64rem', color: '#059669', fontWeight: '800' }}>
            {donorProfile?.totalDonations || 4} টি রক্তদান
          </span>
        </div>

        <button
          onClick={onLogout}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.35rem',
            padding: '0.35rem',
            borderRadius: '6px',
            border: '1px solid #e2e8f0',
            background: '#ffffff',
            color: '#64748b',
            fontSize: '0.7rem',
            fontWeight: '700',
            cursor: 'pointer'
          }}
        >
          <LogOut size={12} />
          <span>লগআউট</span>
        </button>
      </div>

    </aside>
    </>
  );
}
