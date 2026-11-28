import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Search, 
  Stethoscope, 
  Pill, 
  FlaskConical, 
  Bot, 
  Video, 
  Calendar, 
  BarChart3, 
  Clock, 
  FileCheck2, 
  LogOut, 
  ShieldCheck,
  X,
  Sparkles,
  ChevronRight,
  UserCheck
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function DoctorSidebar({ activeTab, setActiveTab, onLogout, onCloseMobile, isMobileOpen }) {
  const { doctor, language, t } = useEcosystem();
  const isEn = language === 'en';

  const navGroups = [
    {
      groupTitle: isEn ? 'Clinical Practice & Queue' : 'ক্লিনিক্যাল প্র্যাকটিস ও সিরিয়াল',
      items: [
        { id: 'dashboard', label: 'ক্লিনিক্যাল ড্যাশবোর্ড', labelEn: 'Dashboard Overview', icon: LayoutDashboard },
        { id: 'queue', label: 'আজকের সিরিয়াল (Queue)', labelEn: "Today's Queue", icon: Users, badge: isEn ? '3 Patients' : '৩ জন' },
        { id: 'lookup', label: 'রোগী অনুসন্ধান (EHR 360°)', labelEn: 'Patient Lookup (EHR 360°)', icon: Search },
        { id: 'clinical', label: 'চেম্বার ওয়ার্কস্পেস (SOAP)', labelEn: 'Clinical Workspace (SOAP)', icon: Stethoscope, badge: 'LIVE' }
      ]
    },
    {
      groupTitle: isEn ? 'Prescriptions & Diagnostics' : 'প্রেসক্রিপশন ও ডায়াগনস্টিক',
      items: [
        { id: 'rx-builder', label: 'প্রেসক্রিপশন বিল্ডার', labelEn: 'Rx Builder', icon: Pill },
        { id: 'test-orders', label: 'ল্যাব ও টেস্ট অর্ডার', labelEn: 'Lab & Test Orders', icon: FlaskConical },
        { id: 'ai-copilot', label: 'AI ক্লিনিক্যাল কোপাইলট', labelEn: 'AI Clinical Copilot', icon: Bot, isAi: true }
      ]
    },
    {
      groupTitle: isEn ? 'Telemedicine & Follow-ups' : 'টেলিমেডিসিন ও ফলো-আপ',
      items: [
        { id: 'telemedicine', label: 'ভিডিও টেলিমেডিসিন', labelEn: 'Video Telemedicine', icon: Video },
        { id: 'follow-ups', label: 'ফলো-আপ শিডিউল', labelEn: 'Follow-up Schedule', icon: Calendar },
        { id: 'analytics', label: 'প্র্যাকটিস অ্যানালিটিক্স', labelEn: 'Practice Analytics', icon: BarChart3 }
      ]
    },
    {
      groupTitle: isEn ? 'Profile & Settings' : 'প্রোফাইল ও সেটিংস',
      items: [
        { id: 'availability', label: 'প্রোফাইল, ছবি, স্বাক্ষর ও সময়সূচি', labelEn: 'Profile, Bio & Schedule', icon: Clock },
        { id: 'audit-log', label: 'ক্লিনিক্যাল অডিট লগ', labelEn: 'Clinical Audit Log', icon: FileCheck2 }
      ]
    }
  ];

  return (
    <>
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
          width: '275px',
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(20px)',
          borderRight: '1px solid rgba(2, 132, 199, 0.15)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '1.25rem 0.85rem',
          height: '100vh',
          position: 'sticky',
          top: 0,
          zIndex: 960,
          transition: 'all 0.3s ease',
          boxShadow: '2px 0 16px rgba(2, 132, 199, 0.04)'
        }}
        className={`doctor-sidebar ${isMobileOpen ? 'mobile-open' : ''}`}
      >
        <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100% - 70px)' }}>
          {/* Brand Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', padding: '0 0.4rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div 
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #0284c7, #7928ca)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(2, 132, 199, 0.35)',
                  color: '#ffffff'
                }}
              >
                <Stethoscope size={20} />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: '900', color: '#1e1b4b', lineHeight: 1.1 }}>
                  DOCTOR <span style={{ color: '#0284c7' }}>EMR</span>
                </div>
                <div style={{ fontSize: '0.65rem', fontWeight: '700', color: '#0284c7' }}>
                  ডাক্তার পোর্টাল (CLINICAL CONSOLE)
                </div>
              </div>
            </div>

            <button 
              onClick={onCloseMobile}
              style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none' }}
              className="sidebar-close-btn"
            >
              <X size={20} color="#64748b" />
            </button>
          </div>

          {/* Doctor Mini Profile Card */}
          <div 
            style={{
              background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
              border: '1px solid #bae6fd',
              borderRadius: '14px',
              padding: '0.65rem 0.75rem',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem'
            }}
          >
            <img 
              src={doctor?.avatar || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=250'} 
              alt={doctor?.name || 'Doctor'} 
              style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #0284c7' }} 
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(doctor?.name || 'Dr')}`;
              }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#1e1b4b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {doctor?.name || 'ডাঃ তানভীর আহমেদ'}
              </div>
              <div style={{ fontSize: '0.68rem', color: '#0369a1', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                <ShieldCheck size={11} color="#059669" />
                <span>{doctor?.bmdcReg || 'BMDC-88412'}</span>
              </div>
            </div>
          </div>

          {/* Categorized Navigation Links List */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', flex: 1, overflowY: 'auto', paddingRight: '4px' }}>
            {navGroups.map((group, gIdx) => (
              <div key={gIdx}>
                <div style={{ fontSize: '0.68rem', fontWeight: '800', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.04em', padding: '0 0.5rem 0.35rem 0.5rem' }}>
                  {group.groupTitle}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                  {group.items.map(item => {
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
                          padding: '0.55rem 0.75rem',
                          borderRadius: '10px',
                          border: 'none',
                          background: isActive ? 'linear-gradient(135deg, #0284c7, #0369a1)' : 'transparent',
                          color: isActive ? '#ffffff' : '#334155',
                          fontSize: '0.83rem',
                          fontWeight: isActive ? '800' : '600',
                          cursor: 'pointer',
                          transition: 'all 0.15s',
                          textAlign: 'left'
                        }}
                        className={`doc-nav-btn ${isActive ? 'active' : 'hover-effect'}`}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                          <IconC size={16} color={isActive ? '#ffffff' : item.isAi ? '#9333ea' : '#64748b'} />
                          <span>{isEn ? item.labelEn : item.label}</span>
                        </div>

                        {item.badge && (
                          <span 
                            style={{
                              fontSize: '0.6rem',
                              padding: '0.1rem 0.35rem',
                              borderRadius: '999px',
                              background: isActive ? 'rgba(255,255,255,0.25)' : '#e0f2fe',
                              color: isActive ? '#ffffff' : '#0369a1',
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
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom Exit */}
        <div style={{ borderTop: '1px solid rgba(226, 232, 240, 0.8)', paddingTop: '0.75rem' }}>
          <button
            onClick={onLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              width: '100%',
              padding: '0.6rem 0.8rem',
              borderRadius: '10px',
              border: 'none',
              background: '#fef2f2',
              color: '#dc2626',
              fontSize: '0.82rem',
              fontWeight: '700',
              cursor: 'pointer'
            }}
          >
            <LogOut size={16} />
            <span>{isEn ? 'Return to Homepage' : 'হোমপেজে ফিরে যান'}</span>
          </button>
        </div>
      </aside>

      <style>{`
        @media (max-width: 1023px) {
          .doctor-sidebar {
            position: fixed !important;
            left: -300px;
            top: 0;
            bottom: 0;
          }
          .doctor-sidebar.mobile-open {
            left: 0 !important;
          }
          .mobile-menu-trigger {
            display: flex !important;
          }
          .sidebar-close-btn {
            display: block !important;
          }
        }
      `}</style>
    </>
  );
}
