/**
 * AI Tool & Database Calling Registry with RLS & Role-Based Authorization
 */

export class AIToolRegistry {
  constructor(ecosystemState) {
    this.state = ecosystemState || {};
  }

  updateState(newState) {
    this.state = newState;
  }

  /**
   * Execute an AI Tool with Role and Permission verification
   */
  async executeTool(toolName, params = {}, userContext = {}) {
    const { role = 'universal', userId = 'guest', hasConsent = true } = userContext;

    // Safety Audit Timestamp
    const timestamp = new Date().toISOString();

    try {
      switch (toolName) {
        
        // 1. Search Patient Tool
        case 'search_patient': {
          if (!['doctor', 'hospital', 'diagnostic', 'admin'].includes(role)) {
            return {
              success: false,
              error: 'PERMISSION_DENIED',
              message: 'রোগীর তথ্য অনুসন্ধানের অনুমতি শুধুমাত্র অনুমোদিত চিকিৎসক ও হাসপাতাল কর্তৃপক্ষের রয়েছে।'
            };
          }

          const q = (params.query || '').toLowerCase();
          const p = this.state.patient || {};
          const isMatch = 
            p.name?.toLowerCase().includes(q) || 
            p.healthcareId?.toLowerCase().includes(q) || 
            p.phone?.includes(q);

          if (isMatch) {
            return {
              success: true,
              data: {
                name: p.name,
                healthcareId: p.healthcareId,
                age: p.age,
                gender: p.gender,
                bloodGroup: p.bloodGroup,
                chronicConditions: p.chronicConditions,
                allergies: p.allergies
              },
              source: `Patient Registry — ID: ${p.healthcareId}`
            };
          }
          return { success: false, message: 'উক্ত তথ্যে কোনো রোগী খুঁজে পাওয়া যায়নি।' };
        }

        // 2. Get Patient Records Tool
        case 'get_patient_records': {
          if (role === 'patient' && params.patientId && params.patientId !== this.state.patient?.healthcareId) {
            return {
              success: false,
              error: 'RLS_VIOLATION',
              message: 'গোপনীয়তা নীতি: আপনি শুধুমাত্র আপনার নিজের অনুমোদিত মেডিকেল রেকর্ড দেখতে পারবেন।'
            };
          }

          if (role === 'doctor' && !hasConsent) {
            return {
              success: false,
              error: 'CONSENT_REQUIRED',
              message: 'রোগীর রেকর্ড অ্যাক্সেসের জন্য রোগীর সম্মতি বা কিউআর কোড স্ক্যান আবশ্যক।'
            };
          }

          const p = this.state.patient || {};
          return {
            success: true,
            data: {
              summary: `${p.name}, ${p.age} বছর, রক্তের গ্রুপ: ${p.bloodGroup}`,
              vitals: p.vitals || {},
              allergies: p.allergies || [],
              chronicConditions: p.chronicConditions || [],
              history: p.history || []
            },
            source: `Patient Health Record — ${p.healthcareId}`
          };
        }

        // 3. Get Lab Reports Tool
        case 'get_lab_reports': {
          const reports = this.state.reports || [];
          return {
            success: true,
            data: reports.map(r => ({
              id: r.id,
              name: r.name,
              date: r.date,
              status: r.status,
              summary: r.summary,
              parameters: r.parameters || []
            })),
            source: `Laboratory Information System (LIS) — ${reports.length} Reports`
          };
        }

        // 4. Get Prescriptions Tool
        case 'get_prescriptions': {
          const prescriptions = this.state.prescriptions || [];
          return {
            success: true,
            data: prescriptions.map(pr => ({
              id: pr.id,
              doctor: pr.doctor,
              specialty: pr.specialty,
              date: pr.date,
              diagnosis: pr.diagnosis,
              medicines: pr.medicines || []
            })),
            source: `E-Prescription Archive — ${prescriptions.length} Records`
          };
        }

        // 5. Get Appointments Tool
        case 'get_appointments': {
          const appointments = this.state.appointments || [];
          return {
            success: true,
            data: appointments,
            source: `Clinical Appointment Schedule`
          };
        }

        // 6. Get Available Beds & Hospital Occupancy
        case 'get_available_beds': {
          if (!['hospital', 'doctor', 'admin', 'universal'].includes(role)) {
            return { success: false, message: 'অনুমোদিত নয়।' };
          }
          const beds = this.state.beds || [];
          const availableBeds = beds.filter(b => b.status === 'AVAILABLE');
          const icuAvailable = availableBeds.filter(b => b.type === 'ICU');
          
          return {
            success: true,
            data: {
              totalBeds: beds.length,
              availableCount: availableBeds.length,
              icuAvailableCount: icuAvailable.length,
              availableBeds: availableBeds.map(b => ({
                id: b.id,
                roomNumber: b.roomNumber,
                ward: b.ward,
                type: b.type
              }))
            },
            source: `Hospital Bed Management System — Live Grid`
          };
        }

        // 7. Get Emergency Queue Tool
        case 'get_emergency_queue': {
          if (!['hospital', 'doctor', 'admin'].includes(role)) {
            return { success: false, message: 'অনুমোদিত নয়।' };
          }
          const queue = this.state.emergencyQueue || [];
          return {
            success: true,
            data: queue,
            source: `Emergency & Trauma Triage Queue — Live`
          };
        }

        // 8. Find Donors Tool
        case 'find_donors': {
          const bloodGroup = params.bloodGroup;
          const donors = this.state.donors || [];
          let filtered = donors.filter(d => d.availability === 'AVAILABLE');
          if (bloodGroup && bloodGroup !== 'ALL') {
            filtered = filtered.filter(d => d.bloodGroup === bloodGroup);
          }

          return {
            success: true,
            data: filtered.map(d => ({
              id: d.id,
              name: d.name,
              bloodGroup: d.bloodGroup,
              location: d.location,
              badge: d.badge,
              totalDonations: d.totalDonations,
              lastDonationDate: d.lastDonationDate,
              maskedPhone: d.maskedPhone
            })),
            source: `Blood Donation Network — Verified Donors Registry`
          };
        }

        // 9. Get Blood Requests Tool
        case 'get_blood_requests': {
          const reqs = this.state.bloodRequests || [];
          const activeReqs = reqs.filter(r => r.status !== 'FULFILLED');
          return {
            success: true,
            data: activeReqs,
            source: `Emergency Blood Requests Hub — ${activeReqs.length} Active`
          };
        }

        // 10. Get Pharmacy Inventory Tool
        case 'get_inventory': {
          if (!['pharmacy', 'doctor', 'hospital', 'admin'].includes(role)) {
            return { success: false, message: 'অনুমোদিত নয়।' };
          }
          const inventory = this.state.pharmacyInventory || [];
          const q = (params.query || '').toLowerCase();
          const filtered = q ? inventory.filter(i => i.name?.toLowerCase().includes(q) || i.generic?.toLowerCase().includes(q)) : inventory;
          
          return {
            success: true,
            data: filtered,
            source: `Model Pharmacy Management System (PMS) Inventory`
          };
        }

        // 11. Get Hospital Analytics Tool
        case 'get_hospital_statistics': {
          const inpatients = this.state.inpatients || [];
          const beds = this.state.beds || [];
          const emergencyQueue = this.state.emergencyQueue || [];

          return {
            success: true,
            data: {
              activeInpatientsCount: inpatients.length,
              totalBeds: beds.length,
              occupiedBeds: beds.filter(b => b.status === 'OCCUPIED').length,
              emergencyTriageCount: emergencyQueue.length
            },
            source: `Hospital Information System (HIS) Metrics`
          };
        }

        default:
          return {
            success: false,
            error: 'UNKNOWN_TOOL',
            message: `টুল '${toolName}' খুঁজে পাওয়া যায়নি।`
          };
      }
    } catch (err) {
      return {
        success: false,
        error: 'TOOL_EXECUTION_ERROR',
        message: err.message || 'টুল এক্সিকিউশনে ত্রুটি হয়েছে।'
      };
    }
  }
}
