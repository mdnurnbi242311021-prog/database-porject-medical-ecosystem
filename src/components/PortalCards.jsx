import React from 'react';
import { 
  User,
  Stethoscope, 
  FlaskConical, 
  Building2, 
  Pill, 
  Droplet, 
  Bot, 
  ArrowRight,
  ShieldCheck,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { useEcosystem } from '../context/EcosystemContext';

export default function PortalCards({
  onOpenDoctorSearch,
  onOpenBloodNetwork,
  onOpenReport,
  onOpenAIModal,
  onOpenAuth,
  onNavigateToPortal
}) {
  const { t, language } = useEcosystem();
  const activeLang = language || 'bn';

  const portals = [
    {
      id: 'patient-portal',
      title: 'Patient Portal',
      bengaliTitle: t('রোগী ও নাগরিক পোর্টাল', 'Patient & Citizen Portal'),
      desc: t('ডিজিটাল Healthcare ID, ল্যাব রিপোর্ট ও ই-প্রেসক্রিপশন হিস্ট্রি।', 'Digital Healthcare ID, lab reports & e-prescription history.'),
      icon: User,
      bg: '#fdf2f8',
      border: 'rgba(236, 72, 153, 0.3)',
      color: '#db2777',
      cta: t('রোগী পোর্টাল', 'Patient Portal'),
      action: () => onNavigateToPortal && onNavigateToPortal('patient-portal')
    },
    {
      id: 'blood-portal',
      title: 'Blood Network',
      bengaliTitle: t('রক্তদান নেটওয়ার্ক', 'Blood Network Portal'),
      desc: t('৬৪ জেলার নিবন্ধিত রক্তদাতা ডাটাবেজ ও জরুরি রিকোয়েস্ট।', '64 districts registered blood donor database & emergency requests.'),
      icon: Droplet,
      bg: '#fef2f2',
      border: 'rgba(239, 68, 68, 0.3)',
      color: '#dc2626',
      cta: t('রক্তদান পোর্টাল', 'Blood Portal'),
      action: () => onNavigateToPortal && onNavigateToPortal('blood-portal')
    },
    {
      id: 'doctor-portal',
      title: 'Doctor Portal',
      bengaliTitle: t('ডাক্তার পোর্টাল', 'Doctor Portal'),
      desc: t('বিএমডিসি চিকিৎসকদের ডিজিটাল চেম্বার ও ই-প্রেসক্রিপশন হাব।', 'BMDC certified doctors digital chamber and e-prescription hub.'),
      icon: Stethoscope,
      bg: '#fdf4ff',
      border: 'rgba(217, 70, 239, 0.3)',
      color: '#c026d3',
      cta: t('ডাক্তার পোর্টাল', 'Doctor Portal'),
      action: () => onNavigateToPortal && onNavigateToPortal('doctor-portal')
    },
    {
      id: 'diagnostic-portal',
      title: 'Diagnostic Lab',
      bengaliTitle: t('ডায়াগনস্টিক ল্যাব', 'Diagnostic Lab Portal'),
      desc: t('টেস্ট রেজাল্ট ও রেডিওলজি ইমেজ সরাসরি ক্লাউড সিঙ্ক।', 'Test results & radiology images directly synced to cloud.'),
      icon: FlaskConical,
      bg: '#ecfeff',
      border: 'rgba(6, 182, 212, 0.3)',
      color: '#0891b2',
      cta: t('ল্যাব পোর্টাল', 'Lab Portal'),
      action: () => onNavigateToPortal && onNavigateToPortal('diagnostic-portal')
    },
    {
      id: 'hospital-portal',
      title: 'Smart Hospital',
      bengaliTitle: t('স্মার্ট হাসপাতাল (HIS)', 'Smart Hospital (HIS)'),
      desc: t('জরুরি ভর্তি, আইসিইউ/কেবিন প্রাপ্যতা ও অ্যাম্বুলেন্স ট্র্যাকিং।', 'Emergency admission, ICU/cabin availability & ambulance tracking.'),
      icon: Building2,
      bg: '#ecfdf5',
      border: 'rgba(16, 185, 129, 0.3)',
      color: '#059669',
      cta: t('হাসপাতাল পোর্টাল', 'Hospital Portal'),
      action: () => onNavigateToPortal && onNavigateToPortal('hospital-portal')
    },
    {
      id: 'pharmacy-portal',
      title: 'Smart Pharmacy',
      bengaliTitle: t('মডেল ফার্মেসি (PMS)', 'Model Pharmacy (PMS)'),
      desc: t('ভেরিফায়েড ই-প্রেসক্রিপশন কিউআর কোড যাচাই ও মেডিসিন সেল।', 'Verified e-prescription QR code verification & medicine sales.'),
      icon: Pill,
      bg: '#fffbeb',
      border: 'rgba(245, 158, 11, 0.3)',
      color: '#d97706',
      cta: t('ফার্মেসি পোর্টাল', 'Pharmacy Portal'),
      action: () => onNavigateToPortal && onNavigateToPortal('pharmacy-portal')
    },
    {
      id: 'admin-portal',
      title: 'Central Admin',
      bengaliTitle: t('কেন্দ্রীয় এডমিন কনসোল', 'Central Admin Console'),
      desc: t('জাতীয় স্বাস্থ্যসেবা ইকোসিস্টেমের লাইসেন্স ও অডিট লগ।', 'National healthcare ecosystem licensing & audit logs.'),
      icon: ShieldCheck,
      bg: '#eff6ff',
      border: 'rgba(37, 99, 235, 0.3)',
      color: '#2563eb',
      cta: t('এডমিন পোর্টাল', 'Admin Portal'),
      action: () => onNavigateToPortal && onNavigateToPortal('admin-portal')
    },
    {
      id: 'ai-portal',
      title: 'AI Health Copilot',
      bengaliTitle: t('AI সহকারী ও চ্যাটবট', 'AI Health Copilot & Assistant'),
      desc: t('২৪/৭ এআই ট্রায়াজ, উপসর্গ বিশ্লেষণ ও ল্যাব সামারি।', '24/7 AI triage, symptom assessment & lab report summaries.'),
      icon: Bot,
      bg: '#faf5ff',
      border: 'rgba(168, 85, 247, 0.3)',
      color: '#7e22ce',
      cta: t('AI চ্যাটবট', 'AI Copilot'),
      action: () => onOpenAIModal && onOpenAIModal()
    }
  ];

  return (
    <section className="section-wrapper" id="portals-section" style={{ paddingTop: '3.5rem', paddingBottom: '3.5rem' }}>
      <div id="portals" style={{ position: 'relative', top: '-70px' }} />
      <div className="app-container" style={{ maxWidth: '1380px', margin: '0 auto', padding: '0 1.25rem' }}>
        
        {/* Header */}
        <div className="section-header" style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)', fontWeight: '900', color: '#0f172a', margin: '0 0 0.5rem 0' }}>
            {activeLang === 'bn' ? (
              <>বিশেষায়িত <span className="gradient-text-hero">পোর্টালসমূহ</span></>
            ) : (
              <>Specialized <span className="gradient-text-hero">Healthcare Portals</span></>
            )}
          </h2>
          <p style={{ fontSize: '0.96rem', color: '#64748b', maxWidth: '650px', margin: '0 auto', lineHeight: 1.6 }}>
            {t(
              'স্বাস্থ্যসেবার প্রতিটি স্টেকহোল্ডারের জন্য ডেডিকেটেড ওয়ার্কস্পেস ও ক্লাউড টুলস। নিচের যেকোনো পোর্টালে সরাসরি ক্লিক করে প্রবেশ করুন।',
              'Dedicated workspace and cloud tools for every healthcare stakeholder. Click directly on any portal below to enter.'
            )}
          </p>
        </div>

        {/* Portals 2-Line Compact Grid (4 Columns x 2 Rows on Desktop) */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: '1.25rem'
          }}
          className="portals-2line-grid"
        >
          {portals.map((p) => {
            const IconComp = p.icon;
            return (
              <div
                key={p.id}
                onClick={p.action}
                className="glass-card portal-card-click portal-card-box"
                style={{
                  padding: '1.25rem 1.15rem',
                  background: p.bg,
                  border: `1.5px solid ${p.border}`,
                  borderRadius: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  transition: 'all 0.22s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.03)'
                }}
              >
                <div>
                  {/* Top Row: Icon & Tag */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                    <div 
                      className="portal-icon-wrapper"
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '12px',
                        background: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 3px 10px rgba(0,0,0,0.06)',
                        border: '1px solid rgba(255, 255, 255, 0.9)'
                      }}
                    >
                      <IconComp size={22} color={p.color} />
                    </div>

                    <span 
                      className="portal-tag-pill"
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: '800',
                        padding: '0.2rem 0.55rem',
                        background: '#ffffff',
                        color: p.color,
                        borderRadius: '999px',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
                        border: `1px solid ${p.border}`
                      }}
                    >
                      {p.title}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="portal-card-header-title" style={{ fontSize: '1.08rem', fontWeight: '900', color: '#1e1b4b', margin: '0 0 0.35rem 0', lineHeight: 1.3 }}>
                    {p.bengaliTitle}
                  </h3>

                  {/* Short Description */}
                  <p className="portal-card-desc-text" style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.48, margin: '0 0 1rem 0' }}>
                    {p.desc}
                  </p>
                </div>

                {/* Compact CTA Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    p.action();
                  }}
                  style={{
                    background: '#ffffff',
                    border: `1.5px solid ${p.color}`,
                    borderRadius: '10px',
                    padding: '0.5rem 0.85rem',
                    color: p.color,
                    fontSize: '0.84rem',
                    fontWeight: '800',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.45rem',
                    transition: 'all 0.2s',
                    width: '100%',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.03)'
                  }}
                  className="portal-btn-hover portal-card-btn"
                >
                  <span>{p.cta}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            );
          })}
        </div>

      </div>

      <style>{`
        .portal-card-click:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 30px -8px rgba(0,0,0,0.12) !important;
        }
        .portal-btn-hover:hover {
          background: #7928ca !important;
          border-color: #7928ca !important;
          color: #ffffff !important;
          transform: translateY(-1px);
          box-shadow: 0 6px 14px -3px rgba(121, 40, 202, 0.35) !important;
        }
        @media (max-width: 1100px) {
          .portals-2line-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 1rem !important;
          }
        }
        /* Mobile: Ultra-Clean 2-Column Compact Grid */
        @media (max-width: 768px) {
          .portals-2line-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 0.6rem !important;
          }
          .portal-card-click {
            padding: 0.75rem 0.65rem !important;
            border-radius: 14px !important;
          }
          .portal-card-click h3 {
            font-size: 0.88rem !important;
            margin-bottom: 0.2rem !important;
            line-height: 1.25 !important;
          }
          .portal-card-click p {
            font-size: 0.7rem !important;
            line-height: 1.35 !important;
            margin-bottom: 0.55rem !important;
            display: -webkit-box !important;
            -webkit-line-clamp: 2 !important;
            -webkit-box-orient: vertical !important;
            overflow: hidden !important;
          }
          .portal-card-click .portal-btn-hover {
            padding: 0.35rem 0.55rem !important;
            font-size: 0.74rem !important;
            border-radius: 8px !important;
          }
        }
      `}</style>
    </section>
  );
}

