import React from 'react';
import { 
  LayoutDashboard, 
  User, 
  ShieldCheck, 
  Search, 
  Calendar, 
  FileText, 
  Pill, 
  FlaskConical, 
  UploadCloud, 
  Droplet, 
  Bot, 
  Clock, 
  Lock, 
  Settings, 
  LogOut, 
  Heart,
  X,
  Sparkles
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function PortalSidebar({ activeTab, setActiveTab, onLogout, onCloseMobile, isMobileOpen }) {
  const { language, t } = useEcosystem();
  const isEn = language === 'en';

  const navItems = [
    { id: 'dashboard', label: 'ড্যাশবোর্ড', labelEn: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'আমার প্রোফাইল', labelEn: 'My Profile', icon: User },
    { id: 'id-card', label: 'হেলথকেয়ার আইডি', labelEn: 'Healthcare ID Card', icon: ShieldCheck },
    { id: 'doctors', label: 'ডাক্তার খুঁজুন', labelEn: 'Find Doctors', icon: Search },
    { id: 'appointments', label: 'অ্যাপয়েন্টমেন্ট', labelEn: 'Appointments', icon: Calendar },
    { id: 'records', label: 'মেডিকেল রেকর্ড', labelEn: 'Medical Records', icon: FileText },
    { id: 'prescriptions', label: 'প্রেসক্রিপশন', labelEn: 'Prescriptions', icon: Pill },
    { id: 'reports', label: 'টেস্ট রিপোর্ট', labelEn: 'Lab & Diagnostic Reports', icon: FlaskConical },
    { id: 'upload', label: 'ডকুমেন্ট আপলোড', labelEn: 'Upload Scans & Docs', icon: UploadCloud },
    { id: 'blood', label: 'রক্ত নেটওয়ার্ক', labelEn: 'Blood Network', icon: Droplet, badgeColor: '#ef4444' },
    { id: 'ai', label: 'AI সহকারী', labelEn: 'AI Health Assistant', icon: Bot, isAi: true },
    { id: 'medicine', label: 'ওষুধ রিমাইন্ডার', labelEn: 'Medicine Tracker', icon: Clock },
    { id: 'privacy', label: 'প্রাইভেসি ও অনুমতি', labelEn: 'Privacy & Access', icon: Lock },
    { id: 'settings', label: 'সেটিংস', labelEn: 'Settings', icon: Settings }
  ];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isMobileOpen && (
        <div 
          onClick={onCloseMobile}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.4)',
            backdropFilter: 'blur(4px)',
            zIndex: 950
          }}
          className="lg-hidden"
        />
      )}

      <aside 
        style={{
          width: '260px',
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          borderRight: '1px solid rgba(139, 92, 246, 0.15)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '1.5rem 1rem',
          height: '100vh',
          position: 'sticky',
          top: 0,
          zIndex: 960,
          transition: 'all 0.3s ease'
        }}
        className={`portal-sidebar ${isMobileOpen ? 'mobile-open' : ''}`}
      >
        {/* Top Logo & Portal Badge */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', padding: '0 0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div 
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #7928ca, #ec4899)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(121, 40, 202, 0.35)'
                }}
              >
                <Heart size={20} color="#ffffff" fill="#ffffff" />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: '800', color: '#1e1b4b', lineHeight: 1.1 }}>
                  MEDICAL <span style={{ color: '#d946ef' }}>ECO</span>
                </div>
                <div style={{ fontSize: '0.65rem', fontWeight: '700', color: '#7928ca' }}>
                  {isEn ? 'PATIENT & CITIZEN' : 'রোগী পোর্টাল (PATIENT)'}
                </div>
              </div>
            </div>

            {/* Mobile close button */}
            <button 
              onClick={onCloseMobile}
              style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none' }}
              className="sidebar-close-btn"
            >
              <X size={20} color="#64748b" />
            </button>
          </div>

          {/* Navigation Links List */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', maxHeight: 'calc(100vh - 170px)', overflowY: 'auto', paddingRight: '4px' }}>
            {navItems.map(item => {
              const IconC = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (onCloseMobile) onCloseMobile();
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '12px',
                    border: 'none',
                    background: isActive ? 'linear-gradient(135deg, #7928ca, #9333ea)' : 'transparent',
                    color: isActive ? '#ffffff' : '#334155',
                    fontSize: '0.88rem',
                    fontWeight: isActive ? '700' : '600',
                    cursor: 'pointer',
                    transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                    textAlign: 'left'
                  }}
                  className={`nav-btn ${isActive ? 'active' : 'hover-effect'}`}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <IconC size={18} color={isActive ? '#ffffff' : item.isAi ? '#9333ea' : '#64748b'} />
                    <span>{isEn ? item.labelEn : item.label}</span>
                  </div>

                  {item.badge && (
                    <span 
                      style={{
                        fontSize: '0.62rem',
                        padding: '0.1rem 0.4rem',
                        borderRadius: '999px',
                        background: isActive ? 'rgba(255,255,255,0.25)' : '#f3e8ff',
                        color: isActive ? '#ffffff' : '#7928ca',
                        fontWeight: '800'
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      <style>{`
        .hover-effect:hover {
          background: rgba(147, 51, 234, 0.08) !important;
          color: #7928ca !important;
        }
        @media (max-width: 1023px) {
          .portal-sidebar {
            position: fixed !important;
            left: -280px;
            top: 0;
            bottom: 0;
          }
          .portal-sidebar.mobile-open {
            left: 0 !important;
          }
          .sidebar-close-btn {
            display: block !important;
          }
        }
      `}</style>
    </>
  );
}
