import React, { useState } from 'react';
import DoctorSidebar from './components/DoctorSidebar';
import DoctorHeader from './components/DoctorHeader';
import DoctorDashboardOverview from './components/DoctorDashboardOverview';
import ConsultationQueue from './components/ConsultationQueue';
import PatientLookupView from './components/PatientLookupView';
import ClinicalWorkspace from './components/ClinicalWorkspace';
import PrescriptionBuilder from './components/PrescriptionBuilder';
import TestAdviceManager from './components/TestAdviceManager';
import AIClinicalCopilot from './components/AIClinicalCopilot';
import TelemedicineView from './components/TelemedicineView';
import FollowUpsManager from './components/FollowUpsManager';
import DoctorAnalytics from './components/DoctorAnalytics';
import DoctorProfileAvailability from './components/DoctorProfileAvailability';
import ClinicalAuditLog from './components/ClinicalAuditLog';

import LiveNotificationDrawer from '../portal/components/LiveNotificationDrawer';
import { useEcosystem } from '../context/EcosystemContext';
import { Stethoscope, Sparkles, Bot, Users, ArrowRight } from 'lucide-react';

export default function DoctorPortal({ onNavigateToHome, onNavigateToPatient }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [lookupQuery, setLookupQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [preloadedRx, setPreloadedRx] = useState(null);

  const { doctor, patient: contextPatient, language, t, logoutUser } = useEcosystem();
  const isEn = language === 'en';

  const handleLogout = async () => {
    if (logoutUser) await logoutUser();
    if (onNavigateToHome) onNavigateToHome();
  };

  // Fallback verified patient
  const activePatient = selectedPatient || contextPatient || {
    name: isEn ? 'Md. Ariful Islam' : 'মোঃ আরিফুল ইসলাম',
    nameEn: 'Md. Ariful Islam',
    healthcareId: 'ME-BD-99482110',
    bloodGroup: 'B+',
    phone: '01711000001',
    age: isEn ? '32 Yrs' : '৩২ বছর',
    gender: isEn ? 'Male' : 'পুরুষ (Male)',
    allergies: ['Penicillin (পেনিসিলিন অ্যালার্জি)']
  };

  const handlePatientSearch = (query) => {
    setLookupQuery(query || '');
    setActiveTab('lookup');
  };

  const handleStartConsultation = (pat) => {
    if (pat) setSelectedPatient(pat);
    setActiveTab('clinical');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-lavender)' }}>
      
      {/* LEFT CLINICAL SIDEBAR (260px) */}
      <DoctorSidebar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      {/* MAIN CONTENT AREA */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        
        {/* Doctor Workspace Top Bar */}
        <div 
          style={{
            background: 'linear-gradient(90deg, #0c4a6e 0%, #1e1b4b 100%)',
            color: '#ffffff',
            padding: '0.45rem 1.5rem',
            fontSize: '0.78rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem',
            zIndex: 920
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span style={{ background: '#0284c7', color: '#ffffff', fontSize: '0.65rem', fontWeight: '800', padding: '0.15rem 0.5rem', borderRadius: '4px', letterSpacing: '0.05em' }}>
              MEDICAL ECOSYSTEM
            </span>
            <span>{isEn ? 'Clinical EMR Chamber • ' : 'ক্লিনিক্যাল EMR চেম্বার • '}<strong>{doctor?.name || (isEn ? 'Doctor Profile' : 'ডাক্তার প্রোফাইল')}</strong> ({doctor?.bmdcReg || 'BMDC-PENDING'})</span>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
            <button 
              onClick={onNavigateToHome}
              style={{ background: 'rgba(255,255,255,0.15)', border: 'none', color: '#ffffff', padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.72rem', cursor: 'pointer', fontWeight: '700' }}
            >
              {isEn ? '🌐 Homepage' : '🌐 হোমপেজ'}
            </button>
            <button 
              onClick={onNavigateToPatient}
              style={{ background: 'linear-gradient(135deg, #7928ca, #ec4899)', border: 'none', color: '#ffffff', padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.72rem', cursor: 'pointer', fontWeight: '800' }}
            >
              {isEn ? '🏥 Patient Portal →' : '🏥 রোগী পোর্টাল →'}
            </button>
          </div>
        </div>

        {/* TOP HEADER */}
        <DoctorHeader 
          onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          onOpenNotifications={() => setIsNotificationOpen(true)}
          onOpenAICopilot={() => setActiveTab('ai-copilot')}
          onSwitchToPatient={onNavigateToPatient}
          onLogout={handleLogout}
          onPatientSearch={handlePatientSearch}
        />

        {/* MAIN BODY */}
        <main style={{ flex: 1, padding: '1.75rem 1.75rem 6.5rem 1.75rem', maxWidth: '1440px', margin: '0 auto', width: '100%' }}>
          
          {/* BMDC VERIFICATION STATUS ALERT BANNER */}
          {(() => {
            const isApproved = doctor && (doctor.is_verified === true || doctor.verification_status === 'APPROVED' || doctor.verificationStatus === 'VERIFIED');
            const isPending = doctor && ((doctor.verification_status === 'PENDING' || doctor.verificationStatus === 'PENDING' || doctor.verificationStatus === 'PENDING_VERIFICATION') && !isApproved);
            const isReview = doctor && doctor.verification_status === 'UNDER_REVIEW';
            const isRejected = doctor && doctor.verification_status === 'REJECTED';

            if (isPending) {
              return (
                <div style={{ background: '#fffbeb', border: '1.5px solid #f59e0b', borderRadius: '16px', padding: '1rem 1.4rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', boxShadow: '0 4px 12px rgba(245, 158, 11, 0.1)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>🟡</span>
                    <div>
                      <div style={{ fontWeight: '800', color: '#92400e', fontSize: '0.95rem' }}>
                        {isEn ? 'BMDC Verification Pending Approval' : 'BMDC ভেরিফিকেশন অপেক্ষমাণ (Verification Pending)'}
                      </div>
                      <div style={{ fontSize: '0.84rem', color: '#b45309', marginTop: '0.15rem' }}>
                        {isEn 
                          ? `Your BMDC registration number (${doctor?.bmdcReg}) and credentials are pending central administrative verification. E-Prescription will be unlocked once approved.`
                          : `আপনার BMDC রেজিস্ট্রেশন নম্বর (${doctor?.bmdcReg}) ও সনদপত্র কেন্দ্রীয় অ্যাডমিন প্যানেলে অনুমোদনের জন্য অপেক্ষমাণ। অ্যাডমিন অনুমোদন দিলে প্রেসক্রিপশন ও টেস্ট পরামর্শ সক্রিয় হবে।`
                        }
                      </div>
                    </div>
                  </div>
                  <span style={{ background: '#fef3c7', color: '#92400e', padding: '0.35rem 0.85rem', borderRadius: '999px', fontSize: '0.78rem', fontWeight: '800', border: '1px solid #fde68a' }}>
                    {isEn ? 'Clinical Access Locked' : 'ক্লিনিক্যাল অ্যাক্সেস লকড'}
                  </span>
                </div>
              );
            }

            if (isReview) {
              return (
                <div style={{ background: '#f0f9ff', border: '1.5px solid #0284c7', borderRadius: '16px', padding: '1rem 1.4rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ fontSize: '1.5rem' }}>🔵</span>
                  <div>
                    <div style={{ fontWeight: '800', color: '#0369a1', fontSize: '0.95rem' }}>
                      {isEn ? 'BMDC Credentials Under Review' : 'BMDC তথ্য পর্যালোচনাধীন (Under Review)'}
                    </div>
                    <div style={{ fontSize: '0.84rem', color: '#0284c7', marginTop: '0.15rem' }}>
                      {isEn 
                        ? 'Administrative board is currently evaluating your medical credentials and registration documents.'
                        : 'অ্যাডমিন প্যানেলে আপনার BMDC ও ডিগ্রি সনদপত্র বর্তমানে পর্যালোচনা করা হচ্ছে।'
                      }
                    </div>
                  </div>
                </div>
              );
            }

            if (isRejected) {
              return (
                <div style={{ background: '#fef2f2', border: '1.5px solid #ef4444', borderRadius: '16px', padding: '1rem 1.4rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>🔴</span>
                    <div>
                      <div style={{ fontWeight: '800', color: '#991b1b', fontSize: '0.95rem' }}>
                        {isEn ? 'BMDC Verification Rejected' : 'BMDC ভেরিফিকেশন বাতিল হয়েছে (Verification Rejected)'}
                      </div>
                      <div style={{ fontSize: '0.84rem', color: '#b91c1c', marginTop: '0.15rem' }}>
                        <strong>{isEn ? 'Reason for Rejection: ' : 'বাতিলের কারণ: '}</strong> {doctor?.rejection_reason || (isEn ? 'Discrepancy found in BMDC registry records.' : 'BMDC রেজিস্ট্রেশন তথ্যে অসংগতি পাওয়া গেছে।')}
                      </div>
                    </div>
                  </div>
                  <span style={{ background: '#fee2e2', color: '#991b1b', padding: '0.35rem 0.85rem', borderRadius: '999px', fontSize: '0.78rem', fontWeight: '800', border: '1px solid #fecaca' }}>
                    {isEn ? 'Action Required' : 'পদক্ষেপ প্রয়োজন'}
                  </span>
                </div>
              );
            }

            return null;
          })()}

          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div>
              <DoctorDashboardOverview onNavigate={(tab, q) => {
                if (tab === 'lookup' && q) {
                  handlePatientSearch(q);
                } else {
                  setActiveTab(tab);
                }
              }} />
              <ConsultationQueue onStartConsultation={handleStartConsultation} />
            </div>
          )}

          {/* TAB 2: QUEUE */}
          {activeTab === 'queue' && (
            <ConsultationQueue onStartConsultation={handleStartConsultation} />
          )}

          {/* TAB 3: PATIENT LOOKUP */}
          {activeTab === 'lookup' && (
            <PatientLookupView 
              initialQuery={lookupQuery}
              onSelectPatient={(pat) => {
                if (pat) setSelectedPatient(pat);
                setActiveTab('clinical');
              }}
              onWritePrescription={(pat, initialRx) => {
                if (pat) setSelectedPatient(pat);
                if (initialRx) setPreloadedRx(initialRx);
                setActiveTab('rx-builder');
              }}
              onOrderLabTests={(pat) => {
                if (pat) setSelectedPatient(pat);
                setActiveTab('test-orders');
              }}
            />
          )}

          {/* TAB 4: CLINICAL WORKSPACE */}
          {activeTab === 'clinical' && (
            <ClinicalWorkspace 
              patient={activePatient}
              onOpenRxBuilder={(pat, initialRx) => {
                if (pat) setSelectedPatient(pat);
                if (initialRx) setPreloadedRx(initialRx);
                setActiveTab('rx-builder');
              }}
              onOpenTestOrders={(pat) => {
                if (pat) setSelectedPatient(pat);
                setActiveTab('test-orders');
              }}
              onOpenAICopilot={() => setActiveTab('ai-copilot')}
              onCompleteConsultation={() => setActiveTab('dashboard')}
            />
          )}

          {/* TAB 5: PRESCRIPTION BUILDER */}
          {activeTab === 'rx-builder' && (
            <PrescriptionBuilder 
              patient={activePatient}
              initialRx={preloadedRx}
              onPrescriptionIssued={() => {
                setPreloadedRx(null);
                setActiveTab('clinical');
              }} 
            />
          )}

          {/* TAB 6: TEST ORDERS */}
          {activeTab === 'test-orders' && (
            <TestAdviceManager 
              patient={activePatient} 
            />
          )}

          {/* TAB 7: AI CLINICAL COPILOT */}
          {activeTab === 'ai-copilot' && (
            <AIClinicalCopilot />
          )}

          {/* TAB 8: TELEMEDICINE */}
          {activeTab === 'telemedicine' && (
            <TelemedicineView />
          )}

          {/* TAB 9: FOLLOW UPS */}
          {activeTab === 'follow-ups' && (
            <FollowUpsManager />
          )}

          {/* TAB 10: ANALYTICS */}
          {activeTab === 'analytics' && (
            <DoctorAnalytics />
          )}

          {/* TAB 11: AVAILABILITY */}
          {activeTab === 'availability' && (
            <DoctorProfileAvailability />
          )}

          {/* TAB 12: AUDIT LOG */}
          {activeTab === 'audit-log' && (
            <ClinicalAuditLog />
          )}

        </main>
      </div>

      {/* Live Notification Drawer */}
      <LiveNotificationDrawer isOpen={isNotificationOpen} onClose={() => setIsNotificationOpen(false)} />
    </div>
  );
}
