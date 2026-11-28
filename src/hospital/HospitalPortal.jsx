import React, { useState } from 'react';
import { useEcosystem } from '../context/EcosystemContext';

// Components
import HospitalHeader from './components/HospitalHeader';
import HospitalSidebar from './components/HospitalSidebar';
import HospitalDashboard from './components/HospitalDashboard';
import WardManagement from './components/WardManagement';
import EmergencyWorkspace from './components/EmergencyWorkspace';
import BedManagement from './components/BedManagement';
import AdmissionWizard from './components/AdmissionWizard';
import InpatientCare from './components/InpatientCare';
import DailyRoundsNotes from './components/DailyRoundsNotes';
import NursingWorkspace from './components/NursingWorkspace';
import MedicationAdminRecord from './components/MedicationAdminRecord';
import OTSurgeryManager from './components/OTSurgeryManager';
import HospitalDiagnostics from './components/HospitalDiagnostics';
import HospitalReportsVault from './components/HospitalReportsVault';
import HospitalBloodNetwork from './components/HospitalBloodNetwork';
import AmbulanceFleetManager from './components/AmbulanceFleetManager';
import DischargeWorkspace from './components/DischargeWorkspace';
import HospitalBilling from './components/HospitalBilling';
import HospitalDoctorRoster from './components/HospitalDoctorRoster';
import HospitalDepartments from './components/HospitalDepartments';
import AIHospitalAssistant from './components/AIHospitalAssistant';
import HospitalAnalytics from './components/HospitalAnalytics';
import HospitalStaffManager from './components/HospitalStaffManager';
import HospitalAuditLog from './components/HospitalAuditLog';
import HospitalProfileCard from './components/HospitalProfileCard';

// Modals
import AIHospitalModal from './components/modals/AIHospitalModal';
import HospitalQRScanModal from './components/modals/HospitalQRScanModal';
import EmergencyCodeRedModal from './components/modals/EmergencyCodeRedModal';

export default function HospitalPortal({
  onSwitchToHome,
  onSwitchToPatient,
  onSwitchToDoctor,
  onSwitchToDiagnostic,
  onSwitchToPharmacy
}) {
  const {
    hospitalProfile,
    hospitalBeds,
    hospitalAdmissions,
    emergencyPatients,
    otSurgeries,
    marRecords,
    ambulanceFleet,
    bloodRequests,
    hospitalStaff,
    patient,
    doctor,
    testRequests,
    notifications,
    auditLog,
    admitHospitalPatient,
    dischargeHospitalPatient,
    updateBedStatus,
    triageEmergencyPatient,
    recordNursingVitals,
    administerHospitalMedication,
    createHospitalBloodRequest,
    dispatchAmbulance,
    orderTestRequest,
    logoutUser
  } = useEcosystem();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [lang, setLang] = useState('bn');

  const handleLogout = async () => {
    if (logoutUser) await logoutUser();
    if (onSwitchToHome) onSwitchToHome();
  };

  // Modals state
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [isQRScanOpen, setIsQRScanOpen] = useState(false);
  const [isCodeRedModalOpen, setIsCodeRedModalOpen] = useState(false);
  const [prefilledCodeRedWardId, setPrefilledCodeRedWardId] = useState('ward-icu');
  const [prefilledBedForAdmission, setPrefilledBedForAdmission] = useState(null);
  const [prefilledWardForAdmission, setPrefilledWardForAdmission] = useState(null);

  const handleOpenAdmissionWithBed = (bedNo, ward) => {
    setPrefilledBedForAdmission(bedNo);
    setPrefilledWardForAdmission(ward);
    setActiveTab('admissions');
  };

  const handleOpenCodeRed = (wardId = 'ward-icu') => {
    setPrefilledCodeRedWardId(wardId);
    setIsCodeRedModalOpen(true);
  };

  const handleQRScanSuccess = (data) => {
    if (data.type === 'HEALTHCARE_ID') {
      setActiveTab('patients');
    } else {
      setActiveTab('beds');
    }
  };

  const icuAvailCount = hospitalBeds.filter(b => b.wardCode === 'ICU' && b.status === 'AVAILABLE').length;

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', display: 'flex', flexDirection: 'column' }}>
      
      {/* Main Portal Body (Sidebar + Content Workspace) */}
      <div style={{ display: 'flex', flex: 1, minHeight: '100vh' }}>
        
        {/* Left Sidebar */}
        <HospitalSidebar 
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          lang={lang}
          emergencyCount={emergencyPatients.length}
          icuAvailableCount={icuAvailCount}
          onOpenAI={() => setIsAIOpen(true)}
          onLogout={handleLogout}
        />

        {/* Right Main Column (Header + Dynamic Workspace View) */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowX: 'hidden' }}>
          
          {/* Unified Primary Header with Merged Home & Logout */}
          <HospitalHeader 
            hospitalProfile={hospitalProfile}
            emergencyCount={emergencyPatients.length}
            notifications={notifications}
            lang={lang}
            setLang={setLang}
            onOpenAI={() => setIsAIOpen(true)}
            onSelectTab={setActiveTab}
            onOpenEmergency={() => setActiveTab('emergency')}
            onSwitchToHome={handleLogout}
            onLogout={handleLogout}
          />

          {/* Dynamic Content View Container */}
          <main style={{ flex: 1, padding: '1.75rem 1.75rem 6.5rem 1.75rem', maxWidth: '1400px', width: '100%', margin: '0 auto', boxSizing: 'border-box' }}>
            
            {activeTab === 'dashboard' && (
              <HospitalDashboard 
                hospitalProfile={hospitalProfile}
                beds={hospitalBeds}
                admissions={hospitalAdmissions}
                emergencyPatients={emergencyPatients}
                otSurgeries={otSurgeries}
                onSelectTab={setActiveTab}
                onOpenQRScan={() => setIsQRScanOpen(true)}
                onOpenAI={() => setIsAIOpen(true)}
                onOpenCodeRedModal={handleOpenCodeRed}
              />
            )}

            {activeTab === 'wards' && (
              <WardManagement 
                onOpenCodeRedModal={handleOpenCodeRed}
                onSelectTab={setActiveTab}
              />
            )}

            {activeTab === 'emergency' && (
              <EmergencyWorkspace 
                emergencyPatients={emergencyPatients}
                onTriagePatient={triageEmergencyPatient}
                onAdmitPatient={(adm) => {
                  admitHospitalPatient(adm);
                  setActiveTab('inpatient');
                }}
                onRequestBlood={(req) => {
                  createHospitalBloodRequest(req);
                  setActiveTab('blood');
                }}
                onRequestLab={(lab) => {
                  orderTestRequest(lab);
                  setActiveTab('diagnostics');
                }}
                onOpenAI={() => setIsAIOpen(true)}
              />
            )}

            {activeTab === 'patients' && (
              <InpatientCare 
                admissions={hospitalAdmissions}
                onSelectTab={setActiveTab}
                onOpenDischarge={() => setActiveTab('discharge')}
              />
            )}

            {activeTab === 'admissions' && (
              <AdmissionWizard 
                patient={patient}
                beds={hospitalBeds}
                doctor={doctor}
                onAdmitPatient={admitHospitalPatient}
                onOpenQRScan={() => setIsQRScanOpen(true)}
                onOpenCodeRedModal={handleOpenCodeRed}
                prefilledBed={prefilledBedForAdmission}
                prefilledWard={prefilledWardForAdmission}
              />
            )}

            {activeTab === 'beds' && (
              <BedManagement 
                beds={hospitalBeds}
                onUpdateBedStatus={updateBedStatus}
                onOpenAdmissionWithBed={handleOpenAdmissionWithBed}
                onOpenAI={() => setIsAIOpen(true)}
              />
            )}

            {activeTab === 'inpatient' && (
              <InpatientCare 
                admissions={hospitalAdmissions}
                onSelectTab={setActiveTab}
                onOpenDischarge={() => setActiveTab('discharge')}
              />
            )}

            {activeTab === 'rounds' && (
              <DailyRoundsNotes 
                admissions={hospitalAdmissions}
                doctor={doctor}
              />
            )}

            {activeTab === 'nursing' && (
              <NursingWorkspace 
                admissions={hospitalAdmissions}
                onRecordVitals={recordNursingVitals}
              />
            )}

            {activeTab === 'mar' && (
              <MedicationAdminRecord 
                marRecords={marRecords}
                onAdministerMedication={administerHospitalMedication}
                admissions={hospitalAdmissions}
              />
            )}

            {activeTab === 'ot' && (
              <OTSurgeryManager 
                otSurgeries={otSurgeries}
              />
            )}

            {activeTab === 'diagnostics' && (
              <HospitalDiagnostics 
                testRequests={testRequests}
                onOrderTest={orderTestRequest}
                admissions={hospitalAdmissions}
                patient={patient}
              />
            )}

            {activeTab === 'reports' && (
              <HospitalReportsVault 
                testRequests={testRequests}
                patient={patient}
              />
            )}

            {activeTab === 'blood' && (
              <HospitalBloodNetwork 
                bloodRequests={bloodRequests}
                onCreateBloodRequest={createHospitalBloodRequest}
                hospitalProfile={hospitalProfile}
              />
            )}

            {activeTab === 'ambulance' && (
              <AmbulanceFleetManager 
                ambulanceFleet={ambulanceFleet}
                onDispatchAmbulance={dispatchAmbulance}
              />
            )}

            {activeTab === 'discharge' && (
              <DischargeWorkspace 
                admissions={hospitalAdmissions}
                onDischargePatient={dischargeHospitalPatient}
                hospitalProfile={hospitalProfile}
              />
            )}

            {activeTab === 'billing' && (
              <HospitalBilling 
                admissions={hospitalAdmissions}
                patient={patient}
                hospitalProfile={hospitalProfile}
              />
            )}

            {activeTab === 'doctors' && (
              <HospitalDoctorRoster />
            )}

            {activeTab === 'departments' && (
              <HospitalDepartments onSelectTab={setActiveTab} />
            )}

            {activeTab === 'ai-assistant' && (
              <AIHospitalAssistant 
                beds={hospitalBeds}
                emergencyPatients={emergencyPatients}
                admissions={hospitalAdmissions}
                bloodRequests={bloodRequests}
                otSurgeries={otSurgeries}
              />
            )}

            {activeTab === 'analytics' && (
              <HospitalAnalytics 
                beds={hospitalBeds}
                admissions={hospitalAdmissions}
                emergencyPatients={emergencyPatients}
              />
            )}

            {activeTab === 'staff' && (
              <HospitalStaffManager 
                hospitalStaff={hospitalStaff}
              />
            )}

            {activeTab === 'audit-log' && (
              <HospitalAuditLog 
                auditLog={auditLog}
                hospitalProfile={hospitalProfile}
              />
            )}

            {activeTab === 'profile' && (
              <HospitalProfileCard 
                hospitalProfile={hospitalProfile}
                onSelectTab={setActiveTab}
              />
            )}

            {activeTab === 'settings' && (
              <div style={{ background: '#ffffff', borderRadius: '18px', padding: '2rem', border: '1px solid #e2e8f0' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '900', color: '#1e1b4b' }}>
                  হাসপাতাল সিস্টেম ও প্রোটোকল সেটিংস
                </h3>
                <p style={{ color: '#64748b', fontSize: '0.85rem' }}>
                  জরুরি রেড অ্যালার্ট কনফিগারেশন, সেন্ট্রাল অক্সিজেন প্রেসার নোটিফিকেশন ও অটো-ডিসচার্জ পলিসি।
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem', maxWidth: '500px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', background: '#f8fafc', borderRadius: '10px' }}>
                    <span style={{ fontSize: '0.84rem', fontWeight: '700', color: '#334155' }}>জরুরি ট্রায়াজ স্বয়ংক্রিয় অ্যালার্ট:</span>
                    <input type="checkbox" defaultChecked />
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', background: '#f8fafc', borderRadius: '10px' }}>
                    <span style={{ fontSize: '0.84rem', fontWeight: '700', color: '#334155' }}>বেড অকুপেন্সি থ্রেশহোল্ড (৯০%+):</span>
                    <input type="checkbox" defaultChecked />
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', background: '#f8fafc', borderRadius: '10px' }}>
                    <span style={{ fontSize: '0.84rem', fontWeight: '700', color: '#334155' }}>ব্লাড ব্যাংক লাইভ ব্রডকাস্ট:</span>
                    <input type="checkbox" defaultChecked />
                  </label>
                </div>
              </div>
            )}

          </main>
        </div>

      </div>

      {/* Action & AI Modals */}
      <AIHospitalModal 
        isOpen={isAIOpen}
        onClose={() => setIsAIOpen(false)}
        beds={hospitalBeds}
        admissions={hospitalAdmissions}
        emergencyPatients={emergencyPatients}
      />

      <HospitalQRScanModal 
        isOpen={isQRScanOpen}
        onClose={() => setIsQRScanOpen(false)}
        onScanSuccess={handleQRScanSuccess}
      />

      <EmergencyCodeRedModal 
        isOpen={isCodeRedModalOpen}
        onClose={() => setIsCodeRedModalOpen(false)}
        onTriggerSuccess={(alert, wardId) => {
          setActiveTab('wards');
        }}
        prefilledWardId={prefilledCodeRedWardId}
      />

    </div>
  );
}
