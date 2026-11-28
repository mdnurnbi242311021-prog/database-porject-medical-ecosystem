/**
 * ============================================================================
 * MEDICAL ECOSYSTEM — MONGODB ATLAS FRONTEND API CLIENT
 * Connects React Frontend -> Node.js (Express) REST API -> MongoDB Atlas
 * Supports Complete CRUD: Create (POST), Read (GET), Update (PUT/PATCH), Delete (DELETE)
 * ============================================================================
 */

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '');

async function apiRequest(path, options = {}) {
  const url = `${API_BASE}${path.startsWith('/') ? path : `/${path}`}`;
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  let json = null;
  try {
    json = await res.json();
  } catch {
    json = { success: false, error: `HTTP ${res.status}` };
  }

  if (!res.ok) {
    return { success: false, status: res.status, error: json?.error || `Request failed (${res.status})`, data: null };
  }
  return json;
}

// ============================================================================
// DATABASE HEALTH & OVERVIEW
// ============================================================================

export async function checkDatabaseHealth() {
  try {
    return await apiRequest('/health');
  } catch (err) {
    return {
      success: false,
      database: { connected: false, state: 'offline', error: err.message },
    };
  }
}

export async function fetchDatabaseOverview() {
  try {
    return await apiRequest('/db-overview');
  } catch (err) {
    return {
      success: false,
      database: { connected: false, state: 'offline', error: err.message },
      collections: {},
    };
  }
}

export async function fetchAuditLogsFromDB() {
  try {
    const res = await apiRequest('/audit-logs');
    return Array.isArray(res?.data) ? res.data : [];
  } catch {
    return [];
  }
}

// ============================================================================
// UTILITIES & NORMALIZATION
// ============================================================================

export function standardizePhoneNumber(rawPhone) {
  if (!rawPhone) return '';
  const digits = rawPhone.toString().replace(/[^0-9]/g, '');
  if (digits.startsWith('880')) return '0' + digits.slice(3);
  if (digits.length === 10 && !digits.startsWith('0')) return '0' + digits;
  return digits;
}

export function normalizeUserProfile(raw) {
  if (!raw) return null;
  const p = { ...raw };

  const phoneDigits = String(p.phone || '').replace(/[^0-9]/g, '');
  const phoneStd = phoneDigits.startsWith('880')
    ? '0' + phoneDigits.slice(3)
    : phoneDigits.length === 10
      ? '0' + phoneDigits
      : phoneDigits;

  const validHid = p.healthcare_id || p.healthcareId || p.healthCardId || p.patient_healthcare_id || p.id || '';
  const fullName = p.name || p.full_name || p.patientName || p.nameEn || '';
  const phone = p.phone || phoneStd || '';
  const blood = p.blood_group || p.bloodGroup || p.blood || '';
  const gender = p.gender || '';
  const age = p.age
    ? typeof p.age === 'number'
      ? `${p.age} বছর`
      : String(p.age).includes('বছর')
        ? p.age
        : `${p.age} বছর`
    : p.dob
      ? `${Math.max(1, new Date().getFullYear() - new Date(p.dob).getFullYear())} বছর`
      : '';
  const district =
    typeof p.district === 'object' && p.district !== null
      ? p.district.nameBn || p.district.nameEn || ''
      : p.district || '';
  const address =
    typeof p.address === 'string' && p.address.trim()
      ? p.address
      : district
        ? `${district}, বাংলাদেশ`
        : '';
  const emergencyContact =
    p.emergency_contact ||
    p.guardian_phone ||
    (typeof p.emergencyContact === 'object'
      ? p.emergencyContact?.phone || p.emergencyContact?.name
      : p.emergencyContact) ||
    p.emergencyPhone ||
    '';

  return {
    ...p,
    _id: p._id || p.id,
    id: p.id || p._id || validHid,
    healthcareId: validHid,
    healthcare_id: validHid,
    healthCardId: validHid,
    patient_healthcare_id: validHid,
    name: fullName,
    full_name: fullName,
    nameEn: p.nameEn || p.name_en || '',
    name_en: p.name_en || p.nameEn || '',
    patientName: fullName,
    phone,
    role: p.role || 'patient',
    bloodGroup: blood,
    blood_group: blood,
    gender,
    age,
    dob: p.dob || '',
    district,
    division: p.division || '',
    address,
    avatar:
      p.avatar ||
      (fullName ? `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(fullName)}` : ''),
    emergency_contact: emergencyContact,
    emergencyContact: p.emergencyContact || emergencyContact,
    emergencyPhone: emergencyContact,
    allergies: Array.isArray(p.allergies) ? p.allergies : p.allergies && typeof p.allergies === 'string' ? [p.allergies] : [],
    chronicConditions: Array.isArray(p.chronicConditions)
      ? p.chronicConditions
      : Array.isArray(p.chronic_diseases)
        ? p.chronic_diseases
        : [],
    chronicDiseases: Array.isArray(p.chronicDiseases)
      ? p.chronicDiseases
      : Array.isArray(p.chronic_diseases)
        ? p.chronic_diseases
        : [],
    prescriptionHistory: Array.isArray(p.prescriptionHistory)
      ? p.prescriptionHistory
      : Array.isArray(p.prescriptions)
        ? p.prescriptions
        : [],
    labReports: Array.isArray(p.labReports)
      ? p.labReports
      : Array.isArray(p.recentLabReports)
        ? p.recentLabReports
        : [],
    isRegistered: true,
  };
}

export function isUniversalPatientMatch(p, query) {
  if (!p || !query) return false;
  const rawQ = query.toString().trim();
  const qLower = rawQ.toLowerCase();
  const qClean = qLower.replace(/[^a-z0-9]/g, '');
  const qDigits = qLower.replace(/[^0-9]/g, '');

  const hid = String(p.healthcareId || p.healthcare_id || p.healthCardId || p.patient_healthcare_id || p.id || '').toLowerCase().trim();
  const hidClean = hid.replace(/[^a-z0-9]/g, '');
  const hidDigits = hid.replace(/[^0-9]/g, '');
  const phone = String(p.phone || '').replace(/[^0-9]/g, '');
  const nid = String(p.nid || p.nidNo || p.nid_no || '').replace(/[^0-9]/g, '');
  const email = String(p.email || p.authEmail || p.registeredEmail || '').toLowerCase().trim();
  const identifier = String(p.identifier || '').toLowerCase().trim();
  const bmdc = String(p.bmdcReg || p.bmdc_reg || '').toLowerCase().trim();
  const name = String(p.name || p.nameBn || p.patientName || '').toLowerCase().trim();
  const nameEn = String(p.nameEn || p.name_en || '').toLowerCase().trim();

  if (hid && (hid === qLower || hidClean === qClean || hid === rawQ.toUpperCase())) return true;
  if (qClean.length >= 5 && hidClean.length >= 5 && (hidClean === qClean || hidClean.includes(qClean) || qClean.includes(hidClean))) return true;
  if (qDigits.length >= 6 && hidDigits.length >= 6 && (hidDigits === qDigits || hidDigits.includes(qDigits) || qDigits.includes(hidDigits))) return true;
  if (qDigits.length >= 8 && phone.length >= 8 && (phone === qDigits || phone.endsWith(qDigits) || qDigits.endsWith(phone))) return true;
  if (email && (email === qLower || email === rawQ)) return true;
  if (identifier && (identifier === qLower || identifier === rawQ)) return true;
  if (bmdc && (bmdc === qLower || bmdc.replace(/[^a-z0-9]/g, '') === qClean)) return true;
  if (qDigits.length >= 8 && nid.length >= 8 && nid === qDigits) return true;
  if (qLower.length >= 3) {
    if (name && (name === qLower || name.includes(qLower) || qLower.includes(name))) return true;
    if (nameEn && (nameEn === qLower || nameEn.includes(qLower) || qLower.includes(nameEn))) return true;
  }
  return false;
}

export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
}

// ============================================================================
// AUTHENTICATION (Express + MongoDB Atlas)
// ============================================================================

export async function registerUserInDB({ email, password, metadata = {} }) {
  try {
    const res = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        ...metadata,
        email: email || metadata.email,
        password,
      }),
    });

    if (!res.success || !res.user) {
      return { data: null, error: { message: res.error || 'Registration failed' } };
    }
    const normalized = normalizeUserProfile(res.user);
    return { data: { user: normalized, session: { user: normalized } }, error: null };
  } catch (err) {
    return { data: null, error: { message: err.message } };
  }
}

export async function loginUserInDB({ email, password, identifier = '' }) {
  try {
    const res = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        identifier: identifier || email,
        email,
        password,
      }),
    });

    if (res.success && res.user) {
      const normalized = normalizeUserProfile(res.user);
      try {
        const cached = JSON.parse(localStorage.getItem('me_registered_users') || '[]');
        const filtered = (Array.isArray(cached) ? cached : []).filter(
          (u) => u && u.id !== normalized.id && u.healthcareId !== normalized.healthcareId
        );
        localStorage.setItem('me_registered_users', JSON.stringify([normalized, ...filtered]));
      } catch {}
      return { data: { user: normalized, profile: normalized }, error: null };
    }

    // Fallback to local cache only if backend is unreachable
    if (res.status === 503 || !res.status) {
      try {
        const cached = JSON.parse(localStorage.getItem('me_registered_users') || '[]');
        const found = (Array.isArray(cached) ? cached : []).find((u) => isUniversalPatientMatch(u, identifier || email));
        if (found) {
          const normalized = normalizeUserProfile(found);
          return { data: { user: normalized, profile: normalized }, error: null };
        }
      } catch {}
    }

    return { data: null, error: { message: res.error || 'লগইন ব্যর্থ হয়েছে।' } };
  } catch (err) {
    return { data: null, error: { message: err.message } };
  }
}

export async function logoutUserInDB() {
  try {
    await apiRequest('/auth/logout', { method: 'POST' });
  } catch {}
  return { error: null };
}

// ============================================================================
// USERS / PROFILES CRUD (MongoDB Atlas `users` collection)
// ============================================================================

export async function fetchAllUsersFromDB(role = '') {
  try {
    const query = role ? `?role=${encodeURIComponent(role)}` : '';
    const res = await apiRequest(`/users${query}`);
    if (res?.success && Array.isArray(res.data)) {
      return res.data.map(normalizeUserProfile).filter(Boolean);
    }
    return [];
  } catch {
    return [];
  }
}

export async function fetchUserProfile(userId) {
  if (!userId) return null;
  try {
    const res = await apiRequest(`/users/${encodeURIComponent(userId)}`);
    return res?.success && res.data ? normalizeUserProfile(res.data) : null;
  } catch {
    return null;
  }
}

export async function searchPatientInDB(query) {
  if (!query || !String(query).trim()) return null;
  const rawQ = String(query).trim();
  try {
    const res = await apiRequest(`/users/search?q=${encodeURIComponent(rawQ)}`);
    if (res?.success && res.data) {
      return normalizeUserProfile(res.data);
    }
  } catch {}

  // Offline cache fallback
  try {
    const cached = JSON.parse(localStorage.getItem('me_registered_users') || '[]');
    if (Array.isArray(cached)) {
      const match = cached.find((u) => isUniversalPatientMatch(u, rawQ));
      if (match) return normalizeUserProfile(match);
    }
  } catch {}
  return null;
}

export async function upsertUserProfile(profileData) {
  if (!profileData) return null;
  try {
    const res = await apiRequest('/users', {
      method: 'POST',
      body: JSON.stringify(profileData),
    });
    return res?.success && res.data ? normalizeUserProfile(res.data) : profileData;
  } catch {
    return profileData;
  }
}

export async function updateUserInDB(userId, updates) {
  if (!userId) return { success: false, error: 'Missing user ID' };
  try {
    return await apiRequest(`/users/${encodeURIComponent(userId)}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function deleteUserInDB(userId) {
  if (!userId) return { success: false, error: 'Missing user ID' };
  try {
    return await apiRequest(`/users/${encodeURIComponent(userId)}`, {
      method: 'DELETE',
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

// ============================================================================
// APPOINTMENTS CRUD (MongoDB Atlas `appointments` collection)
// ============================================================================

export async function saveAppointmentToDB(appointmentData) {
  if (!appointmentData) return { success: false };
  try {
    return await apiRequest('/appointments', {
      method: 'POST',
      body: JSON.stringify(appointmentData),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function fetchAppointmentsFromDB(filters = {}) {
  try {
    const params = new URLSearchParams();
    if (filters.patientHealthcareId) params.set('patientHealthcareId', filters.patientHealthcareId);
    if (filters.status) params.set('status', filters.status);
    if (filters.doctorId) params.set('doctorId', filters.doctorId);
    const qs = params.toString() ? `?${params.toString()}` : '';
    const res = await apiRequest(`/appointments${qs}`);
    return res?.success && Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function updateAppointmentInDB(appointmentId, updates = {}) {
  if (!appointmentId) return { success: false };
  try {
    return await apiRequest(`/appointments/${encodeURIComponent(appointmentId)}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function deleteAppointmentInDB(appointmentId) {
  if (!appointmentId) return { success: false };
  try {
    return await apiRequest(`/appointments/${encodeURIComponent(appointmentId)}`, {
      method: 'DELETE',
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

// ============================================================================
// PRESCRIPTIONS CRUD (MongoDB Atlas `prescriptions` collection)
// ============================================================================

export async function savePrescriptionToDB(rxData) {
  if (!rxData) return { success: false };
  try {
    return await apiRequest('/prescriptions', {
      method: 'POST',
      body: JSON.stringify(rxData),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function fetchPrescriptionsFromDB(filters = {}) {
  try {
    const params = new URLSearchParams();
    if (filters.patientHealthcareId) params.set('patientHealthcareId', filters.patientHealthcareId);
    if (filters.doctorBmdc) params.set('doctorBmdc', filters.doctorBmdc);
    const qs = params.toString() ? `?${params.toString()}` : '';
    const res = await apiRequest(`/prescriptions${qs}`);
    return res?.success && Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function updatePrescriptionInDB(prescriptionId, updates = {}) {
  if (!prescriptionId) return { success: false };
  try {
    return await apiRequest(`/prescriptions/${encodeURIComponent(prescriptionId)}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function deletePrescriptionInDB(prescriptionId) {
  if (!prescriptionId) return { success: false };
  try {
    return await apiRequest(`/prescriptions/${encodeURIComponent(prescriptionId)}`, {
      method: 'DELETE',
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

// ============================================================================
// LAB ORDERS & REPORTS CRUD (MongoDB Atlas `lab_orders` & `lab_reports`)
// ============================================================================

export async function saveLabOrderToDB(orderData) {
  if (!orderData) return { success: false };
  try {
    return await apiRequest('/lab/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function fetchLabOrdersFromDB(filters = {}) {
  try {
    const params = new URLSearchParams();
    if (filters.patientHealthcareId) params.set('patientHealthcareId', filters.patientHealthcareId);
    if (filters.status) params.set('status', filters.status);
    const qs = params.toString() ? `?${params.toString()}` : '';
    const res = await apiRequest(`/lab/orders${qs}`);
    return res?.success && Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function updateLabOrderInDB(orderId, updates = {}) {
  if (!orderId) return { success: false };
  try {
    return await apiRequest(`/lab/orders/${encodeURIComponent(orderId)}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function deleteLabOrderInDB(orderId) {
  if (!orderId) return { success: false };
  try {
    return await apiRequest(`/lab/orders/${encodeURIComponent(orderId)}`, {
      method: 'DELETE',
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function saveLabReportToDB(reportData) {
  if (!reportData) return { success: false };
  try {
    return await apiRequest('/lab/reports', {
      method: 'POST',
      body: JSON.stringify(reportData),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function fetchLabReportsFromDB(filters = {}) {
  try {
    const params = new URLSearchParams();
    if (filters.patientHealthcareId) params.set('patientHealthcareId', filters.patientHealthcareId);
    const qs = params.toString() ? `?${params.toString()}` : '';
    const res = await apiRequest(`/lab/reports${qs}`);
    return res?.success && Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function updateLabReportInDB(reportId, updates = {}) {
  if (!reportId) return { success: false };
  try {
    return await apiRequest(`/lab/reports/${encodeURIComponent(reportId)}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function deleteLabReportInDB(reportId) {
  if (!reportId) return { success: false };
  try {
    return await apiRequest(`/lab/reports/${encodeURIComponent(reportId)}`, {
      method: 'DELETE',
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

// ============================================================================
// PHARMACY ORDERS & DISPENSED RECORDS CRUD
// ============================================================================

export async function savePharmacyOrderToDB(orderData) {
  if (!orderData) return { success: false };
  try {
    return await apiRequest('/pharmacy/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function fetchPharmacyOrdersFromDB(filters = {}) {
  try {
    const params = new URLSearchParams();
    if (filters.patientHealthcareId) params.set('patientHealthcareId', filters.patientHealthcareId);
    if (filters.status) params.set('status', filters.status);
    const qs = params.toString() ? `?${params.toString()}` : '';
    const res = await apiRequest(`/pharmacy/orders${qs}`);
    return res?.success && Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function updatePharmacyOrderInDB(orderId, updates = {}) {
  if (!orderId) return { success: false };
  try {
    return await apiRequest(`/pharmacy/orders/${encodeURIComponent(orderId)}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function deletePharmacyOrderInDB(orderId) {
  if (!orderId) return { success: false };
  try {
    return await apiRequest(`/pharmacy/orders/${encodeURIComponent(orderId)}`, {
      method: 'DELETE',
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function saveDispenseRecordToDB(recordData) {
  if (!recordData) return { success: false };
  try {
    return await apiRequest('/pharmacy/dispensed', {
      method: 'POST',
      body: JSON.stringify(recordData),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function fetchDispenseRecordsFromDB(filters = {}) {
  try {
    const params = new URLSearchParams();
    if (filters.patientHealthcareId) params.set('patientHealthcareId', filters.patientHealthcareId);
    const qs = params.toString() ? `?${params.toString()}` : '';
    const res = await apiRequest(`/pharmacy/dispensed${qs}`);
    return res?.success && Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

// ============================================================================
// BLOOD REQUESTS CRUD (MongoDB Atlas `blood_requests` collection)
// ============================================================================

export async function saveBloodRequestToDB(reqData) {
  if (!reqData) return { success: false };
  try {
    return await apiRequest('/blood-requests', {
      method: 'POST',
      body: JSON.stringify(reqData),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function fetchBloodRequestsFromDB(filters = {}) {
  try {
    const params = new URLSearchParams();
    if (filters.bloodGroup) params.set('bloodGroup', filters.bloodGroup);
    if (filters.status) params.set('status', filters.status);
    const qs = params.toString() ? `?${params.toString()}` : '';
    const res = await apiRequest(`/blood-requests${qs}`);
    return res?.success && Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function updateBloodRequestInDB(requestId, updates = {}) {
  if (!requestId) return { success: false };
  try {
    return await apiRequest(`/blood-requests/${encodeURIComponent(requestId)}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function deleteBloodRequestInDB(requestId) {
  if (!requestId) return { success: false };
  try {
    return await apiRequest(`/blood-requests/${encodeURIComponent(requestId)}`, {
      method: 'DELETE',
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

// ============================================================================
// MEDICAL DOCUMENTS CRUD & FILE UPLOADS (`medical_documents` collection)
// ============================================================================

export async function saveDocumentToDB(docData) {
  if (!docData) return { success: false };
  try {
    return await apiRequest('/documents', {
      method: 'POST',
      body: JSON.stringify(docData),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function fetchDocumentsFromDB(filters = {}) {
  try {
    const params = new URLSearchParams();
    if (filters.patientHealthcareId) params.set('patientHealthcareId', filters.patientHealthcareId);
    const qs = params.toString() ? `?${params.toString()}` : '';
    const res = await apiRequest(`/documents${qs}`);
    return res?.success && Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function updateDocumentInDB(docId, updates = {}) {
  if (!docId) return { success: false };
  try {
    return await apiRequest(`/documents/${encodeURIComponent(docId)}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function deleteDocumentInDB(docId) {
  if (!docId) return { success: false };
  try {
    return await apiRequest(`/documents/${encodeURIComponent(docId)}`, {
      method: 'DELETE',
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function uploadAvatar(file, userId) {
  try {
    const base64Url = await fileToBase64(file);
    if (userId) {
      await updateUserInDB(userId, { avatar: base64Url }).catch(() => {});
    }
    return { url: base64Url, error: null, isBase64: true };
  } catch (err) {
    return { url: null, error: err };
  }
}

export async function uploadDocument(file, userId, docType = 'general') {
  try {
    const base64Url = await fileToBase64(file);
    const fileExt = file.name.split('.').pop();
    const docRecord = {
      id: `doc-${Date.now()}`,
      patientHealthcareId: userId || '',
      name: file.name,
      docType,
      category: docType,
      size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      type: file.type || fileExt,
      url: base64Url,
    };
    await saveDocumentToDB(docRecord).catch(() => {});
    return {
      url: base64Url,
      error: null,
      isBase64: true,
      name: docRecord.name,
      size: docRecord.size,
      type: docRecord.type,
    };
  } catch (err) {
    return { url: null, error: err };
  }
}

// ============================================================================
// HOSPITAL ADMISSIONS CRUD (MongoDB Atlas `hospital_admissions` collection)
// ============================================================================

export async function saveHospitalAdmissionToDB(admissionData) {
  if (!admissionData) return { success: false };
  try {
    return await apiRequest('/hospital/admissions', {
      method: 'POST',
      body: JSON.stringify(admissionData),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function fetchHospitalAdmissionsFromDB(filters = {}) {
  try {
    const params = new URLSearchParams();
    if (filters.patientHealthcareId) params.set('patientHealthcareId', filters.patientHealthcareId);
    if (filters.status) params.set('status', filters.status);
    const qs = params.toString() ? `?${params.toString()}` : '';
    const res = await apiRequest(`/hospital/admissions${qs}`);
    return res?.success && Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function updateHospitalAdmissionInDB(admissionId, updates = {}) {
  if (!admissionId) return { success: false };
  try {
    return await apiRequest(`/hospital/admissions/${encodeURIComponent(admissionId)}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function deleteHospitalAdmissionInDB(admissionId) {
  if (!admissionId) return { success: false };
  try {
    return await apiRequest(`/hospital/admissions/${encodeURIComponent(admissionId)}`, {
      method: 'DELETE',
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

// ============================================================================
// PHARMACY INVENTORY CRUD (MongoDB Atlas `pharmacy_inventory` collection)
// ============================================================================

export async function saveInventoryItemToDB(itemData) {
  if (!itemData) return { success: false };
  try {
    return await apiRequest('/pharmacy/inventory', {
      method: 'POST',
      body: JSON.stringify(itemData),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function fetchInventoryFromDB() {
  try {
    const res = await apiRequest('/pharmacy/inventory');
    return res?.success && Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function updateInventoryItemInDB(itemId, updates = {}) {
  if (!itemId) return { success: false };
  try {
    return await apiRequest(`/pharmacy/inventory/${encodeURIComponent(itemId)}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function deleteInventoryItemInDB(itemId) {
  if (!itemId) return { success: false };
  try {
    return await apiRequest(`/pharmacy/inventory/${encodeURIComponent(itemId)}`, {
      method: 'DELETE',
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

// ============================================================================
// PATIENT VITALS CRUD (MongoDB Atlas `patient_vitals` collection)
// ============================================================================

export async function saveVitalToDB(vitalData) {
  if (!vitalData) return { success: false };
  try {
    return await apiRequest('/vitals', {
      method: 'POST',
      body: JSON.stringify(vitalData),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function fetchVitalsFromDB(filters = {}) {
  try {
    const params = new URLSearchParams();
    if (filters.patientHealthcareId) params.set('patientHealthcareId', filters.patientHealthcareId);
    const qs = params.toString() ? `?${params.toString()}` : '';
    const res = await apiRequest(`/vitals${qs}`);
    return res?.success && Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function updateVitalInDB(vitalId, updates = {}) {
  if (!vitalId) return { success: false };
  try {
    return await apiRequest(`/vitals/${encodeURIComponent(vitalId)}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function deleteVitalInDB(vitalId) {
  if (!vitalId) return { success: false };
  try {
    return await apiRequest(`/vitals/${encodeURIComponent(vitalId)}`, {
      method: 'DELETE',
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

// ============================================================================
// NOTIFICATIONS & AUDIT LOGS (MongoDB Atlas `notifications`, `audit_logs`)
// ============================================================================

export async function saveNotificationToDB(notifData) {
  if (!notifData) return { success: false };
  try {
    return await apiRequest('/notifications', {
      method: 'POST',
      body: JSON.stringify(notifData),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function fetchNotificationsFromDB(recipient = '') {
  try {
    const qs = recipient ? `?recipient=${encodeURIComponent(recipient)}` : '';
    const res = await apiRequest(`/notifications${qs}`);
    return res?.success && Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function updateNotificationInDB(notifId, updates = {}) {
  if (!notifId) return { success: false };
  try {
    return await apiRequest(`/notifications/${encodeURIComponent(notifId)}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function deleteNotificationInDB(notifId) {
  if (!notifId) return { success: false };
  try {
    return await apiRequest(`/notifications/${encodeURIComponent(notifId)}`, {
      method: 'DELETE',
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function saveAuditLogToDB(logData) {
  if (!logData) return { success: false };
  try {
    return await apiRequest('/audit-logs', {
      method: 'POST',
      body: JSON.stringify(logData),
    });
  } catch (err) {
    return { success: false, error: err.message };
  }
}
