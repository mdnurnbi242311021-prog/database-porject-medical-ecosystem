import React, { useState } from 'react';
import { 
  X, 
  User, 
  Stethoscope, 
  Building2, 
  FlaskConical, 
  Pill, 
  Droplet, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  Lock, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Award,
  Sparkles,
  QrCode,
  Check,
  ChevronLeft
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import BangladeshLocationSelector from '../common/BangladeshLocationSelector';

export default function AuthModal({ isOpen, onClose, defaultRole = 'patient', initialMode = 'register', onAuthSuccess }) {
  const { registerUser, loginUser } = useEcosystem();

  const validRoles = ['patient', 'doctor', 'diagnostic', 'hospital', 'pharmacy', 'blood', 'admin'];
  const initialRole = validRoles.includes(defaultRole) ? defaultRole : 'patient';
  const startingMode = (defaultRole === 'login' || initialMode === 'login') ? 'login' : 'register';

  const [role, setRole] = useState(initialRole);
  const [authMode, setAuthMode] = useState(startingMode); // 'register' | 'login'
  const [regStep, setRegStep] = useState(1); // 1: Role Selection, 2: Account Details, 3: Success Screen
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdUserData, setCreatedUserData] = useState(null);
  const [forgotPasswordMode, setForgotPasswordMode] = useState(false);
  const [forgotSubmitted, setForgotSubmitted] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  // Location Fields (Universal across all roles)
  const [division, setDivision] = useState('');
  const [district, setDistrict] = useState('');
  const [upazila, setUpazila] = useState('');
  const [address, setAddress] = useState('');

  // Reset/sync whenever modal opens or role/mode changes
  React.useEffect(() => {
    if (isOpen) {
      const targetRole = validRoles.includes(defaultRole) ? defaultRole : 'patient';
      const targetMode = (defaultRole === 'login' || initialMode === 'login') ? 'login' : 'register';
      setRole(targetRole);
      setAuthMode(targetMode);
      setRegStep(1);
      setErrorMsg('');
      setDivision('');
      setDistrict('');
      setUpazila('');
      setAddress('');
      setForgotPasswordMode(false);
      setForgotSubmitted(false);
    }
  }, [isOpen, defaultRole, initialMode]);

  // Common Form Fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Patient Fields
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [gender, setGender] = useState('পুরুষ (Male)');
  const [dob, setDob] = useState('');
  const [emergencyContactPhone, setEmergencyContactPhone] = useState('');
  const [signature, setSignature] = useState('');

  // Doctor Fields
  const [bmdcReg, setBmdcReg] = useState('');
  const [bmdcType, setBmdcType] = useState('Full (স্থায়ী রেজিস্টার্ড)');
  const [specialty, setSpecialty] = useState('');
  const [degree, setDegree] = useState('');
  const [experience, setExperience] = useState('৫ বছর+');
  const [hospitalName, setHospitalName] = useState('');
  const [consultationFee, setConsultationFee] = useState('');
  const [consultationHours, setConsultationHours] = useState('');

  // Diagnostic Lab Fields
  const [labLicenseNo, setLabLicenseNo] = useState('');
  const [centerName, setCenterName] = useState('');

  // Hospital Fields
  const [hospLicenseNo, setHospLicenseNo] = useState('');
  const [totalBeds, setTotalBeds] = useState('');
  const [icuBeds, setIcuBeds] = useState('');

  // Pharmacy Fields
  const [drugLicenseNo, setDrugLicenseNo] = useState('');
  const [pharmacistName, setPharmacistName] = useState('');
  const [pharmacyName, setPharmacyName] = useState('');

  // Blood Donor Fields
  const [lastDonationDate, setLastDonationDate] = useState('');

  if (!isOpen) return null;

  const roles = [
    { 
      id: 'patient', 
      label: 'রোগী ও নাগরিক (Patient)', 
      icon: User, 
      desc: 'ইউনিক Healthcare ID, ডিজিটাল প্রেসক্রিপশন ও টেস্ট হিস্ট্রি',
      color: '#7928ca',
      bg: '#f3e8ff'
    },
    { 
      id: 'doctor', 
      label: 'চিকিৎসক (Doctor)', 
      icon: Stethoscope, 
      desc: 'BMDC নিবন্ধিত চেম্বার, ই-প্রেসক্রিপশন ও রোগী কিউ ম্যানেজমেন্ট',
      color: '#0284c7',
      bg: '#e0f2fe'
    },
    { 
      id: 'diagnostic', 
      label: 'ডায়াগনস্টিক সেন্টার (Lab)', 
      icon: FlaskConical, 
      desc: 'LIS টেস্ট বারকোডিং, স্যাম্পল ট্র্যাকিং ও স্বয়ংক্রিয় ক্লাউড রিপোর্ট',
      color: '#0891b2',
      bg: '#cffafe'
    },
    { 
      id: 'hospital', 
      label: 'হাসপাতাল (Hospital)', 
      icon: Building2, 
      desc: 'আইসিইউ ও জেনারেল বেড ট্র্যাকিং, জরুরি ট্রায়াজ ও রোগী ভর্তি',
      color: '#059669',
      bg: '#d1fae5'
    },
    { 
      id: 'pharmacy', 
      label: 'মডেল ফার্মেসি (Pharmacy)', 
      icon: Pill, 
      desc: 'প্রেসক্রিপশন কিউআর ভেরিফিকেশন, স্টক ইনভেন্টরি ও ডিসপেন্সিং',
      color: '#d97706',
      bg: '#fef3c7'
    },
    { 
      id: 'blood', 
      label: 'রক্তদাতা (Blood Donor)', 
      icon: Droplet, 
      desc: 'জরুরি রক্তের রিকোয়েস্ট গ্রহণ, লাইভ নোটিফিকেশন ও নিরাপদ রক্তদান',
      color: '#dc2626',
      bg: '#fee2e2'
    },
    { 
      id: 'admin', 
      label: 'প্রশাসক (Admin Console)', 
      icon: ShieldCheck, 
      desc: 'জাতীয় স্বাস্থ্যসেবা কেন্দ্রীয় প্রশাসনিক ড্যাশবোর্ড ও অনুমোদন',
      color: '#2563eb',
      bg: '#eff6ff'
    }
  ];

  // Real Validation Logic
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    // 1. Common Validations
    if (!fullName.trim()) {
      setErrorMsg('দয়া করে আপনার পূর্ণ নাম লিখুন।');
      return;
    }

    if (!phone.trim() || phone.length < 11) {
      setErrorMsg('দয়া করে সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 01712345678)।');
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg('দয়া করে সঠিক ইমেইল ঠিকানা প্রদান করুন।');
      return;
    }

    if (!password || password.length < 6) {
      setErrorMsg('পাসওয়ার্ড ন্যূনতম ৬ অক্ষরের হতে হবে।');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('পাসওয়ার্ড এবং কনফার্ম পাসওয়ার্ড দুটি হুবহু মিলছে না।');
      return;
    }

    // 2. Location Validations
    if (!division) {
      setErrorMsg('দয়া করে আপনার বিভাগ নির্বাচন করুন (Please select your division)।');
      return;
    }

    if (!district) {
      setErrorMsg('দয়া করে আপনার জেলা নির্বাচন করুন (Please select your district)।');
      return;
    }

    // 3. Role Specific Validations
    if (role === 'doctor' && !bmdcReg.trim()) {
      setErrorMsg('ডাক্তার অ্যাকাউন্টের জন্য বৈধ BMDC রেজিস্ট্রেশন নম্বর আবশ্যক।');
      return;
    }

    if (role === 'diagnostic' && (!centerName.trim() || !labLicenseNo.trim())) {
      setErrorMsg('ডায়াগনস্টিক সেন্টারের নাম এবং DGHS লাইসেন্স নম্বর প্রদান করুন।');
      return;
    }

    if (role === 'hospital' && (!centerName.trim() || !hospLicenseNo.trim())) {
      setErrorMsg('হাসপাতালের নাম এবং DGHS লাইসেন্স নম্বর আবশ্যক।');
      return;
    }

    if (role === 'pharmacy' && (!pharmacyName.trim() || !drugLicenseNo.trim())) {
      setErrorMsg('ফার্মেসির নাম এবং DGDA ড্রাগ লাইসেন্স নম্বর আবশ্যক।');
      return;
    }

    const fullFormattedAddress = [address, upazila, district, division ? division.toUpperCase() : ''].filter(Boolean).join(', ');

    const payload = {
      name: role === 'diagnostic' || role === 'hospital' ? centerName : (role === 'pharmacy' ? pharmacyName : fullName),
      phone,
      email,
      password,
      // Location Details
      division,
      district,
      upazila,
      address: fullFormattedAddress || `${district}, ${division}`,
      rawAddress: address,
      // Patient
      gender,
      dob,
      bloodGroup,
      signature: signature || '',
      emergencyContact: { phone: emergencyContactPhone },
      // Doctor
      bmdcReg,
      bmdcType,
      specialty,
      degree,
      experience,
      hospital: hospitalName || 'মেডিকেল ইকোসিস্টেম হাসপাতাল',
      hospitalName: hospitalName || 'মেডিকেল ইকোসিস্টেম হাসপাতাল',
      fee: consultationFee || '৳৮০০',
      consultationFee: consultationFee || '৳৮০০',
      consultationHours: consultationHours || 'প্রতিদিন বিকাল ৫:০০ - রাত ৯:০০',
      submittedDocuments: [
        { type: 'BMDC Certificate', name: `BMDC_Certificate_${bmdcReg || 'A10294'}.pdf`, verified: false, date: new Date().toLocaleDateString('bn-BD') },
        { type: 'MBBS Degree Certificate', name: `${degree || 'MBBS'}_Degree_Certificate.pdf`, verified: false, date: new Date().toLocaleDateString('bn-BD') },
        { type: 'NID / Passport Copy', name: 'NID_Identity_Scan.pdf', verified: false, date: new Date().toLocaleDateString('bn-BD') }
      ],
      // Diagnostic & Hospital
      licenseNo: role === 'diagnostic' ? labLicenseNo : (role === 'hospital' ? hospLicenseNo : drugLicenseNo),
      totalBeds: parseInt(totalBeds) || 100,
      icuBeds: parseInt(icuBeds) || 12,
      // Pharmacy
      pharmacistName,
      // Blood
      lastDonationDate
    };

    setIsSubmitting(true);
    try {
      const res = await registerUser(role, payload);
      if (!res.success) {
        setErrorMsg(res.error || 'রেজিস্ট্রেশন ব্যর্থ হয়েছে।');
        return;
      }

      setCreatedUserData(res.user);
      setRegStep(3); // Go to Success Screen
    } catch (err) {
      setErrorMsg(err.message || 'রেজিস্ট্রেশন প্রক্রিয়ায় ত্রুটি ঘটেছে।');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const identifier = (email || phone).trim();
    if (!identifier) {
      setErrorMsg('ইমেইল অথবা মোবাইল নম্বর প্রদান করুন।');
      return;
    }

    if (!password) {
      setErrorMsg('পাসওয়ার্ড প্রদান করুন।');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await loginUser(role, { identifier, password });
      if (!res.success) {
        setErrorMsg(res.message || res.error || 'লগইন ব্যর্থ হয়েছে। সঠিক তথ্য দিন।');
        return;
      }

      const resolvedRole = res.role || res.user?.role || role;
      if (onAuthSuccess) onAuthSuccess(resolvedRole);
      onClose();
    } catch (err) {
      setErrorMsg(err?.message || 'Login failed. সঠিক ইমেইল/মোবাইল ও পাসওয়ার্ড দিন।');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCompleteAndProceed = () => {
    const targetRole = createdUserData?.role || role;
    if (onAuthSuccess) onAuthSuccess(targetRole);
    onClose();
  };

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1100,
        background: 'rgba(15, 23, 42, 0.7)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem'
      }}
    >
      <div 
        className="glass-card"
        style={{
          background: '#ffffff',
          borderRadius: '28px',
          width: '100%',
          maxWidth: regStep === 1 && authMode === 'register' ? '720px' : '540px',
          maxHeight: '92vh',
          overflowY: 'auto',
          boxShadow: '0 25px 60px -15px rgba(0,0,0,0.3)',
          border: '1px solid rgba(255, 255, 255, 0.95)',
          padding: '2.5rem 2.2rem',
          position: 'relative'
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: '#f1f5f9',
            border: 'none',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#64748b',
            transition: 'all 0.2s'
          }}
        >
          <X size={18} />
        </button>

        {/* Top Header Mode Toggle (Login vs Register) */}
        {regStep !== 3 && (
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
            <div 
              style={{
                background: '#f1f5f9',
                padding: '0.35rem',
                borderRadius: '999px',
                display: 'flex',
                gap: '0.35rem'
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setAuthMode('register');
                  setRegStep(1);
                  setErrorMsg('');
                }}
                style={{
                  padding: '0.5rem 1.4rem',
                  borderRadius: '999px',
                  border: 'none',
                  background: authMode === 'register' ? 'linear-gradient(135deg, #7928ca, #ec4899)' : 'transparent',
                  color: authMode === 'register' ? '#ffffff' : '#64748b',
                  fontSize: '0.88rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  boxShadow: authMode === 'register' ? '0 4px 12px rgba(121, 40, 202, 0.3)' : 'none',
                  transition: 'all 0.2s'
                }}
              >
                নতুন অ্যাকাউন্ট তৈরি (Register)
              </button>

              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setErrorMsg('');
                }}
                style={{
                  padding: '0.5rem 1.4rem',
                  borderRadius: '999px',
                  border: 'none',
                  background: authMode === 'login' ? 'linear-gradient(135deg, #7928ca, #ec4899)' : 'transparent',
                  color: authMode === 'login' ? '#ffffff' : '#64748b',
                  fontSize: '0.88rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  boxShadow: authMode === 'login' ? '0 4px 12px rgba(121, 40, 202, 0.3)' : 'none',
                  transition: 'all 0.2s'
                }}
              >
                লগইন (Sign In)
              </button>
            </div>
          </div>
        )}

        {/* Error Alert Box */}
        {errorMsg && (
          <div 
            style={{
              background: '#fef2f2',
              border: '1.5px solid #ef4444',
              borderRadius: '16px',
              padding: '0.9rem 1.2rem',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              color: '#991b1b',
              fontSize: '0.88rem',
              fontWeight: '700'
            }}
          >
            <AlertCircle size={18} color="#dc2626" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* =========================================================================
            STATE 1: REGISTRATION — STEP 1: ROLE SELECTION
            ========================================================================= */}
        {authMode === 'register' && regStep === 1 && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: '800', color: '#7928ca', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.3rem' }}>
                ACCOUNT ONBOARDING
              </div>
              <h2 style={{ fontSize: '1.7rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.4rem' }}>
                Create Your Medical Ecosystem Account
              </h2>
              <p style={{ fontSize: '0.95rem', color: '#64748b' }}>
                আপনি কোন ধরনের অ্যাকাউন্ট তৈরি করতে চান? নির্বাচন করুন:
              </p>
            </div>

            {/* 6 Role Selection Cards Grid */}
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1rem',
                marginBottom: '2rem'
              }}
            >
              {roles.map(r => {
                const IconComp = r.icon;
                const isSelected = role === r.id;
                return (
                  <div
                    key={r.id}
                    onClick={() => setRole(r.id)}
                    style={{
                      background: isSelected ? r.bg : '#f8fafc',
                      border: isSelected ? `2px solid ${r.color}` : '1.5px solid #e2e8f0',
                      borderRadius: '20px',
                      padding: '1.25rem 1.15rem',
                      cursor: 'pointer',
                      transition: 'all 0.25s',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      minHeight: '130px',
                      boxShadow: isSelected ? `0 8px 20px -4px ${r.color}33` : 'none'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                        <div 
                          style={{
                            width: '42px',
                            height: '42px',
                            borderRadius: '12px',
                            background: isSelected ? r.color : '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                          }}
                        >
                          <IconComp size={20} color={isSelected ? '#ffffff' : r.color} />
                        </div>
                        {isSelected && (
                          <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: r.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Check size={14} color="#ffffff" strokeWidth={3} />
                          </div>
                        )}
                      </div>

                      <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.25rem' }}>
                        {r.label}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b', lineHeight: 1.4 }}>
                        {r.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setRegStep(2)}
              className="btn-primary-gradient"
              style={{
                width: '100%',
                padding: '0.85rem',
                fontSize: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
            >
              <span>তথ্য পূরণ করতে এগিয়ে যান</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* =========================================================================
            STATE 2: REGISTRATION — STEP 2: ROLE-SPECIFIC REGISTRATION FORM
            ========================================================================= */}
        {authMode === 'register' && regStep === 2 && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <button
                type="button"
                onClick={() => setRegStep(1)}
                style={{
                  background: '#f1f5f9',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '0.45rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <ChevronLeft size={20} color="#334155" />
              </button>
              <div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: '#1e1b4b' }}>
                  {roles.find(r => r.id === role)?.label} রেজিস্ট্রেশন
                </h3>
                <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
                  সঠিক ও যাচাইযোগ্য তথ্য দিয়ে ফরমটি সম্পন্ন করুন।
                </p>
              </div>
            </div>

            <form onSubmit={handleRegisterSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              
              {/* Name Field */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                  {role === 'diagnostic' ? 'ডায়াগনস্টিক সেন্টারের নাম *' : (role === 'hospital' ? 'হাসপাতালের নাম *' : (role === 'pharmacy' ? 'ফার্মেসির নাম *' : 'পূর্ণ নাম (Full Name) *'))}
                </label>
                <input 
                  type="text"
                  placeholder={role === 'patient' ? 'আপনার নাম লিখুন' : 'অফিসিয়াল নাম লিখুন'}
                  value={role === 'diagnostic' || role === 'hospital' ? centerName : (role === 'pharmacy' ? pharmacyName : fullName)}
                  onChange={(e) => {
                    if (role === 'diagnostic' || role === 'hospital') setCenterName(e.target.value);
                    else if (role === 'pharmacy') setPharmacyName(e.target.value);
                    else setFullName(e.target.value);
                  }}
                  required
                  style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                />
              </div>

              {/* Phone and Email Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                    মোবাইল নম্বর *
                  </label>
                  <input 
                    type="tel"
                    placeholder="017XXXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                    ইমেইল ঠিকানা
                  </label>
                  <input 
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                  />
                </div>
              </div>

              {/* ROLE SPECIFIC FORM SECTIONS */}

              {/* Patient: Blood Group, DOB, Emergency Contact */}
              {role === 'patient' && (
                <>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                        রক্তের গ্রুপ *
                      </label>
                      <select 
                        value={bloodGroup} 
                        onChange={(e) => setBloodGroup(e.target.value)}
                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', background: '#ffffff', fontSize: '0.92rem' }}
                      >
                        {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(b => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                        জন্ম তারিখ *
                      </label>
                      <input 
                        type="date"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        required
                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                      জরুরি যোগাযোগের নম্বর (Emergency Contact)
                    </label>
                    <input 
                      type="tel"
                      placeholder="018XXXXXXXX (অভিভাবক/আত্মীয়ের নম্বর)"
                      value={emergencyContactPhone}
                      onChange={(e) => setEmergencyContactPhone(e.target.value)}
                      style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                    />
                  </div>

                  {/* Digital Signature Upload (Optional) */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                      ✍️ ডিজিটাল স্বাক্ষর আপলোড (Signature Upload - কার্ডের জন্য)
                    </label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                      {signature ? (
                        <div style={{ background: '#f8fafc', border: '1px solid #c4b5fd', borderRadius: '8px', padding: '0.3rem 0.6rem', display: 'flex', alignItems: 'center' }}>
                          <img src={signature} alt="Signature Preview" style={{ maxHeight: '28px', maxWidth: '80px', objectFit: 'contain' }} />
                        </div>
                      ) : null}
                      <label style={{ background: '#f1f5f9', border: '1.5px solid #cbd5e1', borderRadius: '10px', padding: '0.55rem 0.9rem', fontSize: '0.82rem', fontWeight: '700', color: '#334155', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                        <span>📷 {signature ? 'স্বাক্ষর পরিবর্তন করুন' : 'স্বাক্ষর ফাইল নির্বাচন করুন (PNG/JPG)'}</span>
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
                </>
              )}

              {/* Doctor: BMDC Reg, Type, Specialty, Degree, Hospital, Experience, Fee, Hours, Docs */}
              {role === 'doctor' && (
                <>
                  <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                        BMDC Reg No. *
                      </label>
                      <input 
                        type="text"
                        placeholder="A-12345 বা DS-67890"
                        value={bmdcReg}
                        onChange={(e) => setBmdcReg(e.target.value)}
                        required
                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                        রেজিস্ট্রেশন টাইপ *
                      </label>
                      <select
                        value={bmdcType}
                        onChange={(e) => setBmdcType(e.target.value)}
                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', background: '#ffffff', fontSize: '0.92rem' }}
                      >
                        <option value="Full (স্থায়ী রেজিস্টার্ড)">Full (স্থায়ী)</option>
                        <option value="Provisional (সাময়িক রেজিস্টার্ড)">Provisional (সাময়িক)</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                        ডিগ্রি ও যোগ্যতা *
                      </label>
                      <input 
                        type="text"
                        placeholder="MBBS, FCPS, MD"
                        value={degree}
                        onChange={(e) => setDegree(e.target.value)}
                        required
                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                        স্পেশালিটি *
                      </label>
                      <input 
                        type="text"
                        placeholder="কার্ডিওলজি / মেডিসিন / সার্জারি"
                        value={specialty}
                        onChange={(e) => setSpecialty(e.target.value)}
                        required
                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                        মেডিকেল প্রতিষ্ঠান / হাসপাতাল
                      </label>
                      <input 
                        type="text"
                        placeholder="ঢাকা মেডিকেল কলেজ / বিএসএমএমইউ"
                        value={hospitalName}
                        onChange={(e) => setHospitalName(e.target.value)}
                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                        অভিজ্ঞতা (Experience)
                      </label>
                      <input 
                        type="text"
                        placeholder="৫ বছর+"
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                        ভিজিট ফি (৳)
                      </label>
                      <input 
                        type="text"
                        placeholder="৳৮০০"
                        value={consultationFee}
                        onChange={(e) => setConsultationFee(e.target.value)}
                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                        পরামর্শের সময় (Visiting Hours)
                      </label>
                      <input 
                        type="text"
                        placeholder="প্রতিদিন বিকাল ৫:০০ - রাত ৯:০০"
                        value={consultationHours}
                        onChange={(e) => setConsultationHours(e.target.value)}
                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                      />
                    </div>
                  </div>

                  {/* Verification Documents Upload Strip */}
                  <div style={{ background: '#f8fafc', border: '1.5px dashed #93c5fd', borderRadius: '14px', padding: '0.9rem 1rem', marginTop: '0.25rem' }}>
                    <div style={{ fontSize: '0.82rem', fontWeight: '800', color: '#1e3a8a', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <span>📄</span>
                      <span>BMDC ও একাডেমিক সনদপত্র (Verification Documents)</span>
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#64748b', lineHeight: 1.4 }}>
                      • BMDC রেজিস্ট্রেশন সনদ কপি • MBBS মূল সনদপত্র • জাতীয় পরিচয়পত্র (NID)
                    </div>
                    <div style={{ marginTop: '0.4rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.72rem', fontWeight: '800', padding: '0.2rem 0.55rem', borderRadius: '6px' }}>
                      <span>✓</span>
                      <span>অ্যাডমিন ভেরিফিকেশনের জন্য ফাইল প্রস্তুত</span>
                    </div>
                  </div>
                </>
              )}

              {/* Diagnostic Lab */}
              {role === 'diagnostic' && (
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                    DGHS ল্যাব লাইসেন্স নম্বর *
                  </label>
                  <input 
                    type="text"
                    placeholder="DGHS-LAB-XXXXX"
                    value={labLicenseNo}
                    onChange={(e) => setLabLicenseNo(e.target.value)}
                    required
                    style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                  />
                </div>
              )}

              {/* Hospital */}
              {role === 'hospital' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                      DGHS লাইসেন্স নং *
                    </label>
                    <input 
                      type="text"
                      placeholder="DGHS-HOSP-XXXXX"
                      value={hospLicenseNo}
                      onChange={(e) => setHospLicenseNo(e.target.value)}
                      required
                      style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                      মোট বেড
                    </label>
                    <input 
                      type="number"
                      value={totalBeds}
                      onChange={(e) => setTotalBeds(e.target.value)}
                      style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                      আইসিইউ বেড
                    </label>
                    <input 
                      type="number"
                      value={icuBeds}
                      onChange={(e) => setIcuBeds(e.target.value)}
                      style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                    />
                  </div>
                </div>
              )}

              {/* Pharmacy */}
              {role === 'pharmacy' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                      DGDA ড্রাগ লাইসেন্স নং *
                    </label>
                    <input 
                      type="text"
                      placeholder="DGDA-DL-XXXXX"
                      value={drugLicenseNo}
                      onChange={(e) => setDrugLicenseNo(e.target.value)}
                      required
                      style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                      ফার্মাসিস্ট ইন-চার্জ
                    </label>
                    <input 
                      type="text"
                      placeholder="নাম লিখুন"
                      value={pharmacistName}
                      onChange={(e) => setPharmacistName(e.target.value)}
                      style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                    />
                  </div>
                </div>
              )}

              {/* Blood Donor */}
              {role === 'blood' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                      রক্তের গ্রুপ *
                    </label>
                    <select 
                      value={bloodGroup} 
                      onChange={(e) => setBloodGroup(e.target.value)}
                      style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', background: '#ffffff', fontSize: '0.92rem' }}
                    >
                      {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(b => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                      সর্বশেষ রক্তদানের তারিখ
                    </label>
                    <input 
                      type="date"
                      value={lastDonationDate}
                      onChange={(e) => setLastDonationDate(e.target.value)}
                      style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                    />
                  </div>
                </div>
              )}

              {/* UNIVERSAL BANGLADESH ADMINISTRATIVE LOCATION SELECTOR */}
              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                <BangladeshLocationSelector 
                  division={division}
                  district={district}
                  upazila={upazila}
                  address={address}
                  required={true}
                  themeColor={roles.find(r => r.id === role)?.color || '#7928ca'}
                  onChange={({ division: divVal, district: distVal, upazila: upVal, address: addrVal }) => {
                    setDivision(divVal);
                    setDistrict(distVal);
                    setUpazila(upVal);
                    setAddress(addrVal);
                  }}
                />
              </div>

              {/* Password & Confirm Password */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                    পাসওয়ার্ড * (ন্যূনতম ৬ অক্ষর)
                  </label>
                  <input 
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                    কনফার্ম পাসওয়ার্ড *
                  </label>
                  <input 
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary-gradient"
                style={{
                  width: '100%',
                  padding: '0.85rem',
                  fontSize: '1rem',
                  marginTop: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  opacity: isSubmitting ? 0.7 : 1,
                  cursor: isSubmitting ? 'not-allowed' : 'pointer'
                }}
              >
                <span>{isSubmitting ? 'অ্যাকাউন্ট তৈরি হচ্ছে...' : 'অ্যাকাউন্ট তৈরি নিশ্চিত করুন'}</span>
                <CheckCircle2 size={18} />
              </button>
            </form>
          </div>
        )}

        {/* =========================================================================
            STATE 3: REGISTRATION SUCCESS SCREEN
            ========================================================================= */}
        {authMode === 'register' && regStep === 3 && createdUserData && (
          <div style={{ textAlign: 'center', padding: '1rem 0' }}>
            <div 
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: '#d1fae5',
                color: '#059669',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem auto',
                boxShadow: '0 8px 20px rgba(16, 185, 129, 0.25)'
              }}
            >
              <CheckCircle2 size={36} />
            </div>

            <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.4rem' }}>
              Your Medical Ecosystem Account Created!
            </h2>
            <p style={{ fontSize: '0.92rem', color: '#64748b', marginBottom: '1.75rem' }}>
              আপনার অ্যাকাউন্টটি সফলভাবে তৈরি ও ইকোসিস্টেমের সাথে সংযুক্ত হয়েছে।
            </p>

            {/* If Patient: Show Real Generated Healthcare ID Card & QR */}
            {role === 'patient' && (
              <div 
                style={{
                  background: 'linear-gradient(135deg, #1e1b4b, #2e1065)',
                  borderRadius: '24px',
                  padding: '1.5rem',
                  color: '#ffffff',
                  textAlign: 'left',
                  marginBottom: '1.75rem',
                  boxShadow: '0 15px 35px -5px rgba(30, 27, 75, 0.3)',
                  border: '1px solid rgba(255,255,255,0.1)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#38bdf8', letterSpacing: '0.05em' }}>
                    NATIONAL HEALTHCARE IDENTIFIER
                  </span>
                  <span style={{ fontSize: '0.7rem', background: '#10b981', padding: '0.15rem 0.5rem', borderRadius: '4px', fontWeight: '800' }}>
                    ACTIVE
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                  <div 
                    style={{
                      width: '72px',
                      height: '72px',
                      background: '#ffffff',
                      borderRadius: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '4px'
                    }}
                  >
                    <QrCode size={60} color="#1e1b4b" />
                  </div>

                  <div>
                    <div style={{ fontSize: '1.15rem', fontWeight: '800' }}>{createdUserData.name}</div>
                    <div style={{ fontSize: '0.95rem', color: '#38bdf8', fontWeight: '800', fontFamily: 'monospace' }}>
                      {createdUserData.healthcareId}
                    </div>
                    <div style={{ fontSize: '0.78rem', opacity: 0.85, marginTop: '0.2rem' }}>
                      ব্লাড গ্রুপ: <strong>{createdUserData.bloodGroup}</strong> • মোবাইল: {createdUserData.phone}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* If Professional Role: Show Verification Status */}
            {role !== 'patient' && (
              <div 
                style={{
                  background: '#f8fafc',
                  borderRadius: '20px',
                  padding: '1.25rem 1.5rem',
                  textAlign: 'left',
                  marginBottom: '1.5rem',
                  border: '1.5px solid #fed7aa'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                  <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1e1b4b' }}>{createdUserData.name}</div>
                  <span style={{ fontSize: '0.72rem', background: '#fef3c7', color: '#92400e', padding: '0.25rem 0.65rem', borderRadius: '999px', fontWeight: '800', border: '1px solid #fde68a' }}>
                    🟡 BMDC ভেরিফিকেশন অপেক্ষমাণ (PENDING)
                  </span>
                </div>
                <div style={{ fontSize: '0.85rem', color: '#475569', lineHeight: 1.5 }}>
                  {role === 'doctor' && (
                    <>
                      <div>• <strong>BMDC Reg:</strong> {createdUserData.bmdcReg} ({createdUserData.bmdcType || 'Full'})</div>
                      <div>• <strong>স্পেশালিটি:</strong> {createdUserData.specialty} ({createdUserData.degree})</div>
                      <div style={{ marginTop: '0.4rem', fontSize: '0.78rem', color: '#d97706', background: '#fffbeb', padding: '0.4rem 0.6rem', borderRadius: '8px' }}>
                        ℹ️ আপনার ভেরিফিকেশন রিকোয়েস্ট অ্যাডমিন প্যানেলে পাঠানো হয়েছে। অ্যাডমিন অনুমোদন প্রদান করলে আপনার প্রেসক্রিপশন ও ক্লিনিক্যাল সুবিধাগুলো সম্পূর্ণ সক্রিয় হবে।
                      </div>
                    </>
                  )}
                  {role === 'diagnostic' && `DGHS ল্যাব লাইসেন্স: ${createdUserData.licenseNo}`}
                  {role === 'hospital' && `DGHS হাসপাতাল লাইসেন্স: ${createdUserData.licenseNo}`}
                  {role === 'pharmacy' && `DGDA ড্রাগ লাইসেন্স: ${createdUserData.licenseNo}`}
                  {role === 'blood' && `ব্লাড গ্রুপ: ${createdUserData.bloodGroup} • স্ট্যাটাস: ${createdUserData.eligibility}`}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handleCompleteAndProceed}
              className="btn-primary-gradient"
              style={{
                width: '100%',
                padding: '0.85rem',
                fontSize: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
            >
              <span>পোর্টালে প্রবেশ করুন</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* =========================================================================
            STATE 4: LOGIN FORM
            ========================================================================= */}
        {authMode === 'login' && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: '800', color: '#7928ca', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.3rem' }}>
                SECURE AUTHENTICATION
              </div>
              <h2 style={{ fontSize: '1.7rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.4rem' }}>
                লগইন করুন
              </h2>
              <p style={{ fontSize: '0.92rem', color: '#64748b' }}>
                আপনার রোল নির্বাচন করে অ্যাকাউন্টে প্রবেশ করুন।
              </p>
            </div>

            {/* Role Tab Selector */}
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '0.5rem',
                marginBottom: '1.5rem'
              }}
            >
              {roles.map(r => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  style={{
                    padding: '0.55rem 0.35rem',
                    borderRadius: '12px',
                    border: role === r.id ? `2px solid ${r.color}` : '1px solid #e2e8f0',
                    background: role === r.id ? r.bg : '#f8fafc',
                    color: role === r.id ? r.color : '#64748b',
                    fontWeight: role === r.id ? '800' : '600',
                    fontSize: '0.78rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}
                >
                  {r.label.split(' ')[0]}
                </button>
              ))}
            </div>

            <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                  {role === 'doctor' 
                    ? 'মোবাইল নম্বর অথবা ইমেইল অথবা BMDC Reg No. *' 
                    : (role === 'patient' 
                        ? 'মোবাইল নম্বর অথবা Healthcare ID অথবা ইমেইল *' 
                        : (role === 'admin' 
                            ? 'অ্যাডমিন ইমেইল অথবা ইউজারনেম *' 
                            : 'লাইসেন্স নম্বর, মোবাইল অথবা ইমেইল *'))}
                </label>
                <input 
                  type="text"
                  placeholder={
                    role === 'doctor' 
                      ? 'মোবাইল নম্বর (যেমন: 018XXXXXXXX) / BMDC-88412 / dr.tanvir@medieco.gov.bd' 
                      : (role === 'patient' 
                          ? 'মোবাইল নম্বর (যেমন: 017XXXXXXXX) বা ME-BD-99482110' 
                          : (role === 'admin' 
                              ? 'admin@medieco.gov.bd' 
                              : 'মোবাইল নম্বর (যেমন: 017XXXXXXXX) / লাইসেন্স নম্বর'))
                  }
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#334155' }}>
                    পাসওয়ার্ড *
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setForgotPasswordMode(true);
                      setForgotSubmitted(false);
                      setErrorMsg('');
                    }}
                    style={{ background: 'none', border: 'none', color: '#7928ca', fontSize: '0.78rem', fontWeight: '700', cursor: 'pointer' }}
                  >
                    পাসওয়ার্ড মনে নেই?
                  </button>
                </div>
                <input 
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                />
              </div>

              {/* Quick Demo Credentials Helper */}
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.65rem 0.85rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>
                  {role === 'doctor' && 'ডেমো ডাক্তার: 01819000002 / 123456'}
                  {role === 'patient' && 'ডেমো রোগী: 01711000001 / 123456'}
                  {role === 'admin' && 'ডেমো অ্যাডমিন: admin@medieco.gov.bd / admin123'}
                  {role === 'diagnostic' && 'ডেমো ল্যাব: LAB-40112 / 123456'}
                  {role === 'pharmacy' && 'ডেমো ফার্মেসি: DGDA-99201 / 123456'}
                  {role === 'hospital' && 'ডেমো হাসপাতাল: HIS-10023 / 123456'}
                  {role === 'blood' && 'ডেমো ব্লাড: 01711000001 / 123456'}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    if (role === 'doctor') {
                      setEmail('01819000002');
                      setPassword('123456');
                    } else if (role === 'patient') {
                      setEmail('01711000001');
                      setPassword('123456');
                    } else if (role === 'admin') {
                      setEmail('admin@medieco.gov.bd');
                      setPassword('admin123');
                    } else if (role === 'diagnostic') {
                      setEmail('LAB-40112');
                      setPassword('123456');
                    } else if (role === 'pharmacy') {
                      setEmail('DGDA-99201');
                      setPassword('123456');
                    } else if (role === 'hospital') {
                      setEmail('HIS-10023');
                      setPassword('123456');
                    } else {
                      setEmail('01711000001');
                      setPassword('123456');
                    }
                  }}
                  style={{
                    background: '#e0f2fe',
                    color: '#0284c7',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '0.2rem 0.5rem',
                    fontSize: '0.72rem',
                    fontWeight: '800',
                    cursor: 'pointer'
                  }}
                >
                  অটো-পূরণ করুন
                </button>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary-gradient"
                style={{
                  width: '100%',
                  padding: '0.85rem',
                  fontSize: '1rem',
                  marginTop: '0.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  opacity: isSubmitting ? 0.7 : 1,
                  cursor: isSubmitting ? 'not-allowed' : 'pointer'
                }}
              >
                <span>{isSubmitting ? 'লগইন হচ্ছে...' : 'লগইন করুন'}</span>
                <ArrowRight size={18} />
              </button>

              <div style={{ textAlign: 'center', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '0.88rem', color: '#64748b' }}>অ্যাকাউন্ট নেই? </span>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('register');
                    setRegStep(1);
                    setErrorMsg('');
                  }}
                  style={{ background: 'none', border: 'none', color: '#7928ca', fontWeight: '800', fontSize: '0.88rem', cursor: 'pointer' }}
                >
                  নতুন অ্যাকাউন্ট তৈরি করুন →
                </button>
              </div>
            </form>
          </div>
        )}

        {/* =========================================================================
            STATE 5: FORGOT PASSWORD RECOVERY
            ========================================================================= */}
        {authMode === 'login' && forgotPasswordMode && (
          <div style={{ position: 'absolute', inset: 0, background: '#ffffff', borderRadius: '28px', padding: '2.5rem 2.2rem', zIndex: 10 }}>
            <button
              onClick={() => setForgotPasswordMode(false)}
              style={{
                background: '#f1f5f9',
                border: 'none',
                borderRadius: '12px',
                padding: '0.4rem 0.8rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.82rem',
                fontWeight: '700',
                color: '#475569',
                cursor: 'pointer',
                marginBottom: '1.5rem'
              }}
            >
              <ChevronLeft size={16} />
              <span>লগইনে ফিরে যান</span>
            </button>

            <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: '#f3e8ff', color: '#7928ca', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                <Lock size={28} />
              </div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.4rem' }}>
                পাসওয়ার্ড পুনরুদ্ধার / রিসেট
              </h2>
              <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
                আপনার অ্যাকাউন্টের নিবন্ধিত ইমেইল বা মোবাইল নম্বর দিন।
              </p>
            </div>

            {forgotSubmitted ? (
              <div style={{ textAlign: 'center', padding: '1.5rem', background: '#f0fdf4', borderRadius: '18px', border: '1.5px solid #22c55e' }}>
                <CheckCircle2 size={42} color="#16a34a" style={{ margin: '0 auto 0.75rem' }} />
                <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#15803d', marginBottom: '0.4rem' }}>
                  পাসওয়ার্ড রিসেট নির্দেশিকা পাঠানো হয়েছে!
                </h4>
                <p style={{ fontSize: '0.88rem', color: '#166534', marginBottom: '1.25rem' }}>
                  <strong>{forgotEmail}</strong> ঠিকানায় ওটিপি কোড পাঠানো হয়েছে। কোড দিয়ে নতুন পাসওয়ার্ড সেট করুন।
                </p>
                <button
                  onClick={() => {
                    setForgotPasswordMode(false);
                    setForgotSubmitted(false);
                  }}
                  className="btn-primary-gradient"
                  style={{ width: '100%', padding: '0.75rem', fontSize: '0.92rem' }}
                >
                  লগইন করুন
                </button>
              </div>
            ) : (
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!forgotEmail.trim()) {
                    setErrorMsg('ইমেইল বা মোবাইল নম্বর দিন।');
                    return;
                  }
                  setForgotSubmitted(true);
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}
              >
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                    নিবন্ধিত ইমেইল অথবা মোবাইল *
                  </label>
                  <input 
                    type="text"
                    placeholder="name@example.com / 017XXXXXXXX"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    required
                    style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary-gradient"
                  style={{
                    width: '100%',
                    padding: '0.85rem',
                    fontSize: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <span>পাসওয়ার্ড রিসেট লিংক পাঠান</span>
                  <ArrowRight size={18} />
                </button>
              </form>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
