// Mock API for diagnostic portal
// This file simulates fetching patient test advice and approving tests.

export const fetchPatientTests = async (healthcareId) => {
  // Simulated delay
  await new Promise((res) => setTimeout(res, 300));
  // Mock data structure
  return {
    patientId: healthcareId,
    patientName: 'John Doe',
    doctor: { name: 'Dr. Ahmed', id: 'dr-001' },
    tests: [
      { id: 't1', name: 'CBC', cost: 500 },
      { id: 't2', name: 'Blood Sugar', cost: 300 },
      { id: 't3', name: 'Lipid Profile', cost: 800 }
    ]
  };
};

export const approveTests = async (healthcareId, approvedTestIds) => {
  await new Promise((res) => setTimeout(res, 200));
  // In a real app you would POST to an endpoint here.
  return { success: true, approvedTestIds };
};
