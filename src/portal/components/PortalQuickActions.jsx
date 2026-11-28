import React from 'react';
import { 
  UserCheck, 
  CalendarCheck, 
  UploadCloud, 
  Pill, 
  FlaskConical, 
  Droplet, 
  Sparkles, 
  FileText,
  ShieldCheck,
  Stethoscope,
  ArrowRight,
  ClipboardList
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function PortalQuickActions({ onNavigate = () => {}, onOpenUpload = () => {}, onOpenAI = () => {} }) {
  const { 
    patient,
    currentUser,
    prescriptions = [], 
    testRequests = [], 
    patientTestAdvices = [], 
    language 
  } = useEcosystem();

  const isEn = language === 'en';
  const currentPid = (currentUser?.role === 'patient' ? currentUser?.healthcareId : patient?.healthcareId) || patient?.healthcareId;
  const currentPname = (currentUser?.role === 'patient' ? currentUser?.name : patient?.name) || patient?.name;

  const publishedReportsCount = (testRequests || []).filter(t => 
    (!t.healthcareId || t.healthcareId === currentPid || t.patientId === currentPid || (t.patientName && currentPname && t.patientName.includes(currentPname))) &&
    (t.status === 'REPORT_PUBLISHED' || t.status === 'COMPLETED')
  ).length;

  const myAdvices = (patientTestAdvices || []).filter(a => {
    if (!a) return false;
    if (!a.patientHealthcareId && !a.patientName) return true;
    if (currentPid && a.patientHealthcareId && (a.patientHealthcareId === currentPid || a.patientHealthcareId.toLowerCase() === currentPid.toLowerCase())) return true;
    if (currentPname && a.patientName && a.patientName.toLowerCase().includes(currentPname.toLowerCase())) return true;
    return !a.patientHealthcareId || a.patientHealthcareId === 'ME-BD-XXXXXX' || a.patientHealthcareId === 'ME-BD-99482110';
  });

  // 1. Featured Clinical Trio (3 Colorful Landscape Bars)
  const featuredLandscapeActions = [
    {
      id: 'prescriptions',
      title: isEn ? 'Prescriptions & Medicines' : 'প্রেসক্রিপশন ও ওষুধ',
      subtitle: isEn ? 'View digital Rx and active dosages' : 'ডিজিটাল প্রেসক্রিপশন ও ডোজ তালিকা',
      countText: `${prescriptions.length} ${isEn ? 'Active Rx' : 'টি সক্রিয়'}`,
      icon: Pill,
      gradient: 'linear-gradient(135deg, #7c3aed 0%, #9333ea 100%)',
      shadowColor: 'rgba(124, 58, 237, 0.3)',
      action: () => onNavigate('prescriptions')
    },
    {
      id: 'reports',
      title: isEn ? 'Diagnostic Test Reports' : 'টেস্ট রিপোর্ট ও ফলাফল',
      subtitle: isEn ? 'Verified lab reports with pathology sign' : 'ভেরিফাইড ল্যাব ডায়াগনস্টিক রিপোর্ট',
      countText: `${publishedReportsCount} ${isEn ? 'Reports' : 'টি প্রস্তুত'}`,
      icon: FlaskConical,
      gradient: 'linear-gradient(135deg, #0284c7 0%, #0891b2 100%)',
      shadowColor: 'rgba(2, 132, 199, 0.3)',
      action: () => onNavigate('reports')
    },
    {
      id: 'test-advice',
      title: isEn ? "Doctor's Test Advices" : 'ডাক্তারের টেস্ট পরামর্শসমূহ',
      subtitle: isEn ? 'Prescribed lab tests ready for testing' : 'প্রেসক্রাইবকৃত ল্যাব টেস্ট অর্ডার',
      countText: `${myAdvices.length} ${isEn ? 'Advised' : 'টি পরামর্শ'}`,
      icon: Stethoscope,
      gradient: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
      shadowColor: 'rgba(5, 150, 105, 0.3)',
      action: () => {
        const el = document.getElementById('active-test-advices-section');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          el.style.transition = 'box-shadow 0.3s';
          el.style.boxShadow = '0 0 0 3px #10b981';
          setTimeout(() => {
            el.style.boxShadow = '0 4px 15px rgba(0,0,0,0.02)';
          }, 2000);
        } else {
          onNavigate('records');
        }
      }
    }
  ];

  // 2. Other Colorful Quick Action Items
  const standardActions = [
    {
      id: 'doctors',
      title: isEn ? 'Find Doctor' : 'ডাক্তার খুঁজুন',
      subtitle: isEn ? 'Top Specialists' : 'স্পেশালিস্ট চিকিৎসক',
      icon: UserCheck,
      color: '#7928ca',
      bg: '#f3e8ff',
      action: () => onNavigate('doctors')
    },
    {
      id: 'appointments',
      title: isEn ? 'Book Appointment' : 'অ্যাপয়েন্টমেন্ট বুক',
      subtitle: isEn ? 'Chamber & Video' : 'চেম্বার ও অনলাইন',
      icon: CalendarCheck,
      color: '#ec4899',
      bg: '#fce7f3',
      action: () => onNavigate('appointments')
    },
    {
      id: 'upload',
      title: isEn ? 'Upload Report' : 'রিপোর্ট আপলোড',
      subtitle: isEn ? 'PDF & Image Scan' : 'পুরনো প্রেসক্রিপশন',
      icon: UploadCloud,
      color: '#06b6d4',
      bg: '#cffafe',
      action: onOpenUpload
    },
    {
      id: 'blood',
      title: isEn ? 'Blood Network' : 'রক্তের প্রয়োজন',
      subtitle: isEn ? 'Emergency Donor' : 'জরুরি ডোনার খুঁজুন',
      icon: Droplet,
      color: '#ef4444',
      bg: '#fee2e2',
      badge: isEn ? 'SOS' : 'জরুরি',
      action: () => onNavigate('blood')
    },
    {
      id: 'ai',
      title: isEn ? 'AI Assistant' : 'AI সহকারী',
      subtitle: isEn ? 'Symptom & Health' : '২৪/৭ স্মার্ট গাইড',
      icon: Sparkles,
      color: '#d946ef',
      bg: '#fae8ff',
      badge: '24/7',
      action: onOpenAI
    },
    {
      id: 'records',
      title: isEn ? 'Medical Records' : 'মেডিকেল রেকর্ড',
      subtitle: isEn ? 'Central EMR File' : 'পূর্ণাঙ্গ স্বাস্থ্য ফাইল',
      icon: FileText,
      color: '#10b981',
      bg: '#d1fae5',
      action: () => onNavigate('records')
    },
    {
      id: 'privacy',
      title: isEn ? 'Privacy & Consent' : 'প্রাইভেসি ও কনসেন্ট',
      subtitle: isEn ? 'Security Controls' : 'ল্যাব ও ডাক্তার এক্সেস',
      icon: ShieldCheck,
      color: '#6366f1',
      bg: '#e0e7ff',
      action: () => onNavigate('privacy')
    }
  ];

  return (
    <div style={{ margin: '1.25rem 0' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
          {isEn ? 'Quick Actions & Clinical Services' : 'কুইক অ্যাকশন ও ক্লিনিক্যাল সার্ভিস'} <span style={{ fontSize: '0.88rem', color: '#64748b', fontWeight: '600' }}>({isEn ? 'Direct Access' : 'দ্রুত সেবা'})</span>
        </h3>
      </div>

      {/* 1. Featured Landscape Trio (Prescriptions, Test Reports, Doctor's Test Advice) */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '0.85rem',
          marginBottom: '0.9rem'
        }}
      >
        {featuredLandscapeActions.map((item) => {
          const IconComp = item.icon;
          return (
            <div
              key={item.id}
              onClick={item.action}
              style={{
                background: item.gradient,
                color: '#ffffff',
                borderRadius: '18px',
                padding: '1rem 1.15rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.85rem',
                boxShadow: `0 6px 18px ${item.shadowColor}`,
                transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                position: 'relative',
                overflow: 'hidden'
              }}
              className="landscape-featured-card"
            >
              {/* Subtle background glow circle */}
              <div 
                style={{
                  position: 'absolute',
                  right: '-15px',
                  bottom: '-15px',
                  width: '90px',
                  height: '90px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.12)',
                  pointerEvents: 'none'
                }}
              />

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', minWidth: 0 }}>
                <div 
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '13px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    backdropFilter: 'blur(4px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    border: '1px solid rgba(255, 255, 255, 0.3)'
                  }}
                >
                  <IconComp size={22} color="#ffffff" />
                </div>

                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                    <div style={{ fontSize: '0.98rem', fontWeight: '900', color: '#ffffff', lineHeight: 1.2 }}>
                      {item.title}
                    </div>
                  </div>
                  <div style={{ fontSize: '0.74rem', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.15rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.subtitle}
                  </div>
                  <div style={{ fontSize: '0.68rem', fontWeight: '800', background: 'rgba(0, 0, 0, 0.15)', display: 'inline-block', padding: '0.1rem 0.45rem', borderRadius: '999px', marginTop: '0.3rem' }}>
                    ● {item.countText}
                  </div>
                </div>
              </div>

              <div 
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
                className="arrow-circle"
              >
                <ArrowRight size={15} color="#ffffff" />
              </div>
            </div>
          );
        })}
      </div>

      {/* 2. Standard Colorful Quick Actions Grid */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(115px, 1fr))',
          gap: '0.75rem'
        }}
      >
        {standardActions.map(act => {
          const IconComp = act.icon;
          return (
            <div
              key={act.id}
              onClick={act.action}
              style={{
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '0.85rem 0.75rem',
                cursor: 'pointer',
                transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '108px',
                position: 'relative'
              }}
              className="quick-action-item"
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <div 
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '10px',
                    background: act.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <IconComp size={18} color={act.color} />
                </div>

                {act.badge && (
                  <span 
                    style={{
                      fontSize: '0.6rem',
                      fontWeight: '800',
                      padding: '0.12rem 0.4rem',
                      background: act.badge === 'জরুরি' || act.badge === 'SOS' ? '#fee2e2' : '#f3e8ff',
                      color: act.badge === 'জরুরি' || act.badge === 'SOS' ? '#dc2626' : '#7928ca',
                      borderRadius: '999px'
                    }}
                  >
                    {act.badge}
                  </span>
                )}
              </div>

              <div>
                <div style={{ fontSize: '0.86rem', fontWeight: '800', color: '#1e1b4b', lineHeight: 1.2, marginBottom: '0.1rem' }}>
                  {act.title}
                </div>
                <div style={{ fontSize: '0.67rem', color: '#64748b', fontWeight: '600' }}>
                  {act.subtitle}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .landscape-featured-card:hover {
          transform: translateY(-3px);
          filter: brightness(1.04);
        }
        .landscape-featured-card:hover .arrow-circle {
          transform: translateX(3px);
          background: rgba(255, 255, 255, 0.35);
        }
        .arrow-circle {
          transition: all 0.2s;
        }
        .quick-action-item:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 18px -4px rgba(99, 102, 241, 0.12);
          border-color: #c7d2fe;
        }
      `}</style>
    </div>
  );
}
