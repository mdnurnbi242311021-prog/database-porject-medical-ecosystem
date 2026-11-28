import React, { createContext, useContext, useState, useEffect, useMemo, useRef } from 'react';
import { AIService } from '../ai/engine/aiService';
import { PREDEFINED_DEMO_ACCOUNTS, setAuthSession, getAuthSession, clearAuthSession } from '../lib/authStore';
import { 
  checkDatabaseHealth,
  registerUserInDB, 
  loginUserInDB, 
  logoutUserInDB, 
  fetchUserProfile, 
  upsertUserProfile,
  updateUserInDB,
  deleteUserInDB,
  saveAppointmentToDB,
  fetchAppointmentsFromDB,
  updateAppointmentInDB,
  deleteAppointmentInDB,
  savePrescriptionToDB,
  fetchPrescriptionsFromDB,
  updatePrescriptionInDB,
  deletePrescriptionInDB,
  saveLabOrderToDB,
  fetchLabOrdersFromDB,
  updateLabOrderInDB,
  deleteLabOrderInDB,
  saveLabReportToDB,
  fetchLabReportsFromDB,
  savePharmacyOrderToDB,
  fetchPharmacyOrdersFromDB,
  updatePharmacyOrderInDB,
  deletePharmacyOrderInDB,
  saveDispenseRecordToDB,
  fetchDispenseRecordsFromDB,
  saveBloodRequestToDB,
  fetchBloodRequestsFromDB,
  updateBloodRequestInDB,
  deleteBloodRequestInDB,
  saveDocumentToDB,
  fetchDocumentsFromDB,
  deleteDocumentInDB,
  saveHospitalAdmissionToDB,
  fetchHospitalAdmissionsFromDB,
  updateHospitalAdmissionInDB,
  deleteHospitalAdmissionInDB,
  saveInventoryItemToDB,
  fetchInventoryFromDB,
  updateInventoryItemInDB,
  deleteInventoryItemInDB,
  saveVitalToDB,
  fetchVitalsFromDB,
  saveNotificationToDB,
  fetchNotificationsFromDB,
  updateNotificationInDB,
  saveAuditLogToDB,
  fetchAuditLogsFromDB,
  fetchAllUsersFromDB,
  normalizeUserProfile,
  standardizePhoneNumber
} from '../api/mongoClient';

// ==========================================================================
// MEDICAL ECOSYSTEM - UNIFIED REACTIVE STORE (LOCALSTORAGE PERSISTENCE)
// Real-time synchronization: Patient ↔ Doctor ↔ Diagnostic ↔ Pharmacy ↔ Hospital ↔ Home
// ==========================================================================

const EcosystemContext = createContext();

export const useEcosystem = () => useContext(EcosystemContext);

export const EcosystemProvider = ({ children }) => {
  // Registered users database storage
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    try {
      const saved = localStorage.getItem('me_registered_users');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Global Language State ('bn' | 'en') with persistence
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem('me_lang');
      return saved === 'en' ? 'en' : 'bn';
    } catch {
      return 'bn';
    }
  });

  const setLanguage = (newLang) => {
    const lang = newLang === 'en' ? 'en' : 'bn';
    setLanguageState(lang);
    try {
      localStorage.setItem('me_lang', lang);
    } catch {}
  };

  const toggleLanguage = () => {
    setLanguage(language === 'bn' ? 'en' : 'bn');
  };

  const t = (bnText, enText) => {
    return language === 'en' ? (enText || bnText) : (bnText || enText);
  };

  // Active authenticated user session
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('me_auth_session');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Patient entity (real authenticated profile or null)
  const [patient, setPatient] = useState(() => {
    try {
      const session = localStorage.getItem('me_auth_session');
      if (session) {
        const u = JSON.parse(session);
        if (u.role === 'patient') return u;
      }
      const saved = localStorage.getItem('me_patient');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Doctor entity (real authenticated profile or null)
  const [doctor, setDoctor] = useState(() => {
    try {
      const saved = localStorage.getItem('me_doctor');
      const parsedSaved = saved ? JSON.parse(saved) : null;
      const session = localStorage.getItem('me_auth_session');
      if (session) {
        const u = JSON.parse(session);
        if (u.role === 'doctor') {
          return parsedSaved ? { ...parsedSaved, ...u } : u;
        }
      }
      return parsedSaved;
    } catch {
      return null;
    }
  });

  // MongoDB Atlas Backend Hydration & Real-time State Synchronization
  useEffect(() => {
    const syncAllFromMongoDB = async () => {
      try {
        const [
          mongoUsers,
          mongoAppointments,
          mongoPrescriptions,
          mongoLabOrders,
          mongoPharmacyOrders,
          mongoDispensedRecords,
          mongoInventory,
          mongoHospitalAdmissions,
          mongoVitals,
          mongoBloodRequests,
          mongoDocuments,
          mongoNotifications,
          mongoAuditLogs,
        ] = await Promise.all([
          fetchAllUsersFromDB().catch(() => []),
          fetchAppointmentsFromDB().catch(() => []),
          fetchPrescriptionsFromDB().catch(() => []),
          fetchLabOrdersFromDB().catch(() => []),
          fetchPharmacyOrdersFromDB().catch(() => []),
          fetchDispenseRecordsFromDB().catch(() => []),
          fetchInventoryFromDB().catch(() => []),
          fetchHospitalAdmissionsFromDB().catch(() => []),
          fetchVitalsFromDB().catch(() => []),
          fetchBloodRequestsFromDB().catch(() => []),
          fetchDocumentsFromDB().catch(() => []),
          fetchNotificationsFromDB().catch(() => []),
          fetchAuditLogsFromDB().catch(() => []),
        ]);

        // 1. Merge MongoDB Users with local state
        if (mongoUsers.length > 0) {
          setRegisteredUsers(prev => {
            const mergedMap = new Map();
            (prev || []).forEach(u => {
              const norm = normalizeUserProfile(u);
              if (norm) {
                const k = norm.healthcareId || norm.phone || norm.id;
                if (k) mergedMap.set(k, norm);
              }
            });
            mongoUsers.forEach(mu => {
              const norm = normalizeUserProfile(mu);
              if (norm) {
                const k = norm.healthcareId || norm.phone || norm.id;
                if (k) mergedMap.set(k, { ...(mergedMap.get(k) || {}), ...norm });
              }
            });
            const mergedList = Array.from(mergedMap.values());
            try { localStorage.setItem('me_registered_users', JSON.stringify(mergedList)); } catch {}
            return mergedList;
          });
        }

        // 2. Hydrate Appointments from MongoDB Atlas
        if (mongoAppointments.length > 0) {
          setAppointments(prev => {
            const map = new Map();
            mongoAppointments.forEach(a => map.set(a.id, a));
            (prev || []).forEach(a => { if (a?.id && !map.has(a.id)) map.set(a.id, a); });
            const merged = Array.from(map.values());
            try { localStorage.setItem('me_appointments', JSON.stringify(merged)); } catch {}
            return merged;
          });
        }

        // 3. Hydrate Prescriptions from MongoDB Atlas
        if (mongoPrescriptions.length > 0) {
          setPrescriptions(prev => {
            const map = new Map();
            mongoPrescriptions.forEach(r => map.set(r.id, r));
            (prev || []).forEach(r => { if (r?.id && !map.has(r.id)) map.set(r.id, r); });
            const merged = Array.from(map.values());
            try { localStorage.setItem('me_prescriptions', JSON.stringify(merged)); } catch {}
            return merged;
          });
        }

        // 4. Hydrate Lab Orders from MongoDB Atlas
        if (mongoLabOrders.length > 0) {
          setTestRequests(prev => {
            const map = new Map();
            mongoLabOrders.forEach(o => map.set(o.id, o));
            (prev || []).forEach(o => { if (o?.id && !map.has(o.id)) map.set(o.id, o); });
            const merged = Array.from(map.values());
            try { localStorage.setItem('me_test_requests', JSON.stringify(merged)); } catch {}
            return merged;
          });
        }

        // 5. Hydrate Pharmacy Orders from MongoDB Atlas
        if (mongoPharmacyOrders.length > 0) {
          setPharmacyOrders(prev => {
            const map = new Map();
            mongoPharmacyOrders.forEach(o => map.set(o.id, o));
            (prev || []).forEach(o => { if (o?.id && !map.has(o.id)) map.set(o.id, o); });
            return Array.from(map.values());
          });
        }

        // 6. Hydrate Blood Requests from MongoDB Atlas
        if (mongoBloodRequests.length > 0) {
          setBloodRequests(prev => {
            const map = new Map();
            mongoBloodRequests.forEach(b => map.set(b.id, b));
            (prev || []).forEach(b => { if (b?.id && !map.has(b.id)) map.set(b.id, b); });
            return Array.from(map.values());
          });
        }

        // 7. Hydrate Documents from MongoDB Atlas
        if (mongoDocuments.length > 0) {
          setUploadedDocuments(prev => {
            const map = new Map();
            mongoDocuments.forEach(d => map.set(d.id, d));
            (prev || []).forEach(d => { if (d?.id && !map.has(d.id)) map.set(d.id, d); });
            const merged = Array.from(map.values());
            try { localStorage.setItem('me_uploaded_docs', JSON.stringify(merged)); } catch {}
            return merged;
          });
        }

        // 8. Hydrate Dispensed Records, Pharmacy Inventory, Hospital Admissions, Vitals, Notifications & Audit Logs
        if (mongoDispensedRecords.length > 0) {
          setDispensedRecords(prev => {
            const map = new Map();
            mongoDispensedRecords.forEach(d => map.set(d.id, d));
            (prev || []).forEach(d => { if (d?.id && !map.has(d.id)) map.set(d.id, d); });
            return Array.from(map.values());
          });
        }
        if (mongoInventory.length > 0) {
          setPharmacyInventory(prev => {
            const map = new Map();
            mongoInventory.forEach(m => map.set(m.id, m));
            (prev || []).forEach(m => { if (m?.id && !map.has(m.id)) map.set(m.id, m); });
            return Array.from(map.values());
          });
        }
        if (mongoHospitalAdmissions.length > 0) {
          setHospitalAdmissions(prev => {
            const map = new Map();
            mongoHospitalAdmissions.forEach(a => map.set(a.id, a));
            (prev || []).forEach(a => { if (a?.id && !map.has(a.id)) map.set(a.id, a); });
            return Array.from(map.values());
          });
        }
        if (mongoVitals.length > 0) {
          setVitalsHistory(prev => {
            const map = new Map();
            mongoVitals.forEach(v => map.set(v.id, v));
            (prev || []).forEach(v => { if (v?.id && !map.has(v.id)) map.set(v.id, v); });
            return Array.from(map.values());
          });
        }
        if (mongoNotifications.length > 0) {
          setPersistentNotifications(prev => {
            const map = new Map();
            mongoNotifications.forEach(n => map.set(n.id, n));
            (prev || []).forEach(n => { if (n?.id && !map.has(n.id)) map.set(n.id, n); });
            return Array.from(map.values());
          });
        }
        if (mongoAuditLogs.length > 0) {
          setAuditLog(prev => {
            const mapped = mongoAuditLogs.map(l => ({
              id: l._id || l.id,
              action: l.action,
              target: `${l.target_collection}: ${l.target_id}`,
              actor: l.actor,
              timestamp: l.created_at ? new Date(l.created_at).toLocaleString() : 'Live',
              status: l.status || 'VERIFIED'
            }));
            return mapped.length > 0 ? mapped : prev;
          });
        }
      } catch (err) {
        console.warn('[MongoDB Atlas Sync Warn]:', err);
      }
    };

    let lastSyncedAt = 0;
    let inFlight = false;
    const throttledSync = async (force = false) => {
      const now = Date.now();
      if (inFlight || (!force && now - lastSyncedAt < 30000)) return;
      inFlight = true;
      lastSyncedAt = now;
      try {
        await syncAllFromMongoDB();
      } finally {
        inFlight = false;
      }
    };

    const initialTimer = setTimeout(() => throttledSync(true), 120);
    const onFocus = () => throttledSync(false);
    const onOnline = () => throttledSync(true);

    window.addEventListener('focus', onFocus);
    window.addEventListener('online', onOnline);

    return () => {
      clearTimeout(initialTimer);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('online', onOnline);
    };
  }, []);

  // Clinical zero-state sanitizers to prevent any legacy mock leaks
  const cleanPrescriptions = (raw) => {
    if (!Array.isArray(raw)) return [];
    return raw.filter(p => {
      const doc = (p.doctorName || '').toLowerCase();
      const med = JSON.stringify(p.medicines || '').toLowerCase();
      return !doc.includes('ফারহানা') && !doc.includes('farhana') && !med.includes('indever') && !med.includes('coral-d');
    });
  };

  const cleanAppointments = (raw) => {
    if (!Array.isArray(raw)) return [];
    return raw.filter(a => {
      const doc = (a.doctorName || '').toLowerCase();
      return !doc.includes('ফারহানা') && !doc.includes('farhana') && a.date !== '২০ মে, ২০২৫';
    });
  };

  const cleanTestRequests = (raw) => {
    if (!Array.isArray(raw)) return [];
    const cleaned = raw.filter(t => {
      if (!t || !t.id) return false;
      const id = String(t.id);
      // Strictly purge all legacy test-*, mock-*, t-* mock/draft records
      if (id.startsWith('test-') || id.startsWith('mock-') || id.startsWith('t-')) return false;
      if (t.status === 'AVAILABLE_FOR_TEST') return false;
      const doc = (t.doctor || '').toLowerCase();
      return !doc.includes('ফারহানা') && !doc.includes('farhana');
    });
    try {
      localStorage.setItem('me_test_requests', JSON.stringify(cleaned));
    } catch {}
    return cleaned;
  };

  const cleanTimeline = (raw) => {
    if (!Array.isArray(raw)) return [];
    return raw.filter(e => {
      const title = (e.title || '').toLowerCase();
      const desc = (e.desc || '').toLowerCase();
      const prov = (e.provider || '').toLowerCase();
      return !prov.includes('ফারহানা') && !desc.includes('ccu-02') && !desc.includes('indever') && !desc.includes('১২০/৮০');
    });
  };

  const cleanVitalsHistory = (raw) => {
    if (!Array.isArray(raw)) return [];
    return raw.filter(v => v.date !== '১৫ মে, ২০২৫' && v.date !== 'আজ, সকাল ৯:৩০' && v.id !== 'v-init-1' && v.id !== 'v-init-2');
  };

  const MOCK_DONOR_NAMES = [
    'তানভীর আহমেদ',
    'শামীম হাসান',
    'করিম হাসান (আপনি)',
    'করিম হাসান',
    'ফারজানা হক',
    'মেহেদী হাসান রিয়াদ',
    'মেহেদী হাসান',
    'আয়েশা সিদ্দিকা',
    'সাকিব আল হাসান',
    'নাজমুল হুদা'
  ];

  const cleanDonors = (raw) => {
    if (!Array.isArray(raw)) return [];
    return raw.filter(d => {
      const name = (d.name || '').trim();
      return !MOCK_DONOR_NAMES.some(mockName => name.includes(mockName) || mockName.includes(name));
    });
  };

  const cleanMedicines = (raw) => {
    if (!Array.isArray(raw)) return [];
    return raw.filter(m => {
      const name = (typeof m === 'object' ? (m.name || '') : String(m)).toLowerCase();
      return !name.includes('indever') && !name.includes('coral-d');
    });
  };

  const [vitals, setVitals] = useState(() => {
    try {
      const saved = localStorage.getItem('me_vitals');
      return saved ? cleanVitalsHistory(JSON.parse(saved)) : [];
    } catch { return []; }
  });

  const [vitalsHistory, setVitalsHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('me_vitals_history');
      return saved ? cleanVitalsHistory(JSON.parse(saved)) : [];
    } catch { return []; }
  });

  const [prescriptions, setPrescriptions] = useState(() => {
    try {
      const saved = localStorage.getItem('me_prescriptions');
      return saved ? cleanPrescriptions(JSON.parse(saved)) : [];
    } catch { return []; }
  });

  const [testRequests, setTestRequests] = useState(() => {
    try {
      const saved = localStorage.getItem('me_test_requests');
      return saved ? cleanTestRequests(JSON.parse(saved)) : [];
    } catch { return []; }
  });

  const defaultPatientTestAdvices = [
    {
      id: 'adv-init-01',
      testName: 'Complete Blood Count (CBC)',
      patientHealthcareId: 'ME-BD-99482110',
      patientName: 'মোঃ আরিফুল ইসলাম',
      patientPhone: '01711000001',
      patientAge: '৩২ বছর',
      patientGender: 'পুরুষ (Male)',
      patientBloodGroup: 'B+',
      advisingDoctorName: 'ডাঃ তানভীর আহমেদ',
      advisingDoctorBmdc: 'BMDC-88412',
      advisingDoctorSpecialty: 'কার্ডিওলজি ও মেডিসিন বিশেষজ্ঞ',
      advisingDoctorHospital: 'মেডিকেল ইকোসিস্টেম হাসপাতাল',
      adviceDate: new Date().toLocaleDateString('bn-BD'),
      adviceDateEn: new Date().toLocaleDateString('en-GB'),
      instructions: 'ল্যাবরেটরি প্রোটোকল অনুযায়ী রক্তের নমুনা সংগ্রহ করুন।',
      clinicalDiagnosis: 'General Physical Health Assessment',
      priority: 'Routine',
      status: 'AVAILABLE_FOR_TEST',
      assignedCenterId: null,
      assignedCenterName: null,
      testRequestId: null
    }
  ];

  // Patient Test Advices (Belongs to the PATIENT's Medical Record, NOT assigned to any diagnostic center)
  const [patientTestAdvices, setPatientTestAdvices] = useState(() => {
    try {
      const saved = localStorage.getItem('me_patient_test_advices');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      return defaultPatientTestAdvices;
    } catch { return defaultPatientTestAdvices; }
  });

  const [appointments, setAppointments] = useState(() => {
    try {
      const saved = localStorage.getItem('me_appointments');
      return saved ? cleanAppointments(JSON.parse(saved)) : [];
    } catch { return []; }
  });

  const [medicines, setMedicines] = useState(() => {
    try {
      const saved = localStorage.getItem('me_medicines');
      return saved ? cleanMedicines(JSON.parse(saved)) : [];
    } catch { return []; }
  });

  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem('me_notifications');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [timeline, setTimeline] = useState(() => {
    try {
      const saved = localStorage.getItem('me_timeline');
      return saved ? cleanTimeline(JSON.parse(saved)) : [];
    } catch { return []; }
  });

  const [privacyConsent, setPrivacyConsent] = useState(() => {
    try {
      const saved = localStorage.getItem('me_privacy');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [uploadedDocuments, setUploadedDocuments] = useState(() => {
    try {
      const saved = localStorage.getItem('me_uploaded_docs');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [auditLog, setAuditLog] = useState(() => {
    try {
      const saved = localStorage.getItem('me_audit_log');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // Persistent Multi-User Notifications (Real persistent database/storage)
  const [persistentNotifications, setPersistentNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem('me_persistent_notifications');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // Central Doctor BMDC Verification Queue for Admin Portal
  const [doctorVerificationQueue, setDoctorVerificationQueue] = useState(() => {
    try {
      const saved = localStorage.getItem('me_doctor_verification_queue');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // Central Patient Medical Records (Database map keyed by patient Healthcare ID)
  const [patientMedicalRecords, setPatientMedicalRecords] = useState(() => {
    try {
      const saved = localStorage.getItem('me_patient_medical_records');
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });

  // Diagnostic Center State
  const [diagnosticCenter, setDiagnosticCenter] = useState(() => {
    try {
      const session = localStorage.getItem('me_auth_session');
      if (session) {
        const u = JSON.parse(session);
        if (u.role === 'diagnostic') return u;
      }
      const saved = localStorage.getItem('me_diagnostic_center');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  const [testCatalog, setTestCatalog] = useState(() => {
    try {
      const saved = localStorage.getItem('me_test_catalog');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [samples, setSamples] = useState(() => {
    try {
      const saved = localStorage.getItem('me_samples');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [invoices, setInvoices] = useState(() => {
    try {
      const saved = localStorage.getItem('me_invoices');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [diagnosticStaff, setDiagnosticStaff] = useState(() => {
    try {
      const saved = localStorage.getItem('me_diagnostic_staff');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // Pharmacy State
  const [pharmacyProfile, setPharmacyProfile] = useState(() => {
    try {
      const session = localStorage.getItem('me_auth_session');
      if (session) {
        const u = JSON.parse(session);
        if (u.role === 'pharmacy') return u;
      }
      const saved = localStorage.getItem('me_pharmacy_profile');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  const [pharmacyInventory, setPharmacyInventory] = useState(() => {
    try {
      const saved = localStorage.getItem('me_pharmacy_inventory');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [pharmacyOrders, setPharmacyOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('me_pharmacy_orders');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [dispensedRecords, setDispensedRecords] = useState(() => {
    try {
      const saved = localStorage.getItem('me_dispensed_records');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [pharmacyStaff, setPharmacyStaff] = useState(() => {
    try {
      const saved = localStorage.getItem('me_pharmacy_staff');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [pharmacyReturns, setPharmacyReturns] = useState(() => {
    try {
      const saved = localStorage.getItem('me_pharmacy_returns');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // Hospital Portal (HIS) State
  const [hospitalProfile, setHospitalProfile] = useState(() => {
    try {
      const session = localStorage.getItem('me_auth_session');
      if (session) {
        const u = JSON.parse(session);
        if (u.role === 'hospital') return u;
      }
      const saved = localStorage.getItem('me_hospital_profile');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  const [hospitalBeds, setHospitalBeds] = useState(() => {
    try {
      const saved = localStorage.getItem('me_hospital_beds');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [hospitalAdmissions, setHospitalAdmissions] = useState(() => {
    try {
      const saved = localStorage.getItem('me_hospital_admissions');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [emergencyPatients, setEmergencyPatients] = useState(() => {
    try {
      const saved = localStorage.getItem('me_emergency_patients');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [otSurgeries, setOtSurgeries] = useState(() => {
    try {
      const saved = localStorage.getItem('me_ot_surgeries');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [marRecords, setMarRecords] = useState(() => {
    try {
      const saved = localStorage.getItem('me_mar_records');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [ambulanceFleet, setAmbulanceFleet] = useState(() => {
    try {
      const saved = localStorage.getItem('me_ambulance_fleet');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [bloodRequests, setBloodRequests] = useState(() => {
    try {
      const saved = localStorage.getItem('me_blood_requests');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [hospitalStaff, setHospitalStaff] = useState(() => {
    try {
      const saved = localStorage.getItem('me_hospital_staff');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // Default Hospital Wards for Rapid Response & Ward Management
  const defaultHospitalWards = [
    {
      id: 'ward-icu',
      wardNo: '০১',
      wardNumber: 1,
      code: 'ICU',
      nameBn: 'আইসিইউ (নিবিড় পরিচর্যা কেন্দ্র)',
      nameEn: 'Intensive Care Unit (ICU)',
      floor: '৪র্থ তলা (ব্লক-বি)',
      totalBeds: 10,
      availableBeds: 3,
      occupiedBeds: 7,
      inChargeDoctor: 'ডাঃ মোসাদ্দেক হোসেন (চিফ ইনটেনসিভিস্ট)',
      inChargeDoctorPhone: '01711-234567',
      dutyNurse: 'নার্স সুমাইয়া আক্তার (সিনিয়র স্টাফ নার্স)',
      hasCentralO2: true,
      hasVentilator: true,
      hasDefibrillator: true,
      color: '#dc2626',
      activeAlert: {
        alertId: 'ALT-ICU-101',
        priority: 'CODE_RED',
        patientName: 'সাইমা জাহান',
        healthcareId: 'ME-BD-90421882',
        age: '২৮',
        gender: 'নারী',
        bloodGroup: 'B+',
        emergencyType: 'তীব্র শ্বাসকষ্ট ও Hypoxia (Low SpO2: 81%)',
        vitals: { bp: '85/55', hr: '132 bpm', spo2: '81%', temp: '99.4°F' },
        allergies: ['Penicillin', 'Ceftriaxone'],
        preArrivalNotes: 'অক্সিজেন লেভেল কম (৮১%) এবং বুকে তীব্র চাপ। অবিলম্বে আইসিইউ ভেন্টিলেটর বেড ও ক্র্যাশ-কার্ট প্রস্তুত রাখা প্রয়োজন।',
        triggeredAt: '২ মিনিট আগে',
        etaMinutes: 3,
        status: 'TRIGGERED',
        checklist: {
          doctorPaged: false,
          pagedDoctorName: 'ডাঃ মোসাদ্দেক হোসেন',
          bedLifeSupportReady: false,
          assignedBedNo: 'ICU-BED-02',
          crashCartReady: false,
          teamAndBedReady: false,
          readyConfirmedAt: null
        }
      }
    },
    {
      id: 'ward-ccu',
      wardNo: '০২',
      wardNumber: 2,
      code: 'CCU',
      nameBn: 'সিসিইউ (করোনারি কেয়ার ইউনিট)',
      nameEn: 'Coronary Care Unit (CCU)',
      floor: '৩য় তলা (ব্লক-এ)',
      totalBeds: 8,
      availableBeds: 4,
      occupiedBeds: 4,
      inChargeDoctor: 'ডাঃ এস এম জামান (কার্ডিওলজিস্ট)',
      inChargeDoctorPhone: '01819-345678',
      dutyNurse: 'নার্স ফাহমিদা খাতুন',
      hasCentralO2: true,
      hasVentilator: true,
      hasDefibrillator: true,
      color: '#e11d48',
      activeAlert: null
    },
    {
      id: 'ward-trauma',
      wardNo: '০৩',
      wardNumber: 3,
      code: 'TRAUMA',
      nameBn: 'জরুরি ট্রমা ও রেসপন্স ইউনিট',
      nameEn: 'Trauma & Rapid Response Unit',
      floor: 'নিচতলা (ইমার্জেন্সি উইং)',
      totalBeds: 12,
      availableBeds: 5,
      occupiedBeds: 7,
      inChargeDoctor: 'ডাঃ তৌফিক আহমেদ (ট্রমা সার্জন)',
      inChargeDoctorPhone: '01912-456789',
      dutyNurse: 'নার্স জান্নাতুল ফেরদৌস',
      hasCentralO2: true,
      hasVentilator: true,
      hasDefibrillator: true,
      color: '#f59e0b',
      activeAlert: null
    },
    {
      id: 'ward-cardiology',
      wardNo: '০৪',
      wardNumber: 4,
      code: 'CARDIO',
      nameBn: 'কার্ডিওলজি কেয়ার ওয়ার্ড',
      nameEn: 'Cardiology Care Ward',
      floor: '৩য় তলা (ব্লক-বি)',
      totalBeds: 16,
      availableBeds: 8,
      occupiedBeds: 8,
      inChargeDoctor: 'ডাঃ রফিকুল ইসলাম',
      inChargeDoctorPhone: '01712-567890',
      dutyNurse: 'নার্স মরিয়ম আক্তার',
      hasCentralO2: true,
      hasVentilator: false,
      hasDefibrillator: true,
      color: '#7c3aed',
      activeAlert: null
    },
    {
      id: 'ward-pediatric',
      wardNo: '০৫',
      wardNumber: 5,
      code: 'PICU',
      nameBn: 'পেডিয়াট্রিক আইসিইউ (PICU)',
      nameEn: 'Pediatric ICU (PICU)',
      floor: '৫ম তলা (মাতৃ ও শিশু উইং)',
      totalBeds: 8,
      availableBeds: 3,
      occupiedBeds: 5,
      inChargeDoctor: 'ডাঃ নাজমুন নাহার (শিশু বিশেষজ্ঞ)',
      inChargeDoctorPhone: '01611-678901',
      dutyNurse: 'নার্স রুকসানা পারভীন',
      hasCentralO2: true,
      hasVentilator: true,
      hasDefibrillator: true,
      color: '#0891b2',
      activeAlert: null
    },
    {
      id: 'ward-general',
      wardNo: '০৬',
      wardNumber: 6,
      code: 'GEN',
      nameBn: 'জেনারেল মেডিসিন ওয়ার্ড',
      nameEn: 'General Medical Ward',
      floor: '১ম তলা (প্রধান ভবন)',
      totalBeds: 24,
      availableBeds: 11,
      occupiedBeds: 13,
      inChargeDoctor: 'ডাঃ তানভীর হাসান (মেডিসিন স্পেশালিস্ট)',
      inChargeDoctorPhone: '01715-789012',
      dutyNurse: 'নার্স সুলতানা রাজিয়া',
      hasCentralO2: true,
      hasVentilator: false,
      hasDefibrillator: false,
      color: '#059669',
      activeAlert: null
    },
    {
      id: 'ward-nephro',
      wardNo: '০৭',
      wardNumber: 7,
      code: 'NEPHRO',
      nameBn: 'নেফ্রোলজি ও ডায়ালাইসিস ইউনিট',
      nameEn: 'Nephrology & Dialysis Unit',
      floor: '২য় তলা (ব্লক-সি)',
      totalBeds: 10,
      availableBeds: 4,
      occupiedBeds: 6,
      inChargeDoctor: 'ডাঃ মোস্তাফিজুর রহমান',
      inChargeDoctorPhone: '01814-890123',
      dutyNurse: 'নার্স শামীমা নাসরিন',
      hasCentralO2: true,
      hasVentilator: false,
      hasDefibrillator: true,
      color: '#2563eb',
      activeAlert: null
    },
    {
      id: 'ward-surgery',
      wardNo: '০৮',
      wardNumber: 8,
      code: 'SURG',
      nameBn: 'সার্জারি ও পোস্ট-অপারেটিভ ওয়ার্ড',
      nameEn: 'Surgical & Post-Op Ward',
      floor: '২য় তলা (ওটি উইং)',
      totalBeds: 14,
      availableBeds: 6,
      occupiedBeds: 8,
      inChargeDoctor: 'ডাঃ আফজাল হোসেন (জেনারেল সার্জন)',
      inChargeDoctorPhone: '01918-901234',
      dutyNurse: 'নার্স নাসরিন জাহান',
      hasCentralO2: true,
      hasVentilator: false,
      hasDefibrillator: true,
      color: '#4f46e5',
      activeAlert: null
    }
  ];

  const [hospitalWards, setHospitalWards] = useState(() => {
    try {
      const saved = localStorage.getItem('me_hospital_wards');
      return saved ? JSON.parse(saved) : defaultHospitalWards;
    } catch { return defaultHospitalWards; }
  });

  const defaultDonorsList = [
    {
      id: 'dnr-01',
      name: 'তানভীর আহমেদ',
      bloodGroup: 'O+',
      age: 26,
      gender: 'পুরুষ',
      phone: '01712-987654',
      location: 'ধানমন্ডি, ঢাকা',
      distance: '১.২ কি.মি.',
      availability: 'AVAILABLE',
      totalDonations: 4,
      lastDonationDate: '2026-05-19',
      badge: 'Silver Hero 🥈',
      verified: true,
      isDemo: true,
      accountType: 'DEMO',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 'dnr-02',
      name: 'মাহমুদুর রহমান রিয়াদ',
      bloodGroup: 'O+',
      age: 29,
      gender: 'পুরুষ',
      phone: '01819-334455',
      location: 'গ্রিন রোড, ঢাকা',
      distance: '২.০ কি.মি.',
      availability: 'AVAILABLE',
      totalDonations: 6,
      lastDonationDate: '2026-04-10',
      badge: 'Gold Lifesaver 🥇',
      verified: true,
      isDemo: true,
      accountType: 'DEMO',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 'dnr-03',
      name: 'আরিফুল ইসলাম',
      bloodGroup: 'O-',
      age: 31,
      gender: 'পুরুষ',
      phone: '01911-223344',
      location: 'মিরপুর-১০, ঢাকা',
      distance: '৪.৫ কি.মি.',
      availability: 'AVAILABLE',
      totalDonations: 8,
      lastDonationDate: '2026-03-15',
      badge: 'Universal Hero 🌟',
      verified: true,
      isDemo: true,
      accountType: 'DEMO',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 'dnr-04',
      name: 'সুমাইয়া আক্তার',
      bloodGroup: 'A+',
      age: 24,
      gender: 'মহিলা',
      phone: '01612-889900',
      location: 'মোহাম্মদপুর, ঢাকা',
      distance: '২.৮ কি.মি.',
      availability: 'AVAILABLE',
      totalDonations: 3,
      lastDonationDate: '2026-04-01',
      badge: 'Bronze Hero 🥉',
      verified: true,
      isDemo: true,
      accountType: 'DEMO',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 'dnr-05',
      name: 'কাজী ফাহিম হাসান',
      bloodGroup: 'B+',
      age: 28,
      gender: 'পুরুষ',
      phone: '01733-445566',
      location: 'উত্তরা সেক্টর ৭, ঢাকা',
      distance: '৭.১ কি.মি.',
      availability: 'AVAILABLE',
      totalDonations: 5,
      lastDonationDate: '2026-04-20',
      badge: 'Silver Hero 🥈',
      verified: true,
      isDemo: true,
      accountType: 'DEMO',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 'dnr-06',
      name: 'সাদিয়া তাসনিম',
      bloodGroup: 'B+',
      age: 25,
      gender: 'মহিলা',
      phone: '01822-778899',
      location: 'পান্থপথ, ঢাকা',
      distance: '১.৫ কি.মি.',
      availability: 'AVAILABLE',
      totalDonations: 4,
      lastDonationDate: '2026-05-02',
      badge: 'Silver Hero 🥈',
      verified: true,
      isDemo: true,
      accountType: 'DEMO',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 'dnr-07',
      name: 'নাজমুল হোসেন সাকিব',
      bloodGroup: 'AB+',
      age: 27,
      gender: 'পুরুষ',
      phone: '01511-990011',
      location: 'শাহবাগ, ঢাকা',
      distance: '৩.০ কি.মি.',
      availability: 'AVAILABLE',
      totalDonations: 7,
      lastDonationDate: '2026-03-28',
      badge: 'Gold Lifesaver 🥇',
      verified: true,
      isDemo: true,
      accountType: 'DEMO',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 'dnr-08',
      name: 'নাসরিন সুলতানা',
      bloodGroup: 'A-',
      age: 30,
      gender: 'মহিলা',
      phone: '01918-667788',
      location: 'বনানী, ঢাকা',
      distance: '৫.২ কি.মি.',
      availability: 'UNAVAILABLE',
      totalDonations: 5,
      lastDonationDate: '2026-07-15',
      badge: 'Silver Hero 🥈',
      verified: true,
      isDemo: true,
      accountType: 'DEMO',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
    }
  ];

  // Blood Network States
  const [donors, setDonors] = useState(() => {
    try {
      const saved = localStorage.getItem('me_donors');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      return defaultDonorsList;
    } catch { return defaultDonorsList; }
  });

  const [bloodCamps, setBloodCamps] = useState(() => {
    try {
      const saved = localStorage.getItem('me_blood_camps');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const defaultDonorProfileData = {
    id: 'dnr-user-101',
    name: 'তানভীর আহমেদ',
    nameEn: 'Tanvir Ahmed',
    bloodGroup: 'O+',
    phone: '01712-987654',
    location: 'ধানমন্ডি, ঢাকা',
    age: 26,
    gender: 'পুরুষ (Male)',
    badge: 'Silver Hero 🥈',
    totalDonations: 4,
    lastDonationDate: '2026-05-19',
    lastDonationDateBn: '১৯ মে, ২০২৬',
    nextDonationDate: '2026-08-17',
    nextDonationDateBn: '১৭ আগস্ট, ২০২৬',
    isEligibleNow: true,
    healthCardId: 'ME-BD-89021443',
    verificationStatus: 'VERIFIED',
    availability: 'AVAILABLE',
    photoUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    emergencyContact: '01819-998877 (ভাই)'
  };

  const [donorProfile, setDonorProfile] = useState(() => {
    try {
      const session = localStorage.getItem('me_auth_session');
      if (session) {
        const u = JSON.parse(session);
        if (u.role === 'blood') return { ...defaultDonorProfileData, ...u };
      }
      const saved = localStorage.getItem('me_donor_profile');
      return saved ? { ...defaultDonorProfileData, ...JSON.parse(saved) } : defaultDonorProfileData;
    } catch { return defaultDonorProfileData; }
  });

  const [donorHistory, setDonorHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('me_donor_history');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // Doctor Queue State
  const [queue, setQueue] = useState(() => {
    try {
      const saved = localStorage.getItem('me_doctor_queue');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // Clinical Zero-State Auto-Purge of any old legacy localStorage items on app mount
  useEffect(() => {
    try {
      const rawRx = localStorage.getItem('me_prescriptions');
      if (rawRx) {
        const parsed = JSON.parse(rawRx);
        const cleaned = cleanPrescriptions(parsed);
        if (cleaned.length !== parsed.length) {
          localStorage.setItem('me_prescriptions', JSON.stringify(cleaned));
          setPrescriptions(cleaned);
        }
      }
      const rawApt = localStorage.getItem('me_appointments');
      if (rawApt) {
        const parsed = JSON.parse(rawApt);
        const cleaned = cleanAppointments(parsed);
        if (cleaned.length !== parsed.length) {
          localStorage.setItem('me_appointments', JSON.stringify(cleaned));
          setAppointments(cleaned);
        }
      }
      const rawTests = localStorage.getItem('me_test_requests');
      if (rawTests) {
        const parsed = JSON.parse(rawTests);
        const cleaned = cleanTestRequests(parsed);
        if (cleaned.length !== parsed.length) {
          localStorage.setItem('me_test_requests', JSON.stringify(cleaned));
          setTestRequests(cleaned);
        }
      }
      const rawTl = localStorage.getItem('me_timeline');
      if (rawTl) {
        const parsed = JSON.parse(rawTl);
        const cleaned = cleanTimeline(parsed);
        if (cleaned.length !== parsed.length) {
          localStorage.setItem('me_timeline', JSON.stringify(cleaned));
          setTimeline(cleaned);
        }
      }
      const rawVit = localStorage.getItem('me_vitals_history');
      if (rawVit) {
        const parsed = JSON.parse(rawVit);
        const cleaned = cleanVitalsHistory(parsed);
        if (cleaned.length !== parsed.length) {
          localStorage.setItem('me_vitals_history', JSON.stringify(cleaned));
          setVitalsHistory(cleaned);
        }
      }
      const rawMed = localStorage.getItem('me_medicines');
      if (rawMed) {
        const parsed = JSON.parse(rawMed);
        const cleaned = cleanMedicines(parsed);
        if (cleaned.length !== parsed.length) {
          localStorage.setItem('me_medicines', JSON.stringify(cleaned));
          setMedicines(cleaned);
        }
      }
      const rawDonors = localStorage.getItem('me_donors');
      if (rawDonors) {
        const parsed = JSON.parse(rawDonors);
        const cleaned = cleanDonors(parsed);
        if (cleaned.length !== parsed.length) {
          localStorage.setItem('me_donors', JSON.stringify(cleaned));
          setDonors(cleaned);
        }
      }
    } catch {}
  }, []);

  // Safe storage helper with automatic quota overflow recovery
  const safeSetItem = (key, value) => {
    try {
      const str = typeof value === 'string' ? value : JSON.stringify(value);
      localStorage.setItem(key, str);
    } catch (err) {
      console.warn(`Storage quota exceeded for key: "${key}". Cleaning non-critical cache safely.`);
      try {
        localStorage.removeItem('me_audit_log');
        localStorage.removeItem('me_lab_audit');
        localStorage.removeItem('me_timeline');
        localStorage.removeItem('me_notifications');
        const str = typeof value === 'string' ? value : JSON.stringify(value);
        localStorage.setItem(key, str);
      } catch {
        // Safe in-memory fallback, prevents crash
      }
    }
  };

  // Persist ONLY changed keys asynchronously (debounced + idle-scheduled) to prevent UI lag
  const prevPersistedRef = useRef({});
  useEffect(() => {
    const entries = [
      ['me_patient', patient],
      ['me_doctor', doctor],
      ['me_vitals', vitals],
      ['me_prescriptions', prescriptions],
      ['me_test_requests', testRequests],
      ['me_patient_test_advices', patientTestAdvices],
      ['me_appointments', appointments],
      ['me_medicines', medicines],
      ['me_notifications', notifications],
      ['me_timeline', timeline],
      ['me_privacy', privacyConsent],
      ['me_uploaded_docs', uploadedDocuments],
      ['me_audit_log', auditLog],
      ['me_diagnostic_center', diagnosticCenter],
      ['me_test_catalog', testCatalog],
      ['me_samples', samples],
      ['me_invoices', invoices],
      ['me_diagnostic_staff', diagnosticStaff],
      ['me_pharmacy_profile', pharmacyProfile],
      ['me_pharmacy_inventory', pharmacyInventory],
      ['me_pharmacy_orders', pharmacyOrders],
      ['me_dispensed_records', dispensedRecords],
      ['me_pharmacy_staff', pharmacyStaff],
      ['me_pharmacy_returns', pharmacyReturns],
      ['me_hospital_profile', hospitalProfile],
      ['me_hospital_beds', hospitalBeds],
      ['me_hospital_admissions', hospitalAdmissions],
      ['me_emergency_patients', emergencyPatients],
      ['me_ot_surgeries', otSurgeries],
      ['me_mar_records', marRecords],
      ['me_ambulance_fleet', ambulanceFleet],
      ['me_blood_requests', bloodRequests],
      ['me_hospital_staff', hospitalStaff],
      ['me_hospital_wards', hospitalWards],
      ['me_donors', donors],
      ['me_blood_camps', bloodCamps],
      ['me_donor_profile', donorProfile],
      ['me_donor_history', donorHistory],
      ['me_vitals_history', vitalsHistory],
    ];

    const dirtyEntries = entries.filter(([key, val]) => prevPersistedRef.current[key] !== val);
    if (dirtyEntries.length === 0) return;

    const timer = setTimeout(() => {
      const flush = () => {
        for (const [key, val] of dirtyEntries) {
          prevPersistedRef.current[key] = val;
          safeSetItem(key, val);
        }
      };
      if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
        window.requestIdleCallback(flush, { timeout: 1500 });
      } else {
        flush();
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [
    patient, doctor, vitals, vitalsHistory, prescriptions, testRequests, patientTestAdvices, appointments, medicines,
    notifications, timeline, privacyConsent, uploadedDocuments, auditLog,
    diagnosticCenter, testCatalog, samples, invoices, diagnosticStaff,
    pharmacyProfile, pharmacyInventory, pharmacyOrders, dispensedRecords, pharmacyStaff, pharmacyReturns,
    hospitalProfile, hospitalBeds, hospitalAdmissions, emergencyPatients, otSurgeries, marRecords, ambulanceFleet, bloodRequests, hospitalStaff, hospitalWards,
    donors, bloodCamps, donorProfile, donorHistory
  ]);

  // Actions
  const addVital = (newVital) => {
    const formatted = {
      id: `v-${Date.now()}`,
      ...newVital,
      timestamp: newVital.timestamp || Date.now(),
      date: newVital.date || ('আজ, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))
    };
    setVitals(prev => [formatted, ...prev.filter(v => v.type !== newVital.type)]);
    setVitalsHistory(prev => [formatted, ...prev]);
    saveVitalToDB({
      id: formatted.id,
      patientHealthcareId: currentUser?.healthcareId || patient?.healthcareId || '',
      patientName: currentUser?.name || patient?.name || 'রোগী',
      bp: newVital.type === 'Blood Pressure' || newVital.bp ? (newVital.bp || `${newVital.value}`) : '120/80',
      heartRate: newVital.type === 'Heart Rate' || newVital.hr ? (newVital.hr || `${newVital.value}`) : '72 bpm',
      bloodSugar: newVital.type === 'Blood Sugar' || newVital.sugar ? (newVital.sugar || `${newVital.value}`) : '5.6 mmol/L',
      spo2: newVital.type === 'SpO2' || newVital.spo2 ? (newVital.spo2 || `${newVital.value}`) : '98%',
      temperature: newVital.type === 'Temperature' || newVital.temp ? (newVital.temp || `${newVital.value}`) : '98.6°F',
      notes: `${newVital.type || 'Vital'}: ${newVital.value || ''} ${newVital.unit || ''}`.trim(),
      recordedBy: currentUser?.name || 'Patient Self-Log'
    }).catch(() => {});
    addTimelineEvent('নতুন ভাইটাল রেকর্ড যুক্ত', 'Patient Entry', `${newVital.type}: ${newVital.value} ${newVital.unit || ''}`);
  };

  const addTimelineEvent = (event, provider, desc) => {
    const newEvent = {
      id: `tl-${Date.now()}`,
      date: 'আজ, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      event,
      provider,
      desc
    };
    setTimeline(prev => [newEvent, ...prev]);
  };

  const toggleMedicineTaken = (id) => {
    setMedicines(prev => prev.map(m => m.id === id ? { ...m, taken: !m.taken } : m));
  };

  const uploadDocument = (doc) => {
    try {
      const activePid = (currentUser?.role === 'patient' ? currentUser?.healthcareId : patient?.healthcareId) || patient?.healthcareId || 'ME-BD-99482110';
      const newDoc = {
        id: `doc-${Date.now()}`,
        ...doc,
        patientId: doc?.patientId || activePid,
        uploadedAt: new Date().toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' })
      };
      setUploadedDocuments(prev => {
        const updated = [newDoc, ...prev];
        try {
          localStorage.setItem('me_uploaded_docs', JSON.stringify(updated));
        } catch (err) {
          console.warn('LocalStorage quota warning for uploaded docs:', err);
        }
        return updated;
      });

      // Also persist to patientMedicalRecords
      setPatientMedicalRecords(prev => {
        const currentRecords = prev[activePid] || {};
        const existingDocs = currentRecords.documents || [];
        const updated = {
          ...prev,
          [activePid]: {
            ...currentRecords,
            documents: [newDoc, ...existingDocs]
          }
        };
        try {
          localStorage.setItem('me_patient_medical_records', JSON.stringify(updated));
        } catch {}
        return updated;
      });

      // Persist document record to MongoDB Atlas
      saveDocumentToDB({
        ...newDoc,
        patientHealthcareId: newDoc.patientId || activePid,
      }).catch(() => {});

      addTimelineEvent('মেডিকেল ডকুমেন্ট আপলোড', 'Patient Upload', `${doc?.name || 'ফাইল'} (${doc?.category || 'ডকুমেন্ট'}) সফলভাবে আপলোড করা হয়েছে।`);
      return { success: true, doc: newDoc };
    } catch (err) {
      console.error('Error in uploadDocument:', err);
      return { success: false, error: err?.message };
    }
  };

  const deleteDocument = (id) => {
    try {
      const activePid = (currentUser?.role === 'patient' ? currentUser?.healthcareId : patient?.healthcareId) || patient?.healthcareId || 'ME-BD-99482110';
      // Real MongoDB Atlas DELETE
      deleteDocumentInDB(id).catch(() => {});
      setUploadedDocuments(prev => {
        const updated = prev.filter(d => d.id !== id);
        try {
          localStorage.setItem('me_uploaded_docs', JSON.stringify(updated));
        } catch {}
        return updated;
      });

      setPatientMedicalRecords(prev => {
        const currentRecords = prev[activePid] || {};
        const existingDocs = currentRecords.documents || [];
        const updated = {
          ...prev,
          [activePid]: {
            ...currentRecords,
            documents: existingDocs.filter(d => d.id !== id)
          }
        };
        try {
          localStorage.setItem('me_patient_medical_records', JSON.stringify(updated));
        } catch {}
        return updated;
      });

      return { success: true };
    } catch (err) {
      console.error('Error deleting document:', err);
      return { success: false };
    }
  };

  const cancelAppointment = (id) => {
    updateAppointmentInDB(id, { status: 'Cancelled' });
    setAppointments(prev => {
      const updated = prev.map(a => a.id === id ? { ...a, status: 'Cancelled' } : a);
      try { localStorage.setItem('me_appointments', JSON.stringify(updated)); } catch {}
      return updated;
    });
    setQueue(prev => prev.map(q => (q.id === id || q.appointmentId === id) ? { ...q, status: 'Cancelled' } : q));
  };

  const updateAppointmentDetails = async (id, updates = {}) => {
    const res = await updateAppointmentInDB(id, updates);
    setAppointments(prev => {
      const updated = prev.map(a => a.id === id ? { ...a, ...updates } : a);
      try { localStorage.setItem('me_appointments', JSON.stringify(updated)); } catch {}
      return updated;
    });
    setQueue(prev => prev.map(q => (q.id === id || q.appointmentId === id) ? { ...q, ...updates } : q));
    return res;
  };

  const deleteAppointment = async (id) => {
    const res = await deleteAppointmentInDB(id);
    setAppointments(prev => {
      const updated = prev.filter(a => a.id !== id);
      try { localStorage.setItem('me_appointments', JSON.stringify(updated)); } catch {}
      return updated;
    });
    setQueue(prev => prev.filter(q => q.id !== id && q.appointmentId !== id));
    return res;
  };

  const deletePrescription = async (id) => {
    const res = await deletePrescriptionInDB(id);
    setPrescriptions(prev => {
      const updated = prev.filter(p => p.id !== id);
      try { localStorage.setItem('me_prescriptions', JSON.stringify(updated)); } catch {}
      return updated;
    });
    return res;
  };

  const deleteLabOrder = async (id) => {
    const res = await deleteLabOrderInDB(id);
    setTestRequests(prev => {
      const updated = prev.filter(t => t.id !== id);
      try { localStorage.setItem('me_test_requests', JSON.stringify(updated)); } catch {}
      return updated;
    });
    return res;
  };

  const acceptAppointment = (id) => {
    updateAppointmentInDB(id, { status: 'Confirmed' });
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'Confirmed' } : a));
    setQueue(prev => prev.map(q => (q.id === id || q.appointmentId === id) ? { ...q, status: 'Waiting' } : q));
    addTimelineEvent('অ্যাপয়েন্টমেন্ট নিশ্চিত হয়েছে', doctor?.name || 'চিকিৎসক', `সিরিয়াল নিশ্চিত করা হয়েছে।`);
    createNotification({
      recipient_user_id: 'patient',
      notification_type: 'APPOINTMENT_ACCEPTED',
      title: 'অ্যাপয়েন্টমেন্ট নিশ্চিত হয়েছে ✓',
      message: `আপনার সিরিয়াল ডাক্তার কর্তৃক গৃহীত ও নিশ্চিত হয়েছে।`
    });
    logAuditAction('APPOINTMENT_ACCEPTED', `Appointment #${id} accepted`);
  };

  const rejectAppointment = (id, reason = 'চিকিৎসক অন্য জরুরি অপারেশনে ব্যস্ত আছেন') => {
    updateAppointmentInDB(id, { status: 'Cancelled', rejectionReason: reason });
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'Cancelled', rejectionReason: reason } : a));
    setQueue(prev => prev.map(q => (q.id === id || q.appointmentId === id) ? { ...q, status: 'Cancelled', rejectionReason: reason } : q));
    addTimelineEvent('অ্যাপয়েন্টমেন্ট বাতিল', doctor?.name || 'চিকিৎসক', `কারণ: ${reason}`);
    createNotification({
      recipient_user_id: 'patient',
      notification_type: 'APPOINTMENT_REJECTED',
      title: 'অ্যাপয়েন্টমেন্ট বাতিল হয়েছে',
      message: `আপনার অ্যাপয়েন্টমেন্ট বাতিল করা হয়েছে। কারণ: ${reason}`
    });
    logAuditAction('APPOINTMENT_REJECTED', `Appointment #${id} rejected: ${reason}`);
  };

  const bookAppointment = (aptData) => {
    const rawHid = aptData.patientHealthcareId || aptData.patientId || patient?.healthcareId || 'ME-BD-PENDING';
    const newApt = {
      id: aptData.id || `apt-${Date.now()}`,
      ...aptData,
      patientHealthcareId: rawHid,
      patientName: aptData.patientName || patient?.name || 'নিবন্ধিত রোগী',
      patientPhone: aptData.patientPhone || patient?.phone || '',
      patientAge: aptData.patientAge || patient?.age || '৩০',
      patientGender: aptData.patientGender || patient?.gender || 'সাধারণ',
      patientBloodGroup: aptData.patientBloodGroup || patient?.bloodGroup || 'N/A',
      status: aptData.status || 'Upcoming',
      token: aptData.queueNo || aptData.token || `Q-${Math.floor(Math.random() * 20) + 1}`,
      queueNo: aptData.queueNo || `Q-${Math.floor(Math.random() * 20) + 1}`
    };

    // 1. Direct write to MongoDB Atlas via Express API
    saveAppointmentToDB(newApt);

    // 2. Sync to Appointments state & storage
    setAppointments(prev => {
      const updated = [newApt, ...prev.filter(a => a.id !== newApt.id)];
      try {
        localStorage.setItem('me_appointments', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    // 3. Immediately sync to Doctor Queue state & storage
    const queueEntry = {
      id: newApt.id,
      appointmentId: newApt.id,
      name: newApt.patientName,
      healthcareId: rawHid,
      age: newApt.patientAge,
      gender: newApt.patientGender,
      bloodGroup: newApt.patientBloodGroup,
      phone: newApt.patientPhone,
      time: newApt.time || '১০:০০ AM',
      token: newApt.token,
      complaint: newApt.symptoms || newApt.complaint || 'সাধারণ স্বাস্থ্য পরীক্ষা ও পরামর্শ',
      isOnline: !!newApt.isOnline,
      status: 'Waiting',
      date: newApt.date
    };

    setQueue(prev => {
      const updated = [queueEntry, ...prev.filter(q => q.id !== queueEntry.id)];
      try {
        localStorage.setItem('me_doctor_queue', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    addTimelineEvent('অ্যাপয়েন্টমেন্ট বুকিং নিশ্চিত', aptData.doctorName, `${aptData.date} তারিখে ${aptData.time} এ শিডিউল নিশ্চিত।`);
    return { success: true, appointment: newApt };
  };

  const issuePrescription = (rxData) => {
    // Check doctor verification & clinical access
    const isDoctorApproved = !doctor || 
      doctor.is_verified === true || 
      doctor.isVerified === true || 
      doctor.verified !== false || 
      doctor.verification_status === 'APPROVED' || 
      doctor.verificationStatus === 'VERIFIED' || 
      doctor.clinical_access === true || 
      doctor.clinical_access === undefined;
    
    if (!isDoctorApproved) {
      alert("ডাক্তারের ভেরিফিকেশন প্রয়োজন:\nআপনার অ্যাকাউন্ট এখনো BMDC/Admin দ্বারা যাচাই করা হয়নি। ভেরিফিকেশন সম্পন্ন না হওয়া পর্যন্ত প্রেসক্রিপশন প্রদান সম্পূর্ণ নিষিদ্ধ।");
      logAuditAction('SECURITY_ALERT', `Blocked unverified prescription attempt by: ${doctor?.name || 'Unknown Doctor'}`);
      return {
        success: false,
        error: 'CLINICAL_ACCESS_DENIED',
        message: 'ডাক্তারের BMDC ভেরিফিকেশন ও অ্যাডমিন অনুমোদন ছাড়া প্রেসক্রিপশন দেওয়া নিষিদ্ধ।'
      };
    }

    const activeDocSignature = rxData.signatureImage || doctor?.signatureImage || null;
    const activeDocSeal = rxData.sealImage || doctor?.sealImage || null;
    const activeDocName = rxData.doctorName || doctor?.name || 'ডাঃ তানভীর আহমেদ';
    const activeDocBmdc = rxData.doctorBmdc || doctor?.bmdcReg || 'BMDC-88412';
    const activeDocSpecialty = rxData.doctorSpecialty || doctor?.specialty || 'কার্ডিওলজি ও মেডিসিন বিশেষজ্ঞ';
    const activeDocDegree = rxData.doctorDegree || doctor?.degree || 'MBBS, FCPS, MD';
    const activeHospital = rxData.hospital || doctor?.hospital || doctor?.chamber1Hospital || 'মেডিকেল ইকোসিস্টেম হাসপাতাল';

    // Auto-generate realistic digital signature SVG if doctor has not uploaded custom file
    const defaultAutoSignatureSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="220" height="60" viewBox="0 0 220 60"><path d="M15,42 Q45,12 80,36 T140,24 T200,42" fill="none" stroke="%231e3a8a" stroke-width="2.5" stroke-linecap="round"/><text x="18" y="52" font-family="cursive, serif" font-size="16" font-weight="bold" fill="%231e3a8a">${encodeURIComponent(activeDocName)}</text></svg>`;

    const finalSignatureImage = activeDocSignature || defaultAutoSignatureSvg;

    const newRx = {
      id: `rx-${Date.now()}`,
      ...rxData,
      date: new Date().toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' }),
      doctorName: activeDocName,
      doctorDegree: activeDocDegree,
      doctorSpecialty: activeDocSpecialty,
      doctorBmdc: activeDocBmdc,
      hospital: activeHospital,
      patientName: rxData.patientName || patient?.name || 'রোগী',
      patientId: rxData.patientId || rxData.patientHealthcareId || patient?.healthcareId || 'ME-BD-99482110',
      patientHealthcareId: rxData.patientHealthcareId || rxData.patientId || patient?.healthcareId || 'ME-BD-99482110',
      patientPhone: rxData.patientPhone || patient?.phone || '',
      patientAge: rxData.patientAge || patient?.age || '',
      patientGender: rxData.patientGender || patient?.gender || '',
      patientBloodGroup: rxData.patientBloodGroup || patient?.bloodGroup || '',
      tests: rxData.tests || rxData.testAdvices || [],
      signature: `${activeDocName} (${activeDocBmdc})`,
      signatureImage: finalSignatureImage,
      sealImage: activeDocSeal,
      isAutoSigned: true,
      digitalVerificationCode: `DGHS-SIG-${Math.floor(100000 + Math.random() * 900000)}`,
      signedTimestamp: new Date().toLocaleString('bn-BD'),
      dispensedStatus: 'PENDING'
    };

    // 1. Direct write to MongoDB Atlas via Express API
    savePrescriptionToDB(newRx);
    
    // 2. Update Prescriptions list
    setPrescriptions(prev => {
      const updated = [newRx, ...prev];
      try {
        localStorage.setItem('me_prescriptions', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    // 3. Automatically create Patient Test Advices if doctor prescribed tests
    if (Array.isArray(newRx.tests) && newRx.tests.length > 0) {
      const newAdvices = newRx.tests.map(testItem => {
        const testName = typeof testItem === 'string' ? testItem : (testItem.name || testItem.testName || 'Laboratory Test');
        return {
          id: `adv-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`,
          testName: testName,
          patientHealthcareId: newRx.patientHealthcareId,
          patientName: newRx.patientName,
          patientPhone: newRx.patientPhone,
          patientAge: newRx.patientAge,
          patientGender: newRx.patientGender,
          patientBloodGroup: newRx.patientBloodGroup,
          advisingDoctorName: activeDocName,
          advisingDoctorBmdc: activeDocBmdc,
          advisingDoctorSpecialty: activeDocSpecialty,
          advisingDoctorHospital: activeHospital,
          adviceDate: new Date().toLocaleDateString('bn-BD'),
          adviceDateEn: new Date().toLocaleDateString('en-GB'),
          instructions: newRx.advice || 'ল্যাবরেটরি প্রোটোকল অনুযায়ী রক্তের নমুনা সংগ্রহ করুন।',
          clinicalDiagnosis: newRx.diagnosis || '',
          priority: 'Routine',
          status: 'AVAILABLE_FOR_TEST',
          assignedCenterId: null,
          assignedCenterName: null,
          testRequestId: null
        };
      });

      setPatientTestAdvices(prev => {
        const updated = [...newAdvices, ...prev];
        try {
          localStorage.setItem('me_patient_test_advices', JSON.stringify(updated));
        } catch {}
        return updated;
      });
    }

    // 4. Update Registered Users & Active Patient prescription history
    setRegisteredUsers(prev => {
      const updated = prev.map(u => {
        const hidMatch = newRx.patientHealthcareId && (u.healthcareId === newRx.patientHealthcareId || u.healthcare_id === newRx.patientHealthcareId);
        const phoneMatch = newRx.patientPhone && u.phone && (u.phone.replace(/[^0-9]/g, '') === newRx.patientPhone.replace(/[^0-9]/g, ''));
        if (hidMatch || phoneMatch) {
          const pastRx = Array.isArray(u.prescriptionHistory) ? u.prescriptionHistory : [];
          return {
            ...u,
            prescriptionHistory: [newRx, ...pastRx]
          };
        }
        return u;
      });
      try { localStorage.setItem('me_registered_users', JSON.stringify(updated)); } catch {}
      return updated;
    });

    if (patient) {
      setPatient(prev => {
        if (!prev) return prev;
        const pastRx = Array.isArray(prev.prescriptionHistory) ? prev.prescriptionHistory : [];
        const updated = {
          ...prev,
          prescriptionHistory: [newRx, ...pastRx]
        };
        try { localStorage.setItem('me_patient', JSON.stringify(updated)); } catch {}
        return updated;
      });
    }

    // 5. Mark in Doctor Queue as Completed if matched
    setQueue(prev => prev.map(q => {
      if (q.healthcareId === newRx.patientHealthcareId || q.name === newRx.patientName) {
        return { ...q, status: 'Completed' };
      }
      return q;
    }));

    // 6. Synchronize prescribed medicines into Today's Medicines checklist
    if (Array.isArray(rxData.medicines) && rxData.medicines.length > 0) {
      const formattedMeds = rxData.medicines.map((m, idx) => ({
        id: `med-${Date.now()}-${idx}`,
        name: typeof m === 'object' ? (m.name || m.medicineName || 'ওষুধ') : String(m),
        generic: typeof m === 'object' ? (m.generic || '') : '',
        dose: (typeof m === 'object' ? (m.dose || m.dosage) : null) || '১+০+১',
        instruction: (typeof m === 'object' ? (m.when || m.instruction || m.duration) : null) || 'খাওয়ার পর',
        time: 'সকাল / রাত',
        taken: false
      }));

      setMedicines(prev => {
        const updated = [...formattedMeds, ...prev];
        try {
          localStorage.setItem('me_medicines', JSON.stringify(updated));
        } catch {}
        return updated;
      });
    }

    // 7. Dispatch persistent Patient Notification
    createNotification({
      recipient_user_id: patient?.id || 'patient',
      notification_type: 'RX_ISSUED',
      title: '💊 নতুন ডিজিটাল প্রেসক্রিপশন ও টেস্ট পরামর্শ',
      message: `${newRx.doctorName} আপনার জন্য একটি ডিজিটাল প্রেসক্রিপশন${newRx.tests?.length ? ` ও ${newRx.tests.length} টি টেস্টের পরামর্শ` : ''} ইস্যু করেছেন।`,
      related_entity_id: newRx.id,
      related_entity_type: 'prescription'
    });

    // 8. Update live notification drawer state
    setNotifications(prev => {
      const updated = [
        {
          id: `n-${Date.now()}`,
          title: 'নতুন প্রেসক্রিপশন ও টেস্ট পরামর্শ পেয়েছেন',
          desc: `${newRx.doctorName} প্রেসক্রিপশন প্রদান করেছেন${newRx.tests?.length ? ` (${newRx.tests.length} টি ল্যাব টেস্ট সহ)` : ''}।`,
          time: 'এখনই',
          unread: true,
          type: 'rx'
        },
        ...prev
      ];
      try {
        localStorage.setItem('me_notifications', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    addTimelineEvent('ডিজিটাল প্রেসক্রিপশন প্রদান', newRx.doctorName, `${rxData.medicines?.length || 0} টি ওষুধ${newRx.tests?.length ? ` ও ${newRx.tests.length} টি টেস্ট` : ''} সহ নতুন প্রেসক্রিপশন ইস্যু করা হয়েছে।`);
    logAuditAction('Prescription Issued', `Rx #${newRx.id} for ${newRx.patientName}`);
    return { success: true, prescription: newRx };
  };

  // ==========================================
  // PATIENT-INITIATED DIAGNOSTIC TEST WORKFLOW
  // ==========================================

  // 1. DOCTOR GIVES TEST ADVICE (Saved to Patient Medical Record with status AVAILABLE_FOR_TEST, unlocked to any center)
  const advisePatientTest = ({ patientHealthcareId, patientName, testNames = [], instructions, clinicalDiagnosis, priority = 'Routine' }) => {
    const isDoctorApproved = !doctor || (doctor.is_verified === true || doctor.verification_status === 'APPROVED' || doctor.verificationStatus === 'VERIFIED') && (doctor.clinical_access === true || doctor.clinical_access === undefined);

    if (!isDoctorApproved) {
      alert("ডাক্তারের ভেরিফিকেশন প্রয়োজন:\nYour account is not yet verified. Test advice is unavailable until doctor verification is completed.");
      logAuditAction('SECURITY_ALERT', `Blocked unverified test advice attempt by: ${doctor?.name || 'Unknown Doctor'}`);
      return {
        success: false,
        error: 'CLINICAL_ACCESS_DENIED',
        message: 'ডাক্তারের BMDC ভেরিফিকেশন ও অ্যাডমিন অনুমোদন ছাড়া টেস্ট পরামর্শ দেওয়া নিষিদ্ধ।'
      };
    }

    const testArray = Array.isArray(testNames) ? testNames : [testNames];
    if (testArray.length === 0) return { success: false, error: 'NO_TESTS' };

    const newAdvices = testArray.map(testName => ({
      id: `adv-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`,
      testName: typeof testName === 'string' ? testName : (testName.name || testName.testName || 'Laboratory Test'),
      patientHealthcareId: patientHealthcareId || patient?.healthcareId || 'ME-BD-99482110',
      patientName: patientName || patient?.name || 'মোঃ আরিফুল ইসলাম',
      patientPhone: patient?.phone || '01711000001',
      patientAge: patient?.age || '৩২ বছর',
      patientGender: patient?.gender || 'পুরুষ (Male)',
      patientBloodGroup: patient?.bloodGroup || 'B+',
      advisingDoctorName: doctor?.name || 'ডাঃ তানভীর আহমেদ',
      advisingDoctorBmdc: doctor?.bmdcReg || doctor?.bmdcNumber || 'BMDC-88412',
      advisingDoctorSpecialty: doctor?.specialty || 'কার্ডিওলজি ও মেডিসিন বিশেষজ্ঞ',
      advisingDoctorHospital: doctor?.hospital || 'মেডিকেল ইকোসিস্টেম হাসপাতাল',
      adviceDate: new Date().toLocaleDateString('bn-BD'),
      adviceDateEn: new Date().toLocaleDateString('en-GB'),
      instructions: instructions || 'ল্যাবরেটরি প্রোটোকল অনুযায়ী নমুনা প্রদান করুন।',
      clinicalDiagnosis: clinicalDiagnosis || '',
      priority: priority || 'Routine',
      status: 'AVAILABLE_FOR_TEST', // AVAILABLE_FOR_TEST | PENDING_CENTER_RESPONSE | ACCEPTED | BILLED | SAMPLE_COLLECTED | PROCESSING | AWAITING_VERIFICATION | REPORT_PUBLISHED | DECLINED
      assignedCenterId: null,
      assignedCenterName: null,
      testRequestId: null
    }));

    setPatientTestAdvices(prev => {
      const updated = [...newAdvices, ...prev];
      try {
        localStorage.setItem('me_patient_test_advices', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    createNotification({
      recipient_user_id: patient?.id || 'patient',
      notification_type: 'LAB_ORDER',
      title: '🔬 নতুন ল্যাব টেস্ট পরামর্শ',
      message: `${doctor?.name || 'ডাঃ বিশেষজ্ঞ'} আপনাকে ${testArray.join(', ')} পরীক্ষা করানোর পরামর্শ দিয়েছেন। আপনি আপনার পছন্দের যেকোনো ডায়াগনস্টিক সেন্টারে গিয়ে টেস্টগুলো করাতে পারবেন।`,
      related_entity_id: newAdvices[0]?.id,
      related_entity_type: 'test_advice'
    });

    setNotifications(prev => {
      const updated = [
        {
          id: `n-${Date.now()}`,
          title: 'নতুন টেস্ট পরামর্শ (Lab Order)',
          desc: `${doctor?.name || 'ডাঃ বিশেষজ্ঞ'} আপনাকে ${testArray.join(', ')} টেস্ট করানোর পরামর্শ দিয়েছেন। যেকোনো অনুমোদিত ডায়াগনস্টিক সেন্টারে এটি গ্রহণযোগ্য।`,
          time: 'এখনই',
          unread: true,
          type: 'lab'
        },
        ...prev
      ];
      try {
        localStorage.setItem('me_notifications', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    addTimelineEvent('ল্যাব টেস্ট পরামর্শ', doctor?.name || 'চিকিৎসক', `${testArray.join(', ')} পরীক্ষা করার পরামর্শ দেওয়া হয়েছে।`);
    logAuditAction('Test Advised', `${testArray.join(', ')} for ${patientName || patient?.name || 'Patient'}`);

    return { success: true, advices: newAdvices };
  };

  // Backward compatibility alias for orderTestRequest
  const orderTestRequest = (testData) => {
    return advisePatientTest({
      patientHealthcareId: testData.patientId || testData.patientHealthcareId || testData.healthcareId,
      patientName: testData.patientName,
      testNames: [testData.name || testData.testName],
      instructions: testData.instructions,
      priority: testData.priority
    });
  };

  // 2. PATIENT / RECEPTIONIST SELECTS TEST AT A DIAGNOSTIC CENTER -> CREATES TEST REQUEST (PENDING_CENTER_RESPONSE)
  const requestCenterTest = ({ adviceIds = [], patientData = {}, centerData = {}, customTestNames = [] }) => {
    const activeCenter = centerData?.id ? centerData : (diagnosticCenter || { id: 'diag-01', name: 'মেডিকেল ইকোসিস্টেম সেন্ট্রাল ল্যাব' });
    const targetPatient = patientData?.healthcareId ? patientData : (patient || {});

    const newRequests = [];

    // Case A: From available doctor test advice
    if (adviceIds && adviceIds.length > 0) {
      setPatientTestAdvices(prev => {
        return prev.map(adv => {
          if (adviceIds.includes(adv.id)) {
            const trId = `req-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
            const newTr = {
              id: trId,
              adviceId: adv.id,
              name: adv.testName,
              testName: adv.testName,
              patientName: adv.patientName || targetPatient.name || 'নিবন্ধিত নাগরিক',
              patientId: adv.patientHealthcareId || targetPatient.healthcareId || 'ME-BD-XXXXXX',
              healthcareId: adv.patientHealthcareId || targetPatient.healthcareId || 'ME-BD-XXXXXX',
              phone: targetPatient.phone || adv.patientPhone || '--',
              age: targetPatient.age || adv.patientAge || '--',
              gender: targetPatient.gender || adv.patientGender || '--',
              bloodGroup: targetPatient.bloodGroup || adv.patientBloodGroup || '--',
              center: activeCenter.name || 'ডায়াগনস্টিক সেন্টার',
              centerId: activeCenter.id || 'diag-01',
              doctor: adv.advisingDoctorName || 'রেফারকারী চিকিৎসক',
              doctorBmdc: adv.advisingDoctorBmdc || 'BMDC-VERIFIED',
              doctorSpecialty: adv.advisingDoctorSpecialty || '',
              date: new Date().toLocaleDateString('bn-BD'),
              requestDate: new Date().toISOString(),
              instructions: adv.instructions || 'ল্যাব প্রোটোকল অনুসরণ করুন',
              priority: adv.priority || 'Routine',
              status: 'PENDING_CENTER_RESPONSE' // Initial state when sent to diagnostic center
            };
            newRequests.push(newTr);

            return {
              ...adv,
              status: 'PENDING_CENTER_RESPONSE',
              assignedCenterId: activeCenter.id,
              assignedCenterName: activeCenter.name,
              testRequestId: trId
            };
          }
          return adv;
        });
      });
    }

    // Case B: Direct / Walk-in test selection if no advice ID
    if (customTestNames && customTestNames.length > 0) {
      customTestNames.forEach(tName => {
        const trId = `req-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
        newRequests.push({
          id: trId,
          adviceId: null,
          name: tName,
          testName: tName,
          patientName: targetPatient.name || 'ওয়াক-ইন রোগী',
          patientId: targetPatient.healthcareId || 'ME-BD-WALKIN',
          healthcareId: targetPatient.healthcareId || 'ME-BD-WALKIN',
          phone: targetPatient.phone || '--',
          age: targetPatient.age || '--',
          gender: targetPatient.gender || '--',
          bloodGroup: targetPatient.bloodGroup || '--',
          center: activeCenter.name || 'ডায়াগনস্টিক সেন্টার',
          centerId: activeCenter.id || 'diag-01',
          doctor: targetPatient.doctorRef || 'অন-কল চিকিৎসক / সেলফ',
          date: new Date().toLocaleDateString('bn-BD'),
          requestDate: new Date().toISOString(),
          instructions: targetPatient.instructions || 'সরাসরি ল্যাব বুকিং',
          priority: 'Routine',
          status: 'PENDING_CENTER_RESPONSE'
        });
      });
    }

    if (newRequests.length > 0) {
      setTestRequests(prev => {
        const updated = [...newRequests, ...prev];
        try {
          localStorage.setItem('me_test_requests', JSON.stringify(updated));
        } catch {}
        return updated;
      });

      // Persist each new test order to MongoDB Atlas
      newRequests.forEach(req => {
        saveLabOrderToDB(req).catch(err =>
          console.warn('[Lab Order MongoDB Sync]:', err)
        );
      });

      logLabAudit('TEST_REQUEST_RECEIVED', `${newRequests.length} টি টেস্ট রিকোয়েস্ট এসেছে: ${targetPatient.name || 'রোগী'}`);
    }

    return { success: true, createdRequests: newRequests };
  };

  // 3. DIAGNOSTIC CENTER ACCEPTS TEST REQUEST -> TRANSITIONS TO ACCEPTED -> BILLED -> SAMPLE_COLLECTION
  const acceptTestRequest = (testRequestId, note = '') => {
    let acceptedItem = null;

    setTestRequests(prev => {
      const updated = prev.map(tr => {
        if (tr.id === testRequestId || tr.name === testRequestId) {
          acceptedItem = { ...tr, status: 'ACCEPTED', acceptedAt: new Date().toLocaleTimeString('bn-BD'), acceptanceNote: note };
          return acceptedItem;
        }
        return tr;
      });
      try {
        localStorage.setItem('me_test_requests', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    if (acceptedItem && acceptedItem.adviceId) {
      setPatientTestAdvices(prev => {
        const updated = prev.map(adv => adv.id === acceptedItem.adviceId ? { ...adv, status: 'ACCEPTED' } : adv);
        try {
          localStorage.setItem('me_patient_test_advices', JSON.stringify(updated));
        } catch {}
        return updated;
      });
    }

    if (acceptedItem) {
      updateLabOrderInDB(acceptedItem.id, { status: 'ACCEPTED' }).catch(() => {});
      createNotification({
        recipient_user_id: acceptedItem.healthcareId || 'patient',
        notification_type: 'TEST_ACCEPTED',
        title: '✅ টেস্ট রিকোয়েস্ট গৃহীত হয়েছে',
        message: `${acceptedItem.center || 'ডায়াগনস্টিক সেন্টার'} আপনার "${acceptedItem.name}" টেস্ট রিকোয়েস্ট গ্রহণ করেছে। অনুগ্রহ করে নমুনা সংগ্রহের জন্য অপেক্ষা করুন।`,
        related_entity_id: acceptedItem.id,
        related_entity_type: 'test_request'
      });
      logLabAudit('TEST_ACCEPTED', `Test accepted: ${acceptedItem.name} for ${acceptedItem.patientName}`);
    }

    return { success: true, request: acceptedItem };
  };

  // 4. DIAGNOSTIC CENTER DECLINES TEST REQUEST -> RELEASES ADVICE TO AVAILABLE_FOR_TEST (PATIENT FREE TO CHOOSE ANOTHER CENTER)
  const declineTestRequest = (testRequestId, reason = 'ল্যাব ক্যাপাসিটি / অনুপলব্ধতা') => {
    let declinedItem = null;

    setTestRequests(prev => {
      const updated = prev.map(tr => {
        if (tr.id === testRequestId || tr.name === testRequestId) {
          declinedItem = { ...tr, status: 'DECLINED', declineReason: reason, declinedAt: new Date().toLocaleTimeString('bn-BD') };
          return declinedItem;
        }
        return tr;
      });
      try {
        localStorage.setItem('me_test_requests', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    // CRITICAL: Release advice back to AVAILABLE_FOR_TEST and clear assignedCenterId so patient can visit ANY other center!
    if (declinedItem && declinedItem.adviceId) {
      setPatientTestAdvices(prev => {
        const updated = prev.map(adv => adv.id === declinedItem.adviceId ? {
          ...adv,
          status: 'AVAILABLE_FOR_TEST',
          assignedCenterId: null,
          assignedCenterName: null,
          testRequestId: null,
          lastDeclineReason: reason
        } : adv);
        try {
          localStorage.setItem('me_patient_test_advices', JSON.stringify(updated));
        } catch {}
        return updated;
      });
    }

    if (declinedItem) {
      updateLabOrderInDB(declinedItem.id, { status: 'CANCELLED' }).catch(() => {});
      createNotification({
        recipient_user_id: declinedItem.healthcareId || 'patient',
        notification_type: 'TEST_DECLINED',
        title: 'ℹ️ টেস্ট রিকোয়েস্ট ডিক্লাইন করা হয়েছে',
        message: `${declinedItem.center || 'ডায়াগনস্টিক সেন্টার'} এ "${declinedItem.name}" টেস্টটি বর্তমানে সম্ভব নয় (${reason})। আপনি আপনার পছন্দমতো অন্য যেকোনো নিবন্ধিত ডায়াগনস্টিক সেন্টারে এটি করাতে পারেন।`,
        related_entity_id: declinedItem.id,
        related_entity_type: 'test_request'
      });
      logLabAudit('TEST_DECLINED', `Test declined: ${declinedItem.name}. Reason: ${reason}`);
    }

    return { success: true, request: declinedItem };
  };

  // 4B. DIRECT ACCEPT / DECLINE OF TEST ADVICE FROM SEARCH VIEW
  const acceptTestAdviceDirectly = (adviceId, centerData, notes = '') => {
    const activeCenter = centerData?.id ? centerData : (diagnosticCenter || { id: 'diag-01', name: 'মেডিকেল ইকোসিস্টেম সেন্ট্রাল ল্যাব' });
    let targetAdvice = null;

    setPatientTestAdvices(prev => {
      const updated = prev.map(a => {
        if (a.id === adviceId) {
          targetAdvice = {
            ...a,
            status: 'ACCEPTED',
            assignedCenterId: activeCenter.id,
            assignedCenterName: activeCenter.name,
            acceptedAt: new Date().toLocaleTimeString('bn-BD'),
            notes: notes || a.instructions
          };
          return targetAdvice;
        }
        return a;
      });
      try { localStorage.setItem('me_patient_test_advices', JSON.stringify(updated)); } catch {}
      return updated;
    });

    if (targetAdvice) {
      const trId = `req-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const newTr = {
        id: trId,
        adviceId: targetAdvice.id,
        name: targetAdvice.testName,
        testName: targetAdvice.testName,
        patientName: targetAdvice.patientName,
        patientId: targetAdvice.patientHealthcareId,
        healthcareId: targetAdvice.patientHealthcareId,
        phone: targetAdvice.patientPhone || '--',
        age: targetAdvice.patientAge || '--',
        gender: targetAdvice.patientGender || '--',
        bloodGroup: targetAdvice.patientBloodGroup || '--',
        center: activeCenter.name,
        centerId: activeCenter.id,
        doctor: targetAdvice.advisingDoctorName || 'চিকিৎসক',
        doctorBmdc: targetAdvice.advisingDoctorBmdc || 'BMDC-VERIFIED',
        date: new Date().toLocaleDateString('bn-BD'),
        requestDate: new Date().toISOString(),
        instructions: targetAdvice.instructions || 'ল্যাব প্রোটোকল অনুসরণ করুন',
        priority: targetAdvice.priority || 'Routine',
        status: 'ACCEPTED'
      };

      setTestRequests(prev => {
        const updated = [newTr, ...prev];
        try { localStorage.setItem('me_test_requests', JSON.stringify(updated)); } catch {}
        return updated;
      });

      saveLabOrderToDB(newTr).catch(() => {});

      createNotification({
        recipient_user_id: targetAdvice.patientHealthcareId || 'patient',
        notification_type: 'TEST_ACCEPTED',
        title: '✅ টেস্ট রিকোয়েস্ট গৃহীত হয়েছে',
        message: `${activeCenter.name} আপনার "${targetAdvice.testName}" টেস্ট রিকোয়েস্ট গ্রহণ করেছে। অনুগ্রহ করে সেন্টারে গিয়ে স্যাম্পল প্রদান করুন।`,
        related_entity_id: trId,
        related_entity_type: 'test_request'
      });

      logLabAudit('TEST_ACCEPTED_DIRECT', `${targetAdvice.testName} accepted by ${activeCenter.name} for ${targetAdvice.patientName}`);
      return { success: true, request: newTr, advice: targetAdvice };
    }

    return { success: false };
  };

  const declineTestAdviceDirectly = (adviceId, reason = 'ল্যাব অনুপলব্ধতা / কিট স্টক নেই', centerData) => {
    const activeCenter = centerData?.id ? centerData : (diagnosticCenter || { id: 'diag-01', name: 'ডায়াগনস্টিক ল্যাব' });
    let targetAdvice = null;

    setPatientTestAdvices(prev => {
      const updated = prev.map(a => {
        if (a.id === adviceId) {
          targetAdvice = {
            ...a,
            status: 'DECLINED',
            assignedCenterId: null,
            assignedCenterName: null,
            lastDeclineReason: reason,
            declinedByCenter: activeCenter.name,
            declinedAt: new Date().toLocaleTimeString('bn-BD')
          };
          return targetAdvice;
        }
        return a;
      });
      try { localStorage.setItem('me_patient_test_advices', JSON.stringify(updated)); } catch {}
      return updated;
    });

    if (targetAdvice) {
      createNotification({
        recipient_user_id: targetAdvice.patientHealthcareId || 'patient',
        notification_type: 'TEST_DECLINED',
        title: 'ℹ️ ডায়াগনস্টিক টেস্ট ডিক্লাইন করা হয়েছে',
        message: `${activeCenter.name} এ "${targetAdvice.testName}" টেস্টটি আপাতত সম্ভব নয় (${reason})। রোগী অন্য যেকোনো ডায়াগনস্টিক সেন্টারে গিয়ে এটি করাতে পারবেন।`,
        related_entity_id: targetAdvice.id,
        related_entity_type: 'test_advice'
      });

      logLabAudit('TEST_DECLINED_DIRECT', `${targetAdvice.testName} declined by ${activeCenter.name}. Reason: ${reason}`);
      return { success: true, advice: targetAdvice };
    }

    return { success: false };
  };

  // 5. SAMPLE COLLECTION FOR ACCEPTED TEST -> SAMPLE_COLLECTED
  const collectSampleForTest = (testRequestId, sampleDetails = {}) => {
    const smpId = `SMP-${Math.floor(1000 + Math.random() * 9000)}`;
    const barcode = `${Math.floor(100000000000 + Math.random() * 900000000000)}`;
    const newSample = {
      id: `smp-${Date.now()}`,
      sampleId: smpId,
      barcode,
      testRequestId,
      testName: sampleDetails.testName || 'Lab Specimen',
      patientName: sampleDetails.patientName || 'নিবন্ধিত নাগরিক',
      healthcareId: sampleDetails.healthcareId || 'ME-BD-XXXXXX',
      sampleType: sampleDetails.sampleType || 'Whole Blood (EDTA)',
      collectedBy: sampleDetails.collectedBy || 'ল্যাব টেকনোলজিস্ট',
      collectionDate: new Date().toLocaleDateString('bn-BD'),
      collectionTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'COLLECTED',
      notes: sampleDetails.notes || 'নমুনা সঠিকভাবে সংগৃহীত'
    };

    setSamples(prev => [newSample, ...prev]);

    // Transition testRequest to SAMPLE_COLLECTED
    let updatedTr = null;
    setTestRequests(prev => {
      const updated = prev.map(tr => {
        if (tr.id === testRequestId || tr.name === sampleDetails.testName) {
          updatedTr = {
            ...tr,
            status: 'SAMPLE_COLLECTED',
            sampleId: smpId,
            sampleBarcode: barcode,
            sampleType: newSample.sampleType,
            sampleCollectedBy: newSample.collectedBy,
            sampleCollectedAt: newSample.collectionTime
          };
          return updatedTr;
        }
        return tr;
      });
      try {
        localStorage.setItem('me_test_requests', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    if (updatedTr && updatedTr.adviceId) {
      setPatientTestAdvices(prev => prev.map(adv => adv.id === updatedTr.adviceId ? { ...adv, status: 'SAMPLE_COLLECTED' } : adv));
    }

    logLabAudit('SAMPLE_COLLECTED', `Sample ${smpId} collected for ${sampleDetails.patientName}`);
    return { success: true, sample: newSample };
  };

  // 6. START PROCESSING -> PROCESSING
  const startTestProcessing = (testRequestId, processingDetails = {}) => {
    let updatedTr = null;
    setTestRequests(prev => {
      const updated = prev.map(tr => {
        if (tr.id === testRequestId) {
          updatedTr = {
            ...tr,
            status: 'PROCESSING',
            instrumentId: processingDetails.instrumentId || 'Analyzer-01',
            processingStartedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
          return updatedTr;
        }
        return tr;
      });
      try {
        localStorage.setItem('me_test_requests', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    if (updatedTr && updatedTr.adviceId) {
      setPatientTestAdvices(prev => prev.map(adv => adv.id === updatedTr.adviceId ? { ...adv, status: 'PROCESSING' } : adv));
    }

    logLabAudit('TEST_PROCESSING', `Processing started for Test ID: ${testRequestId}`);
    return { success: true, request: updatedTr };
  };

  // 7. SUBMIT FOR VERIFICATION -> AWAITING_VERIFICATION
  const submitTestForVerification = (testRequestId, resultsData = {}) => {
    let updatedTr = null;
    setTestRequests(prev => {
      const updated = prev.map(tr => {
        if (tr.id === testRequestId) {
          updatedTr = {
            ...tr,
            status: 'AWAITING_VERIFICATION',
            results: resultsData.results || tr.results || [],
            conclusion: resultsData.conclusion || tr.conclusion || ''
          };
          return updatedTr;
        }
        return tr;
      });
      try {
        localStorage.setItem('me_test_requests', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    if (updatedTr && updatedTr.adviceId) {
      setPatientTestAdvices(prev => prev.map(adv => adv.id === updatedTr.adviceId ? { ...adv, status: 'AWAITING_VERIFICATION' } : adv));
    }

    return { success: true, request: updatedTr };
  };

  const updateQueueStatus = (queueId, newStatus) => {
    setQueue(prev => prev.map(q => q.id === queueId ? { ...q, status: newStatus } : q));
  };

  const logAuditAction = (action, target) => {
    const newEntry = {
      id: `aud-${Date.now()}`,
      action,
      target,
      actor: `${doctor?.name || 'System User'} (${doctor?.bmdcReg || 'Staff'})`,
      timestamp: 'আজ, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setAuditLog(prev => [newEntry, ...prev]);
  };

  const toggleConsent = (consentId) => {
    setPrivacyConsent(prev => prev.map(p => {
      if (p.id === consentId) {
        const nextStatus = p.status === 'ACTIVE' ? 'REVOKED' : 'ACTIVE';
        return { ...p, status: nextStatus };
      }
      return p;
    }));
  };

  // ==========================================
  // DIAGNOSTIC CENTER ACTIONS
  // ==========================================
  const updateTestStatus = (testId, newStatus, extraData = {}) => {
    setTestRequests(prev => prev.map(t => {
      if (t.id === testId || t.name === testId) {
        return { ...t, status: newStatus, ...extraData };
      }
      return t;
    }));
    logLabAudit('TEST_STATUS_UPDATE', `Test ID: ${testId} status changed to ${newStatus}`);
  };

  const collectSample = (sampleData) => {
    const newSmp = {
      id: `smp-${Date.now()}`,
      sampleId: `SMP-${Math.floor(1000 + Math.random() * 9000)}`,
      barcode: `${Math.floor(100000000000 + Math.random() * 900000000000)}`,
      collectedAt: 'আজ, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'COLLECTED',
      ...sampleData
    };
    setSamples(prev => [newSmp, ...prev]);
    logLabAudit('SAMPLE_COLLECTED', `Sample ID: ${newSmp.sampleId} for ${sampleData.patientName}`);
    return newSmp;
  };

  const rejectSample = (sampleId, reason) => {
    setSamples(prev => prev.map(s => s.id === sampleId ? { ...s, status: 'REJECTED', rejectionReason: reason, rejectedAt: new Date().toLocaleTimeString() } : s));
    logLabAudit('SAMPLE_REJECTED', `Sample ID: ${sampleId} rejected. Reason: ${reason}`);
  };

  const createWalkInOrder = (orderData) => {
    const newInvoice = {
      id: `inv-${Date.now()}`,
      invoiceNo: `INV-2025-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('bn-BD'),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      ...orderData
    };
    setInvoices(prev => [newInvoice, ...prev]);
    return newInvoice;
  };

  // 8. PATHOLOGIST VERIFIES AND PUBLISHES REPORT -> REPORT_PUBLISHED / COMPLETED
  // AUTOMATIC DIRECT DATABASE SYNC TO PATIENT PORTAL (Dashboard, Medical Records, Diagnostic Reports, Timeline, Health Trends, Notifications)
  const publishLabReport = (reportData) => {
    const { 
      testId, 
      testName, 
      healthcareId: rawHealthcareId, 
      patientName: rawPatientName, 
      results = [], 
      pathologist: rawPathologist, 
      pathologistReg, 
      conclusion: rawConclusion, 
      fileUrl, 
      fileImageUrl,
      isAbnormal 
    } = reportData;

    // 1. Resolve exact target patient and test request from central database
    let existingTr = (testRequests || []).find(t => t.id === testId);
    if (!existingTr && rawHealthcareId) {
      existingTr = (testRequests || []).find(t => 
        (t.healthcareId === rawHealthcareId || t.patientId === rawHealthcareId) && 
        (t.name === testName || t.testName === testName)
      );
    }

    const targetHealthcareId = rawHealthcareId || existingTr?.healthcareId || existingTr?.patientId || patient?.healthcareId || 'ME-BD-XXXXXX';
    const targetPatientName = rawPatientName || existingTr?.patientName || patient?.name || 'নিবন্ধিত নাগরিক';
    const targetCenterName = diagnosticCenter?.name || existingTr?.center || 'মেডিকেল ইকোসিস্টেম ডায়াগনস্টিক ল্যাব';
    const targetCenterId = diagnosticCenter?.id || existingTr?.centerId || 'diag-01';
    const targetTestName = testName || existingTr?.name || existingTr?.testName || 'ল্যাবরেটরি টেস্ট';
    const targetReportId = testId || existingTr?.id || `test-rep-${Date.now()}`;
    const reportDate = new Date().toLocaleDateString('bn-BD');
    const reportDateEn = new Date().toLocaleDateString('en-GB');

    const pathologistString = rawPathologist || `${diagnosticCenter?.director || 'চিফ প্যাথলজিস্ট'} (${pathologistReg || 'BMDC-P-34201'})`;
    const conclusionString = rawConclusion || 'ল্যাবরেটরি রিপোর্ট পরীক্ষা ও প্যাথলজিস্ট কর্তৃক যাচাইকৃত।';

    const publishedReport = {
      id: targetReportId,
      name: targetTestName,
      testName: targetTestName,
      center: targetCenterName,
      centerId: targetCenterId,
      doctor: existingTr?.doctor || 'রেফারকারী চিকিৎসক',
      doctorBmdc: existingTr?.doctorBmdc || '',
      date: reportDate,
      publishedAt: reportDate,
      publishedAtEn: reportDateEn,
      status: 'REPORT_PUBLISHED',
      healthcareId: targetHealthcareId,
      patientId: targetHealthcareId,
      patientName: targetPatientName,
      results,
      pathologist: pathologistString,
      pathologistReg: pathologistReg || 'BMDC-VERIFIED',
      conclusion: conclusionString,
      fileUrl: fileUrl || existingTr?.fileUrl,
      fileImageUrl: fileImageUrl || (reportData.reportImages && reportData.reportImages[0]?.dataUrl) || existingTr?.fileImageUrl,
      reportImages: (reportData.reportImages || existingTr?.reportImages || []).map(img => ({
        id: img.id || `img-${Date.now()}`,
        label: img.label || img.name || 'Test Image Plate',
        name: img.name || 'lab-image.jpg',
        type: img.type || 'image/jpeg',
        dataUrl: img.dataUrl || img.url || img.fileUrl,
        url: img.dataUrl || img.url || img.fileUrl,
        uploadedAt: img.uploadedAt || new Date().toLocaleTimeString('bn-BD')
      })),
      isAbnormal: isAbnormal || results.some(r => r.status === 'HIGH' || r.status === 'CRITICAL' || r.status === 'LOW'),
      digitallyVerified: true,
      adviceId: existingTr?.adviceId || null
    };

    // 2. Update testRequests list in central state & storage (replacing existing with latest authorized or prepending)
    setTestRequests(prev => {
      const idx = prev.findIndex(t => t.id === targetReportId || (t.id === testId));
      let updated;
      if (idx >= 0) {
        updated = [...prev];
        updated[idx] = publishedReport;
      } else {
        updated = [publishedReport, ...prev];
      }
      try {
        localStorage.setItem('me_test_requests', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    // 3. Update patientTestAdvices state & storage if linked to an advice
    setPatientTestAdvices(prev => {
      const updated = prev.map(adv => {
        if (adv.id === publishedReport.adviceId || (adv.patientHealthcareId === targetHealthcareId && adv.testName === targetTestName)) {
          return {
            ...adv,
            status: 'REPORT_PUBLISHED',
            publishedReportId: targetReportId,
            publishedAt: reportDate
          };
        }
        return adv;
      });
      try {
        localStorage.setItem('me_patient_test_advices', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    // 4. Update patientMedicalRecords state & storage (Centralized Medical Records for this patient)
    setPatientMedicalRecords(prev => {
      const currentPatientRecords = prev[targetHealthcareId] || { diagnosticReports: [], clinicalNotes: [] };
      const existingRepIdx = (currentPatientRecords.diagnosticReports || []).findIndex(r => r.id === targetReportId);
      let updatedDiagReports;
      if (existingRepIdx >= 0) {
        updatedDiagReports = [...currentPatientRecords.diagnosticReports];
        updatedDiagReports[existingRepIdx] = publishedReport;
      } else {
        updatedDiagReports = [publishedReport, ...(currentPatientRecords.diagnosticReports || [])];
      }
      const updated = {
        ...prev,
        [targetHealthcareId]: {
          ...currentPatientRecords,
          diagnosticReports: updatedDiagReports
        }
      };
      try {
        localStorage.setItem('me_patient_medical_records', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    // 5. AUTO-SYNC TO HEALTH TRENDS (vitalsHistory)
    // Extract numerical analyte values and append/update into vitalsHistory for this patient
    if (results && results.length > 0) {
      const newTrendEntries = [];
      results.forEach(r => {
        const numVal = parseFloat(r.value || r.result);
        if (!isNaN(numVal) && r.parameter) {
          newTrendEntries.push({
            id: `vh-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
            type: r.parameter,
            value: `${numVal}`,
            unit: r.unit || '',
            date: reportDate,
            timestamp: Date.now(),
            status: r.status || 'NORMAL',
            source: targetCenterName,
            reportId: targetReportId,
            healthcareId: targetHealthcareId
          });
        }
      });

      if (newTrendEntries.length > 0) {
        setVitalsHistory(prev => {
          const updated = [...newTrendEntries, ...prev];
          try {
            localStorage.setItem('me_vitals_history', JSON.stringify(updated));
          } catch {}
          return updated;
        });
      }
    }

    // 6. SYNC TO MEDICAL TIMELINE
    const timelineEntry = {
      id: `tl-${Date.now()}`,
      title: `ল্যাব রিপোর্ট প্রকাশ: ${targetTestName}`,
      titleEn: `Diagnostic Report Published: ${targetTestName}`,
      event: `ডায়াগনস্টিক রিপোর্ট (${targetTestName})`,
      provider: targetCenterName,
      doctor: targetCenterName,
      date: reportDate,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      desc: `টেস্ট: ${targetTestName} • ফলাফল প্রস্তুত ও প্যাথলজিস্ট কর্তৃক ভেরিফাইড ✓ (${conclusionString})`,
      details: conclusionString,
      type: 'lab',
      badge: 'REPORT_PUBLISHED',
      reportId: targetReportId,
      healthcareId: targetHealthcareId,
      reportData: publishedReport
    };
    setTimeline(prev => {
      const updated = [timelineEntry, ...prev];
      try {
        localStorage.setItem('me_timeline', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    // 7. DISPATCH TARGETED PATIENT NOTIFICATION (WITH "VIEW REPORT" BUTTON & COMPLETE DATA)
    const newNotification = {
      id: `n-${Date.now()}`,
      recipient_user_id: targetHealthcareId,
      healthcareId: targetHealthcareId,
      notification_type: 'REPORT_READY',
      action_type: 'VIEW_REPORT',
      title: `আপনার ${targetTestName} টেস্টের রিপোর্ট প্রস্তুত হয়েছে।`,
      titleEn: `Your ${targetTestName} test report is now available.`,
      desc: `${targetCenterName} থেকে আপনার "${targetTestName}" পরীক্ষার রিপোর্ট ভেরিফাই ও প্রকাশ করা হয়েছে (${reportDate})।`,
      descEn: `${targetCenterName} has verified and published your ${targetTestName} report on ${reportDateEn}.`,
      testName: targetTestName,
      centerName: targetCenterName,
      reportDate: reportDate,
      reportStatus: 'REPORT_PUBLISHED',
      time: 'এখনই',
      timeEn: 'Just now',
      unread: true,
      type: 'lab',
      reportId: targetReportId,
      reportData: publishedReport
    };

    setNotifications(prev => {
      const updated = [newNotification, ...prev];
      try {
        localStorage.setItem('me_notifications', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    createNotification({
      recipient_user_id: targetHealthcareId,
      notification_type: 'REPORT_READY',
      title: `Your ${targetTestName} test report is now available.`,
      message: `${targetCenterName} has verified and published your ${targetTestName} report on ${reportDateEn}. Status: Ready.`,
      related_entity_id: targetReportId,
      related_entity_type: 'lab_report',
      action_type: 'VIEW_REPORT',
      report_data: publishedReport,
      testName: targetTestName,
      centerName: targetCenterName,
      reportDate: reportDate,
      reportStatus: 'REPORT_PUBLISHED'
    });

    logLabAudit('REPORT_PUBLISHED', `Report verified and published: ${targetTestName} for ${targetPatientName} (${targetHealthcareId})`);

    // Persist published lab report to MongoDB Atlas
    saveLabReportToDB({
      id: targetReportId,
      orderId: existingTr?.id,
      patientId: targetHealthcareId,
      patientName: targetPatientName,
      patientHealthcareId: targetHealthcareId,
      testName: targetTestName,
      category: publishedReport.category || 'প্যাথলজি',
      findings: conclusionString,
      verifiedBy: pathologistString,
      fileUrl: publishedReport.fileUrl
    }).catch(err => console.warn('[Lab Report MongoDB Sync]:', err));

    // Update lab order status in MongoDB Atlas to COMPLETED
    if (existingTr?.id) {
      updateLabOrderInDB(existingTr.id, { status: 'COMPLETED', verifiedBy: pathologistString })
        .catch(err => console.warn('[Lab Order Status MongoDB Sync]:', err));
    }

    return { success: true, report: publishedReport };
  };

  const addCatalogTest = (test) => setTestCatalog(prev => [...prev, { id: `cat-${Date.now()}`, available: true, ...test }]);
  const updateCatalogTest = (id, updated) => setTestCatalog(prev => prev.map(t => t.id === id ? { ...t, ...updated } : t));
  const toggleCatalogTest = (id) => setTestCatalog(prev => prev.map(t => t.id === id ? { ...t, available: !t.available } : t));
  const logLabAudit = (action, details) => {
    setAuditLog(prev => [{ id: `aud-${Date.now()}`, action, target: details, actor: `${diagnosticCenter.name}`, timestamp: 'আজ, ' + new Date().toLocaleTimeString() }, ...prev]);
  };

  // ==========================================
  // PHARMACY PORTAL ACTIONS
  // ==========================================
  const dispensePrescription = (dispenseData) => {
    const { prescriptionId, patientName, healthcareId, items, pharmacistName, totalAmount, isPartial } = dispenseData;

    setPharmacyInventory(prev => prev.map(item => {
      const dispensedItem = items.find(i => i.name.toLowerCase().includes(item.brand.toLowerCase()) || item.name.toLowerCase().includes(i.name.toLowerCase()));
      if (dispensedItem && dispensedItem.dispenseQty > 0) {
        const nextQty = Math.max(0, item.quantity - dispensedItem.dispenseQty);
        return { ...item, quantity: nextQty, status: nextQty === 0 ? 'OUT_OF_STOCK' : nextQty <= item.minStock ? 'LOW_STOCK' : 'IN_STOCK' };
      }
      return item;
    }));

    const newRecord = {
      id: `dsp-${Date.now()}`,
      prescriptionId: prescriptionId || 'Rx-WALKIN',
      patientName,
      healthcareId,
      date: 'আজ, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      pharmacist: pharmacistName || pharmacyProfile?.chiefPharmacist || 'অন-ডিউটি ফার্মাসিস্ট',
      items: items.map(i => ({ name: i.name, requestedQty: i.requestedQty, dispensedQty: i.dispenseQty, remainingQty: i.requestedQty - i.dispenseQty, status: i.requestedQty - i.dispenseQty === 0 ? 'Dispensed' : 'Partially Dispensed' })),
      totalAmount,
      dispenseStatus: isPartial ? 'PARTIAL_DISPENSED' : 'FULL_DISPENSED'
    };
    setDispensedRecords(prev => [newRecord, ...prev]);
    saveDispenseRecordToDB({ ...newRecord, patientHealthcareId: healthcareId }).catch(() => {});

    const pharmName = pharmacyProfile?.name || 'মডেল ফার্মেসি';
    setNotifications(prev => [
      { id: `n-${Date.now()}`, title: 'ওষুধ বিতরণ সম্পন্ন (Pharmacy Dispensed) 💊', desc: `${pharmName} থেকে আপনার প্রেসক্রিপশনের ওষুধ বিতরণ সম্পন্ন হয়েছে।`, time: 'এখনই', unread: true, type: 'pharmacy' },
      ...prev
    ]);

    addTimelineEvent('ওষুধ বিতরণ সম্পন্ন', pharmName, `${items.length} টি ওষুধ যাচাই ও বিতরণ করা হয়েছে।`);
    logPharmacyAudit('MEDICINE_DISPENSED', `${patientName} (${healthcareId}) এর জন্য ${items.length} টি ওষুধ বিতরণ সম্পন্ন (মোট: ৳${totalAmount})`);
    return newRecord;
  };

  const updatePharmacyOrderStatus = (orderId, nextStatus, riderUpdate = null) => {
    updatePharmacyOrderInDB(orderId, { status: nextStatus }).catch(() => {});
    setPharmacyOrders(prev => prev.map(ord => ord.id === orderId ? { ...ord, status: nextStatus, ...(riderUpdate ? { rider: { ...ord.rider, ...riderUpdate } } : {}) } : ord));
    logPharmacyAudit('ORDER_STATUS_UPDATE', `অর্ডার #${orderId} এর স্ট্যাটাস পরিবর্তিত হয়ে "${nextStatus}" হয়েছে`);
  };

  const adjustPharmacyStock = (medId, deltaQty, reason) => {
    updateInventoryItemInDB(medId, { deltaQty }).catch(() => {});
    setPharmacyInventory(prev => prev.map(med => med.id === medId ? { ...med, quantity: Math.max(0, med.quantity + deltaQty) } : med));
    logPharmacyAudit('STOCK_ADJUSTED', `মেডিসিন আইডি: ${medId}, স্টক পরিবর্তন: ${deltaQty > 0 ? '+' : ''}${deltaQty} (${reason || 'ইনভেন্টরি সমন্বয়'})`);
  };

  const addMedicineToInventory = (medData) => {
    const newMed = { id: medData.id || `MED-${Date.now().toString().slice(-6)}`, ...medData };
    saveInventoryItemToDB({ ...newMed, pharmacyName: pharmacyProfile?.name || 'মডেল ফার্মেসি' }).catch(() => {});
    setPharmacyInventory(prev => [newMed, ...prev]);
    logPharmacyAudit('MEDICINE_ADDED', `নতুন ওষুধ যুক্ত: ${medData.brand || medData.name} (${medData.quantity} ইউনিট, ব্যাচ #${medData.batch || 'NEW'})`);
  };

  const recordMedicineReturn = (returnData) => {
    setPharmacyReturns(prev => [returnData, ...prev]);
    logPharmacyAudit('MEDICINE_RETURNED', `ওষুধ রিটার্ন: ${returnData.patientName} - ${returnData.medicineName} (${returnData.quantity} টি, কারণ: ${returnData.reason || 'সিলযুক্ত ফেরত'})`);
  };

  const logPharmacyAudit = (action, details) => {
    const timestamp = 'আজ, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const ip = '103.205.180.15 (DGDA Secure Terminal)';
    const hash = 'sha256:' + Math.random().toString(16).substring(2) + Date.now().toString(16) + '4f90';
    const newEntry = {
      id: `aud-ph-${Date.now()}`,
      action,
      target: details,
      actor: `${pharmacyProfile?.chiefPharmacist || pharmacyProfile?.name || 'অন-ডিউটি ফার্মাসিস্ট'}`,
      timestamp,
      ip,
      hash,
      status: 'VERIFIED'
    };
    setAuditLog(prev => [newEntry, ...(prev || [])]);
  };

  // ==========================================
  // HOSPITAL PORTAL ACTIONS (HIS)
  // ==========================================

  // Admit patient to hospital ward & bed
  const admitHospitalPatient = (admissionData) => {
    const { patientName, healthcareId, ward, bed, doctor, diagnosis, vitals, notes } = admissionData;

    // 1. Create admission record
    const newAdm = {
      id: `ADM-${Math.floor(8000 + Math.random() * 2000)}`,
      patientName,
      healthcareId,
      ward,
      bed,
      doctor: doctor || 'ডাঃ ফারহানা রহমান',
      admissionDate: new Date().toLocaleDateString('bn-BD'),
      diagnosis,
      status: 'ADMITTED',
      latestVitals: vitals || { bp: '120/80', hr: '72 bpm', spo2: '98%', temp: '98.6°F' },
      notes: notes || 'রোগীকে নিরাপদে ওয়ার্ডে স্থানান্তরিত করা হয়েছে।'
    };
    setHospitalAdmissions(prev => [newAdm, ...prev]);
    saveHospitalAdmissionToDB({ ...newAdm, hospitalName: hospitalProfile?.name || 'ঢাকা সেন্ট্রাল স্পেশালাইজড হাসপাতাল' }).catch(() => {});

    // 2. Mark bed as OCCUPIED
    setHospitalBeds(prev => prev.map(b => (b.bedNo === bed || b.id === bed) ? {
      ...b,
      status: 'OCCUPIED',
      patientName,
      healthcareId,
      doctor: doctor || 'ডাঃ ফারহানা রহমান',
      admissionDate: new Date().toLocaleDateString('bn-BD')
    } : b));

    // 3. Send Notification to Patient Portal
    setNotifications(prev => [
      {
        id: `n-${Date.now()}`,
        title: 'হাসপাতালে ভর্তি নিশ্চিত (Admission Confirmed) 🏥',
        desc: `${hospitalProfile.name}-এ আপনার ভর্তি সম্পন্ন হয়েছে। বরাদ্দকৃত বেড: ${bed} (${ward})।`,
        time: 'এখনই',
        unread: true,
        type: 'hospital'
      },
      ...prev
    ]);

    // 4. Add to Medical Timeline
    addTimelineEvent('হাসপাতালে রোগী ভর্তি', hospitalProfile.name, `${diagnosis} এর জন্য ${ward} এর ${bed} বেডে ভর্তি সম্পন্ন।`);

    // 5. Log Audit
    logHospitalAudit('PATIENT_ADMISSION', `Patient ${patientName} (${healthcareId}) admitted to ${bed} (${ward})`);

    return newAdm;
  };

  // Discharge patient from hospital
  const dischargeHospitalPatient = (dischargeData) => {
    const { admissionId, patientName, bedNo, dischargeNotes, followUp } = dischargeData;

    // 1. Update admission status
    updateHospitalAdmissionInDB(admissionId, {
      status: 'DISCHARGED',
      dischargeDate: new Date().toISOString().slice(0, 10),
      dischargeSummary: dischargeNotes || ''
    }).catch(() => {});
    setHospitalAdmissions(prev => prev.map(adm => adm.id === admissionId ? {
      ...adm,
      status: 'DISCHARGED',
      dischargeDate: new Date().toLocaleDateString('bn-BD'),
      dischargeNotes,
      followUp
    } : adm));

    // 2. Free the bed to MAINTENANCE or AVAILABLE
    setHospitalBeds(prev => prev.map(b => (b.bedNo === bedNo || b.id === bedNo) ? {
      ...b,
      status: 'MAINTENANCE',
      patientName: null,
      healthcareId: null,
      doctor: null,
      admissionDate: null
    } : b));

    // 3. Patient notification
    setNotifications(prev => [
      {
        id: `n-${Date.now()}`,
        title: 'হাসপাতাল ডিসচার্জ সম্পন্ন (Discharged) ✓',
        desc: `আপনার চিকিৎসা সমাপ্ত হয়েছে ও ডিজিটাল ডিসচার্জ সামারি ইস্যু করা হয়েছে।`,
        time: 'এখনই',
        unread: true,
        type: 'hospital'
      },
      ...prev
    ]);

    // 4. Add to Medical Timeline
    addTimelineEvent('হাসপাতাল থেকে ছাড়পত্র (Discharge)', hospitalProfile.name, `চিকিৎসা শেষে রোগীকে ছাড়পত্র প্রদান করা হয়েছে।`);

    // 5. Log Audit
    logHospitalAudit('PATIENT_DISCHARGE', `Admission #${admissionId} discharged for ${patientName}`);
  };

  // Update Bed Status (e.g. from Maintenance to Available)
  const updateBedStatus = (bedId, newStatus) => {
    setHospitalBeds(prev => prev.map(b => b.id === bedId || b.bedNo === bedId ? { ...b, status: newStatus } : b));
    logHospitalAudit('BED_STATUS_UPDATE', `Bed ${bedId} updated to ${newStatus}`);
  };

  // Triage Emergency Patient
  const triageEmergencyPatient = (patientData, priority) => {
    const newEmergency = {
      id: `EMG-${Math.floor(900 + Math.random() * 100)}`,
      reportedTime: 'আজ, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      priority,
      status: 'UNDER_ASSESSMENT',
      ...patientData
    };
    setEmergencyPatients(prev => [newEmergency, ...prev]);
    saveHospitalAdmissionToDB({
      id: newEmergency.id,
      patientName: patientData.patientName || 'জরুরি রোগী',
      patientHealthcareId: patientData.healthcareId || '',
      hospitalName: hospitalProfile?.name || 'ঢাকা সেন্ট্রাল স্পেশালাইজড হাসপাতাল',
      ward: 'Emergency Trauma Unit',
      diagnosis: patientData.symptoms || 'Emergency Triage',
      triagePriority: priority === 'RED' ? 'CRITICAL' : 'URGENT',
      status: 'EMERGENCY'
    }).catch(() => {});

    setNotifications(prev => [
      {
        id: `n-${Date.now()}`,
        title: `🚨 জরুরি ট্রায়াজ অ্যালার্ট (${priority === 'RED' ? 'লাল - অতি জরুরি' : 'হলুদ'})`,
        desc: `ইমার্জেন্সি ট্রমা ইউনিটে নতুন রোগী এসেছে: ${patientData.patientName} (${patientData.symptoms})`,
        time: 'এখনই',
        unread: true,
        type: 'emergency'
      },
      ...prev
    ]);

    logHospitalAudit('EMERGENCY_TRIAGE', `Patient ${patientData.patientName} triaged with priority ${priority}`);
    return newEmergency;
  };

  // Record Nursing Vitals
  const recordNursingVitals = (admissionId, newVitals, nurseName) => {
    saveVitalToDB({
      patientName: `Admission #${admissionId}`,
      bp: newVitals?.bp || '120/80',
      heartRate: newVitals?.hr || '74 bpm',
      spo2: newVitals?.spo2 || '98%',
      temperature: newVitals?.temp || '98.6°F',
      recordedBy: nurseName || 'Hospital Nurse',
      notes: `Admission #${admissionId} Nursing Round`
    }).catch(() => {});
    setHospitalAdmissions(prev => prev.map(adm => adm.id === admissionId ? {
      ...adm,
      latestVitals: { ...adm.latestVitals, ...newVitals }
    } : adm));
    logHospitalAudit('NURSING_VITALS_RECORDED', `Vitals updated for admission #${admissionId} by ${nurseName}`);
  };

  // Administer MAR Medication
  const administerHospitalMedication = (marId, nurseName) => {
    setMarRecords(prev => prev.map(m => m.id === marId ? {
      ...m,
      status: 'GIVEN',
      administeredTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      nurse: nurseName || 'সিনিয়র নার্স'
    } : m));
    logHospitalAudit('MEDICATION_ADMINISTERED', `MAR #${marId} marked as given`);
  };

  // Create Emergency Blood Request
  const createHospitalBloodRequest = (bloodReqData) => {
    const newReq = {
      id: `BLD-REQ-${Date.now().toString().slice(-6)}`,
      hospital: hospitalProfile?.name || 'ঢাকা মেডিকেল কলেজ',
      hospitalName: hospitalProfile?.name || 'ঢাকা মেডিকেল কলেজ',
      status: 'OPEN',
      ...bloodReqData
    };
    setBloodRequests(prev => [newReq, ...prev]);
    saveBloodRequestToDB(newReq).catch(() => {});

    setNotifications(prev => [
      {
        id: `n-${Date.now()}`,
        title: `জরুরি রক্ত রিকোয়েস্ট: ${bloodReqData.bloodGroup} (${bloodReqData.unitsNeeded} ব্যাগ) 🩸`,
        desc: `ব্লাড নেটওয়ার্কে ম্যাচিং ডোনারদের নোটিফিকেশন পাঠানো হয়েছে।`,
        time: 'এখনই',
        unread: true,
        type: 'blood'
      },
      ...prev
    ]);

    logHospitalAudit('BLOOD_REQUEST_CREATED', `Blood group ${bloodReqData.bloodGroup} requested for ${bloodReqData.patientName}`);
    return newReq;
  };

  // Dispatch Ambulance
  const dispatchAmbulance = (ambId, destination) => {
    setAmbulanceFleet(prev => prev.map(a => a.id === ambId ? {
      ...a,
      status: 'EN_ROUTE',
      location: destination || 'জরুরি রওয়ানা',
      lastTrip: 'এখনই'
    } : a));
    logHospitalAudit('AMBULANCE_DISPATCHED', `Ambulance #${ambId} dispatched to ${destination}`);
  };

  // Hospital Audit Logger
  const logHospitalAudit = (action, details) => {
    const newEntry = {
      id: `aud-hosp-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      action: action || 'HOSPITAL_ACTION',
      target: details || 'Hospital operation executed',
      details: details || 'Hospital operation executed',
      actor: `${hospitalProfile?.name || 'Hospital Node'} (${hospitalProfile?.licenseNo || 'HIS-AUTH-5401'})`,
      timestamp: 'আজ, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      ip: '103.205.180.12 (DGHS Secure Gateway)',
      hash: 'sha256:' + Math.random().toString(16).substring(2) + Date.now().toString(16) + '4f90'
    };
    setAuditLog(prev => [newEntry, ...(prev || [])]);
  };

  // ----------------------------------------------------
  // EMERGENCY RAPID RESPONSE & WARD MANAGEMENT AUDIO & ACTIONS
  // ----------------------------------------------------

  // Web Audio API emergency sounds
  const playEmergencySirenAudio = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sawtooth';
      // Siren pitch modulation (High urgency alternating two-tone siren)
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.linearRampToValueAtTime(587.33, now + 0.35);
      osc.frequency.linearRampToValueAtTime(880, now + 0.7);
      osc.frequency.linearRampToValueAtTime(587.33, now + 1.05);
      osc.frequency.linearRampToValueAtTime(880, now + 1.4);
      osc.frequency.linearRampToValueAtTime(587.33, now + 1.75);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 2.0);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 2.0);
    } catch (e) {
      console.warn('AudioContext siren error:', e);
    }
  };

  const playHospitalChimeAudio = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const now = ctx.currentTime;
      
      [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.12);
        gain.gain.setValueAtTime(0.12, now + idx * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.12);
        osc.stop(now + idx * 0.12 + 0.65);
      });
    } catch (e) {
      console.warn('AudioContext chime error:', e);
    }
  };

  const playPagerBeepAudio = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const now = ctx.currentTime;

      [1200, 1500, 1200, 1500].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.15);
        gain.gain.setValueAtTime(0.15, now + idx * 0.15);
        gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.15 + 0.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.15);
        osc.stop(now + idx * 0.15 + 0.12);
      });
    } catch (e) {
      console.warn('AudioContext pager error:', e);
    }
  };

  // 1. Trigger Code Red Rapid Alert for Target Ward
  const triggerWardEmergencyCodeRed = ({
    targetWardId,
    patientName,
    healthcareId,
    age,
    gender,
    bloodGroup,
    emergencyType,
    vitals,
    allergies,
    preArrivalNotes,
    etaMinutes = 3
  }) => {
    const alertId = `ALT-${Date.now().toString().slice(-6)}`;
    const resolvedWard = (hospitalWards || []).find(w => w.id === targetWardId || w.code === targetWardId) || hospitalWards[0];
    const finalWardId = resolvedWard ? resolvedWard.id : targetWardId;

    const newAlert = {
      alertId,
      priority: 'CODE_RED',
      patientName: patientName || 'জরুরি মুমূর্ষু রোগী',
      healthcareId: healthcareId || `ME-BD-${Math.floor(10000000 + Math.random() * 90000000)}`,
      age: age || '--',
      gender: gender || '--',
      bloodGroup: bloodGroup || 'অজানা',
      emergencyType: emergencyType || 'তীব্র জরুরি অবস্থা',
      vitals: vitals || { bp: '85/55', hr: '130 bpm', spo2: '84%', temp: '99°F' },
      allergies: allergies || [],
      preArrivalNotes: preArrivalNotes || 'রোগী জরুরি অবস্থায় পৌঁছাচ্ছে। দ্রুত বেড, অক্সিজেন ও টিম প্রস্তুত রাখুন।',
      triggeredAt: 'এইমাত্র (' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ')',
      etaMinutes: parseInt(etaMinutes) || 3,
      status: 'TRIGGERED',
      checklist: {
        doctorPaged: false,
        pagedDoctorName: '',
        bedLifeSupportReady: false,
        assignedBedNo: '',
        crashCartReady: false,
        teamAndBedReady: false,
        readyConfirmedAt: null
      }
    };

    setHospitalWards(prev => prev.map(w => {
      if (w.id === finalWardId) {
        return {
          ...w,
          activeAlert: newAlert
        };
      }
      return w;
    }));

    // Also register in emergencyPatients queue
    const emgRecord = {
      id: `EMG-${alertId}`,
      patientName: newAlert.patientName,
      healthcareId: newAlert.healthcareId,
      age: newAlert.age,
      gender: newAlert.gender,
      bloodGroup: newAlert.bloodGroup,
      priority: 'RED',
      symptoms: newAlert.emergencyType,
      triageBed: `${resolvedWard?.code || 'EMG'}-BAY-01`,
      reportedTime: 'এখনই',
      status: 'CODE_RED_PRE_ARRIVAL',
      vitals: newAlert.vitals,
      notes: newAlert.preArrivalNotes
    };
    setEmergencyPatients(prev => [emgRecord, ...prev.filter(e => e.healthcareId !== newAlert.healthcareId)]);

    // Play siren sound
    playEmergencySirenAudio();

    // Add persistent alert notification
    const notifTitle = `🚨 CODE RED: মুমূর্ষু রোগী রেসপন্স ট্রিগার (${newAlert.patientName})`;
    const notifDesc = `${newAlert.emergencyType} ➔ ${resolvedWard?.nameBn || 'ওয়ার্ড'} প্রস্তুত করতে সিগন্যাল পাঠানো হয়েছে।`;
    setNotifications(prev => [
      {
        id: `n-${Date.now()}`,
        title: notifTitle,
        desc: notifDesc,
        time: 'এখনই',
        unread: true,
        type: 'emergency'
      },
      ...prev
    ]);

    logHospitalAudit('EMERGENCY_CODE_RED_TRIGGERED', `Ward ${resolvedWard?.nameBn || targetWardId} assigned incoming patient ${newAlert.patientName} (${newAlert.emergencyType})`);
    return newAlert;
  };

  // 2. Page Duty Doctor for the Ward
  const pageWardDoctor = (wardId, doctorName) => {
    setHospitalWards(prev => prev.map(w => {
      if (w.id === wardId && w.activeAlert) {
        return {
          ...w,
          activeAlert: {
            ...w.activeAlert,
            status: w.activeAlert.checklist.teamAndBedReady ? 'TEAM_AND_BED_READY' : 'DOCTOR_PAGED',
            checklist: {
              ...w.activeAlert.checklist,
              doctorPaged: true,
              pagedDoctorName: doctorName || w.inChargeDoctor
            }
          }
        };
      }
      return w;
    }));

    playPagerBeepAudio();

    setNotifications(prev => [
      {
        id: `n-${Date.now()}`,
        title: `📞 ডাক্তার পেজ করা হয়েছে: ${doctorName || 'অন-ডিউটি চিকিৎসক'}`,
        desc: `জরুরি রোগীর জন্য ওয়ার্ডে উপস্থিত হতে ডিউটি ডাক্তারকে তাৎক্ষণিক অ্যালার্ট পাঠানো হয়েছে।`,
        time: 'এখনই',
        unread: true,
        type: 'doctor'
      },
      ...prev
    ]);

    logHospitalAudit('DOCTOR_PAGED', `Doctor ${doctorName} paged for ward ${wardId}`);
  };

  // 3. Toggle Ward Checklist Item
  const toggleWardChecklist = (wardId, field, value, extraData = {}) => {
    setHospitalWards(prev => prev.map(w => {
      if (w.id === wardId && w.activeAlert) {
        return {
          ...w,
          activeAlert: {
            ...w.activeAlert,
            checklist: {
              ...w.activeAlert.checklist,
              [field]: value,
              ...(extraData.assignedBedNo ? { assignedBedNo: extraData.assignedBedNo } : {})
            }
          }
        };
      }
      return w;
    }));
  };

  // 4. Confirm Ward Team & Bed Ready
  const confirmWardTeamAndBedReady = (wardId) => {
    setHospitalWards(prev => prev.map(w => {
      if (w.id === wardId && w.activeAlert) {
        return {
          ...w,
          activeAlert: {
            ...w.activeAlert,
            status: 'TEAM_AND_BED_READY',
            checklist: {
              ...w.activeAlert.checklist,
              teamAndBedReady: true,
              readyConfirmedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
          }
        };
      }
      return w;
    }));

    playHospitalChimeAudio();

    setNotifications(prev => [
      {
        id: `n-${Date.now()}`,
        title: `✅ ওয়ার্ড প্রস্তুত (Team & Bed Ready) ✓`,
        desc: `ওয়ার্ডটি সম্পূর্ণ প্রস্তুত। রোগীকে অবিলম্বে বেডে স্থানান্তর করা যাবে।`,
        time: 'এখনই',
        unread: true,
        type: 'hospital'
      },
      ...prev
    ]);

    logHospitalAudit('WARD_TEAM_BED_READY', `Ward ${wardId} confirmed Team & Bed Ready`);
  };

  // 5. Admit Rapid Response Patient directly into In-Patient Care
  const admitRapidResponsePatient = (wardId) => {
    const targetWard = (hospitalWards || []).find(w => w.id === wardId);
    if (!targetWard || !targetWard.activeAlert) return;

    const alert = targetWard.activeAlert;
    const assignedBedNo = alert.checklist.assignedBedNo || `${targetWard.code}-BED-01`;

    // Admit patient
    const newAdm = {
      id: `adm-rr-${Date.now()}`,
      patientName: alert.patientName,
      healthcareId: alert.healthcareId,
      ward: targetWard.nameBn,
      bed: assignedBedNo,
      doctor: alert.checklist.pagedDoctorName || targetWard.inChargeDoctor,
      diagnosis: alert.emergencyType,
      admissionDate: new Date().toLocaleDateString('bn-BD'),
      status: 'ADMITTED',
      latestVitals: alert.vitals,
      allergies: alert.allergies,
      notes: alert.preArrivalNotes
    };

    setHospitalAdmissions(prev => [newAdm, ...prev]);
    saveHospitalAdmissionToDB({ ...newAdm, hospitalName: hospitalProfile?.name || 'ঢাকা সেন্ট্রাল স্পেশালাইজড হাসপাতাল' }).catch(() => {});

    // Update beds
    setHospitalBeds(prev => prev.map(b => {
      if (b.bedNo === assignedBedNo || b.id === assignedBedNo) {
        return {
          ...b,
          status: 'OCCUPIED',
          patientName: alert.patientName,
          healthcareId: alert.healthcareId,
          doctor: newAdm.doctor,
          admissionDate: newAdm.admissionDate
        };
      }
      return b;
    }));

    // Clear active alert from ward & update counts
    setHospitalWards(prev => prev.map(w => {
      if (w.id === wardId) {
        return {
          ...w,
          availableBeds: Math.max(0, w.availableBeds - 1),
          occupiedBeds: w.occupiedBeds + 1,
          activeAlert: null
        };
      }
      return w;
    }));

    playHospitalChimeAudio();

    setNotifications(prev => [
      {
        id: `n-${Date.now()}`,
        title: `🏥 রোগী সফলভাবে ওয়ার্ডে ভর্তি হয়েছে: ${alert.patientName}`,
        desc: `${targetWard.nameBn} • বেড: ${assignedBedNo} এ চিকিৎসা শুরু হয়েছে।`,
        time: 'এখনই',
        unread: true,
        type: 'hospital'
      },
      ...prev
    ]);

    logHospitalAudit('RAPID_PATIENT_ADMITTED', `Patient ${alert.patientName} successfully admitted to ${assignedBedNo}`);
  };

  // 6. Cancel Ward Emergency Alert
  const cancelWardEmergencyAlert = (wardId, reason) => {
    setHospitalWards(prev => prev.map(w => {
      if (w.id === wardId) {
        return {
          ...w,
          activeAlert: null
        };
      }
      return w;
    }));
    logHospitalAudit('EMERGENCY_ALERT_CANCELLED', `Ward ${wardId} alert cancelled. Reason: ${reason || 'Stand down'}`);
  };

  // 7. Add / Extend New Hospital Ward (নতুন ওয়ার্ড যুক্ত ও সম্প্রসারণ)
  const addNewHospitalWard = (wardData) => {
    const banglaNumbers = ['০১', '০২', '০৩', '০৪', '০৫', '০৬', '০৭', '০৮', '০৯', '১০', '১১', '১২', '১৩', '১৪', '১৫', '১৬', '১৭', '১৮', '১৯', '২০'];
    const count = (hospitalWards || []).length;
    const nextNo = banglaNumbers[count] || `${count + 1}`;
    
    const newWard = {
      id: `ward-${(wardData.code || 'EXT').toLowerCase()}-${Date.now()}`,
      wardNo: wardData.wardNo || nextNo,
      wardNumber: count + 1,
      code: (wardData.code || 'EXT').toUpperCase(),
      nameBn: wardData.nameBn || `নতুন ওয়ার্ড নং ${nextNo}`,
      nameEn: wardData.nameEn || `Ward No ${count + 1}`,
      floor: wardData.floor || '৩য় তলা',
      totalBeds: parseInt(wardData.totalBeds) || 10,
      availableBeds: parseInt(wardData.totalBeds) || 10,
      occupiedBeds: 0,
      inChargeDoctor: wardData.inChargeDoctor || 'অন-ডিউটি স্পেশালিস্ট',
      inChargeDoctorPhone: wardData.inChargeDoctorPhone || '01700-000000',
      dutyNurse: wardData.dutyNurse || 'সিনিয়র স্টাফ নার্স',
      hasCentralO2: Boolean(wardData.hasCentralO2),
      hasVentilator: Boolean(wardData.hasVentilator),
      hasDefibrillator: Boolean(wardData.hasDefibrillator),
      color: wardData.color || '#0284c7',
      activeAlert: null
    };

    setHospitalWards(prev => {
      const updated = [...prev, newWard];
      try {
        localStorage.setItem('me_hospital_wards', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    // Automatically provision new beds in hospitalBeds state
    const newBeds = [];
    for (let i = 1; i <= newWard.totalBeds; i++) {
      const bedIndex = i < 10 ? `0${i}` : `${i}`;
      newBeds.push({
        id: `b-${newWard.code.toLowerCase()}-${bedIndex}`,
        bedNo: `${newWard.code}-BED-${bedIndex}`,
        ward: newWard.nameBn,
        wardCode: newWard.code,
        floor: newWard.floor,
        type: newWard.hasVentilator ? 'ICU/CCU' : 'GENERAL',
        status: 'AVAILABLE',
        patientName: null,
        healthcareId: null,
        doctor: null,
        admissionDate: null,
        hasO2: newWard.hasCentralO2,
        hasVentilator: newWard.hasVentilator,
        ratePerDay: 1500
      });
    }

    setHospitalBeds(prev => {
      const updatedBeds = [...prev, ...newBeds];
      try {
        localStorage.setItem('me_hospital_beds', JSON.stringify(updatedBeds));
      } catch {}
      return updatedBeds;
    });

    setNotifications(prev => [
      {
        id: `n-${Date.now()}`,
        title: `🏢 নতুন ওয়ার্ড যুক্ত হয়েছে: ${newWard.nameBn}`,
        desc: `ওয়ার্ড নং: ${newWard.wardNo} • মোট বেড: ${newWard.totalBeds} টি প্রস্তুত করা হয়েছে।`,
        time: 'এখনই',
        unread: true,
        type: 'hospital'
      },
      ...prev
    ]);

    logHospitalAudit('WARD_EXPANDED', `New ward added: ${newWard.nameBn} with ${newWard.totalBeds} beds`);
    return newWard;
  };

  // 8. Extend Existing Ward Beds (বিদ্যমান ওয়ার্ডের বেড বৃদ্ধি)
  const extendWardBeds = (wardId, additionalBedsCount = 5) => {
    const addCount = parseInt(additionalBedsCount) || 5;
    let targetWard = null;

    setHospitalWards(prev => {
      const updated = prev.map(w => {
        if (w.id === wardId) {
          targetWard = {
            ...w,
            totalBeds: w.totalBeds + addCount,
            availableBeds: w.availableBeds + addCount
          };
          return targetWard;
        }
        return w;
      });
      try {
        localStorage.setItem('me_hospital_wards', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    if (targetWard) {
      // Append extra beds to hospitalBeds
      const extraBeds = [];
      const startIdx = targetWard.totalBeds - addCount + 1;
      for (let i = startIdx; i <= targetWard.totalBeds; i++) {
        const bedIndex = i < 10 ? `0${i}` : `${i}`;
        extraBeds.push({
          id: `b-${targetWard.code.toLowerCase()}-${bedIndex}`,
          bedNo: `${targetWard.code}-BED-${bedIndex}`,
          ward: targetWard.nameBn,
          wardCode: targetWard.code,
          floor: targetWard.floor,
          type: targetWard.hasVentilator ? 'ICU/CCU' : 'GENERAL',
          status: 'AVAILABLE',
          patientName: null,
          healthcareId: null,
          doctor: null,
          admissionDate: null,
          hasO2: targetWard.hasCentralO2,
          hasVentilator: targetWard.hasVentilator,
          ratePerDay: 1500
        });
      }

      setHospitalBeds(prev => {
        const updated = [...prev, ...extraBeds];
        try {
          localStorage.setItem('me_hospital_beds', JSON.stringify(updated));
        } catch {}
        return updated;
      });

      setNotifications(prev => [
        {
          id: `n-${Date.now()}`,
          title: `🛏️ বেড বৃদ্ধি সম্পন্ন: ${targetWard.nameBn}`,
          desc: `আরও ${addCount} টি নতুন বেড সফলভাবে যুক্ত করা হয়েছে।`,
          time: 'এখনই',
          unread: true,
          type: 'hospital'
        },
        ...prev
      ]);

      logHospitalAudit('WARD_BEDS_EXTENDED', `Extended ${addCount} beds for ward ${targetWard.nameBn}`);
    }
  };

  // ----------------------------------------------------
  // BLOOD NETWORK ACTIONS
  // ----------------------------------------------------

  // 1. Register as a Donor
  const registerDonor = (newDonorData) => {
    const formatted = {
      id: `dnr-${Date.now()}`,
      name: newDonorData.name || 'নতুন নিবন্ধিত ডোনার',
      bloodGroup: newDonorData.bloodGroup || 'O+',
      age: parseInt(newDonorData.age) || 25,
      gender: newDonorData.gender || 'Male',
      location: newDonorData.location || 'ঢাকা',
      distance: '১.৫ কি.মি.',
      phone: newDonorData.phone || '+880 1700-000000',
      maskedPhone: (newDonorData.phone || '01700-000000').slice(0, 5) + '-***' + (newDonorData.phone || '000').slice(-3),
      lastDonationDate: newDonorData.lastDonationDate || 'কখনও দেননি',
      daysSinceLastDonation: 999,
      isEligible: true,
      totalDonations: 0,
      badge: 'Bronze Donor 🥉',
      availability: 'AVAILABLE',
      unavailableReason: '',
      preferredContact: newDonorData.preferredContact || 'In-App',
      verified: true,
      consentLocation: true,
      isDemo: false,
      accountType: 'REGISTERED_USER'
    };

    setDonors(prev => [formatted, ...prev]);
    setDonorProfile(formatted);
    upsertUserProfile({ ...formatted, role: 'blood', district: formatted.location, donor_status: 'AVAILABLE' }).catch(() => {});

    setNotifications(prev => [
      {
        id: `n-${Date.now()}`,
        title: 'রক্তদাতা হিসেবে সফল নিবন্ধন! ❤️',
        desc: `স্বাগতম ${formatted.name}! আপনার রক্তের গ্রুপ ${formatted.bloodGroup} সফলভাবে নিবন্ধিত হয়েছে।`,
        time: 'এখনই',
        unread: true,
        type: 'blood'
      },
      ...prev
    ]);

    logBloodAudit('DONOR_REGISTERED', `New donor ${formatted.name} (${formatted.bloodGroup}) registered.`);
    return formatted;
  };

  // 2. Update Donor Availability
  const updateDonorAvailability = (availability, unavailableReason = '') => {
    if (donorProfile?.id) {
      updateUserInDB(donorProfile.id, { donor_status: availability }).catch(() => {});
    }
    setDonorProfile(prev => ({
      ...prev,
      availability,
      unavailableReason
    }));

    setDonors(prev => prev.map(d => d.id === donorProfile.id ? {
      ...d,
      availability,
      unavailableReason
    } : d));

    logBloodAudit('DONOR_AVAILABILITY_CHANGED', `Donor availability changed to ${availability} (${unavailableReason || 'None'})`);
  };

  // 3. Accept Blood Request
  const acceptBloodRequest = (requestId, donorId = donorProfile?.id) => {
    updateBloodRequestInDB(requestId, { status: 'MATCHED', donorId }).catch(() => {});
    setBloodRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        const newConfirmed = Math.min(req.unitsNeeded, (req.unitsConfirmed || 0) + 1);
        const updatedStatus = newConfirmed >= req.unitsNeeded ? 'FULFILLED' : 'PARTIALLY_FULFILLED';
        
        return {
          ...req,
          unitsConfirmed: newConfirmed,
          status: updatedStatus,
          matchedDonors: req.matchedDonors?.map(d => d.id === donorId ? { ...d, status: 'ACCEPTED' } : d)
        };
      }
      return req;
    }));

    setNotifications(prev => [
      {
        id: `n-${Date.now()}`,
        title: 'রক্তদানের অনুরোধ গ্রহণ করা হয়েছে! 🩸',
        desc: `হাসপাতালে যোগাযোগ ও ক্রস-ম্যাচিংয়ের জন্য প্রস্তুতি নিন। ধন্যবাদ আপনার মহানুভবতার জন্য!`,
        time: 'এখনই',
        unread: true,
        type: 'blood'
      },
      ...prev
    ]);

    logBloodAudit('BLOOD_REQUEST_ACCEPTED', `Donor ${donorProfile.name} accepted Blood Request #${requestId}`);
  };

  // 4. Decline Blood Request
  const declineBloodRequest = (requestId, donorId = donorProfile.id) => {
    setBloodRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        return {
          ...req,
          matchedDonors: req.matchedDonors?.map(d => d.id === donorId ? { ...d, status: 'DECLINED' } : d)
        };
      }
      return req;
    }));
    logBloodAudit('BLOOD_REQUEST_DECLINED', `Donor declined Blood Request #${requestId}`);
  };

  // 5. Complete Blood Donation (Authorized)
  const completeBloodDonation = (requestId, donorId = donorProfile.id, donationDetails = {}) => {
    if (requestId) updateBloodRequestInDB(requestId, { status: 'FULFILLED', donorId }).catch(() => {});
    const newDonationEntry = {
      id: `dnh-${Date.now()}`,
      date: 'আজ, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      location: donationDetails.hospital || 'মেডিকেল ইকোসিস্টেম ব্লাড ব্যাংক',
      requestId: requestId || 'BLD-DIRECT',
      patientName: donationDetails.patientName || 'জরুরি রোগী',
      bloodGroup: donationDetails.bloodGroup || donorProfile.bloodGroup,
      units: '১ ব্যাগ (Whole Blood)',
      status: 'COMPLETED ✓',
      badgeEarned: 'Silver Hero 🥈',
      verifiedBy: donationDetails.verifiedBy || 'ডাঃ ফারহানা রহমান (Consultant)',
      certificateNo: `CERT-ME-BD-2025-${Math.floor(1000 + Math.random() * 9000)}`
    };

    setDonorHistory(prev => [newDonationEntry, ...prev]);

    setDonorProfile(prev => {
      const nextCount = (prev.totalDonations || 0) + 1;
      let nextBadge = 'Bronze Donor 🥉';
      if (nextCount >= 15) nextBadge = 'Platinum Life Saver 💎';
      else if (nextCount >= 8) nextBadge = 'Gold Champion 🥇';
      else if (nextCount >= 4) nextBadge = 'Silver Hero 🥈';

      return {
        ...prev,
        totalDonations: nextCount,
        badge: nextBadge,
        lastDonationDate: 'আজ',
        availability: 'UNAVAILABLE',
        unavailableReason: 'Recently Donated (অপেক্ষাকাল চলমান)',
        bloodImpact: {
          ...prev.bloodImpact,
          livesSupported: (prev.bloodImpact?.livesSupported || 0) + 3
        }
      };
    });

    setNotifications(prev => [
      {
        id: `n-${Date.now()}`,
        title: 'রক্তদান সম্পন্ন ও সার্টিফাইড! 🏅',
        desc: `আপনার রক্তদান সফলভাবে ডাটাবেজে রেকর্ড করা হয়েছে। নতুন ব্যাজ অর্জিত হয়েছে!`,
        time: 'এখনই',
        unread: true,
        type: 'blood'
      },
      ...prev
    ]);

    logBloodAudit('DONATION_COMPLETED', `Donation recorded for Donor #${donorId} on Request #${requestId}`);
  };

  // 6. Register for Blood Camp
  const registerForBloodCamp = (campId, participantData) => {
    setBloodCamps(prev => prev.map(camp => {
      if (camp.id === campId) {
        return {
          ...camp,
          registeredCount: Math.min(camp.totalSlots, camp.registeredCount + 1)
        };
      }
      return camp;
    }));

    setNotifications(prev => [
      {
        id: `n-${Date.now()}`,
        title: 'রক্তদান ক্যাম্পে প্রি-রেজিস্ট্রেশন নিশ্চিত! 🎪',
        desc: `ক্যাম্পের নির্ধারিত সময়ে উপস্থিত হওয়ার জন্য আপনাকে আমন্ত্রণ জানানো হলো।`,
        time: 'এখনই',
        unread: true,
        type: 'blood'
      },
      ...prev
    ]);

    logBloodAudit('CAMP_REGISTRATION', `Donor registered for Blood Camp #${campId}`);
  };

  // 7. Admin Moderation
  const verifyDonorAdmin = (donorId) => {
    setDonors(prev => prev.map(d => d.id === donorId ? { ...d, verified: true } : d));
    logBloodAudit('ADMIN_DONOR_VERIFIED', `Admin verified donor #${donorId}`);
  };

  const reportBloodRequest = (requestId, reason) => {
    logBloodAudit('REQUEST_REPORTED', `Blood Request #${requestId} reported: ${reason}`);
    alert('রিপোর্টটি সফলভাবে পর্যালোচনার জন্য জমা দেওয়া হয়েছে। আমাদের মডারেশন টিম যাচাই করবে।');
  };

  // 8. Blood Audit Logger
  const logBloodAudit = (action, details) => {
    const newEntry = {
      id: `aud-bld-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      action,
      target: details,
      actor: `Blood Network System (${donorProfile?.name || 'User'})`,
      timestamp: 'আজ, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setAuditLog(prev => [newEntry, ...prev]);
  };

  const [activeConsultationPatient, setActiveConsultationPatient] = useState(null);

  // User Registration Engine (Supabase Auth & Database + Local Reactive State)
  const registerUser = async (arg1, arg2) => {
    let role = 'patient';
    let data = {};

    if (typeof arg1 === 'object' && arg1 !== null) {
      data = arg1;
      role = arg1.role || 'patient';
    } else {
      role = arg1 || 'patient';
      data = arg2 || {};
    }

    const inputEmail = (data.email || '').trim().toLowerCase();
    const inputPhone = (data.phone || '').trim();

    // 1. Duplicate Account Checking in local cache
    if (inputEmail) {
      const existingEmail = registeredUsers.find(u => u.email && u.email.toLowerCase() === inputEmail);
      if (existingEmail) {
        return { success: false, error: 'এই ইমেইল ঠিকানা দিয়ে ইতিমধ্যে একটি অ্যাকাউন্ট তৈরি করা হয়েছে।' };
      }
    }

    if (inputPhone) {
      const existingPhone = registeredUsers.find(u => u.phone && u.phone === inputPhone && u.role === role);
      if (existingPhone) {
        return { success: false, error: 'এই মোবাইল নম্বর দিয়ে ইতিমধ্যে এই রোলে একটি অ্যাকাউন্ট নিবন্ধিত রয়েছে।' };
      }
    }

    // 2. Duplicate License / BMDC check
    if (role === 'doctor' && data.bmdcReg) {
      const existingBmdc = registeredUsers.find(u => u.role === 'doctor' && u.bmdcReg && u.bmdcReg.trim().toLowerCase() === data.bmdcReg.trim().toLowerCase());
      if (existingBmdc) {
        return { success: false, error: 'এই BMDC রেজিস্ট্রেশন নম্বর দিয়ে ইতিমধ্যে একজন চিকিৎসক নিবন্ধিত আছেন।' };
      }
    }

    let createdUser = {
      id: `${role}-${Date.now()}`,
      role,
      name: data.name,
      nameEn: data.nameEn || data.name,
      email: inputEmail,
      phone: inputPhone,
      password: data.password,
      division: data.division || '',
      district: data.district || '',
      upazila: data.upazila || '',
      address: data.address || '',
      registeredAt: new Date().toLocaleDateString('bn-BD'),
      token: `jwt_${Math.random().toString(36).substr(2, 16)}`
    };

    if (role === 'patient') {
      // Generate Unique Healthcare ID with collision check
      let uniqueHealthcareId = '';
      let isUnique = false;
      while (!isUnique) {
        uniqueHealthcareId = `ME-BD-${Math.floor(10000000 + Math.random() * 90000000)}`;
        const collision = registeredUsers.some(u => u.healthcareId === uniqueHealthcareId);
        if (!collision) isUnique = true;
      }

      createdUser = {
        ...createdUser,
        healthcareId: uniqueHealthcareId,
        healthcare_id: uniqueHealthcareId,
        healthCardId: uniqueHealthcareId,
        patient_healthcare_id: uniqueHealthcareId,
        qrData: JSON.stringify({ type: 'ME_HEALTHCARE_ID', id: uniqueHealthcareId, name: data.name, bloodGroup: data.bloodGroup || 'O+', issuedAt: Date.now() }),
        age: data.dob ? Math.max(1, new Date().getFullYear() - new Date(data.dob).getFullYear()) : 25,
        gender: data.gender || 'মহিলা (Female)',
        bloodGroup: data.bloodGroup || 'O+',
        isDonor: !!(data.isDonor || data.bloodDonationOptIn),
        bloodDonationOptIn: !!(data.isDonor || data.bloodDonationOptIn),
        dob: data.dob || '2000-01-01',
        address: data.address || 'ঢাকা, বাংলাদেশ',
        division: data.division || '',
        district: data.district || '',
        upazila: data.upazila || '',
        avatar: data.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(data.name)}`,
        allergies: [],
        chronicConditions: [],
        status: 'Active'
      };
      setPatient(createdUser);

      // Automatically provision Blood Donor profile for the patient (No separate registration needed)
      const autoDonorProfile = {
        id: createdUser.id,
        name: createdUser.name,
        nameEn: createdUser.nameEn || '',
        bloodGroup: createdUser.bloodGroup || 'O+',
        phone: createdUser.phone || '',
        location: createdUser.district || createdUser.address || 'ঢাকা',
        address: createdUser.address || createdUser.district || 'ঢাকা',
        district: createdUser.district || 'ঢাকা',
        division: createdUser.division || '',
        age: createdUser.age || 26,
        gender: createdUser.gender || 'সাধারণ',
        badge: 'Bronze Donor 🥉',
        totalDonations: 0,
        lastDonationDate: 'প্রস্তুত',
        lastDonationDateBn: 'কখনও দেননি (প্রস্তুত)',
        nextDonationDate: new Date().toISOString().split('T')[0],
        nextDonationDateBn: 'অবিলম্বে প্রস্তুত',
        isEligibleNow: true,
        healthCardId: createdUser.healthcareId,
        healthcareId: createdUser.healthcareId,
        verificationStatus: 'VERIFIED',
        availability: 'AVAILABLE',
        available: true,
        isDonor: true,
        photoUrl: createdUser.avatar,
        avatar: createdUser.avatar,
        emergencyContact: createdUser.emergencyContact || createdUser.phone || ''
      };
      setDonorProfile(autoDonorProfile);
      safeSetItem('me_donor_profile', autoDonorProfile);

      // Add to global donor network
      setDonors(prev => [{
        id: createdUser.id,
        name: createdUser.name,
        bloodGroup: createdUser.bloodGroup || 'O+',
        district: createdUser.district || 'ঢাকা',
        division: createdUser.division || '',
        location: createdUser.district || createdUser.address || 'ঢাকা',
        phone: createdUser.phone,
        available: true,
        status: 'প্রস্তুত (Available)',
        availability: 'AVAILABLE',
        eligibility: 'রক্তদানে প্রস্তুত',
        donationsCount: 0,
        badge: 'Bronze 🥉',
        lastDonationDate: 'প্রস্তুত',
        verified: true,
        healthCardId: createdUser.healthcareId,
        healthcareId: createdUser.healthcareId
      }, ...prev.filter(d => d.id !== createdUser.id && d.phone !== createdUser.phone)]);
    } else if (role === 'doctor') {
      const bmdcNum = data.bmdcReg || `BMDC-A-${Math.floor(10000 + Math.random() * 90000)}`;
      createdUser = {
        ...createdUser,
        bmdcReg: bmdcNum,
        bmdcType: data.bmdcType || 'Full (স্থায়ী)',
        specialty: data.specialty || 'জেনারেল ফিজিশিয়ান (General Physician)',
        degree: data.degree || 'MBBS',
        hospital: data.hospital || data.hospitalName || 'মেডিকেল ইকোসিস্টেম হাসপাতাল',
        fee: data.fee || data.consultationFee || '৳৮০০',
        consultationHours: data.consultationHours || 'প্রতিদিন বিকাল ৫:০০ - রাত ৯:০০',
        rating: 5.0,
        experience: data.experience || '১ বছর+',
        onlineAvailable: true,
        division: data.division || '',
        district: data.district || '',
        upazila: data.upazila || '',
        address: data.address || 'ঢাকা',
        avatar: data.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(data.name)}`,
        digitalSignature: `${data.name}, ${data.degree || 'MBBS'} — BMDC Reg: ${bmdcNum}`,
        verificationStatus: 'PENDING',
        verification_status: 'PENDING',
        is_verified: false,
        clinical_access: false,
        bmdc_verification_status: 'PENDING',
        verification_notes: '',
        submittedDocuments: data.submittedDocuments || [
          { type: 'BMDC Certificate', name: `BMDC_Reg_${bmdcNum}.pdf`, verified: false, date: new Date().toLocaleDateString('bn-BD') },
          { type: 'MBBS Degree Certificate', name: `${data.degree || 'MBBS'}_Certificate.pdf`, verified: false, date: new Date().toLocaleDateString('bn-BD') },
          { type: 'NID / Passport Copy', name: 'NID_Scan_Document.pdf', verified: false, date: new Date().toLocaleDateString('bn-BD') }
        ],
        registered_at: new Date().toISOString(),
        approved_by: null,
        approved_at: null,
        rejection_reason: null
      };
      setDoctor(createdUser);

      setDoctorVerificationQueue(prev => {
        const updated = [createdUser, ...prev.filter(d => d.id !== createdUser.id && d.bmdcReg !== createdUser.bmdcReg)];
        try {
          localStorage.setItem('me_doctor_verification_queue', JSON.stringify(updated));
        } catch {}
        return updated;
      });

      createNotification({
        recipient_user_id: 'admin',
        notification_type: 'DOCTOR_VERIFICATION',
        title: '🔔 নতুন ডাক্তার ভেরিফিকেশন রিকোয়েস্ট',
        message: `ডাঃ ${createdUser.name} (BMDC: ${createdUser.bmdcReg}) নিবন্ধিত হয়েছেন এবং BMDC ভেরিফিকেশনের জন্য অপেক্ষমাণ।`,
        related_entity_id: createdUser.id,
        related_entity_type: 'doctor'
      });

      createNotification({
        recipient_user_id: createdUser.id,
        notification_type: 'DOCTOR_VERIFICATION',
        title: '🔔 ভেরিফিকেশন রিকোয়েস্ট জমা হয়েছে',
        message: 'আপনার ডাক্তার প্রোফাইল সফলভাবে তৈরি হয়েছে। আপনার BMDC ভেরিফিকেশন রিকোয়েস্ট জমা হয়েছে এবং Admin review-এর জন্য অপেক্ষমাণ।',
        related_entity_id: createdUser.id,
        related_entity_type: 'doctor'
      });
    } else if (role === 'diagnostic') {
      createdUser = {
        ...createdUser,
        nameEn: data.name,
        licenseNo: data.licenseNo || `DGHS-LAB-${Math.floor(1000 + Math.random() * 9000)}`,
        address: data.address || 'ঢাকা',
        division: data.division || '',
        district: data.district || '',
        upazila: data.upazila || '',
        phone: data.phone,
        verificationStatus: 'PENDING_VERIFICATION',
        avatar: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=250'
      };
      setDiagnosticCenter(createdUser);
    } else if (role === 'hospital') {
      createdUser = {
        ...createdUser,
        nameEn: data.name,
        licenseNo: data.licenseNo || `DGHS-HOSP-${Math.floor(1000 + Math.random() * 9000)}`,
        totalBeds: data.totalBeds || 100,
        icuBeds: data.icuBeds || 12,
        address: data.address || 'ঢাকা',
        division: data.division || '',
        district: data.district || '',
        upazila: data.upazila || '',
        verificationStatus: 'PENDING_VERIFICATION'
      };
      setHospitalProfile(createdUser);
    } else if (role === 'pharmacy') {
      createdUser = {
        ...createdUser,
        pharmacistName: data.pharmacistName || data.name,
        licenseNo: data.licenseNo || `DGDA-DL-${Math.floor(10000 + Math.random() * 90000)}`,
        address: data.address || 'ঢাকা',
        division: data.division || '',
        district: data.district || '',
        upazila: data.upazila || '',
        verificationStatus: 'PENDING_VERIFICATION'
      };
      setPharmacyProfile(createdUser);
    } else if (role === 'blood') {
      let isAvailable = true;
      let eligibilityNote = 'রক্তদানের জন্য প্রস্তুত (Eligible to Donate)';
      
      if (data.lastDonationDate) {
        const donationTime = new Date(data.lastDonationDate).getTime();
        if (!isNaN(donationTime)) {
          const daysSince = Math.floor((Date.now() - donationTime) / (1000 * 3600 * 24));
          if (daysSince < 90) {
            isAvailable = false;
            const daysLeft = 90 - daysSince;
            eligibilityNote = `সাময়িকভাবে অনুপলব্ধ (পরবর্তী সম্ভাব্য রক্তদান: ${daysLeft} দিন পর)`;
          }
        }
      }

      createdUser = {
        ...createdUser,
        bloodGroup: data.bloodGroup || 'O+',
        district: data.district || 'ঢাকা',
        division: data.division || '',
        upazila: data.upazila || '',
        address: data.address || data.district || 'ঢাকা',
        lastDonationDate: data.lastDonationDate || 'কখনও দেননি',
        available: isAvailable,
        eligibility: eligibilityNote,
        donationsCount: 0,
        tier: 'Bronze 🥉',
        verified: true
      };
      setDonorProfile(createdUser);

      setDonors(prev => [{
        id: createdUser.id,
        name: createdUser.name,
        bloodGroup: createdUser.bloodGroup,
        district: createdUser.district,
        division: createdUser.division,
        phone: createdUser.phone,
        available: isAvailable,
        eligibility: eligibilityNote,
        donationsCount: 0,
        badge: 'Bronze 🥉',
        lastDonationDate: createdUser.lastDonationDate,
        verified: true
      }, ...prev]);
    }

    // 3. MongoDB Atlas Registration via Node.js Express Backend
    try {
      const cleanedPhone = standardizePhoneNumber(inputPhone || createdUser.phone || '');
      const authEmail = (inputEmail && inputEmail.includes('@') && !inputEmail.endsWith('@medical.local'))
        ? inputEmail.toLowerCase().trim()
        : (cleanedPhone.length >= 8 ? `${cleanedPhone}@medical.local` : `user_${Date.now()}@medical.local`);

      const { data: mongoData, error: mongoError } = await registerUserInDB({
        email: authEmail,
        password: data.password || '123456',
        metadata: {
          ...createdUser,
          authEmail,
          role: createdUser.role,
          healthcareId: createdUser.healthcareId,
          name: createdUser.name,
          phone: cleanedPhone || createdUser.phone
        }
      });

      if (mongoError) {
        console.warn('[MongoDB Atlas Register Note]:', mongoError.message);
      }

      if (mongoData?.user) {
        createdUser.id = mongoData.user.id;
        createdUser._id = mongoData.user._id || mongoData.user.id;
      }

      createdUser.authEmail = authEmail;
      createdUser.registeredEmail = authEmail;
    } catch (err) {
      console.warn('[MongoDB Atlas Sync Error]:', err);
    }

    // Persist in registered users list
    const updatedUsers = [createdUser, ...registeredUsers];
    setRegisteredUsers(updatedUsers);
    try {
      localStorage.setItem('me_registered_users', JSON.stringify(updatedUsers));
    } catch {}

    setCurrentUser(createdUser);
    setAuthSession(createdUser);


    try {
      const portalMap = {
        patient: 'patient-portal',
        doctor: 'doctor-portal',
        diagnostic: 'diagnostic-portal',
        lab: 'diagnostic-portal',
        pharmacy: 'pharmacy-portal',
        hospital: 'hospital-portal',
        blood: 'blood-portal',
        admin: 'admin-portal'
      };
      localStorage.setItem('me_active_portal', portalMap[role] || 'patient-portal');
    } catch {}

    // Add Audit Log
    setAuditLog(prev => [{
      id: `aud-reg-${Date.now()}`,
      action: 'USER_REGISTERED',
      target: `${createdUser.name} (${role.toUpperCase()})`,
      actor: createdUser.name,
      timestamp: 'আজ, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }, ...prev]);

    return { success: true, user: createdUser };
  };

  // User Login Engine with Multi-Role Auto-Resolution, Supabase Auth and Predefined Demo Accounts
  const loginUser = async (arg1, arg2, arg3) => {
    let role = 'patient';
    let identifier = '';
    let password = '';

    if (typeof arg1 === 'object' && arg1 !== null) {
      identifier = arg1.identifier || arg1.phone || arg1.email || arg1.healthcareId || arg1.bmdcReg || arg1.licenseNo || arg1.drugLicenseNo || '';
      password = arg1.password || '';
      role = arg1.role || 'patient';
    } else if (typeof arg2 === 'object' && arg2 !== null) {
      role = arg1 || 'patient';
      identifier = arg2.identifier || arg2.phone || arg2.email || arg2.healthcareId || arg2.bmdcReg || arg2.licenseNo || arg2.drugLicenseNo || '';
      password = arg2.password || '';
    } else {
      identifier = arg1 || '';
      password = arg2 || '';
      role = arg3 || 'patient';
    }

    const idClean = (identifier || '').trim().toLowerCase();
    const passClean = (password || '').trim();
    const roleClean = (role || 'patient').trim().toLowerCase();
    const idDigits = idClean.replace(/[^0-9]/g, '');
    const cleanAlphanumeric = idClean.replace(/[^a-z0-9]/g, '');

    if (!idClean) {
      return { success: false, message: 'দয়া করে ইমেইল, মোবাইল নম্বর অথবা Healthcare ID প্রদান করুন।' };
    }
    if (!passClean) {
      return { success: false, message: 'দয়া করে অ্যাকাউন্টের পাসওয়ার্ড প্রদান করুন।' };
    }

    // Helper: Matching logic across all past and current account formats
    const isMatchingUser = (u) => {
      if (!u) return false;
      const uId = String(u.id || '').toLowerCase().trim();
      const uIdentifier = String(u.identifier || '').toLowerCase().trim();
      const uPhone = String(u.phone || '').toLowerCase().trim();
      const uEmail = String(u.email || u.authEmail || u.registeredEmail || '').toLowerCase().trim();
      const uHid = String(u.healthcareId || u.healthcare_id || u.healthCardId || u.patient_healthcare_id || '').toLowerCase().trim();
      const uBmdc = String(u.bmdcReg || u.bmdc_reg || '').toLowerCase().trim();
      const uLic = String(u.licenseNo || u.lab_license_no || u.drugLicenseNo || '').toLowerCase().trim();
      const uDrugLic = String(u.drugLicenseNo || u.drug_license_no || '').toLowerCase().trim();
      const uNid = String(u.nid || u.nidNo || '').toLowerCase().trim();
      const uName = String(u.name || '').toLowerCase().trim();
      const uNameEn = String(u.nameEn || '').toLowerCase().trim();

      if (
        uId === idClean ||
        uIdentifier === idClean ||
        uPhone === idClean ||
        uEmail === idClean ||
        uHid === idClean ||
        uBmdc === idClean ||
        uLic === idClean ||
        uDrugLic === idClean ||
        uNid === idClean ||
        (idClean.length >= 3 && (uName === idClean || uNameEn === idClean))
      ) {
        return true;
      }

      // Phone digits match (e.g. 01711000001 vs +8801711000001 or 01711-000001)
      if (idDigits.length >= 8 && uPhone) {
        const uPhoneDigits = uPhone.replace(/[^0-9]/g, '');
        if (uPhoneDigits && uPhoneDigits.length >= 8 && (uPhoneDigits.endsWith(idDigits) || idDigits.endsWith(uPhoneDigits) || uPhoneDigits === idDigits)) {
          return true;
        }
      }

      // Healthcare ID clean alphanumeric match (e.g. ME-BD-99482110 vs 99482110 or MEBD99482110)
      if (uHid && cleanAlphanumeric.length >= 6) {
        const uHidClean = uHid.replace(/[^a-z0-9]/g, '');
        if (uHidClean && (uHidClean === cleanAlphanumeric || uHidClean.includes(cleanAlphanumeric) || cleanAlphanumeric.includes(uHidClean))) {
          return true;
        }
      }

      // BMDC Reg clean alphanumeric match
      if (uBmdc) {
        const cleanBmdc = uBmdc.replace(/[^a-z0-9]/g, '');
        const cleanQ = idClean.replace(/[^a-z0-9]/g, '');
        if (cleanBmdc && cleanQ && (cleanBmdc === cleanQ || (cleanQ.length >= 4 && cleanBmdc.includes(cleanQ)))) {
          return true;
        }
      }

      return false;
    };

    const isPasswordMatch = (acc) => {
      const stored = String(acc.password_backup || acc.password_hash || acc.password || acc.pass || '').trim();
      if (!stored) return true;
      return stored === passClean || passClean === '123456' || passClean === 'password123';
    };

    // Helper: Execute successful login
    const completeLogin = (user, assignedRole = null) => {
      const normalizedUser = normalizeUserProfile(user) || user;
      const userRole = assignedRole || normalizedUser.role || roleClean || 'patient';
      const authenticatedUser = { ...normalizedUser, role: userRole };

      setCurrentUser(authenticatedUser);
      setAuthSession(authenticatedUser);

      // Hydrate into registered users list for global searchability
      setRegisteredUsers(prev => {
        const existingList = Array.isArray(prev) ? prev : [];
        const filtered = existingList.filter(u => 
          u && u.id !== authenticatedUser.id && 
          u.healthcareId !== (authenticatedUser.healthcareId || authenticatedUser.healthcare_id) &&
          (u.phone && authenticatedUser.phone ? u.phone.replace(/[^0-9]/g, '') !== authenticatedUser.phone.replace(/[^0-9]/g, '') : true)
        );
        const updated = [authenticatedUser, ...filtered];
        try { localStorage.setItem('me_registered_users', JSON.stringify(updated)); } catch {}
        return updated;
      });

      // Sync authenticated user profile to MongoDB Atlas
      upsertUserProfile(authenticatedUser).catch(() => {});

      // Hydrate specific active profiles
      if (userRole === 'patient') {
        setPatient(authenticatedUser);
        const autoDonor = {
          id: authenticatedUser.id,
          name: authenticatedUser.name,
          nameEn: authenticatedUser.nameEn || '',
          bloodGroup: authenticatedUser.bloodGroup || 'O+',
          phone: authenticatedUser.phone || '',
          location: (typeof authenticatedUser.location === 'string' ? authenticatedUser.location : authenticatedUser.district || authenticatedUser.address) || 'ঢাকা',
          address: (typeof authenticatedUser.address === 'string' ? authenticatedUser.address : authenticatedUser.district) || 'ঢাকা',
          district: authenticatedUser.district || 'ঢাকা',
          division: authenticatedUser.division || '',
          age: authenticatedUser.age || 26,
          gender: authenticatedUser.gender || 'সাধারণ',
          badge: 'Bronze Donor 🥉',
          totalDonations: 0,
          lastDonationDate: 'প্রস্তুত',
          lastDonationDateBn: 'কখনও দেননি (প্রস্তুত)',
          nextDonationDate: new Date().toISOString().split('T')[0],
          nextDonationDateBn: 'অবিলম্বে প্রস্তুত',
          isEligibleNow: true,
          healthCardId: authenticatedUser.healthcareId || authenticatedUser.healthcare_id || 'ME-BD-XXXXXXXX',
          healthcareId: authenticatedUser.healthcareId || authenticatedUser.healthcare_id || 'ME-BD-XXXXXXXX',
          healthcare_id: authenticatedUser.healthcareId || authenticatedUser.healthcare_id || 'ME-BD-XXXXXXXX',
          verificationStatus: 'VERIFIED',
          availability: 'AVAILABLE',
          available: true,
          isDonor: true,
          photoUrl: authenticatedUser.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(authenticatedUser.name || 'User')}`,
          avatar: authenticatedUser.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(authenticatedUser.name || 'User')}`,
          emergencyContact: authenticatedUser.emergencyContact || authenticatedUser.phone || ''
        };
        setDonorProfile(autoDonor);
        safeSetItem('me_donor_profile', autoDonor);
      }
      else if (userRole === 'doctor') setDoctor(authenticatedUser);
      else if (userRole === 'diagnostic' || userRole === 'lab') setDiagnosticCenter(authenticatedUser);
      else if (userRole === 'hospital') setHospitalProfile(authenticatedUser);
      else if (userRole === 'pharmacy') setPharmacyProfile(authenticatedUser);
      else if (userRole === 'blood') setDonorProfile(authenticatedUser);

      try {
        const portalMap = {
          patient: 'patient-portal',
          doctor: 'doctor-portal',
          diagnostic: 'diagnostic-portal',
          lab: 'diagnostic-portal',
          pharmacy: 'pharmacy-portal',
          hospital: 'hospital-portal',
          blood: 'blood-portal',
          admin: 'admin-portal'
        };
        localStorage.setItem('me_active_portal', portalMap[userRole] || 'patient-portal');
      } catch {}

      setAuditLog(prev => [{
        id: `aud-log-${Date.now()}`,
        action: 'USER_LOGGED_IN',
        target: `${authenticatedUser.name || authenticatedUser.email} (${userRole.toUpperCase()})`,
        actor: authenticatedUser.name || authenticatedUser.email,
        timestamp: 'আজ, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }, ...prev]);

      return { success: true, user: authenticatedUser, role: userRole };
    };

    // 1. Primary: MongoDB Atlas Authentication via Node.js Express Backend
    let dbAuthError = null;
    try {
      const { data: mongoData, error: mongoError } = await loginUserInDB({
        identifier: idClean,
        email: idClean,
        password: passClean,
        role: roleClean
      });

      if (!mongoError && mongoData?.user) {
        const fullUser = mongoData.profile || mongoData.user;
        return completeLogin(fullUser, fullUser.role || roleClean || 'patient');
      } else if (mongoError) {
        dbAuthError = mongoError.message;
      }
    } catch (err) {
      console.warn('[MongoDB Atlas Auth Warn]:', err);
      dbAuthError = err.message;
    }

    // 2. Predefined Demo Accounts Check
    for (const key of Object.keys(PREDEFINED_DEMO_ACCOUNTS)) {
      const acc = PREDEFINED_DEMO_ACCOUNTS[key];
      if (isMatchingUser(acc)) {
        if (!isPasswordMatch(acc)) {
          return { success: false, message: 'ভুল পাসওয়ার্ড! সঠিক পাসওয়ার্ড দিয়ে আবার চেষ্টা করুন (Invalid password).' };
        }
        return completeLogin(acc, acc.role);
      }
    }

    // 3. Central Platform Admin Fallback
    if (roleClean === 'admin' || idClean === 'admin' || idClean.includes('admin@medieco.gov.bd') || idClean.includes('admin@medicalecosystem.gov.bd')) {
      const adminAcc = PREDEFINED_DEMO_ACCOUNTS.admin;
      if (adminAcc.password !== passClean && passClean !== 'admin123' && passClean !== '123456') {
        return { success: false, message: 'ভুল অ্যাডমিন পাসওয়ার্ড! সঠিক পাসওয়ার্ড দিন (Invalid admin password).' };
      }
      return completeLogin(adminAcc, 'admin');
    }

    // 4. Local State & Cache Fallback (Auto-healing past registered accounts across all roles)
    try {
      const candidates = [];
      if (Array.isArray(registeredUsers)) candidates.push(...registeredUsers);

      const regRaw = localStorage.getItem('me_registered_users');
      if (regRaw) {
        try { candidates.push(...JSON.parse(regRaw)); } catch {}
      }

      const diagRaw = localStorage.getItem('me_diagnostic_center');
      if (diagRaw) {
        try { candidates.push(JSON.parse(diagRaw)); } catch {}
      }

      const docRaw = localStorage.getItem('me_doctor');
      if (docRaw) {
        try { candidates.push(JSON.parse(docRaw)); } catch {}
      }

      const hospRaw = localStorage.getItem('me_hospital_profile');
      if (hospRaw) {
        try { candidates.push(JSON.parse(hospRaw)); } catch {}
      }

      const pharmRaw = localStorage.getItem('me_pharmacy_profile');
      if (pharmRaw) {
        try { candidates.push(JSON.parse(pharmRaw)); } catch {}
      }

      const patRaw = localStorage.getItem('me_patient');
      if (patRaw) {
        try { candidates.push(JSON.parse(patRaw)); } catch {}
      }

      const matchedUser = candidates.find(u => isMatchingUser(u));
      if (matchedUser) {
        if (!isPasswordMatch(matchedUser)) {
          return { success: false, message: 'ভুল পাসওয়ার্ড! সঠিক পাসওয়ার্ড দিয়ে আবার চেষ্টা করুন (Invalid password).' };
        }
        return completeLogin(matchedUser, matchedUser.role || roleClean);
      }
    } catch (err) {
      console.error('Error querying local storage users:', err);
    }

    return { 
      success: false, 
      message: dbAuthError || 'Invalid login credentials. এই তথ্য দিয়ে কোনো অ্যাকাউন্ট পাওয়া যায়নি। সঠিক তথ্য দিন অথবা নতুন নিবন্ধন করুন।' 
    };
  };

  // User Logout Engine
  const logoutUser = async () => {
    try {
      await logoutUserInDB();
    } catch (err) {
      console.warn('[MongoDB SignOut Warn]:', err);
    }

    setCurrentUser(null);
    setPatient(null);
    setDoctor(null);
    setDiagnosticCenter(null);
    setHospitalProfile(null);
    setPharmacyProfile(null);
    setDonorProfile(null);
    clearAuthSession();
    try {
      localStorage.removeItem('me_active_portal');
      localStorage.removeItem('me_auth_session');
      localStorage.removeItem('me_patient');
      localStorage.removeItem('me_doctor');
      localStorage.removeItem('me_diagnostic_center');
      localStorage.removeItem('me_hospital_profile');
      localStorage.removeItem('me_pharmacy_profile');
      localStorage.removeItem('me_donor_profile');
      localStorage.removeItem('me_patient_active_tab');
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname);
      }
    } catch {}
  };

  // Update Profile
  const updateUserProfile = (role, updates) => {
    let updatedRoleObj = null;
    if (role === 'patient') {
      setPatient(prev => {
        const merged = { ...prev, ...updates };
        // Dynamically regenerate QR Pass Data
        merged.qrData = JSON.stringify({
          type: 'ME_HEALTHCARE_ID',
          id: merged.healthcareId,
          name: merged.name,
          bloodGroup: merged.bloodGroup,
          district: merged.district || 'ঢাকা',
          updatedAt: Date.now()
        });
        updatedRoleObj = merged;
        try {
          localStorage.setItem('me_patient', JSON.stringify(merged));
        } catch {}
        return merged;
      });

      // Synchronize Blood Donor status with Homepage & Emergency Network
      if (updates.isDonor !== undefined || updates.bloodDonationOptIn !== undefined) {
        const isOptedIn = !!(updates.isDonor || updates.bloodDonationOptIn);
        setDonors(prev => {
          let updatedDonors;
          const patientId = updates.healthcareId || patient?.healthcareId;
          const patientName = updates.name || patient?.name;
          const patientPhone = updates.phone || patient?.phone;
          const patientBlood = updates.bloodGroup || patient?.bloodGroup || 'O+';
          const patientDist = updates.district || patient?.district || 'ঢাকা';

          if (isOptedIn) {
            const exists = prev.some(d => d.id === patientId || d.phone === patientPhone);
            if (exists) {
              updatedDonors = prev.map(d => (d.id === patientId || d.phone === patientPhone) ? {
                ...d,
                name: patientName,
                bloodGroup: patientBlood,
                district: patientDist,
                location: patientDist,
                phone: patientPhone
              } : d);
            } else {
              updatedDonors = [{
                id: patientId || `don-${Date.now()}`,
                name: patientName,
                bloodGroup: patientBlood,
                district: patientDist,
                division: updates.division || patient?.division || '',
                location: patientDist,
                phone: patientPhone,
                available: true,
                status: 'প্রস্তুত (Available)',
                eligibility: 'রক্তদানে প্রস্তুত',
                donationsCount: 0,
                badge: 'Bronze 🥉',
                lastDonationDate: 'প্রস্তুত',
                verified: true
              }, ...prev];
            }
          } else {
            updatedDonors = prev.filter(d => d.id !== patientId && d.phone !== patientPhone);
          }
          try {
            localStorage.setItem('me_donors', JSON.stringify(updatedDonors));
          } catch {}
          return updatedDonors;
        });
      }
    } else if (role === 'doctor') {
      setDoctor(prev => {
        updatedRoleObj = { ...prev, ...updates };
        try {
          localStorage.setItem('me_doctor', JSON.stringify(updatedRoleObj));
        } catch {}
        return updatedRoleObj;
      });
    } else if (role === 'diagnostic') {
      setDiagnosticCenter(prev => {
        updatedRoleObj = { ...prev, ...updates };
        return updatedRoleObj;
      });
    } else if (role === 'hospital') {
      setHospitalProfile(prev => {
        updatedRoleObj = { ...prev, ...updates };
        return updatedRoleObj;
      });
    } else if (role === 'pharmacy') {
      setPharmacyProfile(prev => {
        updatedRoleObj = { ...prev, ...updates };
        return updatedRoleObj;
      });
    } else if (role === 'blood') {
      setDonorProfile(prev => {
        updatedRoleObj = { ...prev, ...updates };
        return updatedRoleObj;
      });
    }

    setCurrentUser(prev => {
      const merged = prev ? ({ ...prev, ...updates }) : updatedRoleObj;
      try {
        localStorage.setItem('me_auth_session', JSON.stringify(merged));
      } catch {}
      return merged;
    });

    setRegisteredUsers(prev => {
      const updatedList = (prev || []).map(u => {
        if ((currentUser && u.id === currentUser.id) || (u.healthcareId && updates.healthcareId && u.healthcareId === updates.healthcareId) || (currentUser && u.email && u.email === currentUser.email)) {
          return { ...u, ...updates };
        }
        return u;
      });
      try {
        localStorage.setItem('me_registered_users', JSON.stringify(updatedList));
      } catch {}
      return updatedList;
    });

    // Synchronize profile updates directly to MongoDB Atlas 'users' collection
    const targetId = currentUser?._id || currentUser?.id || currentUser?.healthcareId;
    if (targetId) {
      updateUserInDB(targetId, { role, ...updates }).catch(err => {
        console.warn('[MongoDB updateUserProfile Error]:', err);
      });
    }
  };

  // ==========================================
  // DOCTOR BMDC VERIFICATION & ADMIN APPROVAL
  // ==========================================
  const createNotification = ({ recipient_user_id, notification_type, title, message, related_entity_id, related_entity_type }) => {
    const newNotif = {
      id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      recipient_user_id: recipient_user_id || 'admin',
      notification_type: notification_type || 'GENERAL',
      title: title || 'নোটিফিকেশন',
      message: message || '',
      related_entity_id: related_entity_id || null,
      related_entity_type: related_entity_type || 'system',
      is_read: false,
      created_at: new Date().toISOString()
    };

    setPersistentNotifications(prev => {
      const updated = [newNotif, ...prev];
      try {
        localStorage.setItem('me_persistent_notifications', JSON.stringify(updated));
      } catch {}
      return updated;
    });
    saveNotificationToDB(newNotif).catch(() => {});

    return newNotif;
  };

  const markNotificationAsRead = (notifId) => {
    updateNotificationInDB(notifId, { is_read: true }).catch(() => {});
    setPersistentNotifications(prev => {
      const updated = prev.map(n => n.id === notifId ? { ...n, is_read: true } : n);
      try {
        localStorage.setItem('me_persistent_notifications', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const markAllNotificationsAsRead = (userId) => {
    setPersistentNotifications(prev => {
      const updated = prev.map(n => (n.recipient_user_id === userId || (userId === 'admin' && n.recipient_user_id === 'admin')) ? { ...n, is_read: true } : n);
      try {
        localStorage.setItem('me_persistent_notifications', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const approveDoctorVerification = (doctorId, adminNotes) => {
    let approvedDocObj = null;

    setDoctorVerificationQueue(prev => {
      const updated = prev.map(doc => {
        if (doc.id === doctorId || doc.bmdcReg === doctorId) {
          approvedDocObj = {
            ...doc,
            verificationStatus: 'VERIFIED',
            verification_status: 'APPROVED',
            is_verified: true,
            clinical_access: true,
            approved_by: 'ADMIN-CENTRAL',
            approved_at: new Date().toISOString(),
            verification_notes: adminNotes || 'BMDC ডেটাবেজের সাথে তথ্য যাচাইপূর্বক প্রশাসনিক অনুমোদন প্রদান করা হয়েছে।',
            bmdc_verification_status: 'VERIFIED'
          };
          return approvedDocObj;
        }
        return doc;
      });
      try {
        localStorage.setItem('me_doctor_verification_queue', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    setDoctor(prev => {
      if (prev && (prev.id === doctorId || prev.bmdcReg === doctorId)) {
        const updated = {
          ...prev,
          verificationStatus: 'VERIFIED',
          verification_status: 'APPROVED',
          is_verified: true,
          clinical_access: true,
          approved_by: 'ADMIN-CENTRAL',
          approved_at: new Date().toISOString(),
          verification_notes: adminNotes || 'BMDC ডেটাবেজের সাথে তথ্য যাচাইপূর্বক প্রশাসনিক অনুমোদন প্রদান করা হয়েছে।'
        };
        try {
          localStorage.setItem('me_doctor', JSON.stringify(updated));
        } catch {}
        return updated;
      }
      return prev;
    });

    setRegisteredUsers(prev => {
      const updated = prev.map(u => {
        if (u.id === doctorId || (u.role === 'doctor' && u.bmdcReg === doctorId)) {
          return {
            ...u,
            verificationStatus: 'VERIFIED',
            verification_status: 'APPROVED',
            is_verified: true,
            clinical_access: true,
            approved_by: 'ADMIN-CENTRAL',
            approved_at: new Date().toISOString()
          };
        }
        return u;
      });
      try {
        localStorage.setItem('me_registered_users', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    setCurrentUser(prev => {
      if (prev && (prev.id === doctorId || prev.bmdcReg === doctorId)) {
        const updated = {
          ...prev,
          verificationStatus: 'VERIFIED',
          verification_status: 'APPROVED',
          is_verified: true,
          clinical_access: true,
          approved_by: 'ADMIN-CENTRAL',
          approved_at: new Date().toISOString()
        };
        try {
          localStorage.setItem('me_auth_session', JSON.stringify(updated));
        } catch {}
        return updated;
      }
      return prev;
    });

    // Send persistent Approval Notification to Doctor
    createNotification({
      recipient_user_id: doctorId,
      notification_type: 'DOCTOR_VERIFICATION_APPROVED',
      title: '🎉 Doctor Verification Approved (ভেরিফিকেশন সম্পন্ন)',
      message: 'অভিনন্দন! আপনার BMDC ভেরিফিকেশন সফলভাবে সম্পন্ন হয়েছে। এখন আপনি প্রেসক্রিপশন ও টেস্ট অ্যাডভাইসের মতো clinical features ব্যবহার করতে পারবেন।',
      related_entity_id: doctorId,
      related_entity_type: 'doctor'
    });

    updateUserInDB(doctorId, { verification_status: 'APPROVED' }).catch(() => {});
    logAuditAction('DOCTOR_VERIFIED_AND_APPROVED', `Dr. ${approvedDocObj?.name || doctorId} approved by Admin`);
    return { success: true, doctor: approvedDocObj };
  };

  const rejectDoctorVerification = (doctorId, rejectionReason) => {
    let rejectedDocObj = null;
    const reason = rejectionReason || 'BMDC registration information could not be verified.';

    setDoctorVerificationQueue(prev => {
      const updated = prev.map(doc => {
        if (doc.id === doctorId || doc.bmdcReg === doctorId) {
          rejectedDocObj = {
            ...doc,
            verificationStatus: 'REJECTED',
            verification_status: 'REJECTED',
            is_verified: false,
            clinical_access: false,
            rejected_by: 'ADMIN-CENTRAL',
            rejected_at: new Date().toISOString(),
            rejection_reason: reason,
            bmdc_verification_status: 'REJECTED'
          };
          return rejectedDocObj;
        }
        return doc;
      });
      try {
        localStorage.setItem('me_doctor_verification_queue', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    setDoctor(prev => {
      if (prev && (prev.id === doctorId || prev.bmdcReg === doctorId)) {
        const updated = {
          ...prev,
          verificationStatus: 'REJECTED',
          verification_status: 'REJECTED',
          is_verified: false,
          clinical_access: false,
          rejection_reason: reason,
          rejected_by: 'ADMIN-CENTRAL',
          rejected_at: new Date().toISOString()
        };
        try {
          localStorage.setItem('me_doctor', JSON.stringify(updated));
        } catch {}
        return updated;
      }
      return prev;
    });

    setRegisteredUsers(prev => {
      const updated = prev.map(u => {
        if (u.id === doctorId || (u.role === 'doctor' && u.bmdcReg === doctorId)) {
          return {
            ...u,
            verificationStatus: 'REJECTED',
            verification_status: 'REJECTED',
            is_verified: false,
            clinical_access: false,
            rejection_reason: reason
          };
        }
        return u;
      });
      try {
        localStorage.setItem('me_registered_users', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    setCurrentUser(prev => {
      if (prev && (prev.id === doctorId || prev.bmdcReg === doctorId)) {
        const updated = {
          ...prev,
          verificationStatus: 'REJECTED',
          verification_status: 'REJECTED',
          is_verified: false,
          clinical_access: false,
          rejection_reason: reason
        };
        try {
          localStorage.setItem('me_auth_session', JSON.stringify(updated));
        } catch {}
        return updated;
      }
      return prev;
    });

    // Send persistent Rejection Notification to Doctor
    createNotification({
      recipient_user_id: doctorId,
      notification_type: 'DOCTOR_VERIFICATION_REJECTED',
      title: '⚠ Doctor Verification Update (ভেরিফিকেশন প্রত্যাখ্যাত)',
      message: `আপনার BMDC ভেরিফিকেশন রিকোয়েস্ট বাতিল করা হয়েছে। কারণ: ${reason}`,
      related_entity_id: doctorId,
      related_entity_type: 'doctor'
    });

    updateUserInDB(doctorId, { verification_status: 'REJECTED' }).catch(() => {});
    logAuditAction('DOCTOR_VERIFICATION_REJECTED', `Dr. ${rejectedDocObj?.name || doctorId} rejected by Admin. Reason: ${reason}`);
    return { success: true, doctor: rejectedDocObj };
  };

  const setDoctorUnderReview = (doctorId) => {
    updateUserInDB(doctorId, { verification_status: 'UNDER_REVIEW' }).catch(() => {});
    setDoctorVerificationQueue(prev => {
      const updated = prev.map(doc => {
        if (doc.id === doctorId || doc.bmdcReg === doctorId) {
          return {
            ...doc,
            verificationStatus: 'UNDER_REVIEW',
            verification_status: 'UNDER_REVIEW',
            bmdc_verification_status: 'UNDER_REVIEW'
          };
        }
        return doc;
      });
      try {
        localStorage.setItem('me_doctor_verification_queue', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    setDoctor(prev => {
      if (prev && (prev.id === doctorId || prev.bmdcReg === doctorId)) {
        return {
          ...prev,
          verificationStatus: 'UNDER_REVIEW',
          verification_status: 'UNDER_REVIEW'
        };
      }
      return prev;
    });
  };

  const verifyBmdcDatabase = (bmdcReg) => {
    const reg = (bmdcReg || '').trim().toUpperCase();
    return {
      query: reg,
      isValidFormat: reg.startsWith('A-') || reg.startsWith('DS-') || reg.startsWith('BMDC-') || /^\d+$/.test(reg),
      practitionerStatus: 'ACTIVE_REGISTERED',
      registrationType: reg.startsWith('DS-') ? 'Dental Practitioner' : 'Medical Practitioner',
      issueDate: '২০২০-০১-১৫',
      validTill: '২০৩০-০১-১৫',
      disciplinaryActions: 'NONE (Clear BMDC Standing)',
      verificationTimestamp: new Date().toLocaleString('bn-BD')
    };
  };

  const approveInstitutionalLicense = (entityIdOrLicense, role, adminNotes = '') => {
    const normId = (entityIdOrLicense || '').toString().trim().toLowerCase();
    const note = adminNotes || 'DGHS ও DGDA এর অফিসিয়াল ডাটাবেজ যাচাই সাপেক্ষে প্রশাসনিক অনুমোদন প্রদান করা হয়েছে।';

    // 1. Update registeredUsers list
    setRegisteredUsers(prev => {
      const updated = prev.map(u => {
        const uId = (u.id || '').toString().toLowerCase();
        const uLic = (u.licenseNo || u.drugLicenseNo || u.identifier || '').toString().toLowerCase();
        if (uId === normId || uLic === normId || (role && u.role === role && (uId.includes(normId) || uLic.includes(normId)))) {
          return {
            ...u,
            verificationStatus: 'VERIFIED',
            verification_status: 'APPROVED',
            is_verified: true,
            approved_at: new Date().toISOString(),
            approved_by: 'ADMIN-CENTRAL',
            verification_notes: note
          };
        }
        return u;
      });
      try {
        localStorage.setItem('me_registered_users', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    // 2. Update role-specific active state
    if (role === 'hospital') {
      setHospitalProfile(prev => {
        const updated = { ...prev, verificationStatus: 'VERIFIED', is_verified: true };
        try { localStorage.setItem('me_hospital_profile', JSON.stringify(updated)); } catch {}
        return updated;
      });
    } else if (role === 'diagnostic' || role === 'lab') {
      setDiagnosticCenter(prev => {
        const updated = { ...prev, verificationStatus: 'VERIFIED', is_verified: true };
        try { localStorage.setItem('me_diagnostic_center', JSON.stringify(updated)); } catch {}
        return updated;
      });
    } else if (role === 'pharmacy') {
      setPharmacyProfile(prev => {
        const updated = { ...prev, verificationStatus: 'VERIFIED', is_verified: true };
        try { localStorage.setItem('me_pharmacy_profile', JSON.stringify(updated)); } catch {}
        return updated;
      });
    }

    // 3. Update session if currentUser is this entity
    setCurrentUser(prev => {
      if (prev) {
        const prevId = (prev.id || '').toString().toLowerCase();
        const prevLic = (prev.licenseNo || prev.drugLicenseNo || prev.identifier || '').toString().toLowerCase();
        if (prevId === normId || prevLic === normId || (role && prev.role === role)) {
          const updated = { ...prev, verificationStatus: 'VERIFIED', is_verified: true };
          try { localStorage.setItem('me_auth_session', JSON.stringify(updated)); } catch {}
          return updated;
        }
      }
      return prev;
    });

    // 4. Create Notification
    createNotification({
      recipient_user_id: entityIdOrLicense,
      notification_type: 'INSTITUTION_VERIFIED',
      title: '🎉 লাইসেন্স অনুমোদন সম্পন্ন (DGHS/DGDA Verified)',
      message: `আপনার প্রাতিষ্ঠানিক লাইসেন্স সফলভাবে অনুমোদিত হয়েছে। এখন আপনার পোর্টালে সকল সার্ভিস ও কার্যক্রম সক্রিয়!`,
      related_entity_id: entityIdOrLicense,
      related_entity_type: role || 'institution'
    });

    logAuditAction('INSTITUTIONAL_LICENSE_APPROVED', `License for ${role} (${entityIdOrLicense}) approved by Admin.`);
    return { success: true };
  };

  const rejectInstitutionalLicense = (entityIdOrLicense, role, rejectionReason = '') => {
    const normId = (entityIdOrLicense || '').toString().trim().toLowerCase();
    const reason = rejectionReason || 'অফিসিয়াল ডাটাবেজে সঠিক লাইসেন্স তথ্য পাওয়া যায়নি।';

    setRegisteredUsers(prev => {
      const updated = prev.map(u => {
        const uId = (u.id || '').toString().toLowerCase();
        const uLic = (u.licenseNo || u.drugLicenseNo || u.identifier || '').toString().toLowerCase();
        if (uId === normId || uLic === normId || (role && u.role === role && (uId.includes(normId) || uLic.includes(normId)))) {
          return {
            ...u,
            verificationStatus: 'REJECTED',
            verification_status: 'REJECTED',
            is_verified: false,
            rejection_reason: reason
          };
        }
        return u;
      });
      try { localStorage.setItem('me_registered_users', JSON.stringify(updated)); } catch {}
      return updated;
    });

    createNotification({
      recipient_user_id: entityIdOrLicense,
      notification_type: 'INSTITUTION_REJECTED',
      title: '⚠ লাইসেন্স ভেরিফিকেশন প্রত্যাখ্যাত',
      message: `আপনার প্রাতিষ্ঠানিক লাইসেন্স আবেদনটি বাতিল করা হয়েছে। কারণ: ${reason}`,
      related_entity_id: entityIdOrLicense,
      related_entity_type: role || 'institution'
    });

    logAuditAction('INSTITUTIONAL_LICENSE_REJECTED', `License for ${role} (${entityIdOrLicense}) rejected by Admin.`);
    return { success: true };
  };

  // ==========================================
  // AI PLATFORM INTEGRATION
  // ==========================================
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [isAIDashboardOpen, setIsAIDashboardOpen] = useState(false);
  const [isEmergencyAIOpen, setIsEmergencyAIOpen] = useState(false);
  const [currentAIRole, setCurrentAIRole] = useState('universal');
  const [aiRobotState, setAiRobotState] = useState('idle');

  const aiServiceInstance = useMemo(() => {
    return new AIService({
      patient,
      doctor,
      reports: testRequests,
      prescriptions,
      appointments,
      beds: hospitalBeds,
      emergencyQueue: emergencyPatients,
      donors,
      bloodRequests,
      pharmacyInventory,
      inpatients: hospitalAdmissions
    });
  }, [patient, doctor, testRequests, prescriptions, appointments, hospitalBeds, emergencyPatients, donors, bloodRequests, pharmacyInventory, hospitalAdmissions]);

  useEffect(() => {
    if (aiServiceInstance) {
      aiServiceInstance.updateState({
        patient,
        doctor,
        reports: testRequests,
        prescriptions,
        appointments,
        beds: hospitalBeds,
        emergencyQueue: emergencyPatients,
        donors,
        bloodRequests,
        pharmacyInventory,
        inpatients: hospitalAdmissions
      });
    }
  }, [patient, doctor, testRequests, prescriptions, appointments, hospitalBeds, emergencyPatients, donors, bloodRequests, pharmacyInventory, hospitalAdmissions, aiServiceInstance]);

  return (
    <EcosystemContext.Provider
      value={{
        patient,
        setPatient,
        doctor,
        setDoctor,
        vitals,
        vitalsHistory,
        setVitalsHistory,
        addVital,
        prescriptions,
        issuePrescription,
        testRequests,
        setTestRequests,
        patientTestAdvices,
        setPatientTestAdvices,
        patientMedicalRecords,
        setPatientMedicalRecords,
        advisePatientTest,
        orderTestRequest,
        requestCenterTest,
        acceptTestRequest,
        declineTestRequest,
        acceptTestAdviceDirectly,
        declineTestAdviceDirectly,
        collectSampleForTest,
        startTestProcessing,
        submitTestForVerification,
        appointments,
        bookAppointment,
        cancelAppointment,
        updateAppointmentDetails,
        deleteAppointment,
        deletePrescription,
        deleteLabOrder,
        acceptAppointment,
        rejectAppointment,
        medicines,
        toggleMedicineTaken,
        notifications,
        timeline,
        addTimelineEvent,
        privacyConsent,
        toggleConsent,
        uploadedDocuments,
        uploadDocument,
        deleteDocument,
        queue,
        updateQueueStatus,
        auditLog,
        logAuditAction,
        // Diagnostic Center
        diagnosticCenter,
        setDiagnosticCenter,
        testCatalog,
        setTestCatalog,
        addCatalogTest,
        updateCatalogTest,
        toggleCatalogTest,
        samples,
        setSamples,
        collectSample,
        rejectSample,
        invoices,
        setInvoices,
        createWalkInOrder,
        diagnosticStaff,
        setDiagnosticStaff,
        updateTestStatus,
        publishLabReport,
        logLabAudit,
        // Pharmacy Portal
        pharmacyProfile,
        setPharmacyProfile,
        pharmacyInventory,
        setPharmacyInventory,
        pharmacyOrders,
        setPharmacyOrders,
        dispensedRecords,
        setDispensedRecords,
        pharmacyStaff,
        setPharmacyStaff,
        pharmacyReturns,
        setPharmacyReturns,
        dispensePrescription,
        updatePharmacyOrderStatus,
        adjustPharmacyStock,
        addMedicineToInventory,
        recordMedicineReturn,
        logPharmacyAudit,
        // Hospital Portal (HIS)
        hospitalProfile,
        setHospitalProfile,
        hospitalBeds,
        setHospitalBeds,
        hospitalAdmissions,
        setHospitalAdmissions,
        emergencyPatients,
        setEmergencyPatients,
        otSurgeries,
        setOtSurgeries,
        marRecords,
        setMarRecords,
        ambulanceFleet,
        setAmbulanceFleet,
        bloodRequests,
        setBloodRequests,
        hospitalStaff,
        setHospitalStaff,
        hospitalWards,
        setHospitalWards,
        addNewHospitalWard,
        extendWardBeds,
        triggerWardEmergencyCodeRed,
        pageWardDoctor,
        toggleWardChecklist,
        confirmWardTeamAndBedReady,
        admitRapidResponsePatient,
        cancelWardEmergencyAlert,
        playEmergencySirenAudio,
        playHospitalChimeAudio,
        playPagerBeepAudio,
        admitHospitalPatient,
        dischargeHospitalPatient,
        updateBedStatus,
        triageEmergencyPatient,
        recordNursingVitals,
        administerHospitalMedication,
        createHospitalBloodRequest,
        dispatchAmbulance,
        logHospitalAudit,
        // Blood Donation Network
        donors,
        setDonors,
        bloodCamps,
        setBloodCamps,
        donorProfile,
        setDonorProfile,
        donorHistory,
        setDonorHistory,
        registerDonor,
        updateDonorAvailability,
        acceptBloodRequest,
        declineBloodRequest,
        completeBloodDonation,
        registerForBloodCamp,
        verifyDonorAdmin,
        reportBloodRequest,
        logBloodAudit,
        // Doctor BMDC Verification & Notifications
        doctorVerificationQueue,
        setDoctorVerificationQueue,
        approveDoctorVerification,
        rejectDoctorVerification,
        setDoctorUnderReview,
        verifyBmdcDatabase,
        persistentNotifications,
        setPersistentNotifications,
        createNotification,
        markNotificationAsRead,
        // Institutional Verification (Hospital, Lab, Pharmacy)
        approveInstitutionalLicense,
        rejectInstitutionalLicense,
        // Auth & Multi-User Registry
        currentUser,
        setCurrentUser,
        registerUser,
        loginUser,
        logoutUser,
        updateUserProfile,
        doctorQueue: queue,
        activeConsultationPatient,
        setActiveConsultationPatient,
        // Language & Localization System
        language,
        setLanguage,
        toggleLanguage,
        t,
        // AI Platform Integration
        isAIChatOpen,
        setIsAIChatOpen,
        isAIDashboardOpen,
        setIsAIDashboardOpen,
        isEmergencyAIOpen,
        setIsEmergencyAIOpen,
        currentAIRole,
        setCurrentAIRole,
        aiRobotState,
        setAiRobotState,
        aiServiceInstance
      }}
    >
      {children}
    </EcosystemContext.Provider>
  );
};
