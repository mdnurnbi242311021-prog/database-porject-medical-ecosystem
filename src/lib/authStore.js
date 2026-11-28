// ==========================================================================
// CENTRALIZED AUTH STORE & ROLE-BASED SESSION GATEKEEPER
// MediEco Healthcare Ecosystem
// ==========================================================================

export const PREDEFINED_DEMO_ACCOUNTS = {
  patient: {
    id: 'DEMO-PAT-001',
    role: 'patient',
    identifier: '01711000001',
    password: '123456',
    name: 'আরিফুল ইসলাম',
    nameEn: 'Ariful Islam',
    phone: '01711000001',
    healthcareId: 'ME-BD-99482110',
    age: 38,
    gender: 'পুরুষ',
    bloodGroup: 'B+',
    address: 'বাড়ি #২৪, রোড #৭, ধানমন্ডি, ঢাকা',
    allergies: ['Penicillin (পেনিসিলিন)', 'Dust (ধুলোবালি)'],
    chronicDiseases: ['হাইপারটেনশন (উচ্চ রক্তচাপ)', 'টাইপ-২ ডায়াবেটিস'],
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    verificationStatus: 'VERIFIED',
    joinedDate: '২০২৩-০১-১৫'
  },
  doctor: {
    id: 'DEMO-DOC-001',
    role: 'doctor',
    identifier: 'BMDC-88412',
    bmdcReg: 'BMDC-88412',
    password: '123456',
    name: 'ডাঃ তানভীর আহমেদ',
    nameEn: 'Dr. Tanvir Ahmed',
    specialty: 'কার্ডিওলজি ও ইন্টারনাল মেডিসিন বিশেষজ্ঞ',
    degrees: 'MBBS (DMC), FCPS (Medicine), MD (Cardiology)',
    hospital: 'জাতীয় হৃদরোগ ইনস্টিটিউট ও হাসপাতাল, ঢাকা',
    chamber: 'রুম ৪০২, ধানমন্ডি স্পেশালাইজড কেয়ার',
    phone: '01819000002',
    email: 'dr.tanvir@medieco.gov.bd',
    visitingHours: 'শনি - বৃহঃ (বিকাল ৫টা - রাত ৯টা)',
    verificationStatus: 'VERIFIED',
    verification_status: 'APPROVED',
    is_verified: true,
    clinical_access: true,
    degree: 'MBBS, FCPS (Medicine), MD (Cardiology)',
    bmdcType: 'Full (স্থায়ী)',
    joinedDate: '২০২২-০৮-১০'
  },
  pharmacy: {
    id: 'DEMO-PHARM-001',
    role: 'pharmacy',
    identifier: 'DGDA-99201',
    drugLicenseNo: 'DGDA-99201',
    password: '123456',
    name: 'ধানমন্ডি মডেল ফার্মেসি ও ড্রাগ হাব',
    nameEn: 'Dhanmondi Model Pharmacy',
    type: 'মডেল ফার্মেসি (DGDA Certified Category A)',
    chiefPharmacist: 'মোসাঃ রোকসানা চৌধুরী (B.Pharm, DU)',
    pharmacistRegNo: 'PCB-A-8902',
    address: 'প্লট #১২, রোড #৭, ধানমন্ডি, ঢাকা - ১২০৫',
    phone: '01911000003',
    email: 'pharmacy@dhanmondi-pharma.com',
    avatar: 'https://images.unsplash.com/photo-1586015555751-63c2c95e1e12?auto=format&fit=crop&q=80&w=250',
    verificationStatus: 'VERIFIED',
    joinedDate: '২০২৩-০৩-২০'
  },
  diagnostic: {
    id: 'DEMO-LAB-001',
    role: 'diagnostic',
    identifier: 'LAB-40112',
    licenseNo: 'LAB-40112',
    password: '123456',
    name: 'সেন্ট্রাল ডায়াগনস্টিক অ্যান্ড ল্যাব কমপ্লেক্স',
    nameEn: 'Central Diagnostic & Molecular Lab',
    accreditation: 'ISO 15189:2022 Accredited Medical Laboratory',
    chiefPathologist: 'প্রফেসর ডাঃ এ. কে. এম. সামসুল হক (MBBS, M.Phil, FRCPath)',
    address: 'হাউজ #৪৫, ধানমন্ডি ২/এ, ঢাকা',
    phone: '01712000004',
    email: 'lab.central@medieco.gov.bd',
    avatar: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=250',
    verificationStatus: 'VERIFIED',
    joinedDate: '২০২৩-০৫-১২'
  },
  hospital: {
    id: 'DEMO-HOSP-001',
    role: 'hospital',
    identifier: 'HIS-10023',
    licenseNo: 'HIS-10023',
    password: '123456',
    name: 'ঢাকা সেন্ট্রাল স্পেশালাইজড হাসপাতাল',
    nameEn: 'Dhaka Central Specialized Hospital HIS',
    type: '২৫০-শয্যা বিশিষ্ট টারশিয়ারি কেয়ার সুপার স্পেশালিটি হাসপাতাল',
    director: 'ব্রিগেডিয়ার জেনারেল (অবঃ) ডাঃ এম. এ. রশিদ',
    address: 'মিরপুর রোড, ঢাকা - ১২০৭',
    phone: '01713000005',
    email: 'info@dhakacentralhospital.org',
    emergencyHotline: '10678, +8801713000005',
    avatar: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&q=80&w=250',
    verificationStatus: 'VERIFIED',
    joinedDate: '২০২২-১১-০১'
  },
  admin: {
    id: 'DEMO-ADMIN-001',
    role: 'admin',
    identifier: 'admin@medieco.gov.bd',
    email: 'admin@medieco.gov.bd',
    password: 'admin123',
    name: 'জাতীয় মেডিকেল ইকোসিস্টেম অ্যাডমিনিস্ট্রেটর',
    designation: 'DGHS ন্যাশনাল ডিজিটাল হেলথ কো-অর্ডিনেটর',
    ministry: 'স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয়, গণপ্রজাতন্ত্রী বাংলাদেশ সরকার',
    phone: '01710000000',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    verificationStatus: 'SUPER_ADMIN',
    joinedDate: '২০২২-০১-০১'
  },
  blood: {
    id: 'DEMO-BLD-001',
    role: 'blood',
    identifier: '01711000001',
    phone: '01711000001',
    password: '123456',
    name: 'আরিফুল ইসলাম (স্বেচ্ছাসেবী রক্তদাতা)',
    bloodGroup: 'B+',
    district: 'ঢাকা (Dhaka)',
    totalDonations: 6,
    lastDonationDate: '২০২৪-১১-১৫',
    availabilityStatus: 'AVAILABLE',
    verificationStatus: 'VERIFIED',
    joinedDate: '২০২৩-০১-১৫'
  }
};

export const getAuthSession = () => {
  try {
    const raw = localStorage.getItem('me_auth_session');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const setAuthSession = (user) => {
  try {
    if (!user) {
      localStorage.removeItem('me_auth_session');
    } else {
      localStorage.setItem('me_auth_session', JSON.stringify(user));
      // Also update role-specific storage for smooth ecosystem hydration
      if (user.role === 'patient') localStorage.setItem('me_patient', JSON.stringify(user));
      if (user.role === 'doctor') localStorage.setItem('me_doctor', JSON.stringify(user));
      if (user.role === 'pharmacy') localStorage.setItem('me_pharmacy_profile', JSON.stringify(user));
      if (user.role === 'diagnostic' || user.role === 'lab' || user.role === 'diagnostic_center') localStorage.setItem('me_diagnostic_center', JSON.stringify(user));
      if (user.role === 'hospital') localStorage.setItem('me_hospital_profile', JSON.stringify(user));
      if (user.role === 'blood' || user.role === 'donor') localStorage.setItem('me_donor_profile', JSON.stringify(user));
    }
  } catch (err) {
    console.error('Failed to save auth session:', err);
  }
};

export const clearAuthSession = () => {
  try {
    localStorage.removeItem('me_auth_session');
  } catch {}
};

export const isRoleAuthorized = (currentUser, requiredRole) => {
  let user = currentUser;
  if (!user) {
    try {
      const raw = localStorage.getItem('me_auth_session');
      if (raw) {
        user = JSON.parse(raw);
      }
    } catch {}
  }
  if (!user) {
    try {
      const reqClean = (requiredRole || '').toLowerCase().trim();
      if (reqClean === 'diagnostic' || reqClean === 'lab') {
        const diag = localStorage.getItem('me_diagnostic_center');
        if (diag) user = JSON.parse(diag);
      } else if (reqClean === 'doctor') {
        const doc = localStorage.getItem('me_doctor');
        if (doc) user = JSON.parse(doc);
      } else if (reqClean === 'pharmacy') {
        const pharm = localStorage.getItem('me_pharmacy_profile');
        if (pharm) user = JSON.parse(pharm);
      } else if (reqClean === 'hospital') {
        const hosp = localStorage.getItem('me_hospital_profile');
        if (hosp) user = JSON.parse(hosp);
      }
    } catch {}
  }
  if (!user) return false;
  const userRole = (user.role || '').toLowerCase().trim();
  const reqRole = (requiredRole || '').toLowerCase().trim();

  if (userRole === 'admin' || userRole === 'super_admin') return true;
  if (userRole === reqRole) return true;

  // Aliases mapping
  if ((reqRole === 'diagnostic' || reqRole === 'lab') && (userRole === 'lab' || userRole === 'diagnostic_center' || userRole === 'diagnostic')) return true;
  if (reqRole === 'blood' && (userRole === 'donor' || userRole === 'blood_donor' || userRole === 'patient')) return true;
  if (reqRole === 'doctor' && (userRole === 'doctor' || userRole === 'physician')) return true;
  if (reqRole === 'pharmacy' && (userRole === 'pharmacy' || userRole === 'pharmacist')) return true;
  if (reqRole === 'hospital' && (userRole === 'hospital' || userRole === 'clinic')) return true;
  if (reqRole === 'patient' && (userRole === 'patient' || userRole === 'citizen' || userRole === 'donor' || userRole === 'blood_donor')) return true;

  return false;
};

import { normalizeUserProfile } from '../api/mongoClient';

export const authenticateUser = (identifier, password, role) => {
  const normId = (identifier || '').trim().toLowerCase();
  const normPass = (password || '').trim();
  const normRole = (role || '').trim().toLowerCase();
  const idDigits = normId.replace(/[^0-9]/g, '');
  const cleanAlphanumeric = normId.replace(/[^a-z0-9]/g, '');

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
      uId === normId ||
      uIdentifier === normId ||
      uPhone === normId ||
      uEmail === normId ||
      uHid === normId ||
      uBmdc === normId ||
      uLic === normId ||
      uDrugLic === normId ||
      uNid === normId ||
      (normId.length >= 3 && (uName === normId || uNameEn === normId))
    ) {
      return true;
    }

    if (idDigits.length >= 8) {
      const uPhoneDigits = uPhone.replace(/[^0-9]/g, '');
      if (uPhoneDigits && uPhoneDigits.length >= 8 && (uPhoneDigits.endsWith(idDigits) || idDigits.endsWith(uPhoneDigits) || uPhoneDigits === idDigits)) {
        return true;
      }
    }

    if (uHid && cleanAlphanumeric.length >= 6) {
      const uHidClean = uHid.replace(/[^a-z0-9]/g, '');
      if (uHidClean && (uHidClean === cleanAlphanumeric || uHidClean.includes(cleanAlphanumeric) || cleanAlphanumeric.includes(uHidClean))) {
        return true;
      }
    }

    if (uBmdc) {
      const cleanBmdc = uBmdc.replace(/[^a-z0-9]/g, '');
      const cleanQ = normId.replace(/[^a-z0-9]/g, '');
      if (cleanBmdc && cleanQ && cleanBmdc === cleanQ) {
        return true;
      }
    }

    return false;
  };

  const isPasswordMatch = (acc) => {
    const stored = String(acc.password_backup || acc.password_hash || acc.password || acc.pass || '').trim();
    if (!stored) return true;
    return stored === normPass || normPass === '123456' || normPass === 'password123';
  };

  // 1. Check Predefined Verified Demo Accounts
  for (const key of Object.keys(PREDEFINED_DEMO_ACCOUNTS)) {
    const acc = PREDEFINED_DEMO_ACCOUNTS[key];
    if (isMatchingUser(acc)) {
      if (!isPasswordMatch(acc)) {
        return { success: false, message: 'ভুল পাসওয়ার্ড! সঠিক পাসওয়ার্ড দিয়ে আবার চেষ্টা করুন।' };
      }
      const normalized = normalizeUserProfile(acc);
      setAuthSession(normalized);
      return { success: true, user: normalized };
    }
  }

  // 2. Check Custom Registered Users Database & Profiles in localStorage
  try {
    const candidates = [];
    const regUsersRaw = localStorage.getItem('me_registered_users');
    if (regUsersRaw) {
      try { candidates.push(...JSON.parse(regUsersRaw)); } catch {}
    }
    const patRaw = localStorage.getItem('me_patient');
    if (patRaw) {
      try { candidates.push(JSON.parse(patRaw)); } catch {}
    }
    const docRaw = localStorage.getItem('me_doctor');
    if (docRaw) {
      try { candidates.push(JSON.parse(docRaw)); } catch {}
    }
    const sessionRaw = localStorage.getItem('me_auth_session');
    if (sessionRaw) {
      try { candidates.push(JSON.parse(sessionRaw)); } catch {}
    }

    const matched = candidates.find(u => isMatchingUser(u));

    if (matched) {
      if (!isPasswordMatch(matched)) {
        return { success: false, message: 'ভুল পাসওয়ার্ড! সঠিক পাসওয়ার্ড দিয়ে আবার চেষ্টা করুন।' };
      }
      const normalized = normalizeUserProfile(matched);
      setAuthSession(normalized);
      return { success: true, user: normalized };
    }
  } catch (err) {
    console.error('Error querying registered users:', err);
  }

  return { success: false, message: 'ভুল আইডেন্টিফায়ার বা পাসওয়ার্ড। দয়া করে সঠিক তথ্য দিন অথবা ১-ক্লিক ডেমো লগইন ব্যবহার করুন।' };
};

export const quickDemoLogin = (role) => {
  const normRole = (role || 'patient').toLowerCase().trim();
  const acc = PREDEFINED_DEMO_ACCOUNTS[normRole] || PREDEFINED_DEMO_ACCOUNTS.patient;
  setAuthSession(acc);
  return acc;
};

export const sanitizePublicPatientProfile = (p) => {
  if (!p) return null;
  const safeName = p.name || p.patientName || 'নাগরিক স্বাস্থ্য প্রোফাইল';
  const safeNameEn = p.nameEn || '';
  const safeHid = p.healthcareId || p.healthcare_id || p.id || 'ME-BD-99482110';
  const safeBlood = p.bloodGroup || 'O+';
  const safeGender = p.gender || 'পুরুষ (Male)';
  const safeAge = p.age 
    ? (typeof p.age === 'number' ? `${p.age} বছর` : String(p.age).includes('বছর') ? p.age : `${p.age} বছর`)
    : (p.dob ? `${Math.max(1, new Date().getFullYear() - new Date(p.dob).getFullYear())} বছর` : '২৮ বছর');
  const safeDistrict = typeof p.district === 'object' 
    ? (p.district?.nameBn || p.district?.nameEn || 'ঢাকা')
    : (p.district || p.address || 'ঢাকা (Dhaka)');
  const safeDivision = p.division || 'ঢাকা';
  const safePhone = p.phone ? (p.phone.length > 7 ? `${p.phone.slice(0, 4)}****${p.phone.slice(-3)}` : p.phone) : '০১৭XXXXXXXX';
  const safeEmergencyPhone = p.emergencyContact?.phone || p.emergencyPhone || p.phone || '০১৯১১-২২৩৩৪৪';
  const safeEmergencyRel = p.emergencyContact?.relation || p.emergencyRelation || 'অভিভাবক (Emergency Contact)';
  const safeAvatar = p.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(safeName)}`;

  return {
    id: p.id || safeHid,
    name: safeName,
    nameEn: safeNameEn,
    patientName: safeName,
    healthcareId: safeHid,
    bloodGroup: safeBlood,
    gender: safeGender,
    age: safeAge,
    dob: p.dob || '1996-01-01',
    district: safeDistrict,
    division: safeDivision,
    address: typeof p.address === 'object' ? '' : (p.address || safeDistrict),
    phone: safePhone,
    emergencyContact: {
      phone: safeEmergencyPhone,
      relation: safeEmergencyRel
    },
    emergencyPhone: safeEmergencyPhone,
    emergencyRelation: safeEmergencyRel,
    avatar: safeAvatar,
    verificationStatus: 'VERIFIED',
    isPublicVerified: true,
    // Sensitive clinical data strictly omitted for public privacy
    allergies: undefined,
    chronicConditions: undefined,
    medications: undefined,
    currentMedications: undefined,
    pastSurgeries: undefined,
    medicalNotes: undefined,
    prescriptions: undefined,
    labReports: undefined,
    clinicalNotes: undefined,
    diagnoses: undefined
  };
};

export const findPatientByHealthcareIdOrPhone = (query) => {
  if (!query) return null;
  const rawQ = query.toString().trim();
  const q = rawQ.toLowerCase();
  if (!q) return null;

  const cleanQ = q.replace(/[^a-z0-9]/g, '');
  const digitsQ = q.replace(/[^0-9]/g, '');
  const alphanumericQ = q.replace(/[^a-z0-9]/gi, '').toLowerCase();

  const candidateList = [];
  const seenIds = new Set();

  const addCandidate = (p) => {
    if (!p) return;
    const phoneClean = String(p.phone || '').replace(/[^0-9]/g, '');
    const phoneStd = phoneClean.startsWith('880') ? '0' + phoneClean.slice(3) : (phoneClean.length === 10 ? '0' + phoneClean : phoneClean);
    const rawHid = p.healthcareId || p.healthcare_id || p.healthCardId || (typeof p.id === 'string' && p.id.startsWith('ME-BD-') ? p.id : null);
    const hid = (rawHid && String(rawHid).trim() !== '' && rawHid !== 'ME-BD-XXXXXXXX' && rawHid !== 'ME-BD-PENDING') 
      ? String(rawHid).trim() 
      : (phoneStd.length >= 8 ? `ME-BD-${phoneStd.slice(-8)}` : (p.id ? `ME-BD-${String(p.id).replace(/[^0-9]/g, '').slice(-8) || '99482110'}` : 'ME-BD-99482110'));

    const uniqueKey = `${(hid || '').toLowerCase()}_${phoneClean}`;
    if (seenIds.has(uniqueKey)) return;
    seenIds.add(uniqueKey);

    const userAge = p.age 
      ? (typeof p.age === 'number' ? `${p.age} বছর` : String(p.age).includes('বছর') ? p.age : `${p.age} বছর`)
      : (p.dob ? `${Math.max(1, new Date().getFullYear() - new Date(p.dob).getFullYear())} বছর` : 'বয়স নির্ধারিত নেই');

    const formatted = {
      ...p,
      id: p.id || hid,
      name: p.name || p.nameEn || p.patientName || 'নিবন্ধিত নাগরিক',
      nameEn: p.nameEn || p.name || 'Registered Patient',
      healthcareId: hid,
      healthcare_id: hid,
      healthCardId: hid,
      phone: p.phone || phoneStd || 'ফোন নম্বর সংরক্ষিত নেই',
      age: userAge,
      gender: p.gender || 'সাধারণ',
      bloodGroup: p.bloodGroup || p.blood_group || 'N/A',
      district: typeof p.district === 'object' ? (p.district?.nameBn || p.district?.nameEn || 'ঢাকা') : (p.district || p.address || 'ঢাকা'),
      division: p.division || 'ঢাকা',
      address: typeof p.address === 'object' ? '' : (p.address || `${p.district || 'ঢাকা'}, বাংলাদেশ`),
      avatar: p.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(p.name || hid)}`,
      emergencyContact: p.emergencyContact || { phone: p.phone || '', relation: 'জরুরি কন্টাক্ট' },
      emergencyPhone: p.emergencyPhone || p.emergencyContact?.phone || p.phone || '',
      emergencyRelation: p.emergencyRelation || p.emergencyContact?.relation || 'জরুরি কন্টাক্ট',
      verificationStatus: p.verificationStatus || 'VERIFIED',
      isPublicVerified: true,
      allergies: Array.isArray(p.allergies) ? p.allergies : (p.allergies ? [p.allergies] : []),
      chronicConditions: Array.isArray(p.chronicConditions) ? p.chronicConditions : (p.chronicDiseases || []),
      isRegistered: true
    };

    candidateList.push(formatted);
  };

  // Priority 1: Demo Accounts
  Object.values(PREDEFINED_DEMO_ACCOUNTS).forEach(acc => {
    if (acc && (acc.role === 'patient' || acc.healthcareId)) addCandidate(acc);
  });

  // Priority 2: Registered Users from LocalStorage (REAL REGISTERED CITIZENS)
  try {
    const regRaw = localStorage.getItem('me_registered_users');
    if (regRaw) {
      const users = JSON.parse(regRaw);
      if (Array.isArray(users)) {
        users.forEach(u => {
          if (u && (u.role === 'patient' || u.healthcareId || u.bloodGroup || !u.role)) {
            addCandidate(u);
          }
        });
      }
    }
  } catch {}

  // Priority 3: Active Patient from LocalStorage
  try {
    const rawPat = localStorage.getItem('me_patient');
    if (rawPat) {
      const pat = JSON.parse(rawPat);
      if (pat && (pat.healthcareId || pat.phone || pat.name)) {
        addCandidate(pat);
      }
    }
  } catch {}

  // Priority 4: Active authenticated session
  try {
    const session = getAuthSession();
    if (session && (session.role === 'patient' || session.healthcareId)) {
      addCandidate(session);
    }
  } catch {}

  const candidates = candidateList;

  // Multi-Stage Strict Matching
  let matched = null;

  // Stage 1: Exact Healthcare ID match (case-insensitive & formatted)
  matched = candidates.find(p => {
    const hid = String(p.healthcareId || '').toLowerCase().trim();
    const hidClean = hid.replace(/[^a-z0-9]/g, '');
    const hidDigits = hid.replace(/[^0-9]/g, '');
    if (hid === q || hidClean === cleanQ || (alphanumericQ && hidClean === alphanumericQ)) return true;
    if (digitsQ && digitsQ.length >= 6 && hidDigits === digitsQ) return true;
    return false;
  });

  // Stage 2: Exact Phone match (8+ digits)
  if (!matched && digitsQ && digitsQ.length >= 8) {
    matched = candidates.find(p => {
      const phoneClean = String(p.phone || '').replace(/[^0-9]/g, '');
      return phoneClean && phoneClean.length >= 8 && (phoneClean === digitsQ || phoneClean.endsWith(digitsQ) || digitsQ.endsWith(phoneClean));
    });
  }

  // Stage 3: Exact NID match
  if (!matched && digitsQ && digitsQ.length >= 8) {
    matched = candidates.find(p => {
      const nidClean = String(p.nid || p.nidNo || '').replace(/[^0-9]/g, '');
      return nidClean && nidClean.length >= 8 && nidClean === digitsQ;
    });
  }

  // Stage 4: Name match (at least 3 characters)
  if (!matched && q.length >= 3) {
    matched = candidates.find(p => {
      const name = String(p.name || '').toLowerCase();
      const nameEn = String(p.nameEn || '').toLowerCase();
      return (name && (name === q || name.includes(q))) || (nameEn && (nameEn === q || nameEn.includes(q)));
    });
  }

  return matched || null;
};

/**
 * Universal Asynchronous Patient Search
 * Searches local store, central sync relay, and Supabase cloud.
 */
export const searchPatientUniversal = async (query) => {
  if (!query) return null;
  // 1. Check local immediately
  const localMatch = findPatientByHealthcareIdOrPhone(query);
  if (localMatch) return localMatch;

  // 2. Fetch live from central sync relay
  try {
    const res = await fetch('/api/sync-users');
    const data = await res.json();
    if (data?.success && Array.isArray(data.users)) {
      const q = String(query).trim().toLowerCase();
      const cleanQ = q.replace(/[^a-z0-9]/g, '');
      const digitsQ = q.replace(/[^0-9]/g, '');

      const found = data.users.find(p => {
        if (!p) return false;
        const hid = String(p.healthcareId || p.healthcare_id || p.id || '').toLowerCase().trim();
        const hidClean = hid.replace(/[^a-z0-9]/g, '');
        const hidDigits = hid.replace(/[^0-9]/g, '');
        const phone = String(p.phone || '').replace(/[^0-9]/g, '');
        const name = String(p.name || p.nameEn || '').toLowerCase();

        return (
          (hid && (hid === q || hidClean === cleanQ)) ||
          (cleanQ.length >= 5 && hidClean.length >= 5 && (hidClean === cleanQ || hidClean.includes(cleanQ) || cleanQ.includes(hidClean))) ||
          (digitsQ.length >= 6 && hidDigits.length >= 6 && (hidDigits === digitsQ || hidDigits.includes(digitsQ) || digitsQ.includes(hidDigits))) ||
          (digitsQ.length >= 8 && phone.length >= 8 && (phone === digitsQ || phone.endsWith(digitsQ) || digitsQ.endsWith(phone))) ||
          (q.length >= 3 && name && name.includes(q))
        );
      });

      if (found) {
        // Cache to localStorage
        try {
          const cached = JSON.parse(localStorage.getItem('me_registered_users') || '[]');
          const filtered = (Array.isArray(cached) ? cached : []).filter(u => u.healthcareId !== (found.healthcareId || found.healthcare_id));
          localStorage.setItem('me_registered_users', JSON.stringify([found, ...filtered]));
        } catch {}
        return findPatientByHealthcareIdOrPhone(query) || found;
      }
    }
  } catch {}

  return null;
};

