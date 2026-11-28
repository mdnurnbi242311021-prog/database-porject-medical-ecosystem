import React, { useState } from 'react';
import DiagnosticTopBar from './components/DiagnosticTopBar';
import DiagnosticHeader from './components/DiagnosticHeader';
import DiagnosticProfileCard from './components/DiagnosticProfileCard';
import DashboardOverview from './components/DashboardOverview';
import PatientLookupCard from './components/PatientLookupCard';
import IncomingRequestsTable from './components/IncomingRequestsTable';
import WalkInTestWorkflow from './components/WalkInTestWorkflow';
import TestKanbanBoard from './components/TestKanbanBoard';
import SampleCollectionWorkspace from './components/SampleCollectionWorkspace';
import LabProcessingQueue from './components/LabProcessingQueue';
import ReportBuilder from './components/ReportBuilder';
import ReportHistory from './components/ReportHistory';
import TestCatalogManager from './components/TestCatalogManager';
import StaffManagement from './components/StaffManagement';
import BillingDashboard from './components/BillingDashboard';
import DiagnosticAnalytics from './components/DiagnosticAnalytics';
import DiagnosticAuditLog from './components/DiagnosticAuditLog';

// Modals
import AILabAssistantModal from './components/AILabAssistantModal';
import SampleRejectModal from './components/modals/SampleRejectModal';
import SampleLabelModal from './components/modals/SampleLabelModal';
import PatientMedicalFileModal from './components/modals/PatientMedicalFileModal';
import ReceiptModal from './components/ReceiptModal';
import PatientSearchBar from './components/PatientSearchBar';

import InvoicePrintModal from './components/modals/InvoicePrintModal';

import ReportPrintModal from './components/modals/ReportPrintModal';
import ContactDoctorModal from './components/modals/ContactDoctorModal';
import LiveNotificationDrawer from '../portal/components/LiveNotificationDrawer';
import QRScanSimModal from '../pharmacy/components/modals/QRScanSimModal';
import { useEcosystem } from '../context/EcosystemContext';

export default function DiagnosticPortal({ onSwitchToHome, onSwitchToPatient, onSwitchToDoctor }) {
  const { patient, logLabAudit, logoutUser } = useEcosystem();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentLang, setCurrentLang] = useState('bn');

  const handleLogout = async () => {
    if (logoutUser) await logoutUser();
    if (onSwitchToHome) onSwitchToHome();
  };

  // Modals state
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isContactDoctorOpen, setIsContactDoctorOpen] = useState(false);
  const [isQRScanOpen, setIsQRScanOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [receiptInfo, setReceiptInfo] = useState(null);

  const [activeSampleForLabel, setActiveSampleForLabel] = useState(null);
  const [activeSampleForReject, setActiveSampleForReject] = useState(null);
  const [activePatientFile, setActivePatientFile] = useState(null);
  const [activeInvoiceForPrint, setActiveInvoiceForPrint] = useState(null);
  const [activeReportForPrint, setActiveReportForPrint] = useState(null);
  const [builderInitialData, setBuilderInitialData] = useState(null);

  const handleStartSampleCollection = (req) => {
    setActiveTab('samples');
  };

  const handleStartProcessing = (req) => {
    setActiveTab('processing');
  };

  const handleOpenReportBuilderWithData = (data) => {
    setBuilderInitialData(data);
    setActiveTab('report-builder');
  };

  // Called by PatientSearchBar when a test is accepted and receipt is generated
  // receiptData contains all real fields: testRequestId, patientName, price, room, token, qrPayload, etc.
  const handleTestAccepted = (receiptData) => {
    setReceiptInfo(receiptData);
    setIsReceiptOpen(true);
  };


  return (
    <div 
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #f8faff 0%, #f4f0fb 100%)',
        color: '#1e1b4b',
        fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* 1. Top System Bar */}
      <DiagnosticTopBar />

      {/* 2. Main Header */}
      <DiagnosticHeader 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenNotifications={() => setIsNotificationOpen(true)}
        onOpenAIAssistant={() => setIsAIAssistantOpen(true)}
        onOpenProfile={() => setActiveTab('dashboard')}
        onSwitchToHome={handleLogout}
        onSwitchToPatient={onSwitchToPatient}
        onSwitchToDoctor={onSwitchToDoctor}
        currentLang={currentLang}
        setCurrentLang={setCurrentLang}
      />

      {/* 3. Main Body Container */}
      <main 
        style={{
          flex: 1,
          maxWidth: '1440px',
          width: '100%',
          margin: '0 auto',
          padding: '1.75rem 1.75rem 6.5rem 1.75rem'
        }}
      >
        {/* Diagnostic Center Profile Banner on Dashboard */}
        {activeTab === 'dashboard' && (
          <DiagnosticProfileCard onNavigate={(tab) => setActiveTab(tab)} />
        )}

        {/* Patient Health‑ID Search Hero — Prominent at top of dashboard */}
        {activeTab === 'dashboard' && (
          <PatientSearchBar onTestAccepted={handleTestAccepted} />
        )}

        {/* Dynamic Tab Workspace View */}
        {activeTab === 'dashboard' && (
          <DashboardOverview 
            onNavigate={(tab) => setActiveTab(tab)}
            onSelectTab={(tab) => setActiveTab(tab)}
            onOpenQRScan={() => setIsQRScanOpen(true)}
            onOpenQRScanner={() => setIsQRScanOpen(true)}
            onOpenContactDoctor={() => setIsContactDoctorOpen(true)}
            onOpenNewBill={() => setActiveTab('billing')}
            onOpenAI={() => setIsAIAssistantOpen(true)}
          />
        )}

        {activeTab === 'patients' && (
          <PatientLookupCard 
            patient={patient}
            logLabAudit={logLabAudit}
            onOpenMedicalFile={(p) => setActivePatientFile(p)}
            onNavigateToRequests={() => setActiveTab('requests')}
          />
        )}

        {activeTab === 'requests' && (
          <IncomingRequestsTable 
            onStartSampleCollection={handleStartSampleCollection}
            onStartProcessing={handleStartProcessing}
            onOpenReportBuilder={handleOpenReportBuilderWithData}
            onNavigateToLookup={() => setActiveTab('patients')}
          />
        )}

        {activeTab === 'walkin' && (
          <WalkInTestWorkflow 
            onOrderCompleted={() => setActiveTab('requests')}
          />
        )}

        {activeTab === 'kanban' && (
          <TestKanbanBoard />
        )}

        {activeTab === 'samples' && (
          <SampleCollectionWorkspace 
            onPrintLabel={(smp) => setActiveSampleForLabel(smp)}
            onOpenRejectModal={(smp) => setActiveSampleForReject(smp)}
          />
        )}

        {activeTab === 'processing' && (
          <LabProcessingQueue 
            onForwardToReportBuilder={handleOpenReportBuilderWithData}
          />
        )}

        {activeTab === 'report-builder' && (
          <ReportBuilder 
            initialTestData={builderInitialData}
            onReportPublished={() => setActiveTab('reports')}
            onPreviewReport={(rep) => setActiveReportForPrint(rep)}
          />
        )}

        {activeTab === 'reports' && (
          <ReportHistory 
            onPreviewReport={(rep) => setActiveReportForPrint(rep)}
          />
        )}

        {activeTab === 'catalog' && (
          <TestCatalogManager />
        )}

        {activeTab === 'billing' && (
          <BillingDashboard 
            onOpenNewWalkIn={() => setActiveTab('walkin')}
            onPrintInvoice={(inv) => setActiveInvoiceForPrint(inv)}
          />
        )}

        {activeTab === 'staff' && (
          <StaffManagement />
        )}

        {activeTab === 'analytics' && (
          <DiagnosticAnalytics />
        )}

        {activeTab === 'audit-log' && (
          <DiagnosticAuditLog />
        )}
      </main>

      {/* Floating AI Lab Assistant trigger button (bottom right) */}
      <button
        onClick={() => setIsAIAssistantOpen(true)}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          background: 'linear-gradient(135deg, #7928ca, #d946ef)',
          color: '#ffffff',
          border: 'none',
          borderRadius: '999px',
          padding: '0.85rem 1.4rem',
          fontSize: '0.92rem',
          fontWeight: '800',
          boxShadow: '0 8px 24px rgba(121, 40, 202, 0.4)',
          cursor: 'pointer',
          display: isAIAssistantOpen ? 'none' : 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          zIndex: 800
        }}
      >
        <span style={{ fontSize: '1.2rem' }}>🤖</span>
        <span>AI Lab Assistant</span>
      </button>

      {/* All Integrated Lab Modals */}
      <AILabAssistantModal 
        isOpen={isAIAssistantOpen}
        onClose={() => setIsAIAssistantOpen(false)}
      />

      <SampleRejectModal 
        sample={activeSampleForReject}
        isOpen={!!activeSampleForReject}
        onClose={() => setActiveSampleForReject(null)}
      />

      <SampleLabelModal 
        sample={activeSampleForLabel}
        isOpen={!!activeSampleForLabel}
        onClose={() => setActiveSampleForLabel(null)}
      />

      <PatientMedicalFileModal 
        patient={activePatientFile}
        isOpen={!!activePatientFile}
        onClose={() => setActivePatientFile(null)}
      />

      <InvoicePrintModal 
        invoice={activeInvoiceForPrint}
        isOpen={!!activeInvoiceForPrint}
        onClose={() => setActiveInvoiceForPrint(null)}
      />

      <ReportPrintModal 
        report={activeReportForPrint}
        isOpen={!!activeReportForPrint}
        onClose={() => setActiveReportForPrint(null)}
      />

      <ContactDoctorModal 
        isOpen={isContactDoctorOpen}
        onClose={() => setIsContactDoctorOpen(false)}
      />

      <LiveNotificationDrawer 
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
      />

      <QRScanSimModal 
        isOpen={isQRScanOpen}
        onClose={() => setIsQRScanOpen(false)}
        onScanSuccess={(data) => {
          setIsQRScanOpen(false);
          setActiveTab('patients');
        }}
      />

      <ReceiptModal
        isOpen={isReceiptOpen}
        onClose={() => setIsReceiptOpen(false)}
        receiptInfo={receiptInfo}
      />
    </div>
  );
}
