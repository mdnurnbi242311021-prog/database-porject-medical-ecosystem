import React from 'react';
import { Heart, Activity, Mail, Phone, MapPin, ShieldCheck, Sparkles, Globe, MessageCircle, Send, Share2 } from 'lucide-react';
import { useEcosystem } from '../context/EcosystemContext';

export default function Footer({ onOpenDoctorSearch, onOpenBloodNetwork, onOpenHealthcareID, onOpenReport, onOpenAIModal, onNavigateToPortal }) {
  const { t, language } = useEcosystem();
  const activeLang = language || 'bn';

  return (
    <footer 
      style={{
        background: '#0d081e',
        color: '#ffffff',
        borderTop: '1px solid rgba(139, 92, 246, 0.25)',
        padding: '5rem 0 2rem 0',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Top Ambient Glow */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '2px',
          background: 'linear-gradient(90deg, transparent, #7928ca, #ec4899, #06b6d4, transparent)'
        }}
      />

      <div className="app-container">
        
        {/* Main Footer Container */}
        <div className="footer-grid-container">
          {/* Top/Left: Brand Logo & Mission */}
          <div className="footer-brand-box">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem' }}>
              <div 
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #7928ca, #d946ef)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 15px rgba(121, 40, 202, 0.5)'
                }}
              >
                <Heart size={20} color="#ffffff" fill="#ffffff" />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: '800', letterSpacing: '-0.02em', color: '#ffffff' }}>
                  MEDICAL <span style={{ color: '#d946ef' }}>ECOSYSTEM</span>
                </div>
                <div style={{ fontSize: '0.65rem', color: '#a78bfa', fontWeight: '600' }}>
                  BANGLADESH
                </div>
              </div>
            </div>

            <p className="footer-brand-desc" style={{ fontSize: '0.86rem', color: '#94a3b8', lineHeight: 1.55, marginBottom: '1.15rem' }}>
              {t(
                'বাংলাদেশের জন্য একটি আধুনিক, নিরাপদ ও AI-সংযুক্ত সমন্বিত ডিজিটাল স্বাস্থ্যসেবা প্ল্যাটফর্ম।',
                'A modern, secure and AI-connected unified digital healthcare platform for Bangladesh.'
              )}
            </p>

            <div style={{ display: 'flex', gap: '0.6rem' }} className="footer-social-row">
              {[
                { icon: Globe, href: '#', label: 'Web' },
                { icon: MessageCircle, href: '#', label: 'Chat' },
                { icon: Send, href: '#', label: 'Telegram' },
                { icon: Share2, href: '#', label: 'Share' }
              ].map((s, idx) => {
                const IconC = s.icon;
                return (
                  <a
                    key={idx}
                    href={s.href}
                    title={s.label}
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '8px',
                      background: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#cbd5e1',
                      transition: 'all 0.2s',
                      textDecoration: 'none'
                    }}
                    className="footer-social-btn"
                  >
                    <IconC size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* 4 Side-by-Side Nav Columns: প্ল্যাটফর্ম - সেবা সমূহ - সহায়তা ও নীতি - যোগাযোগ */}
          <div className="footer-nav-columns">
            {/* Column 1: প্ল্যাটফর্ম */}
            <div className="footer-nav-col">
              <h4>{t('প্ল্যাটফর্ম', 'Platform')}</h4>
              <ul>
                <li><button onClick={() => onNavigateToPortal ? onNavigateToPortal('patient-portal') : onOpenHealthcareID()} className="footer-link-btn">{t('রোগী পোর্টাল', 'Patient Portal')}</button></li>
                <li><button onClick={() => onNavigateToPortal ? onNavigateToPortal('doctor-portal') : onOpenDoctorSearch()} className="footer-link-btn">{t('ডাক্তার পোর্টাল', 'Doctor Portal')}</button></li>
                <li><button onClick={() => onNavigateToPortal ? onNavigateToPortal('diagnostic-portal') : onOpenReport()} className="footer-link-btn">{t('ডায়াগনস্টিক ল্যাব', 'Diagnostic Lab')}</button></li>
                <li><button onClick={() => onNavigateToPortal && onNavigateToPortal('hospital-portal')} className="footer-link-btn">{t('স্মার্ট হাসপাতাল', 'Smart Hospital')}</button></li>
                <li><button onClick={() => onNavigateToPortal && onNavigateToPortal('pharmacy-portal')} className="footer-link-btn">{t('ফার্মেসি নেটওয়ার্ক', 'Pharmacy Network')}</button></li>
                <li><button onClick={() => onNavigateToPortal && onNavigateToPortal('admin-portal')} className="footer-link-btn" style={{ color: '#38bdf8' }}>{t('কেন্দ্রীয় এডমিন', 'Central Admin')}</button></li>
              </ul>
            </div>

            {/* Column 2: সেবাসমূহ */}
            <div className="footer-nav-col">
              <h4>{t('সেবা সমূহ', 'Services')}</h4>
              <ul>
                <li><button onClick={onOpenDoctorSearch} className="footer-link-btn">{t('ডাক্তার খুঁজুন', 'Find Doctors')}</button></li>
                <li><button onClick={onOpenDoctorSearch} className="footer-link-btn">{t('অ্যাপয়েন্টমেন্ট', 'Appointments')}</button></li>
                <li><button onClick={onOpenReport} className="footer-link-btn">{t('মেডিকেল রিপোর্ট', 'Medical Reports')}</button></li>
                <li><button onClick={onOpenBloodNetwork} className="footer-link-btn" style={{ color: '#f87171' }}>{t('রক্ত নেটওয়ার্ক', 'Blood Network')}</button></li>
                <li><button onClick={onOpenAIModal} className="footer-link-btn" style={{ color: '#c084fc' }}>{t('AI সহকারী ✦', 'AI Copilot ✦')}</button></li>
              </ul>
            </div>

            {/* Column 3: সহায়তা ও নীতি */}
            <div className="footer-nav-col">
              <h4>{t('সহায়তা ও নীতি', 'Help & Policy')}</h4>
              <ul>
                <li><a href="#faq" className="footer-link">{t('সাহায্য কেন্দ্র', 'Help Center')}</a></li>
                <li><a href="#faq" className="footer-link">{t('FAQ', 'FAQ')}</a></li>
                <li><a href="#privacy" className="footer-link">{t('গোপনীয়তা', 'Privacy')}</a></li>
                <li><a href="#terms" className="footer-link">{t('শর্তাবলী', 'Terms')}</a></li>
                <li><a href="#security" className="footer-link">{t('নিরাপত্তা', 'Security')}</a></li>
              </ul>
            </div>

            {/* Column 4: যোগাযোগ */}
            <div className="footer-nav-col">
              <h4>{t('যোগাযোগ', 'Contact')}</h4>
              <div className="footer-contact-items">
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.4rem' }}>
                  <MapPin size={14} color="#c084fc" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{t('গুলশান-২, ঢাকা', 'Gulshan-2, Dhaka')}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Phone size={14} color="#22d3ee" style={{ flexShrink: 0 }} />
                  <span>+880 9612</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Mail size={14} color="#f472b6" style={{ flexShrink: 0 }} />
                  <span>support@bd</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Safety Notice */}
        <div 
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '2rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            fontSize: '0.82rem',
            color: '#64748b'
          }}
        >
          <div>
            {t('© ২০২৬ MEDICAL ECOSYSTEM। সর্বস্বত্ব সংরক্ষিত।', '© 2026 MEDICAL ECOSYSTEM. All rights reserved.')}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#a78bfa' }}>
            <ShieldCheck size={16} />
            <span>End-to-End Encrypted Healthcare Architecture</span>
          </div>
        </div>

      </div>

      <style>{`
        .footer-link, .footer-link-btn {
          color: #94a3b8;
          text-decoration: none;
          background: none;
          border: none;
          font-family: inherit;
          font-size: inherit;
          cursor: pointer;
          padding: 0;
          text-align: left;
          transition: all 0.2s;
        }
        .footer-link:hover, .footer-link-btn:hover {
          color: #d946ef !important;
          transform: translateX(3px);
        }
        .footer-social-btn:hover {
          background: #7928ca !important;
          color: #ffffff !important;
          border-color: #7928ca !important;
          transform: translateY(-3px);
        }
        @media (max-width: 991px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 3rem !important;
          }
        }
        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
