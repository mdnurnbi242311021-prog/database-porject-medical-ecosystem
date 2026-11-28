import React, { useEffect } from 'react';
import { useEcosystem } from '../context/EcosystemContext';
import Floating3DMedAIRobot from '../ai/components/Floating3DMedAIRobot';
import AdvancedAIChatPanel from '../ai/components/AdvancedAIChatPanel';
import AIDashboardModal from '../ai/components/AIDashboardModal';
import EmergencyAIOverlay from '../ai/components/EmergencyAIOverlay';

export default function FloatingAIRobot({ role = 'universal' }) {
  const {
    isAIChatOpen,
    setIsAIChatOpen,
    isAIDashboardOpen,
    setIsAIDashboardOpen,
    isEmergencyAIOpen,
    setIsEmergencyAIOpen,
    currentAIRole,
    aiRobotState,
    aiServiceInstance,
    patient,
    testRequests,
    prescriptions,
    bloodRequests
  } = useEcosystem();

  const activeRole = role !== 'universal' ? role : currentAIRole;

  useEffect(() => {
    const handleOpen = () => setIsAIChatOpen(true);
    window.addEventListener('open_ai_chat', handleOpen);
    return () => window.removeEventListener('open_ai_chat', handleOpen);
  }, [setIsAIChatOpen]);

  return (
    <>
      {/* 3D Animated Floating Robot in Bottom-Right */}
      <Floating3DMedAIRobot 
        state={aiRobotState}
        role={activeRole}
        onOpenChat={() => setIsAIChatOpen(true)}
        onOpenDashboard={() => setIsAIDashboardOpen(true)}
      />

      {/* Advanced Multimodal AI Chat Panel */}
      <AdvancedAIChatPanel 
        isOpen={isAIChatOpen}
        onClose={() => setIsAIChatOpen(false)}
        aiService={aiServiceInstance}
        currentRole={activeRole}
        userContext={{ userId: patient?.healthcareId || 'USER-01', role: activeRole, hasConsent: true }}
        onOpenDashboard={() => {
          setIsAIChatOpen(false);
          setIsAIDashboardOpen(true);
        }}
      />

      {/* AI Command Center & Clinical Dashboard */}
      <AIDashboardModal 
        isOpen={isAIDashboardOpen}
        onClose={() => setIsAIDashboardOpen(false)}
        currentRole={activeRole}
        patient={patient}
        reports={testRequests}
        prescriptions={prescriptions}
        aiService={aiServiceInstance}
      />

      {/* STAT Emergency AI Decision Support Overlay */}
      <EmergencyAIOverlay 
        isOpen={isEmergencyAIOpen}
        onClose={() => setIsEmergencyAIOpen(false)}
        patient={patient}
        bloodRequests={bloodRequests}
      />
    </>
  );
}
