import React, { useState } from 'react';
import { 
  User, 
  Stethoscope, 
  FlaskConical, 
  Building2, 
  Pill, 
  Droplet, 
  Bot, 
  ArrowRight, 
  Sparkles,
  CheckCircle2,
  X
} from 'lucide-react';
import { SERVICES_DATA } from '../data/mockData';

export default function ServicesSection({
  onOpenDoctorSearch,
  onOpenBloodNetwork,
  onOpenHealthcareID,
  onOpenReport,
  onOpenAIModal,
  onNavigateToPortal
}) {
  const [activeModalService, setActiveModalService] = useState(null);

  const iconMap = {
    'serv-patient': User,
    'serv-doctor': Stethoscope,
    'serv-lab': FlaskConical,
    'serv-hospital': Building2,
    'serv-pharmacy': Pill,
    'serv-blood': Droplet,
    'serv-ai': Bot
  };

  const handleCardClick = (service) => {
    if (service.id === 'serv-patient') {
      if (onNavigateToPortal) onNavigateToPortal('patient-portal');
      else onOpenHealthcareID();
    } else if (service.id === 'serv-doctor') {
      if (onNavigateToPortal) onNavigateToPortal('doctor-portal');
      else onOpenDoctorSearch();
    } else if (service.id === 'serv-lab') {
      if (onNavigateToPortal) onNavigateToPortal('diagnostic-portal');
      else onOpenReport();
    } else if (service.id === 'serv-hospital') {
      if (onNavigateToPortal) onNavigateToPortal('hospital-portal');
    } else if (service.id === 'serv-pharmacy') {
      if (onNavigateToPortal) onNavigateToPortal('pharmacy-portal');
    } else if (service.id === 'serv-blood') {
      if (onNavigateToPortal) onNavigateToPortal('blood-portal');
      else onOpenBloodNetwork();
    } else if (service.id === 'serv-ai') {
      onOpenAIModal();
    } else {
      setActiveModalService(service);
    }
  };

  return (
    <section id="services" className="section-wrapper" style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(243, 232, 255, 0.4) 100%)' }}>
      <div className="app-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Sparkles size={15} color="#7928ca" />
            <span>INTELLIGENT HEALTHCARE SERVICES</span>
          </div>
          <h2 className="section-title">
            আমাদের <span className="gradient-text-hero">সেবাসমূহ</span>
          </h2>
          <p className="section-desc">
            রোগী থেকে শুরু করে হাসপাতাল পর্যন্ত প্রতিটি স্তরের জন্য বিশেষায়িত ডিজিটাল স্বাস্থ্য সেবা ও অটোমেশন।
          </p>
        </div>

        {/* 7 Services Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem'
          }}
        >
          {SERVICES_DATA.map((service) => {
            const IconComp = iconMap[service.id] || User;
            return (
              <div
                key={service.id}
                onClick={() => handleCardClick(service)}
                className="glass-card glass-card-interactive service-box"
                style={{
                  padding: '2.2rem 1.8rem',
                  background: 'rgba(255, 255, 255, 0.88)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '290px',
                  border: '1px solid rgba(255, 255, 255, 0.95)',
                  position: 'relative'
                }}
              >
                {/* Background Pastel Aura */}
                <div 
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    background: service.iconBg,
                    filter: 'blur(30px)',
                    zIndex: 0,
                    pointerEvents: 'none'
                  }}
                />

                {/* Card Top */}
                <div style={{ position: 'relative', zIndex: 2 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.4rem' }}>
                    <div 
                      style={{
                        width: '54px',
                        height: '54px',
                        borderRadius: '16px',
                        background: service.iconBg,
                        border: `1.5px solid ${service.accentColor}33`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: `0 8px 18px -4px ${service.accentColor}22`
                      }}
                    >
                      <IconComp size={28} color={service.accentColor} strokeWidth={2.2} />
                    </div>

                    <span 
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: '800',
                        padding: '0.3rem 0.7rem',
                        background: service.iconBg,
                        color: service.accentColor,
                        borderRadius: '999px',
                        border: `1px solid ${service.accentColor}22`
                      }}
                    >
                      {service.badge}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.3rem' }}>
                    {service.title}
                  </h3>
                  <div style={{ fontSize: '0.85rem', fontWeight: '700', color: service.accentColor, marginBottom: '0.9rem' }}>
                    {service.subtitle}
                  </div>

                  <p style={{ fontSize: '0.95rem', color: '#475569', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                    {service.desc}
                  </p>
                </div>

                {/* Card Bottom CTA */}
                <div 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.95rem',
                    fontWeight: '700',
                    color: service.accentColor,
                    position: 'relative',
                    zIndex: 2
                  }}
                  className="service-link"
                >
                  <span>বিস্তারিত দেখুন</span>
                  <ArrowRight size={16} className="service-arrow" />
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Detail Modal if clicked on non-direct service */}
      {activeModalService && (
        <div className="modal-overlay" onClick={() => setActiveModalService(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ padding: '2.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div 
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '14px',
                    background: activeModalService.iconBg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {(() => {
                    const IconC = iconMap[activeModalService.id] || User;
                    return <IconC size={24} color={activeModalService.accentColor} />;
                  })()}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#1e1b4b' }}>
                    {activeModalService.title}
                  </h3>
                  <span style={{ fontSize: '0.85rem', color: activeModalService.accentColor, fontWeight: '700' }}>
                    {activeModalService.subtitle}
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setActiveModalService(null)}
                style={{ background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '36px', height: '36px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <X size={20} color="#64748b" />
              </button>
            </div>

            <p style={{ fontSize: '1.05rem', color: '#334155', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              {activeModalService.desc}
            </p>

            <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0', marginBottom: '1.75rem' }}>
              <div style={{ fontSize: '0.9rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.75rem' }}>
                সিস্টেম সুবিধা:
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.92rem', color: '#475569' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle2 size={16} color="#10b981" /> সেন্ট্রালাইজড ক্লাউড কানেক্টিভিটি
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle2 size={16} color="#10b981" /> এনক্রিপ্টেড ডাটা শেয়ারিং সুবিধা
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle2 size={16} color="#10b981" /> স্বয়ংক্রিয় নোটিফিকেশন ও অ্যালার্ট সিস্টেম
                </li>
              </ul>
            </div>

            <button 
              onClick={() => setActiveModalService(null)}
              className="btn-primary-gradient"
              style={{ width: '100%' }}
            >
              পোর্টাল এক্সেস করুন
            </button>
          </div>
        </div>
      )}

      <style>{`
        .service-box:hover .service-arrow {
          transform: translateX(4px);
        }
      `}</style>
    </section>
  );
}
