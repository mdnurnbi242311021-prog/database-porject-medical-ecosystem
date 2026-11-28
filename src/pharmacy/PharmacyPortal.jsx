import React, { useState } from 'react';
import { useEcosystem } from '../context/EcosystemContext';

// Components
import PharmacyTopBar from './components/PharmacyTopBar';
import PharmacyHeader from './components/PharmacyHeader';
import PharmacySidebar from './components/PharmacySidebar';
import PharmacyDashboard from './components/PharmacyDashboard';
import PrescriptionVerification from './components/PrescriptionVerification';
import DispensingWorkspace from './components/DispensingWorkspace';
import InventoryManagement from './components/InventoryManagement';
import OnlineOrdersManager from './components/OnlineOrdersManager';
import DeliveryManagement from './components/DeliveryManagement';
import MedicineCatalog from './components/MedicineCatalog';
import ExpiryMonitor from './components/ExpiryMonitor';
import PharmacyBilling from './components/PharmacyBilling';
import PharmacyReturns from './components/PharmacyReturns';
import PharmacyPatientLookup from './components/PharmacyPatientLookup';
import AIPharmacistWorkspace from './components/AIPharmacistWorkspace';
import PharmacyAnalytics from './components/PharmacyAnalytics';
import PharmacyStaffManager from './components/PharmacyStaffManager';
import PharmacyAuditLog from './components/PharmacyAuditLog';
import PharmacyProfileCard from './components/PharmacyProfileCard';

// Modals
import AIPharmacistModal from './components/modals/AIPharmacistModal';
import DispenseReceiptModal from './components/modals/DispenseReceiptModal';
import AddMedicineModal from './components/modals/AddMedicineModal';
import StockAdjustModal from './components/modals/StockAdjustModal';
import QRScanSimModal from './components/modals/QRScanSimModal';

export default function PharmacyPortal({ 
  onSwitchToHome, 
  onSwitchToPatient, 
  onSwitchToDoctor, 
  onSwitchToDiagnostic 
}) {
  const {
    pharmacyProfile,
    pharmacyInventory,
    pharmacyOrders,
    dispensedRecords,
    pharmacyStaff,
    pharmacyReturns,
    patient,
    prescriptions,
    notifications,
    auditLog,
    dispensePrescription,
    updatePharmacyOrderStatus,
    adjustPharmacyStock,
    addMedicineToInventory,
    recordMedicineReturn,
    logPharmacyAudit,
    logoutUser
  } = useEcosystem();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [lang, setLang] = useState('bn');

  // Modals state
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [activeReceiptRecord, setActiveReceiptRecord] = useState(null);
  const [isAddMedOpen, setIsAddMedOpen] = useState(false);
  const [isStockAdjustOpen, setIsStockAdjustOpen] = useState(false);
  const [selectedStockMed, setSelectedStockMed] = useState(null);
  const [isQRScanOpen, setIsQRScanOpen] = useState(false);

  const handleLogout = () => {
    if (logoutUser) logoutUser();
    if (onSwitchToHome) onSwitchToHome();
  };

  const handleOpenStockAdjust = (med) => {
    setSelectedStockMed(med);
    setIsStockAdjustOpen(true);
  };

  const handleOpenReceiptModal = (record) => {
    setActiveReceiptRecord(record);
    setIsReceiptOpen(true);
  };

  const handleQRScanSuccess = (data) => {
    setActiveTab('verification');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', display: 'flex', flexDirection: 'column' }}>
      
      {/* 1. Slim Top Security & Navigation Bar */}
      <PharmacyTopBar 
        pharmacyProfile={pharmacyProfile}
        onSwitchToHome={onSwitchToHome}
        onSwitchToPatient={onSwitchToPatient}
        onSwitchToDoctor={onSwitchToDoctor}
        onSwitchToDiagnostic={onSwitchToDiagnostic}
        onLogout={handleLogout}
      />

      {/* 2. Main Portal Body (Sidebar + Content Workspace) */}
      <div style={{ display: 'flex', flex: 1, minHeight: 'calc(100vh - 36px)' }}>
        
        {/* Left Sidebar */}
        <PharmacySidebar 
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          lang={lang}
          onOpenAI={() => setIsAIOpen(true)}
          onLogout={handleLogout}
        />

        {/* Right Main Column (Header + Dynamic Workspace View) */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowX: 'hidden' }}>
          
          {/* Sticky Header */}
          <PharmacyHeader 
            pharmacyProfile={pharmacyProfile}
            lang={lang}
            setLang={setLang}
            onOpenAI={() => setIsAIOpen(true)}
            notifications={notifications}
            onSelectTab={setActiveTab}
            onLogout={handleLogout}
          />

          {/* Dynamic Content View Container */}
          <main style={{ flex: 1, padding: '1.75rem 1.75rem 6.5rem 1.75rem', maxWidth: '1400px', width: '100%', margin: '0 auto', boxSizing: 'border-box' }}>
            
            {activeTab === 'dashboard' && (
              <PharmacyDashboard 
                pharmacyProfile={pharmacyProfile}
                inventory={pharmacyInventory}
                orders={pharmacyOrders}
                prescriptions={prescriptions}
                dispensedRecords={dispensedRecords}
                patient={patient}
                lang={lang}
                onSelectTab={setActiveTab}
                onOpenQRScan={() => setIsQRScanOpen(true)}
                onOpenQRScanner={() => setIsQRScanOpen(true)}
                onOpenAddMed={() => setIsAddMedOpen(true)}
                onOpenAI={() => setIsAIOpen(true)}
              />
            )}

            {activeTab === 'verification' && (
              <PrescriptionVerification 
                prescriptions={prescriptions}
                patient={patient}
                inventory={pharmacyInventory}
                onSelectTab={setActiveTab}
                onProceedDispense={(rx) => setActiveTab('dispensing')}
                onOpenQRScan={() => setIsQRScanOpen(true)}
                onOpenQRScanner={() => setIsQRScanOpen(true)}
                onOpenAI={() => setIsAIOpen(true)}
              />
            )}

            {activeTab === 'dispensing' && (
              <DispensingWorkspace 
                prescriptions={prescriptions}
                patient={patient}
                inventory={pharmacyInventory}
                pharmacyProfile={pharmacyProfile}
                onDispenseSuccess={dispensePrescription}
                onOpenReceipt={handleOpenReceiptModal}
                onOpenAI={() => setIsAIOpen(true)}
              />
            )}

            {activeTab === 'inventory' && (
              <InventoryManagement 
                inventory={pharmacyInventory}
                onOpenAddMed={() => setIsAddMedOpen(true)}
                onOpenStockAdjust={handleOpenStockAdjust}
                onOpenAI={() => setIsAIOpen(true)}
              />
            )}

            {activeTab === 'orders' && (
              <OnlineOrdersManager 
                orders={pharmacyOrders}
                onUpdateOrderStatus={updatePharmacyOrderStatus}
                onSelectTab={setActiveTab}
              />
            )}

            {activeTab === 'delivery' && (
              <DeliveryManagement 
                orders={pharmacyOrders}
                onUpdateOrderStatus={updatePharmacyOrderStatus}
              />
            )}

            {activeTab === 'catalog' && (
              <MedicineCatalog 
                inventory={pharmacyInventory}
                onOpenAddMed={() => setIsAddMedOpen(true)}
                onOpenStockAdjust={handleOpenStockAdjust}
              />
            )}

            {activeTab === 'expiry' && (
              <ExpiryMonitor 
                inventory={pharmacyInventory}
                onAdjustStock={adjustPharmacyStock}
                onLogAudit={logPharmacyAudit}
              />
            )}

            {activeTab === 'billing' && (
              <PharmacyBilling 
                dispensedRecords={dispensedRecords}
                orders={pharmacyOrders}
                onOpenReceipt={handleOpenReceiptModal}
              />
            )}

            {activeTab === 'returns' && (
              <PharmacyReturns 
                returns={pharmacyReturns}
                onRecordReturn={recordMedicineReturn}
                inventory={pharmacyInventory}
              />
            )}

            {activeTab === 'patients' && (
              <PharmacyPatientLookup 
                patient={patient}
                prescriptions={prescriptions}
                dispensedRecords={dispensedRecords}
                onSelectTab={setActiveTab}
                onOpenQRScan={() => setIsQRScanOpen(true)}
              />
            )}

            {activeTab === 'ai-pharmacist' && (
              <AIPharmacistWorkspace 
                inventory={pharmacyInventory}
                prescriptions={prescriptions}
                patient={patient}
                orders={pharmacyOrders}
              />
            )}

            {activeTab === 'analytics' && (
              <PharmacyAnalytics 
                inventory={pharmacyInventory}
                dispensedRecords={dispensedRecords}
                orders={pharmacyOrders}
              />
            )}

            {activeTab === 'staff' && (
              <PharmacyStaffManager 
                pharmacyStaff={pharmacyStaff}
              />
            )}

            {activeTab === 'audit-log' && (
              <PharmacyAuditLog 
                auditLog={auditLog}
                pharmacyProfile={pharmacyProfile}
              />
            )}

            {activeTab === 'profile' && (
              <PharmacyProfileCard 
                pharmacyProfile={pharmacyProfile}
                onSelectTab={setActiveTab}
              />
            )}

            {activeTab === 'settings' && (
              <div style={{ background: '#ffffff', borderRadius: '18px', padding: '2rem', border: '1px solid #e2e8f0' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '900', color: '#1e1b4b' }}>
                  ফার্মেসি সিস্টেম সেটিংস
                </h3>
                <p style={{ color: '#64748b', fontSize: '0.85rem' }}>
                  কোল্ড-চেইন থ্রেশহোল্ড অ্যালার্ট, অটো-কোয়ারেন্টাইন রুলস ও ডিজিটাল প্রেসক্রিপশন সিঙ্ক্রোনাইজেশন কনফিগারেশন।
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem', maxWidth: '500px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', background: '#f8fafc', borderRadius: '10px' }}>
                    <span style={{ fontSize: '0.84rem', fontWeight: '700', color: '#334155' }}>কোল্ড-চেইন অ্যালার্ট (২-৮°C):</span>
                    <input type="checkbox" defaultChecked />
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', background: '#f8fafc', borderRadius: '10px' }}>
                    <span style={{ fontSize: '0.84rem', fontWeight: '700', color: '#334155' }}>স্বয়ংক্রিয় মেয়াদোত্তীর্ণ কোয়ারেন্টাইন:</span>
                    <input type="checkbox" defaultChecked />
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', background: '#f8fafc', borderRadius: '10px' }}>
                    <span style={{ fontSize: '0.84rem', fontWeight: '700', color: '#334155' }}>রোগী পোর্টাল রিয়েল-টাইম সিঙ্ক:</span>
                    <input type="checkbox" defaultChecked />
                  </label>
                </div>
              </div>
            )}

          </main>
        </div>

      </div>

      {/* Floating & Action Modals */}
      <AIPharmacistModal 
        isOpen={isAIOpen}
        onClose={() => setIsAIOpen(false)}
        inventory={pharmacyInventory}
        prescriptions={prescriptions}
      />

      <DispenseReceiptModal 
        isOpen={isReceiptOpen}
        onClose={() => setIsReceiptOpen(false)}
        record={activeReceiptRecord}
        pharmacyProfile={pharmacyProfile}
      />

      <AddMedicineModal 
        isOpen={isAddMedOpen}
        onClose={() => setIsAddMedOpen(false)}
        onAddMedicine={addMedicineToInventory}
      />

      <StockAdjustModal 
        isOpen={isStockAdjustOpen}
        onClose={() => setIsStockAdjustOpen(false)}
        medicine={selectedStockMed}
        onAdjustStock={adjustPharmacyStock}
      />

      <QRScanSimModal 
        isOpen={isQRScanOpen}
        onClose={() => setIsQRScanOpen(false)}
        onScanSuccess={handleQRScanSuccess}
      />

    </div>
  );
}
