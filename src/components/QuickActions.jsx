import React from 'react';
import { 
  UserCheck, 
  CalendarCheck, 
  ShieldCheck, 
  FileSpreadsheet, 
  Droplets, 
  Sparkles, 
  ArrowUpRight 
} from 'lucide-react';

export default function QuickActions({
  onOpenDoctorSearch,
  onOpenBooking,
  onOpenHealthcareID,
  onOpenReport,
  onOpenBloodNetwork,
  onOpenAIModal
}) {
  const actions = [
    {
      id: 'doc',
      title: 'ডাক্তার খুঁজুন',
      subtitle: 'Doctor / Specialty',
      icon: UserCheck,
      gradient: 'linear-gradient(135deg, #7928ca, #9333ea)',
      bgLight: '#f5f3ff',
      borderTint: 'rgba(147, 51, 234, 0.25)',
      onClick: onOpenDoctorSearch
    },
    {
      id: 'booking',
      title: 'অ্যাপয়েন্টমেন্ট',
      subtitle: 'Booking & Manage',
      icon: CalendarCheck,
      gradient: 'linear-gradient(135deg, #ec4899, #f43f5e)',
      bgLight: '#fdf2f8',
      borderTint: 'rgba(236, 72, 153, 0.25)',
      onClick: onOpenBooking
    },
    {
      id: 'id',
      title: 'Healthcare ID',
      subtitle: 'Create / Manage',
      icon: ShieldCheck,
      gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
      bgLight: '#eef2ff',
      borderTint: 'rgba(99, 102, 241, 0.25)',
      onClick: onOpenHealthcareID
    },
    {
      id: 'reports',
      title: 'মেডিকেল রিপোর্ট',
      subtitle: 'Reports & Documents',
      icon: FileSpreadsheet,
      gradient: 'linear-gradient(135deg, #06b6d4, #0891b2)',
      bgLight: '#ecfeff',
      borderTint: 'rgba(6, 182, 212, 0.25)',
      onClick: onOpenReport
    },
    {
      id: 'blood',
      title: 'রক্তের প্রয়োজন',
      subtitle: 'Blood Network',
      icon: Droplets,
      gradient: 'linear-gradient(135deg, #ef4444, #dc2626)',
      bgLight: '#fef2f2',
      borderTint: 'rgba(239, 68, 68, 0.25)',
      badge: 'জরুরি',
      onClick: onOpenBloodNetwork
    },
    {
      id: 'ai',
      title: 'AI সহকারী',
      subtitle: 'Ask Anything',
      icon: Sparkles,
      gradient: 'linear-gradient(135deg, #a855f7, #ec4899)',
      bgLight: '#faf5ff',
      borderTint: 'rgba(168, 85, 247, 0.25)',
      badge: '24/7 AI',
      onClick: onOpenAIModal
    }
  ];

  return (
    <section style={{ position: 'relative', marginTop: '-1.5rem', zIndex: 20 }}>
      <div className="app-container">
        <div 
          className="glass-card"
          style={{
            padding: '2.5rem 2rem',
            background: 'rgba(255, 255, 255, 0.92)',
            backdropFilter: 'blur(24px)',
            border: '1px solid rgba(255, 255, 255, 0.95)',
            boxShadow: '0 20px 45px -10px rgba(109, 40, 217, 0.15)'
          }}
        >
          {/* Section Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#7928ca' }} />
                <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#7928ca', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  QUICK ACTIONS
                </span>
              </div>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#1e1b4b' }}>
                আপনি কী করতে চান?
              </h2>
            </div>

            <div style={{ fontSize: '0.9rem', color: '#64748b', fontWeight: '600' }} className="hide-on-mobile">
              তাত্ক্ষণিক স্বাস্থ্যসেবা টুলস ও পোর্টাল এক ক্লিকে
            </div>
          </div>

          {/* 6 Action Cards Grid */}
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
              gap: '1.25rem'
            }}
          >
            {actions.map((act) => {
              const IconComp = act.icon;
              return (
                <div
                  key={act.id}
                  onClick={act.onClick}
                  style={{
                    background: act.bgLight,
                    border: `1px solid ${act.borderTint}`,
                    borderRadius: '20px',
                    padding: '1.4rem 1.15rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    minHeight: '140px'
                  }}
                  className="quick-action-card"
                >
                  {/* Top Bar with Icon and Optional Badge */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <div 
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '14px',
                        background: act.gradient,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 8px 16px -4px rgba(0,0,0,0.15)'
                      }}
                    >
                      <IconComp size={22} color="#ffffff" />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      {act.badge && (
                        <span 
                          style={{
                            fontSize: '0.65rem',
                            fontWeight: '800',
                            padding: '0.2rem 0.45rem',
                            background: act.badge === 'জরুরি' ? '#fee2e2' : '#f3e8ff',
                            color: act.badge === 'জরুরি' ? '#dc2626' : '#7928ca',
                            borderRadius: '999px'
                          }}
                        >
                          {act.badge}
                        </span>
                      )}
                      <ArrowUpRight size={18} color="#94a3b8" className="action-arrow" />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <div style={{ fontSize: '1.08rem', fontWeight: '800', color: '#1e1b4b', lineHeight: 1.25, marginBottom: '0.2rem' }}>
                      {act.title}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: '600' }}>
                      {act.subtitle}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>

      <style>{`
        .quick-action-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 30px -8px rgba(109, 40, 217, 0.18);
          border-color: #a855f7;
          background: #ffffff;
        }
        .quick-action-card:hover .action-arrow {
          color: #7928ca;
          transform: translate(2px, -2px);
        }
        @media (max-width: 640px) {
          .hide-on-mobile {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
