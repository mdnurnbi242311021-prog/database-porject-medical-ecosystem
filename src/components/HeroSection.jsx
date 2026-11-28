import React from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  ArrowRight,
  Search,
  Calendar, 
  Droplet
} from 'lucide-react';
import Hero3DVisual from './Hero3DVisual';
import HomepageQuickSearch from './HomepageQuickSearch';
import { useEcosystem } from '../context/EcosystemContext';

export default function HeroSection({ 
  onOpenDoctorSearch,
  onOpenHealthcareID, 
  onOpenAIModal, 
  onOpenReport, 
  onOpenBooking,
  onOpenBloodNetwork,
  onVerifyHealthcareID,
  onNavigateToPortal,
  currentLang 
}) {
  const { t, language } = useEcosystem();
  const activeLang = language || currentLang || 'bn';

  const handleScrollToPortals = () => {
    const el = document.getElementById('portals-section') || document.getElementById('portals');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      style={{
        position: 'relative',
        paddingTop: '4.85rem',
        paddingBottom: '2.5rem',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #f8f6ff 0%, #fdfcff 40%, #f4f8ff 100%)'
      }}
    >
      <div className="app-container" style={{ maxWidth: '1380px', margin: '0 auto', padding: '0 1.25rem' }}>
        
        {/* =========================================================================
            TOP SECTION: REALISTIC 3D HERO BANNER (COMPACT CARD)
            ========================================================================= */}
        <div 
          style={{
            position: 'relative',
            borderRadius: '26px',
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.96) 0%, rgba(248, 244, 255, 0.9) 50%, rgba(240, 249, 255, 0.96) 100%)',
            border: '1.5px solid rgba(255, 255, 255, 0.95)',
            boxShadow: '0 18px 50px -15px rgba(121, 40, 202, 0.12), inset 0 0 35px rgba(255, 255, 255, 0.8)',
            padding: '1.75rem 2.25rem 1.65rem 2.25rem',
            marginBottom: '1.35rem',
            overflow: 'hidden'
          }}
          className="hero-banner-card"
        >
          {/* Ambient Radial Lighting */}
          <div 
            style={{
              position: 'absolute',
              top: '-15%',
              left: '-5%',
              width: '460px',
              height: '460px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(168, 85, 247, 0.18) 0%, transparent 70%)',
              filter: 'blur(55px)',
              pointerEvents: 'none'
            }}
          />
          <div 
            style={{
              position: 'absolute',
              bottom: '-15%',
              right: '25%',
              width: '460px',
              height: '460px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(6, 182, 212, 0.16) 0%, transparent 70%)',
              filter: 'blur(55px)',
              pointerEvents: 'none'
            }}
          />

          {/* 2-Column Banner Grid */}
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 1fr)',
              gap: '1.75rem',
              alignItems: 'center',
              position: 'relative',
              zIndex: 5
            }}
            className="hero-grid-2col"
          >
            {/* LEFT COLUMN: BRANDING, BENGALI/ENGLISH HEADLINE & START ACTION */}
            <div style={{ paddingRight: '0.25rem' }}>
              
              {/* 1. Brand Title: MEDICAL ECOSYSTEM */}
              <div 
                className="hero-brand-badge"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  fontSize: 'clamp(1.3rem, 2.2vw, 1.7rem)',
                  fontWeight: '900',
                  letterSpacing: '0.04em',
                  background: 'linear-gradient(135deg, #7928ca 0%, #9333ea 50%, #0284c7 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textTransform: 'uppercase',
                  marginBottom: '0.65rem'
                }}
              >
                <Sparkles size={22} color="#9333ea" />
                <span>MEDICAL ECOSYSTEM</span>
              </div>

              {/* 2. Main Headline (Bilingual 2-line layout) */}
              <h1 
                className="hero-main-title"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.75rem, 2.7vw, 2.45rem)',
                  fontWeight: '900',
                  lineHeight: 1.32,
                  color: '#0f172a',
                  marginBottom: '0.85rem',
                  letterSpacing: '-0.02em',
                  maxWidth: '680px'
                }}
              >
                {activeLang === 'bn' ? (
                  <>
                    <span style={{ display: 'block' }}>এক ক্লিকেই স্মার্ট স্বাস্থ্যসেবা —</span>
                    <span style={{ display: 'block' }}>
                      পুরো বাংলাদেশে সংযুক্ত{' '}
                      <span 
                        style={{ 
                          background: 'linear-gradient(135deg, #c026d3 0%, #db2777 100%)', 
                          WebkitBackgroundClip: 'text', 
                          WebkitTextFillColor: 'transparent' 
                        }}
                      >
                        ডিজিটাল কেয়ার
                      </span>
                    </span>
                  </>
                ) : (
                  <>
                    <span style={{ display: 'block' }}>Smart Healthcare in One Click —</span>
                    <span style={{ display: 'block' }}>
                      Connected Across Bangladesh with{' '}
                      <span 
                        style={{ 
                          background: 'linear-gradient(135deg, #c026d3 0%, #db2777 100%)', 
                          WebkitBackgroundClip: 'text', 
                          WebkitTextFillColor: 'transparent' 
                        }}
                      >
                        Digital Care
                      </span>
                    </span>
                  </>
                )}
              </h1>

              {/* 3. Subtitle (Bilingual) */}
              <p 
                className="hero-sub-text"
                style={{
                  fontSize: 'clamp(0.98rem, 1.3vw, 1.12rem)',
                  lineHeight: 1.65,
                  color: '#334155',
                  marginBottom: '1.5rem',
                  maxWidth: '580px',
                  fontWeight: '600'
                }}
              >
                {t(
                  'রোগী, বিএমডিসি নিবন্ধিত ডাক্তার, ডায়াগনস্টিক ল্যাব, স্মার্ট হাসপাতাল, ফার্মেসি এবং রক্তদাতাদের এক নিরাপদ, এআই-সংযুক্ত ইকোসিস্টেমে তাৎক্ষণিক সংযোগ।',
                  'Instant unified connection for patients, BMDC verified doctors, diagnostic labs, smart hospitals, pharmacies, and blood donors in one secure, AI-powered ecosystem.'
                )}
              </p>

              {/* Action Button: Start Button */}
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button
                  className="hero-start-btn"
                  onClick={handleScrollToPortals}
                  style={{
                    padding: '0.8rem 1.85rem',
                    borderRadius: '999px',
                    background: 'linear-gradient(135deg, #7928ca 0%, #9333ea 50%, #ec4899 100%)',
                    color: '#ffffff',
                    fontWeight: '900',
                    fontSize: '1rem',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    boxShadow: '0 8px 25px rgba(121, 40, 202, 0.38)',
                    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                  title={t("বিশেষায়িত পোর্টালসমূহে যান", "Explore specialized healthcare portals")}
                >
                  <span>{t('শুরু করুন', 'Get Started')}</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

            {/* RIGHT COLUMN: LARGER 3D ISOMETRIC VISUAL (PRESERVED FULL SIZE) */}
            <div style={{ position: 'relative', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Hero3DVisual 
                onOpenReport={onOpenReport}
                onOpenID={onOpenHealthcareID}
                onOpenBooking={onOpenBooking}
                onOpenAIModal={onOpenAIModal}
              />
            </div>
          </div>
        </div>

        {/* =========================================================================
            BOTTOM SECTION: FULL-WIDTH VIBRANT SEARCH & FILTER CONSOLE
            ========================================================================= */}
        <div style={{ position: 'relative', zIndex: 20, width: '100%' }}>
          <HomepageQuickSearch 
            onVerifyHealthcareID={onVerifyHealthcareID}
            onOpenBooking={onOpenBooking}
            onOpenBloodNetwork={onOpenBloodNetwork}
            onNavigateToPortal={onNavigateToPortal}
          />
        </div>

      </div>

      <style>{`
        @media (max-width: 1024px) {
          .hero-banner-card {
            padding: 2rem 1.5rem !important;
          }
          .hero-grid-2col {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
        @media (max-width: 640px) {
          .hero-banner-card {
            padding: 1.5rem 1rem !important;
          }
        }
      `}</style>
    </section>
  );
}
