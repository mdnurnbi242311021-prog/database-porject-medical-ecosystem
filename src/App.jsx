import React, { useState, useEffect, Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PortalCards from './components/PortalCards';
import FinalCTASection from './components/FinalCTASection';
import Footer from './components/Footer';

// Context Provider
import { EcosystemProvider, useEcosystem } from './context/EcosystemContext';

// Lazy-loaded Heavy Homepage Sections & Floating AI
const UniversalAISection = lazy(() => import('./components/UniversalAISection'));
const EcosystemDiagram = lazy(() => import('./components/EcosystemDiagram'));
const FloatingAIRobot = lazy(() => import('./components/FloatingAIRobot'));

// Lazy-loaded Specialized Portals (keeps initial homepage bundle ultra-fast!)
const PatientPortal = lazy(() => import('./portal/PatientPortal'));
const DoctorPortal = lazy(() => import('./doctor/DoctorPortal'));
const DiagnosticPortal = lazy(() => import('./diagnostic/DiagnosticPortal'));
const PharmacyPortal = lazy(() => import('./pharmacy/PharmacyPortal'));
const HospitalPortal = lazy(() => import('./hospital/HospitalPortal'));
const BloodPortal = lazy(() => import('./blood/BloodPortal'));
const AdminPortal = lazy(() => import('./admin/AdminPortal'));
const PortalGatekeeper = lazy(() => import('./components/auth/PortalGatekeeper'));

// Lazy-loaded Interactive Modals (loaded only when opened!)
const DoctorSearchModal = lazy(() => import('./components/modals/DoctorSearchModal'));
const HealthcareIDModal = lazy(() => import('./components/modals/HealthcareIDModal'));
const BloodNetworkModal = lazy(() => import('./components/modals/BloodNetworkModal'));
const ReportAnalyzerModal = lazy(() => import('./components/modals/ReportAnalyzerModal'));
const AppointmentBookingModal = lazy(() => import('./components/modals/AppointmentBookingModal'));
const AuthModal = lazy(() => import('./components/modals/AuthModal'));
const PublicHealthVerificationModal = lazy(() => import('./components/modals/PublicHealthVerificationModal'));
const EmergencyDispatchModal = lazy(() => import('./components/modals/EmergencyDispatchModal'));

function PortalLoadingFallback() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.85rem',
      background: 'linear-gradient(135deg, #f5f2fe 0%, #eef2ff 100%)',
      color: '#1e1b4b',
      fontWeight: '700'
    }}>
      <div style={{
        width: '42px',
        height: '42px',
        borderRadius: '50%',
        border: '4px solid rgba(121, 40, 202, 0.18)',
        borderTopColor: '#7928ca',
        animation: 'spin 0.7s linear infinite'
      }} />
      <div style={{ fontSize: '0.95rem' }}>পোর্টাল লোড হচ্ছে...</div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export default function App() {
  const [currentView, setCurrentView] = useState(() => {
    try {
      const validPortals = ['home', 'patient-portal', 'doctor-portal', 'diagnostic-portal', 'pharmacy-portal', 'hospital-portal', 'blood-portal', 'admin-portal'];

      // Check if user is actively authenticated
      const session = localStorage.getItem('me_auth_session');
      if (session) {
        const u = JSON.parse(session);
        const role = (u.role || '').toLowerCase().trim();

        // 1. Direct hash in URL takes priority for authenticated users
        const hash = window.location.hash.replace('#', '').trim();
        if (hash && validPortals.includes(hash) && hash !== 'home') {
          return hash;
        }

        // 2. Active portal saved in localStorage for authenticated users
        const savedPortal = localStorage.getItem('me_active_portal');
        if (savedPortal && validPortals.includes(savedPortal) && savedPortal !== 'home') {
          return savedPortal;
        }

        // 3. Fallback to authenticated user's role portal
        if (role === 'doctor') return 'doctor-portal';
        if (role === 'diagnostic' || role === 'lab' || role === 'diagnostic_center') return 'diagnostic-portal';
        if (role === 'pharmacy') return 'pharmacy-portal';
        if (role === 'hospital') return 'hospital-portal';
        if (role === 'blood' || role === 'donor' || role === 'blood_donor') return 'blood-portal';
        if (role === 'admin' || role === 'super_admin') return 'admin-portal';
        if (role === 'patient') return 'patient-portal';
      }

      // If NOT logged in: ALWAYS start on 'home' (public homepage first, never portal dashboard)
      return 'home';
    } catch {}
    return 'home';
  });

  const [lang, setLang] = useState('bn');
  
  // Listen for browser Back/Forward & direct URL hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').trim();
      const validPortals = ['home', 'patient-portal', 'doctor-portal', 'diagnostic-portal', 'pharmacy-portal', 'hospital-portal', 'blood-portal', 'admin-portal'];
      if (hash && validPortals.includes(hash)) {
        setCurrentView(hash);
        try {
          localStorage.setItem('me_active_portal', hash);
        } catch {}
      } else if (hash === 'home') {
        setCurrentView('home');
        try {
          localStorage.setItem('me_active_portal', 'home');
        } catch {}
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Synchronize URL hash and localStorage whenever currentView changes
  useEffect(() => {
    try {
      if (currentView && currentView !== 'home') {
        localStorage.setItem('me_active_portal', currentView);
        if (window.location.hash.replace('#', '') !== currentView) {
          window.location.hash = currentView;
        }
      } else if (currentView === 'home') {
        window.scrollTo(0, 0);
      }
    } catch {}
  }, [currentView]);

  // Modal states
  const [isDoctorSearchOpen, setIsDoctorSearchOpen] = useState(false);
  const [isHealthcareIDOpen, setIsHealthcareIDOpen] = useState(false);
  const [isBloodNetworkOpen, setIsBloodNetworkOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedBookingDoctor, setSelectedBookingDoctor] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authRole, setAuthRole] = useState('patient');
  const [authInitialMode, setAuthInitialMode] = useState('register');
  const [isPublicVerificationOpen, setIsPublicVerificationOpen] = useState(false);
  const [verifiedPatientData, setVerifiedPatientData] = useState(null);
  const [isSOSOpen, setIsSOSOpen] = useState(false);

  const normalizeViewName = (view) => {
    if (!view) return 'home';
    const v = String(view).toLowerCase().trim();
    if (v === 'home') return 'home';
    const map = {
      'patient': 'patient-portal',
      'patient-portal': 'patient-portal',
      'doctor': 'doctor-portal',
      'doctor-portal': 'doctor-portal',
      'diagnostic': 'diagnostic-portal',
      'diagnostic-portal': 'diagnostic-portal',
      'lab': 'diagnostic-portal',
      'pharmacy': 'pharmacy-portal',
      'pharmacy-portal': 'pharmacy-portal',
      'hospital': 'hospital-portal',
      'hospital-portal': 'hospital-portal',
      'blood': 'blood-portal',
      'blood-portal': 'blood-portal',
      'donor': 'blood-portal',
      'blood_donor': 'blood-portal',
      'admin': 'admin-portal',
      'admin-portal': 'admin-portal'
    };
    return map[v] || (v.endsWith('-portal') ? v : `${v}-portal`);
  };

  const navigateToView = (view) => {
    const targetView = normalizeViewName(view);
    setCurrentView(targetView);
    try {
      if (targetView === 'home') {
        localStorage.setItem('me_active_portal', 'home');
        if (window.location.hash) {
          window.history.replaceState(null, '', window.location.pathname);
        }
      } else {
        localStorage.setItem('me_active_portal', targetView);
        window.location.hash = targetView;
      }
    } catch {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAuth = (roleOrMode = 'patient', initialMode = null) => {
    if (roleOrMode === 'login' || roleOrMode === 'register') {
      setAuthRole('patient');
      setAuthInitialMode(roleOrMode);
    } else {
      const validRoles = ['patient', 'doctor', 'diagnostic', 'hospital', 'pharmacy', 'blood', 'admin'];
      const targetRole = validRoles.includes(roleOrMode) ? roleOrMode : 'patient';
      setAuthRole(targetRole);
      setAuthInitialMode(initialMode || 'register');
    }
    setIsAuthOpen(true);
  };

  const handleAuthSuccess = (role) => {
    const targetPortal = normalizeViewName(role || authRole || 'patient');
    navigateToView(targetPortal);
  };

  const handleOpenAI = () => {
    window.dispatchEvent(new CustomEvent('open_ai_chat'));
  };

// 1. Global Ecosystem Quick Role Switcher Floating Bar (Fully Bilingual)
function GlobalRoleSwitcher({ currentView, navigateToView }) {
  const { t } = useEcosystem();

  return (
    <div 
      style={{
        position: 'fixed',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        background: 'rgba(30, 27, 75, 0.94)',
        backdropFilter: 'blur(16px)',
        borderRadius: '999px',
        padding: '0.35rem 0.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.35rem',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.35)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        maxWidth: '95vw',
        overflowX: 'auto'
      }}
      className="ecosystem-role-switcher"
    >
      <button
        onClick={() => navigateToView('home')}
        style={{
          background: currentView === 'home' ? 'linear-gradient(135deg, #7928ca, #ec4899)' : 'transparent',
          color: '#ffffff',
          border: 'none',
          borderRadius: '999px',
          padding: '0.45rem 0.95rem',
          fontSize: '0.78rem',
          fontWeight: '800',
          cursor: 'pointer',
          transition: 'all 0.2s',
          whiteSpace: 'nowrap',
          boxShadow: currentView === 'home' ? '0 2px 8px rgba(121, 40, 202, 0.5)' : 'none'
        }}
      >
        {t('🌐 হোমপেজ', '🌐 Homepage')}
      </button>

      <button
        onClick={() => navigateToView('patient-portal')}
        style={{
          background: currentView === 'patient-portal' ? 'linear-gradient(135deg, #7928ca, #9333ea)' : 'transparent',
          color: '#ffffff',
          border: 'none',
          borderRadius: '999px',
          padding: '0.45rem 0.95rem',
          fontSize: '0.78rem',
          fontWeight: '800',
          cursor: 'pointer',
          transition: 'all 0.2s',
          whiteSpace: 'nowrap',
          boxShadow: currentView === 'patient-portal' ? '0 2px 8px rgba(121, 40, 202, 0.5)' : 'none'
        }}
      >
        {t('🏥 রোগী পোর্টাল', '🏥 Patient Portal')}
      </button>

      <button
        onClick={() => navigateToView('blood-portal')}
        style={{
          background: currentView === 'blood-portal' ? 'linear-gradient(135deg, #ef4444, #dc2626)' : 'transparent',
          color: '#ffffff',
          border: 'none',
          borderRadius: '999px',
          padding: '0.45rem 0.95rem',
          fontSize: '0.78rem',
          fontWeight: '800',
          cursor: 'pointer',
          transition: 'all 0.2s',
          whiteSpace: 'nowrap',
          boxShadow: currentView === 'blood-portal' ? '0 2px 8px rgba(239, 68, 68, 0.5)' : 'none'
        }}
      >
        {t('🩸 ব্লাড পোর্টাল', '🩸 Blood Portal')}
      </button>

      <button
        onClick={() => navigateToView('doctor-portal')}
        style={{
          background: currentView === 'doctor-portal' ? 'linear-gradient(135deg, #0284c7, #7928ca)' : 'transparent',
          color: '#ffffff',
          border: 'none',
          borderRadius: '999px',
          padding: '0.45rem 0.95rem',
          fontSize: '0.78rem',
          fontWeight: '800',
          cursor: 'pointer',
          transition: 'all 0.2s',
          whiteSpace: 'nowrap',
          boxShadow: currentView === 'doctor-portal' ? '0 2px 8px rgba(2, 132, 199, 0.5)' : 'none'
        }}
      >
        {t('🩺 ডাক্তার পোর্টাল', '🩺 Doctor Portal')}
      </button>

      <button
        onClick={() => navigateToView('diagnostic-portal')}
        style={{
          background: currentView === 'diagnostic-portal' ? 'linear-gradient(135deg, #0891b2, #0284c7)' : 'transparent',
          color: '#ffffff',
          border: 'none',
          borderRadius: '999px',
          padding: '0.45rem 0.95rem',
          fontSize: '0.78rem',
          fontWeight: '800',
          cursor: 'pointer',
          transition: 'all 0.2s',
          whiteSpace: 'nowrap',
          boxShadow: currentView === 'diagnostic-portal' ? '0 2px 8px rgba(8, 145, 178, 0.5)' : 'none'
        }}
      >
        {t('🔬 ডায়াগনস্টিক ল্যাব', '🔬 Diagnostic Lab')}
      </button>

      <button
        onClick={() => navigateToView('pharmacy-portal')}
        style={{
          background: currentView === 'pharmacy-portal' ? 'linear-gradient(135deg, #059669, #10b981)' : 'transparent',
          color: '#ffffff',
          border: 'none',
          borderRadius: '999px',
          padding: '0.45rem 0.95rem',
          fontSize: '0.78rem',
          fontWeight: '800',
          cursor: 'pointer',
          transition: 'all 0.2s',
          whiteSpace: 'nowrap',
          boxShadow: currentView === 'pharmacy-portal' ? '0 2px 8px rgba(5, 150, 105, 0.5)' : 'none'
        }}
      >
        {t('💊 মডেল ফার্মেসি (PMS)', '💊 Model Pharmacy (PMS)')}
      </button>

      <button
        onClick={() => navigateToView('hospital-portal')}
        style={{
          background: currentView === 'hospital-portal' ? 'linear-gradient(135deg, #0284c7, #0891b2)' : 'transparent',
          color: '#ffffff',
          border: 'none',
          borderRadius: '999px',
          padding: '0.45rem 0.95rem',
          fontSize: '0.78rem',
          fontWeight: '800',
          cursor: 'pointer',
          transition: 'all 0.2s',
          whiteSpace: 'nowrap',
          boxShadow: currentView === 'hospital-portal' ? '0 2px 8px rgba(2, 132, 199, 0.5)' : 'none'
        }}
      >
        {t('🏨 জেনারেল হাসপাতাল (HIS)', '🏨 Hospital Portal (HIS)')}
      </button>

      <button
        onClick={() => navigateToView('admin-portal')}
        style={{
          background: currentView === 'admin-portal' ? 'linear-gradient(135deg, #2563eb, #1d4ed8)' : 'transparent',
          color: '#ffffff',
          border: 'none',
          borderRadius: '999px',
          padding: '0.45rem 0.95rem',
          fontSize: '0.78rem',
          fontWeight: '800',
          cursor: 'pointer',
          transition: 'all 0.2s',
          whiteSpace: 'nowrap',
          boxShadow: currentView === 'admin-portal' ? '0 2px 8px rgba(37, 99, 235, 0.5)' : 'none'
        }}
      >
        {t('🛡️ কেন্দ্রীয় এডমিন (Admin)', '🛡️ Central Admin')}
      </button>
    </div>
  );
}

  return (
    <EcosystemProvider>
      {/* 1. Global Ecosystem Quick Role Switcher Floating Bar */}
      <GlobalRoleSwitcher currentView={currentView} navigateToView={navigateToView} />

      {/* 2. RENDER SELECTED VIEW (Code-Split Lazy Portals) */}
      <Suspense fallback={<PortalLoadingFallback />}>
      {currentView === 'patient-portal' && (
        <PortalGatekeeper requiredRole="patient" onSwitchToHome={() => navigateToView('home')} onSwitchToPortal={navigateToView}>
          <PatientPortal 
            onNavigateToHome={() => navigateToView('home')} 
            onNavigateToDoctor={() => navigateToView('doctor-portal')} 
          />
        </PortalGatekeeper>
      )}

      {currentView === 'doctor-portal' && (
        <PortalGatekeeper requiredRole="doctor" onSwitchToHome={() => navigateToView('home')} onSwitchToPortal={navigateToView}>
          <DoctorPortal 
            onNavigateToHome={() => navigateToView('home')} 
            onNavigateToPatient={() => navigateToView('patient-portal')} 
          />
        </PortalGatekeeper>
      )}

      {currentView === 'diagnostic-portal' && (
        <PortalGatekeeper requiredRole="diagnostic" onSwitchToHome={() => navigateToView('home')} onSwitchToPortal={navigateToView}>
          <DiagnosticPortal 
            onSwitchToHome={() => navigateToView('home')} 
            onSwitchToPatient={() => navigateToView('patient-portal')} 
            onSwitchToDoctor={() => navigateToView('doctor-portal')} 
          />
        </PortalGatekeeper>
      )}

      {currentView === 'pharmacy-portal' && (
        <PortalGatekeeper requiredRole="pharmacy" onSwitchToHome={() => navigateToView('home')} onSwitchToPortal={navigateToView}>
          <PharmacyPortal 
            onSwitchToHome={() => navigateToView('home')} 
            onSwitchToPatient={() => navigateToView('patient-portal')} 
            onSwitchToDoctor={() => navigateToView('doctor-portal')} 
            onSwitchToDiagnostic={() => navigateToView('diagnostic-portal')} 
          />
        </PortalGatekeeper>
      )}

      {currentView === 'hospital-portal' && (
        <PortalGatekeeper requiredRole="hospital" onSwitchToHome={() => navigateToView('home')} onSwitchToPortal={navigateToView}>
          <HospitalPortal 
            onSwitchToHome={() => navigateToView('home')} 
            onSwitchToPatient={() => navigateToView('patient-portal')} 
            onSwitchToDoctor={() => navigateToView('doctor-portal')} 
            onSwitchToDiagnostic={() => navigateToView('diagnostic-portal')} 
            onSwitchToBlood={() => navigateToView('blood-portal')} 
          />
        </PortalGatekeeper>
      )}

      {currentView === 'blood-portal' && (
        <PortalGatekeeper requiredRole="blood" onSwitchToHome={() => navigateToView('home')} onSwitchToPortal={navigateToView}>
          <BloodPortal 
            onSwitchToHome={() => navigateToView('home')} 
            onSwitchToPatient={() => navigateToView('patient-portal')} 
            onSwitchToHospital={() => navigateToView('hospital-portal')} 
          />
        </PortalGatekeeper>
      )}

      {currentView === 'admin-portal' && (
        <PortalGatekeeper requiredRole="admin" onSwitchToHome={() => navigateToView('home')} onSwitchToPortal={navigateToView}>
          <AdminPortal 
            onNavigateToHome={() => navigateToView('home')} 
          />
        </PortalGatekeeper>
      )}
      </Suspense>

      {/* 3. PUBLIC HOMEPAGE (DEFAULT FALLBACK) */}
      {(currentView === 'home' || !['patient-portal', 'doctor-portal', 'diagnostic-portal', 'pharmacy-portal', 'hospital-portal', 'blood-portal', 'admin-portal'].includes(currentView)) && (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          {/* Header / Navbar */}
          <Navbar 
            onOpenAuth={handleOpenAuth}
            onNavigateToPortal={navigateToView}
            onOpenDoctorSearch={() => setIsDoctorSearchOpen(true)}
            onOpenBloodNetwork={() => setIsBloodNetworkOpen(true)}
            onOpenHealthcareID={() => setIsHealthcareIDOpen(true)}
            onOpenAIModal={handleOpenAI}
            onOpenSOS={() => setIsSOSOpen(true)}
            currentLang={lang}
            setLang={setLang}
          />

          {/* Main Page Sections */}
          <main>
            {/* Top Reorganized Homepage: Row 1 Header, Row 2 (Quick Actions + 3D Visual), Row 3 (Search Console) */}
            <HeroSection 
              onOpenDoctorSearch={() => setIsDoctorSearchOpen(true)}
              onOpenHealthcareID={() => setIsHealthcareIDOpen(true)}
              onOpenAIModal={handleOpenAI}
              onOpenReport={() => setIsReportOpen(true)}
              onOpenBooking={(doc) => {
                if (doc) setSelectedBookingDoctor(doc);
                setIsBookingOpen(true);
              }}
              onOpenBloodNetwork={() => setIsBloodNetworkOpen(true)}
              onVerifyHealthcareID={(patient) => {
                setVerifiedPatientData(patient);
                setIsPublicVerificationOpen(true);
              }}
              currentLang={lang}
            />

            {/* 1st Following Section: Dedicated Stakeholder Portals */}
            <PortalCards 
              onOpenDoctorSearch={() => setIsDoctorSearchOpen(true)}
              onOpenBloodNetwork={() => setIsBloodNetworkOpen(true)}
              onOpenReport={() => setIsReportOpen(true)}
              onOpenAIModal={handleOpenAI}
              onOpenAuth={handleOpenAuth}
              onNavigateToPortal={navigateToView}
            />

            {/* In-Page Universal Clinical & Pharmacological Medical AI Assistant (Desktop only for streamlined mobile UX) */}
            <div className="desktop-only-section below-fold-section">
              <Suspense fallback={null}>
                <UniversalAISection />
              </Suspense>
            </div>

            {/* Unified 3D Connected Medical Ecosystem & Dynamic Information Hub */}
            <div className="below-fold-section">
              <Suspense fallback={null}>
                <EcosystemDiagram 
                  onNavigateToPortal={navigateToView}
                  onOpenModal={(modalName) => {
                    if (modalName === 'doctor') setIsDoctorSearchOpen(true);
                    else if (modalName === 'blood') setIsBloodNetworkOpen(true);
                    else if (modalName === 'id') setIsHealthcareIDOpen(true);
                    else if (modalName === 'report') setIsReportOpen(true);
                    else if (modalName === 'ai') handleOpenAI();
                  }}
                />
              </Suspense>
            </div>

            {/* Unified Statistics & Final CTA Banner */}
            <FinalCTASection 
              onOpenHealthcareID={() => setIsHealthcareIDOpen(true)}
            />
          </main>

          {/* Footer */}
          <Footer 
            onOpenDoctorSearch={() => setIsDoctorSearchOpen(true)}
            onOpenBloodNetwork={() => setIsBloodNetworkOpen(true)}
            onOpenHealthcareID={() => setIsHealthcareIDOpen(true)}
            onOpenReport={() => setIsReportOpen(true)}
            onOpenAIModal={handleOpenAI}
            onNavigateToPortal={navigateToView}
          />

          {/* Modals (Mounted lazily ONLY when opened to eliminate wasted initial JS & DOM) */}
          <Suspense fallback={null}>
            {isDoctorSearchOpen && (
              <DoctorSearchModal 
                isOpen={isDoctorSearchOpen} 
                onClose={() => setIsDoctorSearchOpen(false)} 
                onSelectDoctor={(doc) => {
                  setSelectedBookingDoctor(doc);
                  setIsDoctorSearchOpen(false);
                  setIsBookingOpen(true);
                }}
              />
            )}

            {isHealthcareIDOpen && (
              <HealthcareIDModal 
                isOpen={isHealthcareIDOpen} 
                onClose={() => setIsHealthcareIDOpen(false)} 
              />
            )}

            {isBloodNetworkOpen && (
              <BloodNetworkModal 
                isOpen={isBloodNetworkOpen} 
                onClose={() => setIsBloodNetworkOpen(false)} 
                onNavigateToBloodPortal={() => navigateToView('blood-portal')}
              />
            )}

            {isReportOpen && (
              <ReportAnalyzerModal 
                isOpen={isReportOpen} 
                onClose={() => setIsReportOpen(false)} 
              />
            )}

            {isBookingOpen && (
              <AppointmentBookingModal 
                isOpen={isBookingOpen} 
                onClose={() => {
                  setIsBookingOpen(false);
                  setSelectedBookingDoctor(null);
                }} 
                initialDoctor={selectedBookingDoctor}
              />
            )}

            {isAuthOpen && (
              <AuthModal 
                isOpen={isAuthOpen} 
                onClose={() => setIsAuthOpen(false)} 
                defaultRole={authRole} 
                initialMode={authInitialMode}
                onAuthSuccess={handleAuthSuccess}
              />
            )}

            {isPublicVerificationOpen && (
              <PublicHealthVerificationModal
                isOpen={isPublicVerificationOpen}
                onClose={() => {
                  setIsPublicVerificationOpen(false);
                  setVerifiedPatientData(null);
                }}
                patientData={verifiedPatientData}
                onOpenBooking={() => setIsBookingOpen(true)}
              />
            )}

            {isSOSOpen && (
              <EmergencyDispatchModal
                isOpen={isSOSOpen}
                onClose={() => setIsSOSOpen(false)}
              />
            )}
          </Suspense>
        </div>
      )}

      {/* Global 3D AI Robot with Context-Aware Role Switching */}
      <Suspense fallback={null}>
        <FloatingAIRobot role={currentView === 'home' ? 'universal' : currentView.replace('-portal', '')} />
      </Suspense>
    </EcosystemProvider>
  );
}
