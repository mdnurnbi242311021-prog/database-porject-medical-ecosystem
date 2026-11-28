import React, { useState } from 'react';
import { useEcosystem } from '../context/EcosystemContext';

// Components
import BloodTopBar from './components/BloodTopBar';
import BloodHeader from './components/BloodHeader';
import BloodSidebar from './components/BloodSidebar';
import BloodDashboard from './components/BloodDashboard';
import FindDonorWorkspace from './components/FindDonorWorkspace';
import EmergencyRequestsLive from './components/EmergencyRequestsLive';
import MyDonationsWorkspace from './components/MyDonationsWorkspace';
import MyRequestsWorkspace from './components/MyRequestsWorkspace';
import DonorNetworkDirectory from './components/DonorNetworkDirectory';
import DonationHistoryTimeline from './components/DonationHistoryTimeline';
import DonorEligibilityChecker from './components/DonorEligibilityChecker';
import BloodCampsManager from './components/BloodCampsManager';
import AIBloodAssistant from './components/AIBloodAssistant';
import BloodAnalytics from './components/BloodAnalytics';
import AdminModeration from './components/AdminModeration';
import BloodAuditLog from './components/BloodAuditLog';
import DonorProfileCard from './components/DonorProfileCard';
import BloodSettings from './components/BloodSettings';

// Modals
import EmergencyBloodRequestModal from './components/modals/EmergencyBloodRequestModal';
import DonorRegistrationModal from './components/modals/DonorRegistrationModal';
import AIBloodModal from './components/modals/AIBloodModal';
import DonorProfileEditModal from './components/modals/DonorProfileEditModal';

export default function BloodPortal({
  onSwitchToHome,
  onSwitchToPatient,
  onSwitchToDoctor,
  onSwitchToDiagnostic,
  onSwitchToPharmacy,
  onSwitchToHospital
}) {
  const {
    donors,
    bloodRequests,
    bloodCamps,
    donorProfile,
    setDonorProfile,
    donorHistory,
    notifications,
    patient,
    currentUser,
    auditLog,
    registerDonor,
    updateDonorAvailability,
    acceptBloodRequest,
    declineBloodRequest,
    completeBloodDonation,
    registerForBloodCamp,
    createHospitalBloodRequest,
    logoutUser
  } = useEcosystem();

  // Unified Patient-to-Donor Auto Account Provisioning
  const activePatient = (currentUser && (currentUser.role === 'patient' || currentUser.healthcareId)) ? currentUser : (patient || currentUser || {});
  
  const effectiveDonorProfile = React.useMemo(() => {
    if (activePatient && (activePatient.name || activePatient.healthcareId)) {
      return {
        ...donorProfile,
        id: activePatient.id || donorProfile?.id || 'dnr-' + (activePatient.healthcareId || 'ME-BD-XXXX'),
        name: activePatient.name || donorProfile?.name || 'তানভীর আহমেদ',
        nameEn: activePatient.nameEn || donorProfile?.nameEn || '',
        bloodGroup: activePatient.bloodGroup || donorProfile?.bloodGroup || 'O+',
        phone: activePatient.phone || donorProfile?.phone || '',
        location: (typeof activePatient.location === 'string' ? activePatient.location : activePatient.district || activePatient.address) || donorProfile?.location || 'ঢাকা',
        address: (typeof activePatient.address === 'string' ? activePatient.address : activePatient.district) || donorProfile?.address || 'ঢাকা',
        district: activePatient.district || donorProfile?.district || 'ঢাকা',
        division: activePatient.division || donorProfile?.division || '',
        healthCardId: activePatient.healthcareId || donorProfile?.healthCardId || 'ME-BD-89021443',
        healthcareId: activePatient.healthcareId || donorProfile?.healthcareId || 'ME-BD-89021443',
        avatar: activePatient.avatar || donorProfile?.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(activePatient.name || 'User')}`,
        photoUrl: activePatient.avatar || donorProfile?.photoUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(activePatient.name || 'User')}`,
        badge: donorProfile?.badge || 'Bronze Donor 🥉',
        totalDonations: donorProfile?.totalDonations || 0,
        availability: donorProfile?.availability || 'AVAILABLE',
        available: donorProfile?.available !== false,
        isDonor: true,
        verified: true
      };
    }
    return donorProfile;
  }, [activePatient, donorProfile]);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [lang, setLang] = useState('bn');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    if (logoutUser) await logoutUser();
    if (onSwitchToHome) onSwitchToHome();
  };

  // Modals state
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);

  const emergencyCount = (bloodRequests || []).filter(r => r?.status !== 'FULFILLED' && r?.status !== 'CANCELLED').length;

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', display: 'flex', flexDirection: 'column' }}>
      
      {/* 1. Top Security & Accreditation Bar */}
      <BloodTopBar 
        onSwitchToHome={onSwitchToHome}
        onSwitchToPatient={onSwitchToPatient}
        onSwitchToDoctor={onSwitchToDoctor}
        onSwitchToDiagnostic={onSwitchToDiagnostic}
        onSwitchToPharmacy={onSwitchToPharmacy}
        onSwitchToHospital={onSwitchToHospital}
      />

      {/* 2. Main Portal Layout (Sidebar + Dynamic Workspace View) */}
      <div style={{ display: 'flex', flex: 1, minHeight: 'calc(100vh - 36px)' }}>
        
        {/* Left Sidebar */}
        <BloodSidebar 
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            setIsMobileMenuOpen(false);
          }}
          lang={lang}
          emergencyCount={emergencyCount}
          donorProfile={effectiveDonorProfile}
          onOpenAI={() => setIsAIOpen(true)}
          onLogout={handleLogout}
          isMobileOpen={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />

        {/* Right Main Column (Sticky Header + Active Workspace View) */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowX: 'hidden', minWidth: 0 }}>
          
          {/* Header */}
          <BloodHeader 
            donorProfile={effectiveDonorProfile}
            emergencyCount={emergencyCount}
            notifications={notifications}
            lang={lang}
            setLang={setLang}
            onOpenAI={() => setIsAIOpen(true)}
            onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)}
            onSelectTab={setActiveTab}
            onLogout={handleLogout}
            onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          />

          {/* Dynamic Content View Container */}
          <main style={{ flex: 1, padding: '1rem 1.25rem 5.5rem 1.25rem', maxWidth: '1400px', width: '100%', margin: '0 auto', boxSizing: 'border-box' }}>
            
            {activeTab === 'dashboard' && (
              <BloodDashboard 
                donors={donors}
                bloodRequests={bloodRequests}
                donorProfile={effectiveDonorProfile}
                setDonorProfile={setDonorProfile}
                onSelectTab={setActiveTab}
                onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)}
                onOpenRegisterModal={() => setIsRegisterModalOpen(true)}
                onOpenProfileModal={() => setIsProfileModalOpen(true)}
              />
            )}

            {activeTab === 'find-donor' && (
              <FindDonorWorkspace 
                donors={donors}
                onSendDirectRequest={(donor) => {
                  setIsEmergencyModalOpen(true);
                }}
              />
            )}

            {activeTab === 'emergency-requests' && (
              <EmergencyRequestsLive 
                bloodRequests={bloodRequests}
                onAcceptRequest={acceptBloodRequest}
                onDeclineRequest={declineBloodRequest}
                onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)}
                donorProfile={effectiveDonorProfile}
              />
            )}

            {activeTab === 'my-donations' && (
              <MyDonationsWorkspace 
                donorProfile={effectiveDonorProfile}
                donorHistory={donorHistory}
                onUpdateAvailability={updateDonorAvailability}
              />
            )}

            {activeTab === 'my-requests' && (
              <MyRequestsWorkspace 
                bloodRequests={bloodRequests}
                onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)}
                patient={patient}
              />
            )}

            {activeTab === 'donor-network' && (
              <DonorNetworkDirectory donors={donors} />
            )}

            {activeTab === 'history' && (
              <DonationHistoryTimeline 
                donorHistory={donorHistory}
                donorProfile={effectiveDonorProfile}
              />
            )}

            {activeTab === 'eligibility' && (
              <DonorEligibilityChecker donorProfile={effectiveDonorProfile} />
            )}

            {activeTab === 'camps' && (
              <BloodCampsManager 
                bloodCamps={bloodCamps}
                onRegisterForCamp={registerForBloodCamp}
              />
            )}

            {activeTab === 'notifications' && (
              <div style={{ background: '#ffffff', borderRadius: '18px', padding: '2rem', border: '1px solid #e2e8f0' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '900', color: '#1e1b4b', margin: '0 0 1rem 0' }}>
                  রক্ত নেটওয়ার্ক লাইভ নোটিফিকেশন সেন্টার
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {notifications.filter(n => n.type === 'blood').map(n => (
                    <div key={n.id} style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                      <div style={{ fontWeight: '800', color: '#1e1b4b', fontSize: '0.9rem' }}>{n.title}</div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '0.25rem' }}>{n.desc}</div>
                      <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.35rem' }}>{n.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'ai-assistant' && (
              <AIBloodAssistant 
                donors={donors}
                bloodRequests={bloodRequests}
                donorProfile={effectiveDonorProfile}
                bloodCamps={bloodCamps}
              />
            )}

            {activeTab === 'analytics' && (
              <BloodAnalytics 
                donors={donors}
                bloodRequests={bloodRequests}
              />
            )}

            {activeTab === 'moderation' && (
              <AdminModeration 
                donors={donors}
                bloodRequests={bloodRequests}
              />
            )}

            {activeTab === 'audit-log' && (
              <BloodAuditLog auditLog={auditLog} />
            )}

            {activeTab === 'profile' && (
              <DonorProfileCard 
                donorProfile={effectiveDonorProfile}
                setDonorProfile={setDonorProfile}
              />
            )}

            {activeTab === 'settings' && (
              <BloodSettings />
            )}

          </main>
        </div>

      </div>

      {/* Floating & Action Modals */}
      <EmergencyBloodRequestModal 
        isOpen={isEmergencyModalOpen}
        onClose={() => setIsEmergencyModalOpen(false)}
        onCreateRequest={createHospitalBloodRequest}
        patient={patient}
      />

      <DonorRegistrationModal 
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        onRegisterDonor={registerDonor}
      />

      <AIBloodModal 
        isOpen={isAIOpen}
        onClose={() => setIsAIOpen(false)}
        donors={donors}
        bloodRequests={bloodRequests}
        donorProfile={effectiveDonorProfile}
        bloodCamps={bloodCamps}
      />

      <DonorProfileEditModal 
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        donorProfile={effectiveDonorProfile}
        onSaveProfile={setDonorProfile}
      />

    </div>
  );
}
