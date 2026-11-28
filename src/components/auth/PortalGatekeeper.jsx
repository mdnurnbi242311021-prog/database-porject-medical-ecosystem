import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  User, 
  KeyRound, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  Building2, 
  Stethoscope, 
  FlaskConical, 
  Pill, 
  HeartHandshake, 
  LogOut,
  ChevronRight,
  RefreshCw,
  Home,
  Mail,
  Phone,
  Calendar,
  CreditCard,
  MapPin,
  FileCheck2,
  Award,
  Activity,
  Bed,
  Sparkles,
  Layers,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { isRoleAuthorized } from '../../lib/authStore';

const PORTAL_METADATA = {
  patient: {
    title: 'রোগী পোর্টাল ও ডিজিটাল হেলথ রেকর্ড',
    titleEn: 'National Citizen Health Portal & EHR',
    subtitle: 'স্মার্ট হেলথ কার্ড, ডিজিটাল প্রেসক্রিপশন, ল্যাব টেস্ট রিপোর্ট এবং লাইভ স্বাস্থ্যসেবা অ্যাক্সেস করুন।',
    icon: User,
    color: '#7928ca',
    bg: '#f3e8ff',
    badge: 'DGHS ন্যাশনাল পেশেন্ট আইডি ভেরিফায়েড',
    loginLabel: 'মোবাইল নম্বর অথবা Healthcare ID',
    loginPlaceholder: 'মোবাইল নম্বর (যেমন: 017XXXXXXXX) অথবা Healthcare ID',
    authHint: 'নিবন্ধনকৃত মোবাইল নম্বর ও পাসওয়ার্ড দিয়ে আপনার স্বাস্থ্য প্রোফাইলে প্রবেশ করুন।'
  },
  doctor: {
    title: 'চিকিৎসক পোর্টাল ও প্রেসক্রিপশন হাব',
    titleEn: 'Doctor Chamber & Clinical EHR Suite',
    subtitle: 'BMDC নিবন্ধিত চিকিৎসকদের জন্য ডিজিটাল প্রেসক্রিপশন, রোগীর ইতিহাস ও চেম্বার শিডিউল ম্যানেজমেন্ট।',
    icon: Stethoscope,
    color: '#0284c7',
    bg: '#e0f2fe',
    badge: 'BMDC রেজিস্টার্ড মেডিকেল প্র্যাকটিশনার সিকিউরড',
    loginLabel: 'মোবাইল নম্বর, BMDC রেজিস্ট্রেশন নম্বর অথবা ইমেইল',
    loginPlaceholder: '01819000002 / BMDC-88412 / dr.name@medieco.gov.bd',
    authHint: 'আপনার মোবাইল নম্বর, BMDC সনদ নম্বর অথবা ইমেইল ও পাসওয়ার্ড দিয়ে চেম্বার ওয়ার্কস্পেসে প্রবেশ করুন।'
  },
  pharmacy: {
    title: 'মডেল ফার্মেসি ও ওষুধ বিতরণ (PMS)',
    titleEn: 'DGDA Model Pharmacy & Dispensing Management',
    subtitle: 'DGDA অনুমোদিত মডেল ফার্মেসি ইনভেন্টরি, কিউআর প্রেসক্রিপশন যাচাই ও ডিজিটাল ক্যাশ মেমো।',
    icon: Pill,
    color: '#0891b2',
    bg: '#ecfeff',
    badge: 'DGDA ড্রাগ লাইসেন্স ও ক্যাটাগরি-এ এক্রিডিটেড',
    loginLabel: 'DGDA ড্রাগ লাইসেন্স নম্বর অথবা মোবাইল',
    loginPlaceholder: 'DGDA-XXXXX অথবা 01XXXXXXXXX',
    authHint: 'ঔষধ প্রশাসন অধিদপ্তরের লাইসেন্স কোড দিয়ে ফার্মেসি পিএমএস সিস্টেমে লগইন করুন।'
  },
  diagnostic: {
    title: 'ডায়াগনস্টিক ল্যাব ও প্যাথলজি এলআইএমএস',
    titleEn: 'Diagnostic LIMS & Automated Pathology Suite',
    subtitle: 'বারকোড স্যাম্পল কালেকশন, অ্যানালাইজার রেজাল্ট এন্ট্রি ও ডিজিটাল সাইনযুক্ত টেস্ট রিপোর্ট প্ল্যাটফর্ম।',
    icon: FlaskConical,
    color: '#059669',
    bg: '#ecfdf5',
    badge: 'ISO 15189 ও DGHS ল্যাবরেটরি লাইসেন্স ভেরিফায়েড',
    loginLabel: 'DGHS ল্যাব লাইসেন্স নম্বর অথবা অফিসিয়াল ইমেইল',
    loginPlaceholder: 'LAB-XXXXX অথবা lab@center.gov.bd',
    authHint: 'স্বাস্থ্য অধিদপ্তরের ল্যাব রেজিস্ট্রেশন নম্বর দিয়ে ডায়াগনস্টিক পোর্টাল এক্সেস করুন।'
  },
  hospital: {
    title: 'হাসপাতাল তথ্য ও ইনপেশেন্ট ম্যানেজমেন্ট (HIS)',
    titleEn: 'Hospital Information System (HIS)',
    subtitle: 'ইমার্জেন্সি ট্রায়াজ, ইনপেশেন্ট বেড বণ্টন, ডাক্তার রোস্টার ও সেন্ট্রাল হসপিটাল কেয়ার প্ল্যাটফর্ম।',
    icon: Building2,
    color: '#2563eb',
    bg: '#eff6ff',
    badge: 'DGHS টারশিয়ারি কেয়ার হসপিটাল লাইসেন্স সিকিউরড',
    loginLabel: 'সরকারি হাসপাতাল কোড অথবা অফিসিয়াল ইমেইল',
    loginPlaceholder: 'HIS-XXXXX অথবা info@hospital.org',
    authHint: 'হাসপাতাল অথরাইজড অ্যাডমিন কোড বা ইমেইল দিয়ে এইচআইএস সিস্টেমে প্রবেশ করুন।'
  },
  admin: {
    title: 'জাতীয় মেডিকেল ইকোসিস্টেম কেন্দ্রীয় প্রশাসন',
    titleEn: 'Central Health Ecosystem Administration & Audit',
    subtitle: 'সারাদেশের ডাক্তার, ফার্মেসি, ডায়াগনস্টিক সেন্টার ও হাসপাতালের লাইসেন্স অনুমোদন এবং অডিট লগ মনিটরিং।',
    icon: ShieldCheck,
    color: '#4f46e5',
    bg: '#eef2ff',
    badge: 'DGHS স্বাস্থ্য মন্ত্রণালয় সুপার-অ্যাডমিন সিকিউরড',
    loginLabel: 'অফিসিয়াল গভঃ অ্যাডমিন ইমেইল',
    loginPlaceholder: 'admin@medieco.gov.bd',
    authHint: 'জাতীয় মেডিকেল ইকোসিস্টেম সেন্ট্রাল অ্যাডমিনিস্ট্রেটর পোর্টাল সিকিউরড অ্যাক্সেস।'
  },
  blood: {
    title: 'জাতীয় ব্লাড ডোনেশন ও ট্রান্সফিউশন হাব',
    titleEn: 'National Blood Network & Donor Registry',
    subtitle: 'জরুরি রক্তদাতা অনুসন্ধান, ব্লাড ব্যাংক ইনভেন্টরি ও ট্রান্সফিউশন রিকুইজিশন প্ল্যাটফর্ম।',
    icon: HeartHandshake,
    color: '#ef4444',
    bg: '#fef2f2',
    badge: 'DGHS ন্যাশনাল ব্লাড ট্রান্সফিউশন নেটওয়ার্ক ভেরিফায়েড',
    loginLabel: 'মোবাইল নম্বর অথবা রক্তদাতা আইডি',
    loginPlaceholder: '01711000001 অথবা 01XXXXXXXXX',
    authHint: 'নিবন্ধনকৃত মোবাইল নম্বর ও পাসওয়ার্ড দিয়ে ব্লাড নেটওয়ার্কে প্রবেশ করুন।'
  }
};

export default function PortalGatekeeper({ 
  requiredRole = 'patient', 
  children, 
  onSwitchToHome, 
  onSwitchToPortal 
}) {
  const { 
    currentUser, 
    loginUser, 
    registerUser, 
    logoutUser 
  } = useEcosystem();

  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  const [error, setError] = useState('');
  const [successNotice, setSuccessNotice] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Common Login State
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  // Universal Registration States
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [address, setAddress] = useState('');
  const [district, setDistrict] = useState('ঢাকা (Dhaka)');

  // Role-Specific Fields: Patient & Blood
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('পুরুষ');
  const [bloodGroup, setBloodGroup] = useState('B+');
  const [nidNo, setNidNo] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [signature, setSignature] = useState('');
  const [allergiesText, setAllergiesText] = useState('');
  const [bloodDonationOptIn, setBloodDonationOptIn] = useState(false);

  // Role-Specific Fields: Doctor
  const [bmdcReg, setBmdcReg] = useState('');
  const [doctorTitle, setDoctorTitle] = useState('ডাঃ (Dr.)');
  const [specialty, setSpecialty] = useState('ইন্টারনাল মেডিসিন ও কার্ডিওলজি');
  const [degrees, setDegrees] = useState('MBBS, FCPS, MD');
  const [workplace, setWorkplace] = useState('');
  const [consultationFee, setConsultationFee] = useState('1000');

  // Role-Specific Fields: Pharmacy
  const [pharmacyName, setPharmacyName] = useState('');
  const [drugLicenseNo, setDrugLicenseNo] = useState('');
  const [pharmacistName, setPharmacistName] = useState('');
  const [pcbRegNo, setPcbRegNo] = useState('');
  const [outletCode, setOutletCode] = useState('');

  // Role-Specific Fields: Diagnostic Lab
  const [labName, setLabName] = useState('');
  const [labLicenseNo, setLabLicenseNo] = useState('');
  const [accreditation, setAccreditation] = useState('ISO 15189:2022 Accredited');
  const [pathologistName, setPathologistName] = useState('');

  // Role-Specific Fields: Hospital
  const [hospitalName, setHospitalName] = useState('');
  const [hospitalCode, setHospitalCode] = useState('');
  const [hospitalType, setHospitalType] = useState('টারশিয়ারি কেয়ার সুপার স্পেশালিটি হাসপাতাল');
  const [bedCapacity, setBedCapacity] = useState('250');
  const [directorName, setDirectorName] = useState('');
  const [hotline, setHotline] = useState('');

  const meta = PORTAL_METADATA[requiredRole] || PORTAL_METADATA.patient;
  const IconComponent = meta.icon;

  const activeUser = currentUser || (typeof window !== 'undefined' ? (function() {
    try {
      const s = localStorage.getItem('me_auth_session');
      return s ? JSON.parse(s) : null;
    } catch { return null; }
  })() : null);

  const isAuthorized = isRoleAuthorized(activeUser, requiredRole);

  // Quick 1-Click Instant Demo Login
  const handleQuickDemoLogin = (customId = null, customPass = null) => {
    let demoId = customId;
    let demoPass = customPass || '123456';
    
    if (!demoId) {
      if (requiredRole === 'patient') demoId = '01711000001';
      else if (requiredRole === 'doctor') demoId = 'BMDC-88412';
      else if (requiredRole === 'pharmacy') demoId = 'DGDA-99201';
      else if (requiredRole === 'diagnostic') demoId = 'LAB-40112';
      else if (requiredRole === 'hospital') demoId = 'HIS-10023';
      else if (requiredRole === 'blood') demoId = '01711000001';
      else if (requiredRole === 'admin') {
        demoId = 'admin@medieco.gov.bd';
        demoPass = 'admin123';
      }
    }

    setIdentifier(demoId);
    setPassword(demoPass);
    setIsLoading(true);
    setError('');

    setTimeout(async () => {
      try {
        const res = await loginUser({
          identifier: demoId,
          password: demoPass,
          role: requiredRole
        });

        if (res && !res.success) {
          setError(res.message || 'ডেমো লগইন ব্যর্থ হয়েছে।');
        } else if (res && res.success) {
          setError('');
          if (onSwitchToPortal) onSwitchToPortal(requiredRole);
        }
      } catch (err) {
        setError(err?.message || 'Login error occurred. সঠিক তথ্য দিয়ে চেষ্টা করুন।');
      } finally {
        setIsLoading(false);
      }
    }, 200);
  };

  // Handle Manual Authentication Login
  const handleLogin = (e) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setError('দয়া করে আপনার রেজিস্ট্রেশন নম্বর, মোবাইল অথবা ইমেইল প্রদান করুন।');
      return;
    }
    if (!password.trim()) {
      setError('দয়া করে অ্যাকাউন্টের পাসওয়ার্ড প্রদান করুন।');
      return;
    }

    setIsLoading(true);
    setError('');

    setTimeout(async () => {
      try {
        const res = await loginUser({
          identifier: identifier.trim(),
          password: password.trim(),
          role: requiredRole
        });

        if (res && !res.success) {
          setError(res.message || 'ব্যবহারকারী পাওয়া যায়নি বা পাসওয়ার্ড ভুল হয়েছে। সঠিক তথ্য প্রদান করুন।');
        } else if (res && res.success) {
          setError('');
          if (onSwitchToPortal) onSwitchToPortal(requiredRole);
        }
      } catch (err) {
        setError(err?.message || 'Login error occurred. সঠিক তথ্য দিয়ে চেষ্টা করুন।');
      } finally {
        setIsLoading(false);
      }
    }, 250);
  };

  // Handle Realistic Multi-Field Entity Registration
  const handleRegister = (e) => {
    e.preventDefault();
    setError('');

    // Common Validation
    if (!regPassword || regPassword.length < 6) {
      setError('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।');
      return;
    }
    if (regPassword !== confirmPassword) {
      setError('পাসওয়ার্ড ও কনফার্ম পাসওয়ার্ড মিলছে না।');
      return;
    }

    setIsLoading(true);

    setTimeout(async () => {
      let regPayload = {};

      if (requiredRole === 'patient') {
        if (!fullName.trim() || !phone.trim()) {
          setError('দয়া করে রোগীর পূর্ণ নাম এবং মোবাইল নম্বর প্রদান করুন।');
          setIsLoading(false);
          return;
        }
        const generatedHealthcareId = `ME-BD-${Math.floor(10000000 + Math.random() * 90000000)}`;
        regPayload = {
          name: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          password: regPassword,
          role: 'patient',
          healthcareId: generatedHealthcareId,
          identifier: phone.trim(),
          dob: dob || '1995-01-01',
          gender,
          bloodGroup,
          signature: signature || '',
          isDonor: bloodDonationOptIn,
          bloodDonationOptIn,
          nid: nidNo,
          emergencyContact: { phone: emergencyPhone || phone.trim() },
          address: `${address ? address + ', ' : ''}${district}`,
          district,
          allergies: allergiesText ? allergiesText.split(',').map(s => s.trim()).filter(Boolean) : ['কোনো অ্যালার্জি নেই'],
          verificationStatus: 'VERIFIED'
        };
      } else if (requiredRole === 'doctor') {
        if (!fullName.trim() || !bmdcReg.trim() || !phone.trim()) {
          setError('দয়া করে ডাক্তারের নাম, BMDC নম্বর এবং মোবাইল প্রদান করুন।');
          setIsLoading(false);
          return;
        }
        regPayload = {
          name: `${doctorTitle} ${fullName.trim()}`,
          phone: phone.trim(),
          email: email.trim() || `dr.${fullName.toLowerCase().replace(/\s+/g, '')}@medieco.gov.bd`,
          password: regPassword,
          role: 'doctor',
          bmdcReg: bmdcReg.trim(),
          identifier: bmdcReg.trim(),
          specialty,
          degrees: degrees || 'MBBS',
          hospital: workplace || 'সেন্ট্রাল মেডিকেল সার্ভিস',
          chamber: workplace || 'স্পেশালাইজড চেম্বার',
          consultationFee: parseInt(consultationFee) || 1000,
          district,
          address: `${address ? address + ', ' : ''}${district}`,
          visitingHours: 'বিকেল ৫:০০ - রাত ৯:০০ (শনি-বৃহস্পতি)',
          avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(fullName)}`,
          verificationStatus: 'PENDING_APPROVAL',
          verification_status: 'PENDING',
          is_verified: false,
          clinical_access: false
        };
      } else if (requiredRole === 'pharmacy') {
        const finalPharmaPhone = (phone || '').trim();
        if (!pharmacyName.trim() || !drugLicenseNo.trim() || !finalPharmaPhone) {
          setError('দয়া করে ফার্মেসির নাম, DGDA লাইসেন্স এবং মোবাইল নম্বর প্রদান করুন।');
          setIsLoading(false);
          return;
        }
        regPayload = {
          name: pharmacyName.trim(),
          drugLicenseNo: drugLicenseNo.trim(),
          identifier: drugLicenseNo.trim(),
          chiefPharmacist: pharmacistName.trim() || 'নিবন্ধিত ফার্মাসিস্ট',
          pharmacistRegNo: pcbRegNo.trim() || 'PCB-A-PENDING',
          outletCode: outletCode.trim() || `OUT-${Math.floor(1000 + Math.random() * 9000)}`,
          phone: finalPharmaPhone,
          email: email.trim(),
          password: regPassword,
          role: 'pharmacy',
          address: `${address ? address + ', ' : ''}${district}`,
          district,
          verificationStatus: 'PENDING_APPROVAL'
        };
      } else if (requiredRole === 'diagnostic') {
        const finalLabPhone = (phone || '').trim();
        if (!labName.trim() || !labLicenseNo.trim() || !finalLabPhone) {
          setError('দয়া করে ডায়াগনস্টিক সেন্টারের নাম, DGHS লাইসেন্স এবং মোবাইল প্রদান করুন।');
          setIsLoading(false);
          return;
        }
        regPayload = {
          name: labName.trim(),
          licenseNo: labLicenseNo.trim(),
          identifier: labLicenseNo.trim(),
          accreditation,
          chiefPathologist: pathologistName.trim() || 'হেড অব প্যাথলজি',
          phone: finalLabPhone,
          email: email.trim(),
          password: regPassword,
          role: 'diagnostic',
          address: `${address ? address + ', ' : ''}${district}`,
          district,
          verificationStatus: 'PENDING_APPROVAL'
        };
      } else if (requiredRole === 'hospital') {
        const finalHospitalPhone = (hotline || phone || '').trim();
        if (!hospitalName.trim() || !hospitalCode.trim() || !finalHospitalPhone) {
          setError('দয়া করে হাসপাতালের নাম, DGHS কোড এবং মোবাইল/জরুরি হটলাইন নম্বর প্রদান করুন।');
          setIsLoading(false);
          return;
        }
        regPayload = {
          name: hospitalName.trim(),
          licenseNo: hospitalCode.trim(),
          identifier: hospitalCode.trim(),
          type: hospitalType,
          bedCapacity: parseInt(bedCapacity) || 150,
          director: directorName.trim() || 'মেডিকেল সুপারিনটেনডেন্ট',
          emergencyHotline: finalHospitalPhone,
          phone: finalHospitalPhone,
          email: email.trim(),
          password: regPassword,
          role: 'hospital',
          address: `${address ? address + ', ' : ''}${district}`,
          district,
          verificationStatus: 'PENDING_APPROVAL'
        };
      } else if (requiredRole === 'blood') {
        if (!fullName.trim() || !phone.trim()) {
          setError('দয়া করে রক্তদাতার সম্পূর্ণ নাম ও মোবাইল নম্বর প্রদান করুন।');
          setIsLoading(false);
          return;
        }
        regPayload = {
          name: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          identifier: phone.trim(),
          password: regPassword,
          role: 'blood',
          bloodGroup,
          district,
          totalDonations: 0,
          availabilityStatus: 'AVAILABLE',
          verificationStatus: 'VERIFIED',
          address: `${address ? address + ', ' : ''}${district}`
        };
      } else if (requiredRole === 'admin') {
        if (!email.trim() || !fullName.trim()) {
          setError('দয়া করে অফিসিয়াল অ্যাডমিন ইমেইল ও নাম প্রদান করুন।');
          setIsLoading(false);
          return;
        }
        regPayload = {
          name: fullName.trim(),
          email: email.trim(),
          identifier: email.trim(),
          password: regPassword,
          role: 'admin',
          phone: phone.trim(),
          verificationStatus: 'SUPER_ADMIN'
        };
      }

      try {
        const res = await registerUser(regPayload);
        if (res && !res.success) {
          setError(res.error || res.message || 'নিবন্ধন সম্পন্ন করা যায়নি। পুনরায় চেষ্টা করুন।');
        } else if (res && res.success) {
          setError('');
          setSuccessNotice('নিবন্ধন সফল হয়েছে! স্বয়ংক্রিয়ভাবে পোর্টালে যুক্ত হচ্ছে...');
          if (onSwitchToPortal) onSwitchToPortal(requiredRole);
        }
      } catch (err) {
        setError('নিবন্ধন সম্পন্ন করা যায়নি।');
      } finally {
        setIsLoading(false);
      }
    }, 300);
  };

  // -------------------------------------------------------------
  // 1. AUTHENTICATED STATE: Render Portal Dashboard + Clean Header
  // -------------------------------------------------------------
  if (isAuthorized) {
    const isPendingApproval = Boolean(
      activeUser &&
      activeUser.role !== 'patient' &&
      activeUser.role !== 'admin' &&
      (
        activeUser.verificationStatus === 'PENDING_APPROVAL' ||
        activeUser.verificationStatus === 'PENDING_VERIFICATION' ||
        activeUser.verificationStatus === 'PENDING' ||
        activeUser.verification_status === 'PENDING' ||
        activeUser.is_verified === false ||
        activeUser.isVerified === false
      )
    );

    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#FAF9FD' }}>
        {/* Prominent Pending DGHS Approval Notice Bar (Informational Only) */}
        {isPendingApproval && (
          <div 
            style={{
              background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
              borderBottom: '1.5px solid #fde68a',
              padding: '0.65rem 1.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              boxShadow: '0 2px 10px rgba(245, 158, 11, 0.08)',
              position: 'relative',
              zIndex: 900
            }}
          >
            <div 
              style={{ 
                width: '34px', 
                height: '34px', 
                borderRadius: '10px', 
                background: 'linear-gradient(135deg, #f59e0b, #d97706)', 
                color: '#ffffff', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(217, 119, 6, 0.25)',
                flexShrink: 0
              }}
            >
              <AlertCircle size={20} />
            </div>
            <div>
              <span style={{ fontSize: '0.88rem', fontWeight: '900', color: '#92400e' }}>
                অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে — সেন্ট্রাল DGHS অ্যাডমিন অনুমোদনের অপেক্ষমাণ (Pending Approval):
              </span>{' '}
              <span style={{ fontSize: '0.8rem', color: '#b45309' }}>
                নিরাপত্তা ও লাইসেন্স যাচাইয়ের জন্য আবেদনটি জাতীয় অ্যাডমিন পোর্টালে পাঠানো হয়েছে। অ্যাডমিন অনুমোদন (Approve) করার পর সকল প্রেসক্রিপশন ও ক্লিনিক্যাল সার্ভিস সক্রিয় হবে।
              </span>
            </div>
          </div>
        )}

        {/* Portal Child Body */}
        <div style={{ flex: 1, position: 'relative' }}>
          {children}
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // 2. UNAUTHENTICATED STATE: Clean Light-Themed Access Gateway
  // -------------------------------------------------------------
  return (
    <div 
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #FAF9FD 0%, #F5F1FC 40%, #FAF9FD 100%)',
        color: '#0f172a',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2.5rem 1.25rem',
        fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
        position: 'relative'
      }}
    >
      {/* Background Subtle Ambient Glows */}
      <div 
        style={{
          position: 'absolute',
          top: '10%',
          left: '15%',
          width: '350px',
          height: '350px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(147, 51, 234, 0.06) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} 
      />
      <div 
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '15%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(192, 38, 211, 0.05) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} 
      />

      {/* Main Glassmorphic White Container */}
      <div 
        style={{
          width: '100%',
          maxWidth: authMode === 'register' ? '680px' : '520px',
          background: '#ffffff',
          border: '1.5px solid rgba(147, 51, 234, 0.12)',
          borderRadius: '28px',
          padding: '2.5rem',
          boxShadow: '0 25px 50px -12px rgba(121, 40, 202, 0.08), 0 0 0 1px rgba(147, 51, 234, 0.04)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.75rem',
          position: 'relative',
          zIndex: 1,
          transition: 'all 0.3s ease'
        }}
      >
        {/* Top Header Section */}
        <div style={{ textAlign: 'center' }}>
          <div 
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '20px',
              background: `linear-gradient(135deg, ${meta.color} 0%, #c026d3 100%)`,
              margin: '0 auto 1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 10px 25px ${meta.color}35`,
              color: '#ffffff'
            }}
          >
            <IconComponent size={32} />
          </div>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', background: '#f5f3ff', color: '#7928ca', padding: '0.35rem 0.9rem', borderRadius: '999px', fontSize: '0.76rem', fontWeight: '800', border: '1px solid #ddd6fe', marginBottom: '0.75rem' }}>
            <ShieldCheck size={14} color="#9333ea" />
            <span>{meta.badge}</span>
          </div>

          <h1 style={{ fontSize: '1.65rem', fontWeight: '900', color: '#0f172a', margin: '0.2rem 0 0.4rem', letterSpacing: '-0.02em', lineHeight: 1.25 }}>
            {meta.title}
          </h1>
          <p style={{ fontSize: '0.88rem', color: '#64748b', margin: 0, lineHeight: 1.5, maxWidth: '480px', marginLeft: 'auto', marginRight: 'auto' }}>
            {meta.subtitle}
          </p>
        </div>

        {/* Tab Switcher: Login vs Register */}
        <div 
          style={{ 
            display: 'flex', 
            background: '#f8fafc', 
            borderRadius: '16px', 
            padding: '0.35rem',
            border: '1px solid #e2e8f0'
          }}
        >
          <button
            type="button"
            onClick={() => { setAuthMode('login'); setError(''); setSuccessNotice(''); }}
            style={{
              flex: 1,
              padding: '0.65rem',
              borderRadius: '12px',
              border: 'none',
              background: authMode === 'login' ? 'linear-gradient(135deg, #7928ca 0%, #9333ea 100%)' : 'transparent',
              color: authMode === 'login' ? '#ffffff' : '#64748b',
              fontSize: '0.88rem',
              fontWeight: '800',
              cursor: 'pointer',
              transition: 'all 0.2s',
              boxShadow: authMode === 'login' ? '0 4px 12px rgba(121, 40, 202, 0.25)' : 'none'
            }}
          >
            লগইন (Sign In)
          </button>
          
          <button
            type="button"
            onClick={() => { setAuthMode('register'); setError(''); setSuccessNotice(''); }}
            style={{
              flex: 1,
              padding: '0.65rem',
              borderRadius: '12px',
              border: 'none',
              background: authMode === 'register' ? 'linear-gradient(135deg, #7928ca 0%, #9333ea 100%)' : 'transparent',
              color: authMode === 'register' ? '#ffffff' : '#64748b',
              fontSize: '0.88rem',
              fontWeight: '800',
              cursor: 'pointer',
              transition: 'all 0.2s',
              boxShadow: authMode === 'register' ? '0 4px 12px rgba(121, 40, 202, 0.25)' : 'none'
            }}
          >
            নতুন নিবন্ধন (Register)
          </button>
        </div>

        {/* Alerts & Feedback */}
        {error && (
          <div 
            style={{
              background: '#fef2f2',
              border: '1.5px solid #fecaca',
              borderRadius: '14px',
              padding: '0.85rem 1.1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              color: '#b91c1c',
              fontSize: '0.85rem',
              fontWeight: '700'
            }}
          >
            <AlertCircle size={18} color="#dc2626" />
            <span>{error}</span>
          </div>
        )}

        {successNotice && (
          <div 
            style={{
              background: '#ecfdf5',
              border: '1.5px solid #a7f3d0',
              borderRadius: '14px',
              padding: '0.85rem 1.1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              color: '#065f46',
              fontSize: '0.85rem',
              fontWeight: '700'
            }}
          >
            <CheckCircle2 size={18} color="#059669" />
            <span>{successNotice}</span>
          </div>
        )}

        {/* -------------------------------------------------------------
            TAB 1: SIGN IN FORM
           ------------------------------------------------------------- */}
        {authMode === 'login' && (
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '800', color: '#334155', marginBottom: '0.45rem' }}>
                {meta.loginLabel} <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <div style={{ position: 'relative' }}>
                <input 
                  type="text"
                  placeholder={meta.loginPlaceholder}
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '0.8rem 1rem 0.8rem 2.75rem',
                    borderRadius: '14px',
                    border: '1.5px solid #cbd5e1',
                    background: '#f8fafc',
                    color: '#0f172a',
                    fontSize: '0.92rem',
                    fontWeight: '600',
                    outline: 'none',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.2s, box-shadow 0.2s'
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#9333ea'; e.target.style.boxShadow = '0 0 0 3px rgba(147, 51, 234, 0.15)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#cbd5e1'; e.target.style.boxShadow = 'none'; }}
                />
                <User size={18} color="#64748b" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
                <label style={{ fontSize: '0.82rem', fontWeight: '800', color: '#334155' }}>
                  পাসওয়ার্ড (Password) <span style={{ color: '#ef4444' }}>*</span>
                </label>
                <span style={{ fontSize: '0.75rem', color: '#7928ca', fontWeight: '700', cursor: 'pointer' }}>
                  পাসওয়ার্ড ভুলে গেছেন?
                </span>
              </div>
              <div style={{ position: 'relative' }}>
                <input 
                  type="password"
                  placeholder="আপনার অ্যাকাউন্টের পাসওয়ার্ড দিন..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '0.8rem 1rem 0.8rem 2.75rem',
                    borderRadius: '14px',
                    border: '1.5px solid #cbd5e1',
                    background: '#f8fafc',
                    color: '#0f172a',
                    fontSize: '0.92rem',
                    fontWeight: '600',
                    outline: 'none',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.2s, box-shadow 0.2s'
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#9333ea'; e.target.style.boxShadow = '0 0 0 3px rgba(147, 51, 234, 0.15)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#cbd5e1'; e.target.style.boxShadow = 'none'; }}
                />
                <Lock size={18} color="#64748b" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
              </div>
            </div>

            <div style={{ fontSize: '0.78rem', color: '#64748b', background: '#f8fafc', padding: '0.65rem 0.9rem', borderRadius: '10px', border: '1px solid #f1f5f9' }}>
              💡 {meta.authHint}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              style={{
                background: 'linear-gradient(135deg, #7928ca 0%, #9333ea 50%, #c026d3 100%)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '14px',
                padding: '0.9rem 1.5rem',
                fontSize: '0.95rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                boxShadow: '0 4px 18px rgba(147, 51, 234, 0.35)',
                transition: 'all 0.2s',
                marginTop: '0.35rem'
              }}
            >
              {isLoading ? <RefreshCw size={18} className="animate-spin" /> : <KeyRound size={18} />}
              <span>পোর্টাল লগইন করুন (Access Workspace) →</span>
            </button>

            {/* Quick 1-Click Instant Demo Login Helper */}
            <div 
              style={{
                marginTop: '0.5rem',
                padding: '0.9rem',
                background: '#f8fafc',
                border: '1.5px dashed #cbd5e1',
                borderRadius: '16px',
                textAlign: 'center'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', color: '#475569', fontSize: '0.78rem', fontWeight: '800', marginBottom: '0.45rem' }}>
                <Sparkles size={14} color="#7928ca" />
                <span>টেস্ট ও প্রিভিউ: ১-ক্লিক ডেমো অ্যাকাউন্ট লগইন</span>
              </div>
              <button
                type="button"
                onClick={() => handleQuickDemoLogin()}
                style={{
                  width: '100%',
                  background: '#ffffff',
                  color: '#1e1b4b',
                  border: '1px solid #e2e8f0',
                  borderRadius: '10px',
                  padding: '0.55rem 0.85rem',
                  fontSize: '0.8rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                  transition: 'all 0.2s'
                }}
              >
                <span>⚡ {meta.title.split(' ')[0]} টেস্ট অ্যাকাউন্টে প্রবেশ করুন</span>
              </button>
            </div>
          </form>
        )}

        {/* -------------------------------------------------------------
            TAB 2: REALISTIC MULTI-FIELD REGISTRATION FORMS
           ------------------------------------------------------------- */}
        {authMode === 'register' && (
          <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            
            {/* 1. PATIENT REGISTRATION FORM */}
            {requiredRole === 'patient' && (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      রোগীর সম্পূর্ণ নাম <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input 
                      type="text"
                      placeholder="যেমনঃ মোঃ আরিফুল ইসলাম"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      className="portal-input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      মোবাইল নম্বর <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input 
                      type="tel"
                      placeholder="মোবাইল নম্বর (যেমন: 017XXXXXXXX)"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="portal-input"
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      জন্ম তারিখ (DOB)
                    </label>
                    <input 
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="portal-input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      লিঙ্গ (Gender)
                    </label>
                    <select 
                      value={gender} 
                      onChange={(e) => setGender(e.target.value)}
                      className="portal-input"
                    >
                      <option value="পুরুষ">পুরুষ (Male)</option>
                      <option value="মহিলা">মহিলা (Female)</option>
                      <option value="অন্যান্য">অন্যান্য (Other)</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      রক্তের গ্রুপ
                    </label>
                    <select 
                      value={bloodGroup} 
                      onChange={(e) => setBloodGroup(e.target.value)}
                      className="portal-input"
                    >
                      {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => (
                        <option key={bg} value={bg}>{bg}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      জাতীয় পরিচয়পত্র / জন্ম নিবন্ধন
                    </label>
                    <input 
                      type="text"
                      placeholder="NID বা জন্ম সনদ নম্বর"
                      value={nidNo}
                      onChange={(e) => setNidNo(e.target.value)}
                      className="portal-input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      জরুরি যোগাযোগ নম্বর (Emergency)
                    </label>
                    <input 
                      type="tel"
                      placeholder="01XXXXXXXXX"
                      value={emergencyPhone}
                      onChange={(e) => setEmergencyPhone(e.target.value)}
                      className="portal-input"
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                    পরিচিত কোনো ড্রাগ বা ফুড অ্যালার্জি (যদি থাকে)
                  </label>
                  <input 
                    type="text"
                    placeholder="যেমনঃ Penicillin, Dust, Sulfa Drugs..."
                    value={allergiesText}
                    onChange={(e) => setAllergiesText(e.target.value)}
                    className="portal-input"
                  />
                </div>

                {/* Digital Signature Upload */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                    ✍️ ডিজিটাল স্বাক্ষর আপলোড (জাতীয় স্বাস্থ্য স্মার্ট কার্ডের জন্য)
                  </label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                    {signature ? (
                      <div style={{ background: '#ffffff', border: '1.5px solid #a855f7', borderRadius: '8px', padding: '0.3rem 0.6rem', display: 'flex', alignItems: 'center' }}>
                        <img src={signature} alt="Signature Preview" style={{ maxHeight: '28px', maxWidth: '85px', objectFit: 'contain' }} />
                      </div>
                    ) : null}
                    <label style={{ background: '#f1f5f9', border: '1.5px solid #cbd5e1', borderRadius: '10px', padding: '0.5rem 0.85rem', fontSize: '0.8rem', fontWeight: '700', color: '#334155', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                      <span>📷 {signature ? 'স্বাক্ষর পরিবর্তন করুন' : 'স্বাক্ষর ফাইল নির্বাচন (PNG/JPG)'}</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = (evt) => setSignature(evt.target?.result);
                            reader.readAsDataURL(file);
                          }
                        }}
                        style={{ display: 'none' }}
                      />
                    </label>
                    {signature && (
                      <button
                        type="button"
                        onClick={() => setSignature('')}
                        style={{ fontSize: '0.75rem', color: '#ef4444', background: '#fee2e2', border: 'none', padding: '0.3rem 0.6rem', borderRadius: '6px', cursor: 'pointer', fontWeight: '700' }}
                      >
                        মুছুন
                      </button>
                    )}
                  </div>
                </div>

                <div 
                  style={{ 
                    background: '#fef2f2', 
                    border: '1.5px solid #fecaca', 
                    borderRadius: '14px', 
                    padding: '0.85rem 1rem', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.75rem', 
                    cursor: 'pointer' 
                  }} 
                  onClick={() => setBloodDonationOptIn(!bloodDonationOptIn)}
                >
                  <input 
                    type="checkbox"
                    checked={bloodDonationOptIn}
                    onChange={(e) => setBloodDonationOptIn(e.target.checked)}
                    style={{ width: '18px', height: '18px', accentColor: '#dc2626', cursor: 'pointer' }}
                  />
                  <div>
                    <div style={{ fontSize: '0.84rem', fontWeight: '800', color: '#991b1b' }}>
                      🩸 রক্তদান করতে ইচ্ছুক (Willing to donate blood)
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#7f1d1d' }}>
                      জাতীয় জরুরি ব্লাড নেটওয়ার্কে আপনার রক্তের গ্রুপ ও জেলা লাইভ সংযুক্ত হবে।
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* 2. DOCTOR REGISTRATION FORM */}
            {requiredRole === 'doctor' && (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      পদবি / টাইটেল
                    </label>
                    <select 
                      value={doctorTitle} 
                      onChange={(e) => setDoctorTitle(e.target.value)}
                      className="portal-input"
                    >
                      <option value="ডাঃ (Dr.)">ডাঃ</option>
                      <option value="অধ্যাপক ডাঃ">অধ্যাপক ডাঃ</option>
                      <option value="সহকারী অধ্যাপক ডাঃ">সহকারী অধ্যাপক</option>
                      <option value="কনসালট্যান্ট ডাঃ">কনসালট্যান্ট</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      ডাক্তারের পূর্ণ নাম <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input 
                      type="text"
                      placeholder="যেমনঃ তানভীর আহমেদ"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      className="portal-input"
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      BMDC রেজিস্ট্রেশন নম্বর <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input 
                      type="text"
                      placeholder="যেমনঃ BMDC-88412"
                      value={bmdcReg}
                      onChange={(e) => setBmdcReg(e.target.value)}
                      required
                      className="portal-input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      মেডিকেল স্পেশালিটি / বিভাগ <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input 
                      type="text"
                      placeholder="যেমনঃ কার্ডিওলজি ও মেডিসিন"
                      value={specialty}
                      onChange={(e) => setSpecialty(e.target.value)}
                      required
                      className="portal-input"
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      শিক্ষাগত যোগ্যতা / ডিগ্রি
                    </label>
                    <input 
                      type="text"
                      placeholder="MBBS, FCPS, MD..."
                      value={degrees}
                      onChange={(e) => setDegrees(e.target.value)}
                      className="portal-input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      বর্তমান কর্মস্থল / হাসপাতাল
                    </label>
                    <input 
                      type="text"
                      placeholder="যেমনঃ ঢাকা মেডিকেল কলেজ হাসপাতাল"
                      value={workplace}
                      onChange={(e) => setWorkplace(e.target.value)}
                      className="portal-input"
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      মোবাইল নম্বর <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input 
                      type="tel"
                      placeholder="01XXXXXXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="portal-input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      পরামর্শ ফি (৳ BDT)
                    </label>
                    <input 
                      type="number"
                      placeholder="1000"
                      value={consultationFee}
                      onChange={(e) => setConsultationFee(e.target.value)}
                      className="portal-input"
                    />
                  </div>
                </div>
              </>
            )}

            {/* 3. PHARMACY REGISTRATION FORM */}
            {requiredRole === 'pharmacy' && (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      ফার্মেসির নাম <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input 
                      type="text"
                      placeholder="যেমনঃ ধানমন্ডি মডেল ফার্মেসি"
                      value={pharmacyName}
                      onChange={(e) => setPharmacyName(e.target.value)}
                      required
                      className="portal-input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      DGDA ড্রাগ লাইসেন্স নম্বর <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input 
                      type="text"
                      placeholder="DGDA-XXXXX"
                      value={drugLicenseNo}
                      onChange={(e) => setDrugLicenseNo(e.target.value)}
                      required
                      className="portal-input"
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      ইনচার্জ ফার্মাসিস্টের নাম <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input 
                      type="text"
                      placeholder="ফার্মাসিস্টের নাম (A/B গ্রেড)"
                      value={pharmacistName}
                      onChange={(e) => setPharmacistName(e.target.value)}
                      required
                      className="portal-input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      PCB রেজিস্ট্রেশন নম্বর
                    </label>
                    <input 
                      type="text"
                      placeholder="PCB-A-XXXX"
                      value={pcbRegNo}
                      onChange={(e) => setPcbRegNo(e.target.value)}
                      className="portal-input"
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      যোগাযোগের মোবাইল <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input 
                      type="tel"
                      placeholder="01XXXXXXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="portal-input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      আউটলেট ব্রাঞ্চ কোড
                    </label>
                    <input 
                      type="text"
                      placeholder="OUT-101"
                      value={outletCode}
                      onChange={(e) => setOutletCode(e.target.value)}
                      className="portal-input"
                    />
                  </div>
                </div>
              </>
            )}

            {/* 4. DIAGNOSTIC LAB REGISTRATION FORM */}
            {requiredRole === 'diagnostic' && (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      ডায়াগনস্টিক সেন্টারের নাম <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input 
                      type="text"
                      placeholder="যেমনঃ সেন্ট্রাল ডায়াগনস্টিক ল্যাব"
                      value={labName}
                      onChange={(e) => setLabName(e.target.value)}
                      required
                      className="portal-input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      DGHS ল্যাব লাইসেন্স নম্বর <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input 
                      type="text"
                      placeholder="LAB-XXXXX"
                      value={labLicenseNo}
                      onChange={(e) => setLabLicenseNo(e.target.value)}
                      required
                      className="portal-input"
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      প্রধান কনসালট্যান্ট / প্যাথলজিস্ট
                    </label>
                    <input 
                      type="text"
                      placeholder="প্রফেসর ডাঃ সামসুল হক"
                      value={pathologistName}
                      onChange={(e) => setPathologistName(e.target.value)}
                      className="portal-input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      অ্যাক্রিডিটেশন / মান
                    </label>
                    <select 
                      value={accreditation} 
                      onChange={(e) => setAccreditation(e.target.value)}
                      className="portal-input"
                    >
                      <option value="ISO 15189:2022 Accredited">ISO 15189:2022 Accredited</option>
                      <option value="DGHS Grade-A Pathology">DGHS Grade-A Pathology</option>
                      <option value="Molecular Diagnostics & RT-PCR">Molecular Diagnostics & RT-PCR</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                    ল্যাব যোগাযোগের মোবাইল নম্বর <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <input 
                    type="tel"
                    placeholder="01XXXXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="portal-input"
                  />
                </div>
              </>
            )}

            {/* 5. HOSPITAL (HIS) REGISTRATION FORM */}
            {requiredRole === 'hospital' && (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      হাসপাতালের নাম <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input 
                      type="text"
                      placeholder="যেমনঃ ঢাকা সেন্ট্রাল স্পেশালাইজড হাসপাতাল"
                      value={hospitalName}
                      onChange={(e) => setHospitalName(e.target.value)}
                      required
                      className="portal-input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      DGHS হাসপাতাল লাইসেন্স কোড <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input 
                      type="text"
                      placeholder="HIS-XXXXX"
                      value={hospitalCode}
                      onChange={(e) => setHospitalCode(e.target.value)}
                      required
                      className="portal-input"
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      হাসপাতালের ক্যাটাগরি
                    </label>
                    <select 
                      value={hospitalType} 
                      onChange={(e) => setHospitalType(e.target.value)}
                      className="portal-input"
                    >
                      <option value="টারশিয়ারি কেয়ার সুপার স্পেশালিটি হাসপাতাল">টারশিয়ারি কেয়ার সুপার স্পেশালিটি</option>
                      <option value="জেনারেল হাসপাতাল ও ইমার্জেন্সি কেয়ার">জেনারেল হাসপাতাল ও ইমার্জেন্সি</option>
                      <option value="মেডিকেল কলেজ ও রিসার্চ হাসপাতাল">মেডিকেল কলেজ ও রিসার্চ হাসপাতাল</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      মোট ইনপেশেন্ট বেড সংখ্যা
                    </label>
                    <input 
                      type="number"
                      placeholder="250"
                      value={bedCapacity}
                      onChange={(e) => setBedCapacity(e.target.value)}
                      className="portal-input"
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      ডিরেক্টর / সুপারিনটেনডেন্ট
                    </label>
                    <input 
                      type="text"
                      placeholder="ডাঃ এম. এ. রশিদ"
                      value={directorName}
                      onChange={(e) => setDirectorName(e.target.value)}
                      className="portal-input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      জরুরি হটলাইন (২৪/৭) <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input 
                      type="tel"
                      placeholder="10678 অথবা 01XXXXXXXXX"
                      value={hotline}
                      onChange={(e) => setHotline(e.target.value)}
                      required
                      className="portal-input"
                    />
                  </div>
                </div>
              </>
            )}

            {/* 6. BLOOD DONOR REGISTRATION FORM */}
            {requiredRole === 'blood' && (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      রক্তদাতার পূর্ণ নাম <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input 
                      type="text"
                      placeholder="যেমনঃ মোঃ আরিফুল ইসলাম"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      className="portal-input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      যোগাযোগের মোবাইল নম্বর <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input 
                      type="tel"
                      placeholder="01XXXXXXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="portal-input"
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      রক্তের গ্রুপ <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <select 
                      value={bloodGroup} 
                      onChange={(e) => setBloodGroup(e.target.value)}
                      className="portal-input"
                    >
                      {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => (
                        <option key={bg} value={bg}>{bg}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      ইমেইল (ঐচ্ছিক)
                    </label>
                    <input 
                      type="email"
                      placeholder="donor@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="portal-input"
                    />
                  </div>
                </div>
              </>
            )}

            {/* 7. ADMIN REGISTRATION FORM */}
            {requiredRole === 'admin' && (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      অফিসিয়াল অ্যাডমিন নাম <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input 
                      type="text"
                      placeholder="সিস্টেম অ্যাডমিনিস্ট্রেটর"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      className="portal-input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                      অফিসিয়াল গভঃ ইমেইল <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input 
                      type="email"
                      placeholder="admin@medieco.gov.bd"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="portal-input"
                    />
                  </div>
                </div>
              </>
            )}

            {/* Common Address Field */}
            {requiredRole !== 'admin' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                    পূর্ণ ঠিকানা / অবস্থান
                  </label>
                  <input 
                    type="text"
                    placeholder="রোড, বাড়ি, এলাকা..."
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="portal-input"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                    জেলা (District)
                  </label>
                  <select 
                    value={district} 
                    onChange={(e) => setDistrict(e.target.value)}
                    className="portal-input"
                  >
                    {['ঢাকা (Dhaka)', 'চট্টগ্রাম (Chattogram)', 'রাজশাহী (Rajshahi)', 'খুলনা (Khulna)', 'সিলেট (Sylhet)', 'বরিশাল (Barishal)', 'রংপুর (Rangpur)', 'ময়মনসিংহ (Mymensingh)'].map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Password Fields */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                  পাসওয়ার্ড <span style={{ color: '#ef4444' }}>*</span>
                </label>
                <input 
                  type="password"
                  placeholder="কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  required
                  className="portal-input"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                  কনফার্ম পাসওয়ার্ড <span style={{ color: '#ef4444' }}>*</span>
                </label>
                <input 
                  type="password"
                  placeholder="পাসওয়ার্ড পুনরায় লিখুন"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="portal-input"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              style={{
                background: 'linear-gradient(135deg, #7928ca 0%, #9333ea 50%, #c026d3 100%)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '14px',
                padding: '0.9rem 1.5rem',
                fontSize: '0.95rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                boxShadow: '0 4px 18px rgba(147, 51, 234, 0.35)',
                transition: 'all 0.2s',
                marginTop: '0.5rem'
              }}
            >
              {isLoading ? <RefreshCw size={18} className="animate-spin" /> : <CheckCircle2 size={18} />}
              <span>অ্যাকাউন্ট নিবন্ধন সম্পন্ন করুন (Register & Verify) →</span>
            </button>
          </form>
        )}

        {/* Back to Homepage button */}
        <div style={{ textAlign: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '1.25rem' }}>
          <button
            type="button"
            onClick={onSwitchToHome}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#64748b',
              fontSize: '0.86rem',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              transition: 'color 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.color = '#7928ca'}
            onMouseLeave={(e) => e.target.style.color = '#64748b'}
          >
            <span>← মূল হোমপেজে ফিরে যান (Return to Homepage)</span>
          </button>
        </div>

      </div>

      <style>{`
        .portal-input {
          width: 100%;
          padding: 0.75rem 0.95rem;
          border-radius: 12px;
          border: 1.5px solid #cbd5e1;
          background: #f8fafc;
          color: #0f172a;
          font-size: 0.88rem;
          font-weight: 600;
          outline: none;
          box-sizing: border-box;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .portal-input:focus {
          border-color: #9333ea;
          box-shadow: 0 0 0 3px rgba(147, 51, 234, 0.15);
          background: #ffffff;
        }
      `}</style>
    </div>
  );
}
