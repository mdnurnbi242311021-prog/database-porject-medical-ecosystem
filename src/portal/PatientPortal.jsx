import React, { useState } from 'react';
import PortalSidebar from './components/PortalSidebar';
import PortalHeader from './components/PortalHeader';
import UnifiedPatientIdentityCard from './components/UnifiedPatientIdentityCard';
import DigitalHealthcareIDCard from './components/DigitalHealthcareIDCard';
import PortalQuickActions from './components/PortalQuickActions';
import HealthTrendsChart from './components/HealthTrendsChart';
import UpcomingAppointmentCard from './components/UpcomingAppointmentCard';
import MedicalTimelineView from './components/MedicalTimelineView';
import ActiveTestRequests from './components/ActiveTestRequests';
import PrescriptionsList from './components/PrescriptionsList';
import MedicalRecordsManager from './components/MedicalRecordsManager';
import DocumentUploader from './components/DocumentUploader';
import ReportCenter from './components/ReportCenter';
import MedicineReminderWidget from './components/MedicineReminderWidget';
import LiveNotificationDrawer from './components/LiveNotificationDrawer';
import PortalAIAssistant from './components/PortalAIAssistant';
import FindDoctorView from './components/FindDoctorView';
import AppointmentsView from './components/AppointmentsView';
import BloodNetworkPortalView from './components/BloodNetworkPortalView';
import PrivacyConsentView from './components/PrivacyConsentView';
import ProfileSettingsView from './components/ProfileSettingsView';

import AddVitalModal from './components/modals/AddVitalModal';
import PrescriptionModal from './components/modals/PrescriptionModal';
import EmergencySOSModal from './components/modals/EmergencySOSModal';
import ReportViewModal from './components/modals/ReportViewModal';
import { useEcosystem } from '../context/EcosystemContext';
import { AlertTriangle, Bot, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export default function PatientPortal({ onNavigateToHome, onNavigateToDoctor }) {
  const [activeTab, setActiveTabState] = useState(() => {
    try {
      const savedTab = localStorage.getItem('me_patient_active_tab');
      return savedTab || 'dashboard';
    } catch {
      return 'dashboard';
    }
  });

  const setActiveTab = (newTab) => {
    setActiveTabState(newTab);
    try {
      localStorage.setItem('me_patient_active_tab', newTab);
    } catch {}
  };

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Modals state
  const [isAddVitalOpen, setIsAddVitalOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isSOSOpen, setIsSOSOpen] = useState(false);
  const [selectedPrescription, setSelectedPrescription] = useState(null);
  const [selectedReport, setSelectedReport] = useState(null);

  const { patient, currentUser, language, t, logoutUser } = useEcosystem();
  const isEn = language === 'en';

  const handleLogout = async () => {
    if (logoutUser) await logoutUser();
    if (onNavigateToHome) onNavigateToHome();
  };

  const activePatient = (currentUser && (currentUser.role === 'patient' || currentUser.healthcareId)) ? currentUser : (patient || currentUser || {});
  const safeName = typeof activePatient?.name === 'object' ? (activePatient.name?.name || 'রোগী প্রোফাইল') : (activePatient?.name || (isEn ? 'Patient Profile' : 'রোগী প্রোফাইল'));
  const safeId = typeof activePatient?.healthcareId === 'object' ? (activePatient.healthcareId?.value || 'ME-BD-XXXXXX') : (activePatient?.healthcareId || 'ME-BD-XXXXXX');

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-lavender)' }}>
      
      {/* LEFT SIDEBAR (260px) */}
      <PortalSidebar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      {/* MAIN CONTAINER */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        
        {/* Portal Top Bar */}
        <div 
          className="portal-top-banner"
          style={{
            background: 'linear-gradient(90deg, #1e1b4b 0%, #3b0764 100%)',
            color: '#ffffff',
            padding: '0.35rem 1.25rem',
            fontSize: '0.75rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
            zIndex: 920,
            boxSizing: 'border-box',
            maxWidth: '100vw',
            overflow: 'hidden'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 0, overflow: 'hidden' }}>
            <span className="hide-mobile-item" style={{ background: '#7928ca', color: '#ffffff', fontSize: '0.62rem', fontWeight: '800', padding: '0.12rem 0.45rem', borderRadius: '4px', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
              MEDIECO
            </span>
            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: '0.72rem' }}>
              {isEn ? 'Patient: ' : 'রোগী: '}<strong>{safeName}</strong> <span className="hide-mobile-item">({safeId})</span>
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', flexShrink: 0 }}>
            <button 
              onClick={onNavigateToHome}
              style={{ background: 'rgba(255,255,255,0.15)', border: 'none', color: '#ffffff', padding: '0.18rem 0.5rem', borderRadius: '6px', fontSize: '0.68rem', cursor: 'pointer', fontWeight: '700', whiteSpace: 'nowrap' }}
            >
              {isEn ? '🌐 Home' : '🌐 হোম'}
            </button>
            <button 
              onClick={onNavigateToDoctor}
              style={{ background: 'linear-gradient(135deg, #7928ca, #d946ef)', border: 'none', color: '#ffffff', padding: '0.18rem 0.5rem', borderRadius: '6px', fontSize: '0.68rem', cursor: 'pointer', fontWeight: '800', whiteSpace: 'nowrap' }}
            >
              {isEn ? '🩺 Doctor' : '🩺 ডাক্তার'}
            </button>
          </div>
        </div>

        {/* TOP STICKY HEADER */}
        <PortalHeader 
          onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          onOpenNotifications={() => setIsNotificationOpen(true)}
          onOpenSOS={() => setIsSOSOpen(true)}
          onSwitchToDoctor={onNavigateToDoctor}
          onLogout={handleLogout}
          onNavigate={(tab) => setActiveTab(tab)}
        />

        {/* MAIN BODY AREA */}
        <main className="portal-main-content" style={{ flex: 1, padding: '1.75rem 1.75rem 6.5rem 1.75rem', maxWidth: '1440px', margin: '0 auto', width: '100%' }}>
          
          {/* TAB 1: MAIN DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 320px',
                gap: '1.75rem',
                alignItems: 'flex-start'
              }}
              className="dashboard-columns-grid"
            >
              {/* Central Main Workspace Column */}
              <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                <UnifiedPatientIdentityCard 
                  onOpenFullID={() => setActiveTab('id-card')} 
                  onOpenTrends={() => {
                    const el = document.getElementById('health-trends-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }} 
                />

                <PortalQuickActions 
                  onNavigate={(tab) => setActiveTab(tab)}
                  onOpenUpload={() => setActiveTab('upload')}
                  onOpenAI={() => setActiveTab('ai')}
                />

                <ActiveTestRequests onOpenReportView={(rep) => setSelectedReport(rep)} />

                <div id="health-trends-section">
                  <HealthTrendsChart onOpenAddVital={() => setIsAddVitalOpen(true)} />
                </div>

                <UpcomingAppointmentCard onNavigateToDoctors={() => setActiveTab('doctors')} />

                <MedicalTimelineView 
                  onOpenReportView={(rep) => setSelectedReport(rep)} 
                  onOpenPrescriptionModal={(rx) => setSelectedPrescription(rx)} 
                />
              </div>

              {/* Right Side Health Widgets Rail (~320px) */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', position: 'sticky', top: '90px' }} className="hide-on-mobile-widgets">
                
                {/* 1. Medicine Reminder Checklist */}
                <MedicineReminderWidget />

                {/* 2. Emergency SOS Quick Widget */}
                <div 
                  style={{
                    background: 'linear-gradient(135deg, #fee2e2 0%, #fef2f2 100%)',
                    border: '1.5px solid #fecaca',
                    borderRadius: '24px',
                    padding: '1.5rem',
                    boxShadow: '0 4px 15px rgba(239, 68, 68, 0.08)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
                    <AlertTriangle size={20} color="#dc2626" />
                    <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#991b1b' }}>জরুরি সেবা (Emergency SOS)</h4>
                  </div>
                  <p style={{ fontSize: '0.78rem', color: '#7f1d1d', lineHeight: 1.4, marginBottom: '1rem' }}>
                    যেকোনো জরুরি চিকিৎসা পরিস্থিতিতে সরাসরি ৯৯৯ বা নিকটস্থ হাসপাতালে অ্যাম্বুলেন্স প্রেরণ করুন।
                  </p>
                  <button
                    onClick={() => setIsSOSOpen(true)}
                    style={{
                      width: '100%',
                      background: '#dc2626',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '12px',
                      padding: '0.65rem',
                      fontWeight: '800',
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)'
                    }}
                  >
                    <span>🚨 ইমার্জেন্সি অ্যাম্বুলেন্স ডাকুন</span>
                  </button>
                </div>

                {/* 3. AI Copilot Prompt Micro-Card */}
                <div 
                  style={{
                    background: 'linear-gradient(135deg, #1e1035 0%, #3b0764 100%)',
                    borderRadius: '24px',
                    padding: '1.5rem',
                    color: '#ffffff',
                    boxShadow: '0 10px 25px rgba(59, 7, 100, 0.25)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <Bot size={20} color="#d946ef" />
                    <h4 style={{ fontSize: '1rem', fontWeight: '800' }}>AI হেলথ অ্যাসিস্ট্যান্ট</h4>
                  </div>
                  <p style={{ fontSize: '0.75rem', color: '#e9d5ff', lineHeight: 1.45, marginBottom: '1rem' }}>
                    আপনার সাম্প্রতিক রক্তচাপ বা রিপোর্ট নিয়ে কোনো প্রশ্ন আছে?
                  </p>
                  <button
                    onClick={() => setActiveTab('ai')}
                    style={{
                      width: '100%',
                      background: 'rgba(255, 255, 255, 0.15)',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      color: '#ffffff',
                      borderRadius: '12px',
                      padding: '0.55rem',
                      fontWeight: '700',
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem'
                    }}
                  >
                    <Sparkles size={14} color="#d946ef" />
                    <span>AI এর সাথে কথা বলুন</span>
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* TAB 2: PATIENT PROFILE */}
          {activeTab === 'profile' && <ProfileSettingsView />}

          {/* TAB 3: HEALTHCARE ID CARD */}
          {activeTab === 'id-card' && <DigitalHealthcareIDCard onExpandView={() => {}} />}

          {/* TAB 4: FIND DOCTORS */}
          {activeTab === 'doctors' && <FindDoctorView onBookAppointment={() => setActiveTab('appointments')} />}

          {/* TAB 5: APPOINTMENTS */}
          {activeTab === 'appointments' && <AppointmentsView onFindDoctor={() => setActiveTab('doctors')} />}

          {/* TAB 6: MEDICAL RECORDS */}
          {activeTab === 'records' && <MedicalRecordsManager onOpenAddVital={() => setIsAddVitalOpen(true)} />}

          {/* TAB 7: PRESCRIPTIONS */}
          {activeTab === 'prescriptions' && (
            <PrescriptionsList onOpenPrescriptionModal={(rx) => setSelectedPrescription(rx)} />
          )}

          {/* TAB 8: LAB & DIAGNOSTIC REPORTS */}
          {activeTab === 'reports' && (
            <ReportCenter onOpenReportModal={(rep) => setSelectedReport(rep)} />
          )}

          {/* TAB 9: DOCUMENT UPLOADER */}
          {activeTab === 'upload' && <DocumentUploader />}

          {/* TAB 10: BLOOD NETWORK */}
          {activeTab === 'blood' && <BloodNetworkPortalView onOpenDonorForm={() => {}} />}

          {/* TAB 11: AI HEALTH ASSISTANT */}
          {activeTab === 'ai' && <PortalAIAssistant />}

          {/* TAB 12: MEDICINE REMINDER */}
          {activeTab === 'medicine' && (
            <div style={{ maxWidth: '680px', margin: '0 auto' }}>
              <MedicineReminderWidget />
            </div>
          )}

          {/* TAB 13: PRIVACY & CONSENT */}
          {activeTab === 'privacy' && <PrivacyConsentView />}

          {/* TAB 14: SETTINGS */}
          {activeTab === 'settings' && <ProfileSettingsView />}

        </main>
      </div>

      {/* Interactive Modals */}
      <AddVitalModal isOpen={isAddVitalOpen} onClose={() => setIsAddVitalOpen(false)} />
      <PrescriptionModal isOpen={!!selectedPrescription} prescription={selectedPrescription} onClose={() => setSelectedPrescription(null)} />
      <EmergencySOSModal isOpen={isSOSOpen} onClose={() => setIsSOSOpen(false)} />
      <ReportViewModal isOpen={!!selectedReport} report={selectedReport} onClose={() => setSelectedReport(null)} />
      <LiveNotificationDrawer 
        isOpen={isNotificationOpen} 
        onClose={() => setIsNotificationOpen(false)} 
        onOpenReportView={(rep) => setSelectedReport(rep)} 
      />

      <style>{`
        @media (max-width: 1080px) {
          .dashboard-columns-grid {
            grid-template-columns: 1fr !important;
          }
          .hide-on-mobile-widgets {
            position: static !important;
            margin-top: 1.25rem !important;
          }
          .portal-main-content {
            padding: 1rem 0.85rem 6.5rem 0.85rem !important;
          }
        }
      `}</style>
    </div>
  );
}
