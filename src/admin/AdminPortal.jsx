import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Users, 
  Activity, 
  Building2, 
  Stethoscope, 
  FlaskConical, 
  Pill, 
  Droplet, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  Search, 
  Filter, 
  Database, 
  Server, 
  Lock, 
  Radio, 
  RefreshCw, 
  Clock, 
  FileText, 
  LogOut,
  ChevronRight,
  TrendingUp,
  Award,
  Bell,
  Check,
  Eye,
  FileCheck,
  ExternalLink,
  Info,
  X,
  Phone,
  Mail,
  MapPin,
  Calendar,
  AlertCircle,
  Globe
} from 'lucide-react';
import { useEcosystem } from '../context/EcosystemContext';
import MongoCrudManager from './MongoCrudManager';

export default function AdminPortal({ onNavigateToHome }) {
  const { 
    registeredUsers = [],
    doctor, 
    setDoctor, 
    diagnosticCenter, 
    setDiagnosticCenter, 
    hospitalProfile, 
    setHospitalProfile, 
    pharmacyProfile, 
    setPharmacyProfile,
    testRequests = [],
    currentUser,
    logoutUser,
    doctorVerificationQueue = [],
    approveDoctorVerification,
    rejectDoctorVerification,
    setDoctorUnderReview,
    verifyBmdcDatabase,
    approveInstitutionalLicense,
    rejectInstitutionalLicense,
    persistentNotifications = [],
    markNotificationAsRead,
    markAllNotificationsAsRead,
    language,
    toggleLanguage,
    t
  } = useEcosystem();

  const isEn = language === 'en';

  const [activeTab, setActiveTab] = useState('doctor-verification'); // 'doctor-verification' | 'overview' | 'verifications' | 'audit' | 'broadcast' | 'system'
  const [docSubTab, setDocSubTab] = useState('PENDING'); // 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED' | 'ALL'
  const [instSubTab, setInstSubTab] = useState('ALL'); // 'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED'
  const [searchQuery, setSearchQuery] = useState('');
  
  // Notification Drawer
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  // Modals state
  const [selectedDocModal, setSelectedDocModal] = useState(null);
  const [bmdcCheckModalDoc, setBmdcCheckModalDoc] = useState(null);
  const [bmdcCheckResult, setBmdcCheckResult] = useState(null);
  const [rejectModalDoc, setRejectModalDoc] = useState(null);
  const [rejectionReasonInput, setRejectionReasonInput] = useState('');
  const [adminNoteInput, setAdminNoteInput] = useState('');
  
  // Broadcast
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [broadcastType, setBroadcastType] = useState('INFO');
  const [broadcastSuccess, setBroadcastSuccess] = useState(false);
  const [actionSuccessMsg, setActionSuccessMsg] = useState('');

  const triggerSuccess = (msg) => {
    setActionSuccessMsg(msg);
    setTimeout(() => setActionSuccessMsg(''), 4000);
  };

  // Compile all doctor verification records from queue + registered users + active doctor
  const combinedDoctors = React.useMemo(() => {
    const map = new Map();
    
    // 1. From Queue
    (doctorVerificationQueue || []).forEach(d => {
      if (d && (d.id || d.bmdcReg)) {
        map.set(d.id || d.bmdcReg, d);
      }
    });

    // 2. From registeredUsers (role === 'doctor')
    (registeredUsers || []).filter(u => u.role === 'doctor').forEach(d => {
      const key = d.id || d.bmdcReg;
      if (!map.has(key)) {
        map.set(key, d);
      } else {
        map.set(key, { ...map.get(key), ...d });
      }
    });

    // 3. From active doctor if available
    if (doctor && (doctor.id || doctor.bmdcReg)) {
      const key = doctor.id || doctor.bmdcReg;
      if (!map.has(key)) {
        map.set(key, doctor);
      } else {
        map.set(key, { ...map.get(key), ...doctor });
      }
    }

    return Array.from(map.values());
  }, [doctorVerificationQueue, registeredUsers, doctor]);

  // Filter doctors according to subTab and searchQuery
  const filteredDoctors = React.useMemo(() => {
    return combinedDoctors.filter(d => {
      const status = (d.verification_status || (d.is_verified ? 'APPROVED' : (d.verificationStatus === 'VERIFIED' ? 'APPROVED' : 'PENDING'))).toUpperCase();
      
      let matchesTab = true;
      if (docSubTab === 'PENDING') {
        matchesTab = status === 'PENDING' || status === 'PENDING_VERIFICATION';
      } else if (docSubTab === 'UNDER_REVIEW') {
        matchesTab = status === 'UNDER_REVIEW';
      } else if (docSubTab === 'APPROVED') {
        matchesTab = status === 'APPROVED' || status === 'VERIFIED';
      } else if (docSubTab === 'REJECTED') {
        matchesTab = status === 'REJECTED';
      }

      if (!matchesTab) return false;

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        (d.name && d.name.toLowerCase().includes(q)) ||
        (d.bmdcReg && d.bmdcReg.toLowerCase().includes(q)) ||
        (d.specialty && d.specialty.toLowerCase().includes(q)) ||
        (d.hospital && d.hospital.toLowerCase().includes(q)) ||
        (d.district && d.district.toLowerCase().includes(q)) ||
        (d.phone && d.phone.includes(q))
      );
    });
  }, [combinedDoctors, docSubTab, searchQuery]);

  // Badge Counts
  const pendingCount = combinedDoctors.filter(d => {
    const s = (d.verification_status || (d.is_verified ? 'APPROVED' : (d.verificationStatus === 'VERIFIED' ? 'APPROVED' : 'PENDING'))).toUpperCase();
    return s === 'PENDING' || s === 'PENDING_VERIFICATION';
  }).length;

  const reviewCount = combinedDoctors.filter(d => (d.verification_status || '').toUpperCase() === 'UNDER_REVIEW').length;
  
  const approvedCount = combinedDoctors.filter(d => {
    const s = (d.verification_status || (d.is_verified ? 'APPROVED' : (d.verificationStatus === 'VERIFIED' ? 'APPROVED' : 'PENDING'))).toUpperCase();
    return s === 'APPROVED' || s === 'VERIFIED';
  }).length;

  const rejectedCount = combinedDoctors.filter(d => (d.verification_status || '').toUpperCase() === 'REJECTED').length;

  // Compile all Institutional Records (Hospital, Diagnostic, Pharmacy)
  const combinedInstitutions = React.useMemo(() => {
    const list = [];
    const seen = new Set();

    // 1. From registeredUsers (hospital, diagnostic, pharmacy)
    (registeredUsers || []).filter(u => u.role === 'hospital' || u.role === 'diagnostic' || u.role === 'lab' || u.role === 'pharmacy').forEach(inst => {
      const key = inst.id || inst.licenseNo || inst.drugLicenseNo || inst.name;
      if (!seen.has(key)) {
        seen.add(key);
        list.push(inst);
      }
    });

    // 2. Active Hospital Profile if not present
    if (hospitalProfile) {
      const key = hospitalProfile.id || hospitalProfile.licenseNo || hospitalProfile.name;
      if (!seen.has(key)) {
        seen.add(key);
        list.push({ ...hospitalProfile, role: 'hospital' });
      }
    }

    // 3. Active Diagnostic Center if not present
    if (diagnosticCenter) {
      const key = diagnosticCenter.id || diagnosticCenter.licenseNo || diagnosticCenter.name;
      if (!seen.has(key)) {
        seen.add(key);
        list.push({ ...diagnosticCenter, role: 'diagnostic' });
      }
    }

    // 4. Active Pharmacy Profile if not present
    if (pharmacyProfile) {
      const key = pharmacyProfile.id || pharmacyProfile.drugLicenseNo || pharmacyProfile.licenseNo || pharmacyProfile.name;
      if (!seen.has(key)) {
        seen.add(key);
        list.push({ ...pharmacyProfile, role: 'pharmacy' });
      }
    }

    return list;
  }, [registeredUsers, hospitalProfile, diagnosticCenter, pharmacyProfile]);

  // Institutional Badge Counts
  const pendingInstCount = combinedInstitutions.filter(inst => {
    const s = (inst.verificationStatus || inst.verification_status || 'PENDING').toUpperCase();
    return s === 'PENDING' || s === 'PENDING_APPROVAL' || s === 'PENDING_VERIFICATION' || inst.is_verified === false;
  }).length;

  const approvedInstCount = combinedInstitutions.filter(inst => {
    const s = (inst.verificationStatus || inst.verification_status || '').toUpperCase();
    return s === 'VERIFIED' || s === 'APPROVED' || inst.is_verified === true;
  }).length;

  // Real Persistent Admin Notifications
  const adminNotifications = (persistentNotifications || []).filter(n => n.recipient_user_id === 'admin' || n.recipient_user_id === 'all');
  const unreadAdminNotifs = adminNotifications.filter(n => !n.is_read);

  // Handlers
  const handleApprove = (doc) => {
    if (approveDoctorVerification) {
      approveDoctorVerification(doc.id || doc.bmdcReg, adminNoteInput || 'BMDC ডেটাবেজের সাথে তথ্য যাচাইপূর্বক প্রশাসনিক অনুমোদন প্রদান করা হয়েছে।');
    }
    setSelectedDocModal(null);
    setBmdcCheckModalDoc(null);
    triggerSuccess(`ডাঃ ${doc.name} (BMDC: ${doc.bmdcReg})-এর BMDC ভেরিফিকেশন সফলভাবে অনুমোদন করা হয়েছে। ক্লিনিক্যাল প্রেসক্রিপশন সুবিধা সক্রিয়!`);
  };

  const handleOpenReject = (doc) => {
    setRejectModalDoc(doc);
    setRejectionReasonInput('BMDC রেজিস্ট্রেশন নম্বর ডাটাবেজে সঠিক পাওয়া যায়নি অথবা সনদপত্র অস্পষ্ট।');
  };

  const handleConfirmReject = (e) => {
    e.preventDefault();
    if (!rejectModalDoc) return;
    if (rejectDoctorVerification) {
      rejectDoctorVerification(rejectModalDoc.id || rejectModalDoc.bmdcReg, rejectionReasonInput);
    }
    triggerSuccess(`ডাঃ ${rejectModalDoc.name}-এর আবেদন বাতিল করা হয়েছে এবং কারণ জানিয়ে চিকিৎসকের কাছে নোটিফিকেশন পাঠানো হয়েছে।`);
    setRejectModalDoc(null);
    setSelectedDocModal(null);
  };

  const handleUnderReview = (doc) => {
    if (setDoctorUnderReview) {
      setDoctorUnderReview(doc.id || doc.bmdcReg);
    }
    triggerSuccess(`ডাঃ ${doc.name}-এর আবেদন পর্যালোচনায় (Under Review) রাখা হয়েছে।`);
  };

  const handleRunBmdcCheck = (doc) => {
    setBmdcCheckModalDoc(doc);
    if (verifyBmdcDatabase) {
      const res = verifyBmdcDatabase(doc.bmdcReg);
      setBmdcCheckResult(res);
    }
  };

  const handleApproveInstitutional = (inst) => {
    if (approveInstitutionalLicense) {
      approveInstitutionalLicense(inst.id || inst.licenseNo || inst.drugLicenseNo, inst.role || 'hospital');
    }
    triggerSuccess(`✓ ${inst.name} (${inst.licenseNo || inst.drugLicenseNo || 'DGHS/DGDA'}) সফলভাবে অনুমোদন করা হয়েছে! সংশ্লিষ্ট পোর্টালে সকল সেবা সক্রিয়।`);
  };

  const handleRejectInstitutional = (inst) => {
    if (rejectInstitutionalLicense) {
      rejectInstitutionalLicense(inst.id || inst.licenseNo || inst.drugLicenseNo, inst.role || 'hospital', 'অফিসিয়াল নথিপত্রে তথ্যের অসঙ্গতি পাওয়া গেছে।');
    }
    triggerSuccess(`✕ ${inst.name}-এর আবেদন বাতিল করা হয়েছে।`);
  };

  const handleBroadcastSubmit = (e) => {
    e.preventDefault();
    if (!broadcastTitle || !broadcastMessage) return;
    setBroadcastSuccess(true);
    setTimeout(() => {
      setBroadcastSuccess(false);
      setBroadcastTitle('');
      setBroadcastMessage('');
    }, 2500);
  };

  const handleLogout = async () => {
    if (logoutUser) await logoutUser();
    if (onNavigateToHome) onNavigateToHome();
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#090d16', color: '#f8fafc', fontFamily: 'var(--font-body)' }}>
      
      {/* =========================================================================
          1. ADMIN SIDEBAR
          ========================================================================= */}
      <aside 
        style={{
          width: '280px',
          background: '#0f172a',
          borderRight: '1px solid #1e293b',
          display: 'flex',
          flexDirection: 'column',
          flexShrink: 0
        }}
      >
        {/* Admin Branding Header */}
        <div style={{ padding: '1.5rem 1.25rem', borderBottom: '1px solid #1e293b' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'linear-gradient(135deg, #7928ca, #3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 16px rgba(121, 40, 202, 0.3)' }}>
              <ShieldCheck size={24} color="#ffffff" />
            </div>
            <div>
              <div style={{ fontSize: '0.96rem', fontWeight: '900', color: '#ffffff', letterSpacing: '0.02em' }}>MEDICAL ECOSYSTEM</div>
              <div style={{ fontSize: '0.68rem', color: '#38bdf8', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Central Admin Console</div>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav style={{ padding: '1.25rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.45rem', flex: 1 }}>
          
          {/* CRITICAL: DOCTOR VERIFICATION DEDICATED TAB */}
          <button
            onClick={() => setActiveTab('doctor-verification')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.85rem 1rem',
              borderRadius: '14px',
              border: activeTab === 'doctor-verification' ? '1px solid rgba(56, 189, 248, 0.4)' : '1px solid transparent',
              background: activeTab === 'doctor-verification' ? 'linear-gradient(135deg, rgba(121, 40, 202, 0.9), rgba(59, 130, 246, 0.9))' : 'rgba(30, 41, 59, 0.4)',
              color: '#ffffff',
              fontSize: '0.9rem',
              fontWeight: '800',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.2s',
              boxShadow: activeTab === 'doctor-verification' ? '0 10px 20px rgba(59, 130, 246, 0.25)' : 'none'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Stethoscope size={20} color={activeTab === 'doctor-verification' ? '#ffffff' : '#38bdf8'} />
              <span>{isEn ? 'Doctor Verification' : 'ডাক্তার ভেরিফিকেশন'}</span>
            </div>
            {pendingCount > 0 && (
              <span style={{ background: '#ef4444', color: '#ffffff', fontSize: '0.7rem', fontWeight: '900', padding: '0.15rem 0.55rem', borderRadius: '999px', animation: 'pulse 2s infinite' }}>
                {pendingCount} Pending
              </span>
            )}
          </button>

          {/* MongoDB Atlas Live CRUD Manager Tab */}
          <button
            onClick={() => setActiveTab('database-crud')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.8rem 1rem',
              borderRadius: '12px',
              border: activeTab === 'database-crud' ? '1px solid rgba(16, 185, 129, 0.5)' : '1px solid rgba(16, 185, 129, 0.2)',
              background: activeTab === 'database-crud' ? 'linear-gradient(135deg, #059669, #0284c7)' : 'rgba(16, 185, 129, 0.08)',
              color: activeTab === 'database-crud' ? '#ffffff' : '#6ee7b7',
              fontSize: '0.88rem',
              fontWeight: '800',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.2s'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Database size={18} />
              <span>{isEn ? 'MongoDB Atlas CRUD' : 'MongoDB লাইভ CRUD'}</span>
            </div>
            <span style={{ fontSize: '0.68rem', background: 'rgba(16, 185, 129, 0.25)', padding: '0.12rem 0.45rem', borderRadius: '999px' }}>
              DBMS
            </span>
          </button>

          {/* Overview Tab */}
          <button
            onClick={() => setActiveTab('overview')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: '12px',
              border: 'none',
              background: activeTab === 'overview' ? 'linear-gradient(135deg, #7928ca, #6366f1)' : 'transparent',
              color: activeTab === 'overview' ? '#ffffff' : '#94a3b8',
              fontSize: '0.88rem',
              fontWeight: '700',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.2s'
            }}
          >
            <Activity size={18} />
            <span>{isEn ? 'Ecosystem Overview' : 'ইকোসিস্টেম ওভারভিউ'}</span>
          </button>

          {/* Other Licenses Verification Tab */}
          <button
            onClick={() => setActiveTab('verifications')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.75rem 1rem',
              borderRadius: '12px',
              border: 'none',
              background: activeTab === 'verifications' ? 'linear-gradient(135deg, #7928ca, #6366f1)' : 'transparent',
              color: activeTab === 'verifications' ? '#ffffff' : '#94a3b8',
              fontSize: '0.88rem',
              fontWeight: '700',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.2s'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Building2 size={18} />
              <span>{isEn ? 'Hospital & Lab Licenses' : 'হাসপাতাল ও ল্যাব লাইসেন্স'}</span>
            </div>
          </button>

          {/* Audit Logs */}
          <button
            onClick={() => setActiveTab('audit')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: '12px',
              border: 'none',
              background: activeTab === 'audit' ? 'linear-gradient(135deg, #7928ca, #6366f1)' : 'transparent',
              color: activeTab === 'audit' ? '#ffffff' : '#94a3b8',
              fontSize: '0.88rem',
              fontWeight: '700',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.2s'
            }}
          >
            <FileText size={18} />
            <span>{isEn ? 'Audit & Security Logs' : 'অডিট ও সিকিউরিটি লগ'}</span>
          </button>

          {/* Broadcast */}
          <button
            onClick={() => setActiveTab('broadcast')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: '12px',
              border: 'none',
              background: activeTab === 'broadcast' ? 'linear-gradient(135deg, #7928ca, #6366f1)' : 'transparent',
              color: activeTab === 'broadcast' ? '#ffffff' : '#94a3b8',
              fontSize: '0.88rem',
              fontWeight: '700',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.2s'
            }}
          >
            <Radio size={18} />
            <span>{isEn ? 'Emergency Broadcast' : 'জরুরি নোটিফিকেশন ব্রডকাস্ট'}</span>
          </button>

          {/* System & RLS */}
          <button
            onClick={() => setActiveTab('system')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: '12px',
              border: 'none',
              background: activeTab === 'system' ? 'linear-gradient(135deg, #7928ca, #6366f1)' : 'transparent',
              color: activeTab === 'system' ? '#ffffff' : '#94a3b8',
              fontSize: '0.88rem',
              fontWeight: '700',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.2s'
            }}
          >
            <Server size={18} />
            <span>{isEn ? 'System Status & RLS' : 'সিস্টেম স্ট্যাটাস ও RLS'}</span>
          </button>

          {/* About Platform & Admin Governance Tab */}
          <button
            onClick={() => setActiveTab('about')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: '12px',
              border: 'none',
              background: activeTab === 'about' ? 'linear-gradient(135deg, #7928ca, #6366f1)' : 'transparent',
              color: activeTab === 'about' ? '#ffffff' : '#94a3b8',
              fontSize: '0.88rem',
              fontWeight: '700',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.2s'
            }}
          >
            <Info size={18} />
            <span>{isEn ? 'About Admin & Governance' : 'অ্যাডমিন ও সিস্টেম পরিচিতি (About)'}</span>
          </button>
        </nav>

        {/* Footer actions */}
        <div style={{ padding: '1rem', borderTop: '1px solid #1e293b', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <button
            onClick={onNavigateToHome}
            style={{
              width: '100%',
              padding: '0.65rem',
              borderRadius: '10px',
              border: '1px solid #334155',
              background: 'transparent',
              color: '#94a3b8',
              fontSize: '0.82rem',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              transition: 'all 0.2s'
            }}
          >
            <ChevronRight size={16} />
            <span>{isEn ? 'Ecosystem Homepage' : 'ইকোসিস্টেম হোমপেজ'}</span>
          </button>

          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              padding: '0.65rem',
              borderRadius: '10px',
              border: 'none',
              background: 'rgba(239, 68, 68, 0.15)',
              color: '#f87171',
              fontSize: '0.82rem',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              transition: 'all 0.2s'
            }}
          >
            <LogOut size={16} />
            <span>অ্যাডমিন লগআউট</span>
          </button>
        </div>
      </aside>

      {/* =========================================================================
          2. MAIN CONTENT AREA
          ========================================================================= */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflowY: 'auto' }}>
        
        {/* Top Header Bar with Real Persistent Notification Bell */}
        <header 
          style={{
            height: '70px',
            background: '#0f172a',
            borderBottom: '1px solid #1e293b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 2rem',
            position: 'sticky',
            top: 0,
            zIndex: 100
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#ffffff' }}>
              {activeTab === 'doctor-verification' && (isEn ? '👨‍⚕️ Doctor BMDC Verification & Approval Console' : '👨‍⚕️ ডাক্তার BMDC ভেরিফিকেশন ও অনুমোদন সিস্টেম')}
              {activeTab === 'database-crud' && (isEn ? '🗄️ MongoDB Atlas Live Database & CRUD Manager' : '🗄️ MongoDB Atlas লাইভ ডেটাবেস ও CRUD ম্যানেজার')}
              {activeTab === 'overview' && (isEn ? '📊 National Healthcare Ecosystem Live Dashboard' : '📊 জাতীয় স্বাস্থ্যসেবা ইকোসিস্টেম ড্যাশবোর্ড')}
              {activeTab === 'verifications' && (isEn ? '🏢 Hospital & Diagnostic License Management' : '🏢 হাসপাতাল ও ডায়াগনস্টিক লাইসেন্স ম্যানেজমেন্ট')}
              {activeTab === 'audit' && (isEn ? '🔒 Real-Time System Audit Trail' : '🔒 রিয়েল-টাইম সিস্টেম অডিট ট্রেইল')}
              {activeTab === 'broadcast' && (isEn ? '📡 Emergency Broadcast & Alerts Center' : '📡 জরুরি স্বাস্থ্যসেবা ব্রডকাস্ট সেন্টার')}
              {activeTab === 'system' && (isEn ? '⚙️ Server Status & RLS Security Console' : '⚙️ সার্ভার স্ট্যাটাস ও RLS সিকিউরিটি')}
              {activeTab === 'about' && (isEn ? 'ℹ️ About Central Admin & Governance' : 'ℹ️ কেন্দ্রীয় অ্যাডমিন ও গভর্নেন্স পরিচিতি')}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {/* Live Indicator */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#1e293b', padding: '0.4rem 0.85rem', borderRadius: '999px', fontSize: '0.75rem', color: '#34d399', fontWeight: '800', border: '1px solid #334155' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', display: 'inline-block', boxShadow: '0 0 8px #10b981' }}></span>
              <span>National Node Online</span>
            </div>

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              style={{
                background: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '999px',
                padding: '0.4rem 0.75rem',
                fontSize: '0.76rem',
                fontWeight: '800',
                color: '#38bdf8',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                transition: 'all 0.2s'
              }}
              title={isEn ? "বাংলায় পরিবর্তন করুন (Switch to Bangla)" : "ইংরেজিতে পরিবর্তন করুন (Switch to English)"}
            >
              <Globe size={13} color="#38bdf8" />
              <span>{isEn ? 'বাংলা (BN)' : 'English (EN)'}</span>
            </button>

            {/* REAL PERSISTENT NOTIFICATION BELL */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: '#1e293b',
                  border: '1px solid #334155',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#ffffff',
                  position: 'relative',
                  transition: 'all 0.2s'
                }}
                title="নোটিফিকেশন সেন্টার"
              >
                <Bell size={18} />
                {unreadAdminNotifs.length > 0 && (
                  <span 
                    style={{
                      position: 'absolute',
                      top: '-4px',
                      right: '-4px',
                      background: '#ef4444',
                      color: '#ffffff',
                      fontSize: '0.65rem',
                      fontWeight: '900',
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '2px solid #0f172a'
                    }}
                  >
                    {unreadAdminNotifs.length}
                  </span>
                )}
              </button>

              {/* Notification Dropdown Panel */}
              {isNotificationOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: '50px',
                    right: 0,
                    width: '380px',
                    maxHeight: '480px',
                    background: '#1e293b',
                    borderRadius: '20px',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                    border: '1px solid #334155',
                    zIndex: 200,
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid #334155', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontWeight: '800', color: '#ffffff', fontSize: '0.95rem' }}>অ্যাডমিন নোটিফিকেশন</div>
                    {unreadAdminNotifs.length > 0 && (
                      <button
                        onClick={() => markAllNotificationsAsRead('admin')}
                        style={{ background: 'none', border: 'none', color: '#38bdf8', fontSize: '0.75rem', fontWeight: '700', cursor: 'pointer' }}
                      >
                        সব পঠিত চিহ্নিত করুন
                      </button>
                    )}
                  </div>

                  <div style={{ overflowY: 'auto', flex: 1, padding: '0.5rem' }}>
                    {adminNotifications.length === 0 ? (
                      <div style={{ padding: '2rem 1rem', textAlign: 'center', color: '#64748b', fontSize: '0.85rem' }}>
                        কোনো নোটিফিকেশন নেই
                      </div>
                    ) : (
                      adminNotifications.map(n => (
                        <div
                          key={n.id}
                          onClick={() => {
                            markNotificationAsRead(n.id);
                            if (n.notification_type === 'DOCTOR_VERIFICATION') {
                              setActiveTab('doctor-verification');
                              setDocSubTab('PENDING');
                            }
                            setIsNotificationOpen(false);
                          }}
                          style={{
                            padding: '0.75rem 1rem',
                            borderRadius: '12px',
                            background: n.is_read ? 'transparent' : 'rgba(56, 189, 248, 0.1)',
                            marginBottom: '0.35rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            borderLeft: n.is_read ? '3px solid transparent' : '3px solid #38bdf8'
                          }}
                        >
                          <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#ffffff', marginBottom: '0.2rem' }}>
                            {n.title}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: '#94a3b8', lineHeight: 1.4 }}>
                            {n.message}
                          </div>
                          <div style={{ fontSize: '0.68rem', color: '#64748b', marginTop: '0.35rem' }}>
                            {new Date(n.created_at).toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Admin Avatar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderLeft: '1px solid #334155', paddingLeft: '1.25rem' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#7928ca', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', color: '#ffffff', fontSize: '0.85rem' }}>
                A
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#ffffff' }}>Director General (Admin)</div>
                <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>Super Administrator</div>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Action Success Notification Banner */}
        {actionSuccessMsg && (
          <div style={{ background: '#064e3b', borderBottom: '1.5px solid #10b981', color: '#a7f3d0', padding: '0.9rem 2rem', fontWeight: '800', fontSize: '0.92rem', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <CheckCircle2 size={20} color="#34d399" />
            <span>{actionSuccessMsg}</span>
          </div>
        )}

        {/* =========================================================================
            TAB CONTENT WRAPPER
            ========================================================================= */}
        <div style={{ padding: '2rem 2rem 6.5rem 2rem', flex: 1 }}>

          {/* =======================================================================
              1. DEDICATED DOCTOR BMDC VERIFICATION SYSTEM (CRITICAL REQUIREMENT)
              ======================================================================= */}
          {activeTab === 'doctor-verification' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              
              {/* Top Overview KPI Row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
                
                <div 
                  onClick={() => setDocSubTab('PENDING')}
                  style={{
                    background: docSubTab === 'PENDING' ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(245, 158, 11, 0.05))' : '#1e293b',
                    border: docSubTab === 'PENDING' ? '2px solid #f59e0b' : '1px solid #334155',
                    padding: '1.25rem 1.5rem',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#f59e0b', fontSize: '0.82rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                    <span>অপেক্ষমান ভেরিফিকেশন (Pending)</span>
                    <Clock size={18} />
                  </div>
                  <div style={{ fontSize: '2rem', fontWeight: '900', color: '#ffffff' }}>
                    {pendingCount} জন
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '0.25rem' }}>BMDC যাচাইয়ের জন্য প্রস্তুত</div>
                </div>

                <div 
                  onClick={() => setDocSubTab('UNDER_REVIEW')}
                  style={{
                    background: docSubTab === 'UNDER_REVIEW' ? 'linear-gradient(135deg, rgba(56, 189, 248, 0.15), rgba(56, 189, 248, 0.05))' : '#1e293b',
                    border: docSubTab === 'UNDER_REVIEW' ? '2px solid #38bdf8' : '1px solid #334155',
                    padding: '1.25rem 1.5rem',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#38bdf8', fontSize: '0.82rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                    <span>পর্যালোচনাধীন (Under Review)</span>
                    <Search size={18} />
                  </div>
                  <div style={{ fontSize: '2rem', fontWeight: '900', color: '#ffffff' }}>
                    {reviewCount} জন
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '0.25rem' }}>সনদপত্র যাচাই চলছে</div>
                </div>

                <div 
                  onClick={() => setDocSubTab('APPROVED')}
                  style={{
                    background: docSubTab === 'APPROVED' ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(16, 185, 129, 0.05))' : '#1e293b',
                    border: docSubTab === 'APPROVED' ? '2px solid #10b981' : '1px solid #334155',
                    padding: '1.25rem 1.5rem',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#10b981', fontSize: '0.82rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                    <span>অনুমোদিত চিকিৎসক (Approved)</span>
                    <CheckCircle2 size={18} />
                  </div>
                  <div style={{ fontSize: '2rem', fontWeight: '900', color: '#ffffff' }}>
                    {approvedCount} জন
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '0.25rem' }}>ক্লিনিক্যাল অ্যাক্সেস সক্রিয়</div>
                </div>

                <div 
                  onClick={() => setDocSubTab('REJECTED')}
                  style={{
                    background: docSubTab === 'REJECTED' ? 'linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(239, 68, 68, 0.05))' : '#1e293b',
                    border: docSubTab === 'REJECTED' ? '2px solid #ef4444' : '1px solid #334155',
                    padding: '1.25rem 1.5rem',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#ef4444', fontSize: '0.82rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                    <span>বাতিলকৃত আবেদন (Rejected)</span>
                    <XCircle size={18} />
                  </div>
                  <div style={{ fontSize: '2rem', fontWeight: '900', color: '#ffffff' }}>
                    {rejectedCount} জন
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '0.25rem' }}>ত্রুটিপূর্ণ বা ভুয়া তথ্য</div>
                </div>
              </div>

              {/* Doctor Verification Queue Main Card */}
              <div style={{ background: '#1e293b', borderRadius: '24px', padding: '2rem', border: '1px solid #334155' }}>
                
                {/* Header and Filter Controls */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                  
                  {/* Tab Selector Buttons */}
                  <div style={{ display: 'flex', gap: '0.5rem', background: '#0f172a', padding: '0.35rem', borderRadius: '14px', border: '1px solid #334155' }}>
                    {[
                      { id: 'PENDING', label: '🟡 অপেক্ষমান (Pending)', count: pendingCount },
                      { id: 'UNDER_REVIEW', label: '🔵 পর্যালোচনাধীন (Review)', count: reviewCount },
                      { id: 'APPROVED', label: '🟢 অনুমোদিত (Approved)', count: approvedCount },
                      { id: 'REJECTED', label: '🔴 বাতিল (Rejected)', count: rejectedCount },
                      { id: 'ALL', label: '📋 সর্বমোট', count: combinedDoctors.length }
                    ].map(tab => (
                      <button
                        key={tab.id}
                        onClick={() => setDocSubTab(tab.id)}
                        style={{
                          padding: '0.55rem 0.95rem',
                          borderRadius: '10px',
                          border: 'none',
                          background: docSubTab === tab.id ? 'linear-gradient(135deg, #7928ca, #3b82f6)' : 'transparent',
                          color: docSubTab === tab.id ? '#ffffff' : '#94a3b8',
                          fontSize: '0.82rem',
                          fontWeight: '800',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          transition: 'all 0.2s'
                        }}
                      >
                        <span>{tab.label}</span>
                        <span style={{ fontSize: '0.72rem', opacity: 0.85, background: 'rgba(255,255,255,0.15)', padding: '0.1rem 0.4rem', borderRadius: '999px' }}>
                          {tab.count}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Search Bar */}
                  <div style={{ position: 'relative', width: '300px' }}>
                    <Search size={16} color="#64748b" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input
                      type="text"
                      placeholder="নাম, BMDC নং বা স্পেশালিটি খুঁজুন..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.65rem 1rem 0.65rem 2.4rem',
                        borderRadius: '12px',
                        background: '#0f172a',
                        border: '1px solid #334155',
                        color: '#ffffff',
                        fontSize: '0.85rem'
                      }}
                    />
                  </div>
                </div>

                {/* Verification Queue Cards List */}
                {filteredDoctors.length === 0 ? (
                  <div style={{ padding: '4rem 2rem', textAlign: 'center', color: '#64748b' }}>
                    <Stethoscope size={48} style={{ opacity: 0.3, margin: '0 auto 1rem auto' }} />
                    <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#94a3b8' }}>কোনো চিকিৎসকের আবেদন পাওয়া যায়নি</div>
                    <div style={{ fontSize: '0.85rem', marginTop: '0.35rem' }}>বর্তমান ফিল্টারে প্রদর্শনের জন্য কোনো তথ্য নেই।</div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {filteredDoctors.map(doc => {
                      const isApproved = doc.verification_status === 'APPROVED' || doc.verificationStatus === 'VERIFIED' || doc.is_verified;
                      const isPending = (doc.verification_status === 'PENDING' || doc.verificationStatus === 'PENDING' || doc.verificationStatus === 'PENDING_VERIFICATION') && !isApproved;
                      const isReview = doc.verification_status === 'UNDER_REVIEW';
                      const isRejected = doc.verification_status === 'REJECTED';

                      return (
                        <div
                          key={doc.id || doc.bmdcReg}
                          style={{
                            background: '#0f172a',
                            border: '1px solid #334155',
                            borderRadius: '18px',
                            padding: '1.4rem 1.6rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1.1rem',
                            transition: 'all 0.2s'
                          }}
                        >
                          {/* Doctor Primary Info Header */}
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                              <img
                                src={doc.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(doc.name)}`}
                                alt={doc.name}
                                style={{ width: '56px', height: '56px', borderRadius: '16px', objectFit: 'cover', border: '2px solid #38bdf8' }}
                              />
                              <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                  <span style={{ fontSize: '1.15rem', fontWeight: '800', color: '#ffffff' }}>{doc.name}</span>
                                  <span style={{ fontSize: '0.72rem', background: '#38bdf8', color: '#0f172a', padding: '0.15rem 0.5rem', borderRadius: '6px', fontWeight: '800' }}>
                                    {doc.degree || 'MBBS'}
                                  </span>
                                </div>
                                <div style={{ fontSize: '0.84rem', color: '#38bdf8', fontWeight: '700', marginTop: '0.2rem' }}>
                                  BMDC Reg: {doc.bmdcReg} • {doc.bmdcType || 'Full (স্থায়ী)'}
                                </div>
                                <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: '0.15rem' }}>
                                  {doc.specialty} • {doc.hospital || 'মেডিকেল ইকোসিস্টেম হাসপাতাল'}
                                </div>
                              </div>
                            </div>

                            {/* Status Indicator */}
                            <div>
                              {isApproved && (
                                <span style={{ background: '#064e3b', color: '#34d399', border: '1px solid #059669', padding: '0.35rem 0.85rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                                  <CheckCircle2 size={15} /> ভেরিফায়েড ও অনুমোদিত (Approved)
                                </span>
                              )}
                              {isPending && (
                                <span style={{ background: '#78350f', color: '#fde68a', border: '1px solid #d97706', padding: '0.35rem 0.85rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                                  <Clock size={15} /> ভেরিফিকেশন অপেক্ষমাণ (Pending)
                                </span>
                              )}
                              {isReview && (
                                <span style={{ background: '#0c4a6e', color: '#7dd3fc', border: '1px solid #0284c7', padding: '0.35rem 0.85rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                                  <Search size={15} /> পর্যালোচনা চলছে (Under Review)
                                </span>
                              )}
                              {isRejected && (
                                <span style={{ background: '#7f1d1d', color: '#fca5a5', border: '1px solid #dc2626', padding: '0.35rem 0.85rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                                  <XCircle size={15} /> বাতিলকৃত (Rejected)
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Detail Meta Chips & Documents Strip */}
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem', background: '#1e293b', padding: '0.85rem 1.1rem', borderRadius: '12px', fontSize: '0.78rem', color: '#cbd5e1' }}>
                            <div><strong>মোবাইল:</strong> {doc.phone || '017XXXXXXXX'}</div>
                            <div><strong>ইমেইল:</strong> {doc.email || 'N/A'}</div>
                            <div><strong>অভিজ্ঞতা:</strong> {doc.experience || '১ বছর+'}</div>
                            <div><strong>ভিজিট ফি:</strong> {doc.fee || '৳৮০০'}</div>
                            <div><strong>চেম্বার/ঠিকানা:</strong> {doc.address || `${doc.district || 'ঢাকা'}, ${doc.division || ''}`}</div>
                            <div><strong>নিবন্ধন তারিখ:</strong> {doc.registered_at ? new Date(doc.registered_at).toLocaleDateString('bn-BD') : 'আজ'}</div>
                          </div>

                          {/* Rejection Reason notice if rejected */}
                          {isRejected && doc.rejection_reason && (
                            <div style={{ background: '#450a0a', border: '1px solid #991b1b', color: '#fecaca', padding: '0.65rem 1rem', borderRadius: '10px', fontSize: '0.8rem' }}>
                              <strong>বাতিলের কারণ:</strong> {doc.rejection_reason}
                            </div>
                          )}

                          {/* Submitted Documents Badges */}
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                            <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#94a3b8' }}>সংযুক্ত ডকুমেন্টস:</span>
                            {(doc.submittedDocuments || [
                              { type: 'BMDC Certificate', name: `BMDC_Reg_${doc.bmdcReg}.pdf` },
                              { type: 'MBBS Degree', name: `${doc.degree || 'MBBS'}_Certificate.pdf` },
                              { type: 'NID Scan', name: 'NID_Identity.pdf' }
                            ]).map((file, idx) => (
                              <button
                                key={idx}
                                onClick={() => setSelectedDocModal(doc)}
                                style={{
                                  background: '#1e293b',
                                  border: '1px solid #475569',
                                  borderRadius: '8px',
                                  padding: '0.25rem 0.6rem',
                                  fontSize: '0.74rem',
                                  color: '#38bdf8',
                                  cursor: 'pointer',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '0.35rem'
                                }}
                              >
                                <FileText size={13} />
                                <span>{file.type || file.name}</span>
                              </button>
                            ))}
                          </div>

                          {/* Action Buttons Toolbar */}
                          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '0.65rem', borderTop: '1px solid #1e293b', paddingTop: '0.9rem', flexWrap: 'wrap' }}>
                            
                            {/* Document & Details Inspector */}
                            <button
                              onClick={() => setSelectedDocModal(doc)}
                              style={{
                                background: '#1e293b',
                                color: '#ffffff',
                                border: '1px solid #475569',
                                borderRadius: '10px',
                                padding: '0.55rem 1rem',
                                fontSize: '0.82rem',
                                fontWeight: '700',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.4rem',
                                transition: 'all 0.2s'
                              }}
                            >
                              <Eye size={15} />
                              <span>বিস্তারিত ও ডকুমেন্টস দেখুন</span>
                            </button>

                            {/* BMDC Database Validator Simulator */}
                            <button
                              onClick={() => handleRunBmdcCheck(doc)}
                              style={{
                                background: '#0284c7',
                                color: '#ffffff',
                                border: 'none',
                                borderRadius: '10px',
                                padding: '0.55rem 1rem',
                                fontSize: '0.82rem',
                                fontWeight: '800',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.4rem',
                                transition: 'all 0.2s'
                              }}
                            >
                              <Database size={15} />
                              <span>BMDC রেজিস্ট্রি যাচাই</span>
                            </button>

                            {/* Put Under Review */}
                            {!isApproved && !isReview && (
                              <button
                                onClick={() => handleUnderReview(doc)}
                                style={{
                                  background: 'transparent',
                                  color: '#38bdf8',
                                  border: '1px solid #0284c7',
                                  borderRadius: '10px',
                                  padding: '0.55rem 0.9rem',
                                  fontSize: '0.82rem',
                                  fontWeight: '700',
                                  cursor: 'pointer'
                                }}
                              >
                                Under Review
                              </button>
                            )}

                            {/* Reject Button */}
                            {!isRejected && (
                              <button
                                onClick={() => handleOpenReject(doc)}
                                style={{
                                  background: 'rgba(239, 68, 68, 0.15)',
                                  color: '#f87171',
                                  border: '1px solid #ef4444',
                                  borderRadius: '10px',
                                  padding: '0.55rem 1rem',
                                  fontSize: '0.82rem',
                                  fontWeight: '800',
                                  cursor: 'pointer',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '0.35rem'
                                }}
                              >
                                <XCircle size={15} />
                                <span>বাতিল / রিজেক্ট</span>
                              </button>
                            )}

                            {/* Approve Button */}
                            {!isApproved && (
                              <button
                                onClick={() => handleApprove(doc)}
                                style={{
                                  background: 'linear-gradient(135deg, #059669, #10b981)',
                                  color: '#ffffff',
                                  border: 'none',
                                  borderRadius: '10px',
                                  padding: '0.55rem 1.25rem',
                                  fontSize: '0.85rem',
                                  fontWeight: '800',
                                  cursor: 'pointer',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '0.4rem',
                                  boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
                                }}
                              >
                                <Check size={16} />
                                <span>✓ অনুমোদন দিন (Approve)</span>
                              </button>
                            )}
                          </div>

                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* =======================================================================
              2. ECOSYSTEM OVERVIEW TAB
              ======================================================================= */}
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              {/* Stat Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                <div style={{ background: '#1e293b', padding: '1.5rem', borderRadius: '20px', border: '1px solid #334155' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '0.82rem', fontWeight: '700', marginBottom: '0.5rem' }}>
                    <span>নিবন্ধিত রোগী ও নাগরিক</span>
                    <Users size={18} color="#7928ca" />
                  </div>
                  <div style={{ fontSize: '1.8rem', fontWeight: '900', color: '#ffffff' }}>
                    {registeredUsers.filter(u => u.role === 'patient').length || 1} জন
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#34d399', marginTop: '0.35rem' }}>জাতীয় হেলথকেয়ার আইডির সাথে সিঙ্ককৃত</div>
                </div>

                <div style={{ background: '#1e293b', padding: '1.5rem', borderRadius: '20px', border: '1px solid #334155' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '0.82rem', fontWeight: '700', marginBottom: '0.5rem' }}>
                    <span>নিবন্ধিত চিকিৎসক</span>
                    <Stethoscope size={18} color="#38bdf8" />
                  </div>
                  <div style={{ fontSize: '1.8rem', fontWeight: '900', color: '#ffffff' }}>
                    {combinedDoctors.length} জন
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#38bdf8', marginTop: '0.35rem' }}>{approvedCount} জন অনুমোদিত • {pendingCount} জন অপেক্ষমান</div>
                </div>

                <div style={{ background: '#1e293b', padding: '1.5rem', borderRadius: '20px', border: '1px solid #334155' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '0.82rem', fontWeight: '700', marginBottom: '0.5rem' }}>
                    <span>হাসপাতাল ও ল্যাব</span>
                    <Building2 size={18} color="#f59e0b" />
                  </div>
                  <div style={{ fontSize: '1.8rem', fontWeight: '900', color: '#ffffff' }}>
                    {registeredUsers.filter(u => u.role === 'hospital' || u.role === 'diagnostic').length || 2} টি
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#f59e0b', marginTop: '0.35rem' }}>DGHS লাইসেন্সধারী নেটওয়ার্ক</div>
                </div>

                <div style={{ background: '#1e293b', padding: '1.5rem', borderRadius: '20px', border: '1px solid #334155' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '0.82rem', fontWeight: '700', marginBottom: '0.5rem' }}>
                    <span>রক্তদাতা নেটওয়ার্ক</span>
                    <Droplet size={18} color="#ef4444" />
                  </div>
                  <div style={{ fontSize: '1.8rem', fontWeight: '900', color: '#ffffff' }}>
                    {registeredUsers.filter(u => u.role === 'blood').length || 1} জন
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#ef4444', marginTop: '0.35rem' }}>৬৪ জেলায় তাৎক্ষণিক রেসপন্স</div>
                </div>
              </div>

              {/* Active Stakeholder Ecosystem Status */}
              <div style={{ background: '#1e293b', borderRadius: '24px', padding: '2rem', border: '1px solid #334155' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#ffffff', marginBottom: '1.25rem' }}>
                  স্টেকহোল্ডার নেটওয়ার্ক লাইভ মনিটর
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
                  {/* Doctor Card */}
                  <div style={{ background: '#0f172a', padding: '1.25rem', borderRadius: '16px', border: '1px solid #334155' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{ fontWeight: '800', color: '#ffffff' }}>{doctor?.name || 'ডাঃ বিশেষজ্ঞ চিকিৎসক'}</span>
                      <span style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem', borderRadius: '999px', background: (doctor?.verification_status === 'APPROVED' || doctor?.is_verified) ? '#064e3b' : '#78350f', color: (doctor?.verification_status === 'APPROVED' || doctor?.is_verified) ? '#34d399' : '#fde68a', fontWeight: '800' }}>
                        {doctor?.verification_status || (doctor?.is_verified ? 'APPROVED' : 'PENDING')}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>BMDC: {doctor?.bmdcReg || 'A-88412'} • {doctor?.specialty || 'জেনারেল'}</div>
                  </div>

                  {/* Hospital Card */}
                  <div style={{ background: '#0f172a', padding: '1.25rem', borderRadius: '16px', border: '1px solid #334155' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{ fontWeight: '800', color: '#ffffff' }}>{hospitalProfile?.name || 'ঢাকা মেডিকেল কলেজ হাসপাতাল'}</span>
                      <span style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem', borderRadius: '999px', background: '#064e3b', color: '#34d399', fontWeight: '800' }}>
                        VERIFIED
                      </span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>DGHS: {hospitalProfile?.licenseNo || 'DGHS-HOSP-1002'}</div>
                  </div>

                  {/* Diagnostic Card */}
                  <div style={{ background: '#0f172a', padding: '1.25rem', borderRadius: '16px', border: '1px solid #334155' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{ fontWeight: '800', color: '#ffffff' }}>{diagnosticCenter?.name || 'মেডিকেল ইকোসিস্টেম ডায়াগনস্টিক ল্যাব'}</span>
                      <span style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem', borderRadius: '999px', background: '#064e3b', color: '#34d399', fontWeight: '800' }}>
                        VERIFIED
                      </span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>DGHS-LAB: {diagnosticCenter?.licenseNo || 'DGHS-LAB-8902'}</div>
                  </div>

                  {/* Pharmacy Card */}
                  <div style={{ background: '#0f172a', padding: '1.25rem', borderRadius: '16px', border: '1px solid #334155' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{ fontWeight: '800', color: '#ffffff' }}>{pharmacyProfile?.name || 'ধানমন্ডি মডেল ফার্মেসি'}</span>
                      <span style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem', borderRadius: '999px', background: '#064e3b', color: '#34d399', fontWeight: '800' }}>
                        VERIFIED
                      </span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>DGDA: {pharmacyProfile?.drugLicenseNo || 'DGDA-99201'}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =======================================================================
              3. INSTITUTIONAL LICENSES VERIFICATION TAB
              ======================================================================= */}
          {activeTab === 'verifications' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Stat Overview Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
                <div style={{ background: '#1e293b', padding: '1.25rem', borderRadius: '18px', border: '1px solid #334155' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#f59e0b', fontSize: '0.82rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                    <span>অপেক্ষমান প্রতিষ্ঠান (Pending)</span>
                    <Clock size={18} />
                  </div>
                  <div style={{ fontSize: '1.8rem', fontWeight: '900', color: '#ffffff' }}>
                    {pendingInstCount} টি
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '0.25rem' }}>লাইসেন্স যাচাই ও অনুমোদনের অপেক্ষমাণ</div>
                </div>

                <div style={{ background: '#1e293b', padding: '1.25rem', borderRadius: '18px', border: '1px solid #334155' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#10b981', fontSize: '0.82rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                    <span>অনুমোদিত প্রতিষ্ঠান (Approved)</span>
                    <CheckCircle2 size={18} />
                  </div>
                  <div style={{ fontSize: '1.8rem', fontWeight: '900', color: '#ffffff' }}>
                    {approvedInstCount} টি
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '0.25rem' }}>DGHS ও DGDA লাইসেন্সকৃত নেটওয়ার্ক</div>
                </div>

                <div style={{ background: '#1e293b', padding: '1.25rem', borderRadius: '18px', border: '1px solid #334155' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#38bdf8', fontSize: '0.82rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                    <span>সর্বমোট নিবন্ধিত প্রতিষ্ঠান</span>
                    <Building2 size={18} />
                  </div>
                  <div style={{ fontSize: '1.8rem', fontWeight: '900', color: '#ffffff' }}>
                    {combinedInstitutions.length} টি
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '0.25rem' }}>হাসপাতাল, ল্যাব ও ড্রাগ হাব</div>
                </div>
              </div>

              {/* Main Institutional Verification Panel */}
              <div style={{ background: '#1e293b', borderRadius: '24px', padding: '2rem', border: '1px solid #334155' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#ffffff' }}>
                      প্রাতিষ্ঠানিক লাইসেন্স ভেরিফিকেশন প্যানেল (Hospital, Lab & Pharmacy)
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '0.25rem' }}>
                      নতুন নিবন্ধিত হাসপাতাল, ডায়াগনস্টিক সেন্টার ও ফার্মেসির লাইসেন্স যাচাইপূর্বক অনুমোদন (Approve) দিন।
                    </p>
                  </div>

                  {/* Filter Sub-Tabs */}
                  <div style={{ display: 'flex', gap: '0.5rem', background: '#0f172a', padding: '0.35rem', borderRadius: '14px', border: '1px solid #334155' }}>
                    {[
                      { id: 'ALL', label: '📋 সর্বমোট', count: combinedInstitutions.length },
                      { id: 'PENDING', label: '🟡 অপেক্ষমান', count: pendingInstCount },
                      { id: 'APPROVED', label: '🟢 অনুমোদিত', count: approvedInstCount }
                    ].map(tab => (
                      <button
                        key={tab.id}
                        onClick={() => setInstSubTab(tab.id)}
                        style={{
                          padding: '0.5rem 0.85rem',
                          borderRadius: '10px',
                          border: 'none',
                          background: instSubTab === tab.id ? 'linear-gradient(135deg, #2563eb, #0284c7)' : 'transparent',
                          color: instSubTab === tab.id ? '#ffffff' : '#94a3b8',
                          fontSize: '0.8rem',
                          fontWeight: '800',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          transition: 'all 0.2s'
                        }}
                      >
                        <span>{tab.label}</span>
                        <span style={{ fontSize: '0.72rem', opacity: 0.85, background: 'rgba(255,255,255,0.15)', padding: '0.1rem 0.4rem', borderRadius: '999px' }}>
                          {tab.count}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Cards List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {combinedInstitutions
                    .filter(inst => {
                      const s = (inst.verificationStatus || inst.verification_status || 'PENDING').toUpperCase();
                      const isAppr = s === 'VERIFIED' || s === 'APPROVED' || inst.is_verified === true;
                      if (instSubTab === 'PENDING') return !isAppr;
                      if (instSubTab === 'APPROVED') return isAppr;
                      return true;
                    })
                    .map((inst, idx) => {
                      const s = (inst.verificationStatus || inst.verification_status || 'PENDING').toUpperCase();
                      const isApproved = s === 'VERIFIED' || s === 'APPROVED' || inst.is_verified === true;
                      const role = inst.role || 'hospital';

                      const getRoleMeta = () => {
                        if (role === 'hospital') {
                          return {
                            icon: <Building2 size={24} color="#ffffff" />,
                            bg: '#2563eb',
                            licLabel: 'DGHS হাসপাতাল কোড:',
                            licVal: inst.licenseNo || inst.identifier || 'DGHS-HOSP-1002',
                            inchargeLabel: 'ডিরেক্টর / সুপারিনটেনডেন্ট:',
                            inchargeVal: inst.director || 'মেডিকেল সুপারিনটেনডেন্ট',
                            typeLabel: 'হাসপাতাল ধরন:',
                            typeVal: inst.type || 'জেনারেল ও স্পেশালাইজড',
                            bedLabel: 'শয্যা সংখ্যা:',
                            bedVal: inst.bedCapacity ? `${inst.bedCapacity} বেড` : '১৫০ বেড'
                          };
                        } else if (role === 'diagnostic' || role === 'lab') {
                          return {
                            icon: <FlaskConical size={24} color="#ffffff" />,
                            bg: '#0891b2',
                            licLabel: 'DGHS ল্যাব লাইসেন্স:',
                            licVal: inst.licenseNo || inst.identifier || 'DGHS-LAB-8902',
                            inchargeLabel: 'চিফ প্যাথলজিস্ট:',
                            inchargeVal: inst.chiefPathologist || 'হেড অব প্যাথলজি',
                            typeLabel: 'অ্যাক্রিডিটেশন:',
                            typeVal: inst.accreditation || 'ISO-15189 এক্রিডিটেড ল্যাবরেটরি',
                            bedLabel: 'টেস্ট ক্যাপাসিটি:',
                            bedVal: '২৪/৭ অটোমেটেড'
                          };
                        } else {
                          return {
                            icon: <Pill size={24} color="#ffffff" />,
                            bg: '#059669',
                            licLabel: 'DGDA ড্রাগ লাইসেন্স:',
                            licVal: inst.drugLicenseNo || inst.licenseNo || inst.identifier || 'DGDA-99201',
                            inchargeLabel: 'নিবন্ধিত ফার্মাসিস্ট:',
                            inchargeVal: inst.chiefPharmacist || inst.pharmacistName || 'মোসাঃ রোকসানা চৌধুরী (B.Pharm)',
                            typeLabel: 'ফার্মেসি টাইপ:',
                            typeVal: 'মডেল ফার্মেসি ও ড্রাগ হাব',
                            bedLabel: 'কাউন্টার স্ট্যাটাস:',
                            bedVal: '২৪/৭ ডিসপেনসিং'
                          };
                        }
                      };

                      const meta = getRoleMeta();

                      return (
                        <div
                          key={inst.id || inst.licenseNo || inst.drugLicenseNo || idx}
                          style={{
                            background: '#0f172a',
                            padding: '1.4rem 1.6rem',
                            borderRadius: '18px',
                            border: isApproved ? '1px solid #1e3a5f' : '1.5px solid #d97706',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem',
                            transition: 'all 0.2s',
                            boxShadow: !isApproved ? '0 4px 20px rgba(217, 119, 6, 0.15)' : 'none'
                          }}
                        >
                          {/* Header */}
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                              <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: meta.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 4px 12px ${meta.bg}50` }}>
                                {meta.icon}
                              </div>
                              <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                                  <span style={{ fontSize: '1.15rem', fontWeight: '800', color: '#ffffff' }}>{inst.name}</span>
                                  <span style={{ fontSize: '0.72rem', background: `${meta.bg}25`, color: '#38bdf8', padding: '0.15rem 0.55rem', borderRadius: '6px', fontWeight: '800', border: `1px solid ${meta.bg}50` }}>
                                    {role.toUpperCase()}
                                  </span>
                                </div>
                                <div style={{ fontSize: '0.84rem', color: '#38bdf8', fontWeight: '700', marginTop: '0.2rem' }}>
                                  {meta.licLabel} <span style={{ color: '#ffffff', fontFamily: 'monospace' }}>{meta.licVal}</span>
                                </div>
                              </div>
                            </div>

                            {/* Status Indicator */}
                            <div>
                              {isApproved ? (
                                <span style={{ background: '#064e3b', color: '#34d399', border: '1px solid #059669', padding: '0.35rem 0.85rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                                  <CheckCircle2 size={15} /> অনুমোদন সম্পন্ন (DGHS Verified)
                                </span>
                              ) : (
                                <span style={{ background: '#78350f', color: '#fde68a', border: '1px solid #d97706', padding: '0.35rem 0.85rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.35rem', animation: 'pulse 2s infinite' }}>
                                  <Clock size={15} /> ভেরিফিকেশন অপেক্ষমাণ (Pending Approval)
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Meta Details Grid */}
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem', background: '#1e293b', padding: '0.85rem 1.1rem', borderRadius: '12px', fontSize: '0.78rem', color: '#cbd5e1' }}>
                            <div><strong>{meta.inchargeLabel}</strong> {meta.inchargeVal}</div>
                            <div><strong>{meta.typeLabel}</strong> {meta.typeVal}</div>
                            <div><strong>মোবাইল / হটলাইন:</strong> {inst.phone || inst.emergencyHotline || '০১৭XXXXXXXX'}</div>
                            <div><strong>ঠিকানা / জেলা:</strong> {inst.address || inst.district || 'ঢাকা, বাংলাদেশ'}</div>
                            {inst.bedCapacity && <div><strong>{meta.bedLabel}</strong> {meta.bedVal}</div>}
                          </div>

                          {/* Action Toolbar */}
                          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '0.75rem', borderTop: '1px solid #1e293b', paddingTop: '0.85rem', flexWrap: 'wrap' }}>
                            {!isApproved ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleRejectInstitutional(inst)}
                                  style={{
                                    background: 'rgba(239, 68, 68, 0.15)',
                                    color: '#f87171',
                                    border: '1px solid #ef4444',
                                    borderRadius: '10px',
                                    padding: '0.55rem 1rem',
                                    fontSize: '0.82rem',
                                    fontWeight: '800',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.35rem'
                                  }}
                                >
                                  <XCircle size={15} />
                                  <span>বাতিল / রিজেক্ট</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleApproveInstitutional(inst)}
                                  style={{
                                    background: 'linear-gradient(135deg, #059669, #10b981)',
                                    color: '#ffffff',
                                    border: 'none',
                                    borderRadius: '10px',
                                    padding: '0.6rem 1.35rem',
                                    fontSize: '0.85rem',
                                    fontWeight: '900',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.4rem',
                                    boxShadow: '0 4px 12px rgba(16, 185, 129, 0.35)'
                                  }}
                                >
                                  <Check size={16} />
                                  <span>✓ DGHS অনুমোদন দিন (Approve & Activate)</span>
                                </button>
                              </>
                            ) : (
                              <div style={{ color: '#34d399', fontSize: '0.82rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                                <CheckCircle2 size={16} /> এই প্রতিষ্ঠানের সকল পোর্টাল সার্ভিস ও ডাটা সিঙ্ক সক্রিয় আছে।
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          )}

          {/* =======================================================================
              4. AUDIT & LOGS TAB
              ======================================================================= */}
          {activeTab === 'audit' && (
            <div style={{ background: '#1e293b', borderRadius: '24px', padding: '2rem', border: '1px solid #334155' }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#ffffff', marginBottom: '1.25rem' }}>
                রিয়েল-টাইম সিস্টেম অডিট ট্রেইল (Sha-256 Verified Logs)
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  { time: '১০ মিনিট আগে', event: 'DOCTOR_REGISTRATION', actor: 'Doctor Portal (BMDC Queue)', detail: 'নতুন চিকিৎসকের BMDC ভেরিফিকেশন আবেদন গ্রহণ করা হয়েছে।', ip: '103.205.180.12' },
                  { time: '২৫ মিনিট আগে', event: 'PRESCRIPTION_ISSUE', actor: 'Doctor (BMDC License)', detail: 'ডিজিটাল প্রেসক্রিপশন তৈরি ও স্বাক্ষর সম্পন্ন।', ip: '103.205.180.45' },
                  { time: '১ ঘণ্টা আগে', event: 'BED_ADMISSION', actor: 'Hospital (DGHS License)', detail: 'জরুরি ওয়ার্ডে রোগী ভর্তি সম্পন্ন।', ip: '103.205.180.89' },
                  { time: '২ ঘণ্টা আগে', event: 'DISPENSE_COMPLETE', actor: 'Pharmacy (DGDA License)', detail: 'কিউআর কোড স্ক্যান করে প্রেসক্রিপশন ডিসপেনসিং সম্পন্ন।', ip: '103.205.180.15' },
                  { time: '৩ ঘণ্টা আগে', event: 'BLOOD_EMERGENCY_DISPATCH', actor: 'Blood Network Hub', detail: 'জরুরি রক্তের চাহিদা অনুযায়ী রক্তদাতা সংযোগ সম্পন্ন।', ip: '103.205.180.99' }
                ].map((l, i) => (
                  <div key={i} style={{ background: '#0f172a', padding: '1rem 1.25rem', borderRadius: '14px', border: '1px solid #334155', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                        <span style={{ background: '#3b82f6', color: '#ffffff', fontSize: '0.68rem', fontWeight: '800', padding: '0.15rem 0.5rem', borderRadius: '6px', fontFamily: 'monospace' }}>
                          {l.event}
                        </span>
                        <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#ffffff' }}>{l.actor}</span>
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{l.detail}</div>
                    </div>

                    <div style={{ textAlign: 'right', fontSize: '0.72rem', color: '#64748b' }}>
                      <div>{l.time}</div>
                      <div style={{ fontFamily: 'monospace' }}>IP: {l.ip}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =======================================================================
              5. EMERGENCY BROADCAST TAB
              ======================================================================= */}
          {activeTab === 'broadcast' && (
            <div style={{ background: '#1e293b', borderRadius: '24px', padding: '2rem', border: '1px solid #334155', maxWidth: '750px' }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#ffffff', marginBottom: '0.5rem' }}>
                জাতীয় জরুরি স্বাস্থ্যসেবা ব্রডকাস্ট
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '1.5rem' }}>
                সমগ্র প্ল্যাটফর্মের নিবন্ধিত হাসপাতাল, ডাক্তার, ফার্মেসি ও রোগীদের কাছে তাৎক্ষণিক জরুরি সতর্কবার্তা প্রেরণ করুন।
              </p>

              {broadcastSuccess && (
                <div style={{ background: '#064e3b', border: '1.5px solid #10b981', color: '#a7f3d0', padding: '1rem', borderRadius: '12px', marginBottom: '1.5rem', fontWeight: '700' }}>
                  ✓ জরুরি সতর্কবার্তা সমগ্র ইকোসিস্টেমের নোটিফিকেশন সার্ভারে প্রেরণ করা হয়েছে!
                </div>
              )}

              <form onSubmit={handleBroadcastSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#cbd5e1', marginBottom: '0.35rem' }}>সতর্কবার্তার স্তর (Severity Level):</label>
                  <select
                    value={broadcastType}
                    onChange={(e) => setBroadcastType(e.target.value)}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '12px', background: '#0f172a', border: '1px solid #334155', color: '#ffffff', fontSize: '0.9rem' }}
                  >
                    <option value="INFO">সাধারণ বিজ্ঞপ্তি (General Notice)</option>
                    <option value="WARNING">সতর্কবার্তা (Health Advisory / Dengue Alert)</option>
                    <option value="EMERGENCY">জাতীয় জরুরি অবস্থা (Red Alert / Emergency Blood Crisis)</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#cbd5e1', marginBottom: '0.35rem' }}>শিরোনাম (Title):</label>
                  <input
                    type="text"
                    placeholder="যেমন: জরুরি ডেঙ্গু প্লাটিলেট সহায়তা নির্দেশিকা"
                    value={broadcastTitle}
                    onChange={(e) => setBroadcastTitle(e.target.value)}
                    required
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '12px', background: '#0f172a', border: '1px solid #334155', color: '#ffffff', fontSize: '0.9rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#cbd5e1', marginBottom: '0.35rem' }}>বিস্তারিত বার্তা (Message Content):</label>
                  <textarea
                    rows={4}
                    placeholder="বিস্তারিত নোটিফিকেশন বার্তা লিখুন..."
                    value={broadcastMessage}
                    onChange={(e) => setBroadcastMessage(e.target.value)}
                    required
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '12px', background: '#0f172a', border: '1px solid #334155', color: '#ffffff', fontSize: '0.9rem', resize: 'vertical' }}
                  />
                </div>

                <button 
                  type="submit"
                  style={{
                    background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '0.85rem',
                    fontSize: '0.95rem',
                    fontWeight: '800',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <Radio size={18} />
                  <span>জরুরি ব্রডকাস্ট প্রেরণ করুন</span>
                </button>
              </form>
            </div>
          )}

          {/* =======================================================================
              MONGODB ATLAS LIVE CRUD TAB (DBMS DEMONSTRATION)
              ======================================================================= */}
          {activeTab === 'database-crud' && (
            <MongoCrudManager />
          )}

          {/* =======================================================================
              6. SYSTEM & RLS TAB
              ======================================================================= */}
          {activeTab === 'system' && (
            <div style={{ background: '#1e293b', borderRadius: '24px', padding: '2rem', border: '1px solid #334155' }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#ffffff', marginBottom: '1.25rem' }}>
                ডেটাবেজ ও নিরাপত্তা নীতি (Row Level Security Active)
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
                <div style={{ background: '#0f172a', padding: '1.5rem', borderRadius: '16px', border: '1px solid #334155' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <Lock size={20} color="#34d399" />
                    <h4 style={{ fontSize: '1rem', fontWeight: '800', color: '#ffffff', margin: 0 }}>RLS এনফোর্সমেন্ট</h4>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.5 }}>
                    অননুমোদিত চিকিৎসকদের জন্য প্রেসক্রিপশন ও টেস্ট অর্ডার ব্লক রাখা হয়েছে। অ্যাডমিন কর্তৃক BMDC অনুমোদন না পাওয়া পর্যন্ত কোনো ক্লিনিক্যাল অ্যাকশন অনুমোদিত নয়।
                  </p>
                  <div style={{ fontSize: '0.75rem', color: '#34d399', fontWeight: '800', marginTop: '0.5rem' }}>
                    ✓ 100% Secure & Compliant
                  </div>
                </div>

                <div style={{ background: '#0f172a', padding: '1.5rem', borderRadius: '16px', border: '1px solid #334155' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <Database size={20} color="#38bdf8" />
                    <h4 style={{ fontSize: '1rem', fontWeight: '800', color: '#ffffff', margin: 0 }}>BMDC সিঙ্ক প্রোটোকল</h4>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.5 }}>
                    জাতীয় BMDC ডেটাবেজের সাথে লাইসেন্স ফরম্যাট ও ডিসিপ্লিনারি রেকর্ড স্বয়ংক্রিয়ভাবে যাচাই করা হচ্ছে।
                  </p>
                  <div style={{ fontSize: '0.75rem', color: '#38bdf8', fontWeight: '800', marginTop: '0.5rem' }}>
                    ✓ Realtime Registry Node Active
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB 7: ABOUT PLATFORM & CENTRAL ADMIN GOVERNANCE
              ========================================================================= */}
          {activeTab === 'about' && (
            <div>
              {/* Top Banner */}
              <div 
                style={{
                  background: 'linear-gradient(135deg, rgba(30, 27, 75, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%)',
                  borderRadius: '24px',
                  padding: '2.25rem',
                  border: '1.5px solid #3b82f6',
                  boxShadow: '0 12px 35px -5px rgba(59, 130, 246, 0.25)',
                  marginBottom: '1.75rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'linear-gradient(135deg, #7928ca, #3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px rgba(121, 40, 202, 0.35)' }}>
                      <ShieldCheck size={32} color="#ffffff" />
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <span style={{ background: '#1e3a8a', color: '#60a5fa', fontSize: '0.74rem', fontWeight: '800', padding: '0.2rem 0.65rem', borderRadius: '999px', border: '1px solid #2563eb' }}>
                          CENTRAL HEALTHCARE GOVERNANCE NODE
                        </span>
                        <span style={{ background: '#064e3b', color: '#34d399', fontSize: '0.74rem', fontWeight: '800', padding: '0.2rem 0.65rem', borderRadius: '999px', border: '1px solid #059669' }}>
                          ✓ ISO 27001 & DGHS COMPLIANT
                        </span>
                      </div>
                      <h2 style={{ fontSize: '1.75rem', fontWeight: '900', color: '#ffffff', margin: '0.35rem 0 0 0' }}>
                        জাতীয় মেডিকেল ইকোসিস্টেম কেন্দ্রীয় প্রশাসন (About Central Authority)
                      </h2>
                    </div>
                  </div>

                  <span style={{ fontSize: '0.82rem', color: '#94a3b8', background: '#1e293b', padding: '0.4rem 0.9rem', borderRadius: '10px', border: '1px solid #334155' }}>
                    Node ID: <strong>BD-DGHS-CTRL-NODE-01</strong>
                  </span>
                </div>

                <p style={{ fontSize: '0.95rem', color: '#cbd5e1', lineHeight: 1.6, maxWidth: '900px' }}>
                  বাংলাদেশ সরকারের স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয় এবং স্বাস্থ্য অধিদপ্তর (DGHS)-এর ন্যাশনাল ডিজিটাল হেলথ নির্দেশিকা মোতাবেক সমন্বিত এই কেন্দ্রীয় ইন্টারঅপারেবল স্বাস্থ্য প্ল্যাটফর্ম পরিচালিত হচ্ছে। এর মূল লক্ষ্য দেশের সর্বস্তরের নাগরিক, চিকিৎসক, হাসপাতাল, ডায়াগনস্টিক ল্যাব ও ফার্মেসির মধ্যে একক ইউনিভার্সাল হেলথ রেকর্ড ও নিরাপদ সেতুবন্ধন তৈরি করা।
                </p>
              </div>

              {/* Core Ecosystem Pillars Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem', marginBottom: '1.75rem' }}>
                
                {/* Pillar 1: BMDC Verification */}
                <div style={{ background: '#1e293b', borderRadius: '20px', padding: '1.75rem', border: '1px solid #334155' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Stethoscope size={22} color="#ffffff" />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#ffffff', margin: 0 }}>
                        BMDC চিকিৎসক অনুমোদন ও রেগুলেশন
                      </h3>
                      <div style={{ fontSize: '0.75rem', color: '#38bdf8' }}>Practitioner Verification & Clinical Access</div>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5 }}>
                    অ্যাকাউন্ট রেজিস্ট্রেশনের পর কোনো চিকিৎসক কেন্দ্রীয় অ্যাডমিন প্যানেলে BMDC নম্বর ও সনদ যাচাই ছাড়া প্রেসক্রিপশন প্রদান করতে পারবেন না। অ্যাডমিন যাচাই শেষে ক্লিনিক্যাল রাইট সক্রিয় করে।
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#34d399', fontSize: '0.78rem', fontWeight: '700', marginTop: '0.75rem' }}>
                    <CheckCircle2 size={15} />
                    <span>১০০% বিএমডিসি ভেরিফাইড ক্লিনিক্যাল প্রেসক্রাইবিং</span>
                  </div>
                </div>

                {/* Pillar 2: Universal Patient Healthcare ID */}
                <div style={{ background: '#1e293b', borderRadius: '20px', padding: '1.75rem', border: '1px solid #334155' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#7928ca', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Users size={22} color="#ffffff" />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#ffffff', margin: 0 }}>
                        ইউনিভার্সাল পেশেন্ট হেলথ আইডি (UHID)
                      </h3>
                      <div style={{ fontSize: '0.75rem', color: '#c084fc' }}>Encrypted National EMR Vault</div>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5 }}>
                    প্রতিটি নাগরিকের জন্য ইউনিক আলফানিউমেরিক আইডি (যেমন: ME-BD-XXXXXXXX) বরাদ্দ থাকে। কিউআর কোড স্ক্যান বা সম্মতি ভিত্তিক এক্সেসে সারাদেশের যেকোনো হাসপাতাল ও ল্যাবে চিকিৎসা ইতিহাস সংরক্ষিত থাকে।
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#34d399', fontSize: '0.78rem', fontWeight: '700', marginTop: '0.75rem' }}>
                    <CheckCircle2 size={15} />
                    <span>ইন্টারঅপারেবল লাইফটাইম EMR রেকর্ড</span>
                  </div>
                </div>

                {/* Pillar 3: LIS & DGDA Model Pharmacy */}
                <div style={{ background: '#1e293b', borderRadius: '20px', padding: '1.75rem', border: '1px solid #334155' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <FlaskConical size={22} color="#ffffff" />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#ffffff', margin: 0 }}>
                        LIS ডায়াগনস্টিক ও ডিজিডিএ ফার্মেসি হাব
                      </h3>
                      <div style={{ fontSize: '0.75rem', color: '#34d399' }}>Automated Results & QR Dispensing</div>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5 }}>
                    ডায়াগনস্টিক ল্যাবরেটরির বারকোড নমুনা ট্র্যাকিং, স্বয়ংক্রিয় রেজাল্ট সিঙ্ক এবং মডেল ফার্মেসির প্রেসক্রিপশন কিউআর যাচাই করে ওষুধ বিতরণ সিস্টেম কেন্দ্রীয়ভাবে মনিটর করা হয়।
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#34d399', fontSize: '0.78rem', fontWeight: '700', marginTop: '0.75rem' }}>
                    <CheckCircle2 size={15} />
                    <span>অ্যান্টিবায়োটিক ডিসপেন্সিং ট্র্যাকিং ও নিরাপত্তা</span>
                  </div>
                </div>

                {/* Pillar 4: Central Audit Logs & Data Sovereignty */}
                <div style={{ background: '#1e293b', borderRadius: '20px', padding: '1.75rem', border: '1px solid #334155' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Lock size={22} color="#ffffff" />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#ffffff', margin: 0 }}>
                        অডিট ট্রেইল ও ডেটা সার্বভৌমত্ব
                      </h3>
                      <div style={{ fontSize: '0.75rem', color: '#f87171' }}>Immutable Security Log & Audit</div>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5 }}>
                    কারো স্বাস্থ্য তথ্য কে অ্যাক্সেস করেছে, কখন প্রেসক্রিপশন দেওয়া হয়েছে বা টেস্ট রেজাল্ট তৈরি করা হয়েছে তার শতভাগ অপরিবর্তনীয় অডিট লগ কেন্দ্রীয় অ্যাডমিন ডেটাবেজে সংরক্ষিত থাকে।
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#34d399', fontSize: '0.78rem', fontWeight: '700', marginTop: '0.75rem' }}>
                    <CheckCircle2 size={15} />
                    <span>SHA-256 ক্রিপ্টোগ্রাফিক টাইমস্ট্যাম্পড অডিট</span>
                  </div>
                </div>
              </div>

              {/* System Governance & Operations Desk */}
              <div style={{ background: '#1e293b', borderRadius: '20px', padding: '2rem', border: '1px solid #334155' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
                  <Info size={22} color="#38bdf8" />
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#ffffff', margin: 0 }}>
                    অ্যাডমিনিস্ট্রেশন ডেস্ক ও টেকনিক্যাল যোগাযোগ
                  </h3>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', fontSize: '0.88rem' }}>
                  <div style={{ background: '#0f172a', padding: '1.25rem', borderRadius: '14px', border: '1px solid #334155' }}>
                    <div style={{ color: '#94a3b8', fontSize: '0.78rem', marginBottom: '0.25rem' }}>কেন্দ্রীয় সমন্বয়ক</div>
                    <div style={{ fontWeight: '800', color: '#ffffff' }}>DGHS ন্যাশনাল ডিজিটাল হেলথ কো-অর্ডিনেটর</div>
                    <div style={{ color: '#38bdf8', fontSize: '0.78rem', marginTop: '0.2rem' }}>স্বাস্থ্য অধিদপ্তর, মহাখালী, ঢাকা</div>
                  </div>

                  <div style={{ background: '#0f172a', padding: '1.25rem', borderRadius: '14px', border: '1px solid #334155' }}>
                    <div style={{ color: '#94a3b8', fontSize: '0.78rem', marginBottom: '0.25rem' }}>অফিসিয়াল ইমেইল</div>
                    <div style={{ fontWeight: '800', color: '#ffffff' }}>admin@medieco.gov.bd</div>
                    <div style={{ color: '#94a3b8', fontSize: '0.78rem', marginTop: '0.2rem' }}>সেন্ট্রাল অ্যাডমিন কন্ট্রোল সাপোর্ট</div>
                  </div>

                  <div style={{ background: '#0f172a', padding: '1.25rem', borderRadius: '14px', border: '1px solid #334155' }}>
                    <div style={{ color: '#94a3b8', fontSize: '0.78rem', marginBottom: '0.25rem' }}>জরুরি জাতীয় স্বাস্থ্য হটলাইন</div>
                    <div style={{ fontWeight: '800', color: '#34d399' }}>10678, 16263 (২৪/৭ চালু)</div>
                    <div style={{ color: '#94a3b8', fontSize: '0.78rem', marginTop: '0.2rem' }}>অ্যাম্বুলেন্স ও ইমার্জেন্সি ডিসপ্যাচ</div>
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>
      </main>

      {/* =========================================================================
          MODAL 1: DOCTOR DETAILS & DOCUMENT INSPECTION MODAL
          ========================================================================= */}
      {selectedDocModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1100,
            background: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
        >
          <div
            style={{
              background: '#1e293b',
              borderRadius: '24px',
              width: '100%',
              maxWidth: '750px',
              maxHeight: '90vh',
              overflowY: 'auto',
              border: '1px solid #334155',
              padding: '2rem',
              boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
              position: 'relative'
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedDocModal(null)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: '#0f172a',
                border: 'none',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#94a3b8'
              }}
            >
              <X size={18} />
            </button>

            {/* Modal Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.5rem' }}>
              <img
                src={selectedDocModal.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(selectedDocModal.name)}`}
                alt={selectedDocModal.name}
                style={{ width: '72px', height: '72px', borderRadius: '20px', objectFit: 'cover', border: '3px solid #38bdf8' }}
              />
              <div>
                <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#ffffff' }}>{selectedDocModal.name}</div>
                <div style={{ fontSize: '0.9rem', color: '#38bdf8', fontWeight: '800' }}>
                  BMDC Reg: {selectedDocModal.bmdcReg} ({selectedDocModal.bmdcType || 'Full (স্থায়ী)'})
                </div>
                <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
                  {selectedDocModal.degree} • {selectedDocModal.specialty}
                </div>
              </div>
            </div>

            {/* Complete Profile Grid */}
            <div style={{ background: '#0f172a', borderRadius: '16px', padding: '1.25rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
              <div><strong>মোবাইল নম্বর:</strong> {selectedDocModal.phone || '017XXXXXXXX'}</div>
              <div><strong>ইমেইল ঠিকানা:</strong> {selectedDocModal.email || 'N/A'}</div>
              <div><strong>মেডিকেল প্রতিষ্ঠান:</strong> {selectedDocModal.hospital || 'মেডিকেল ইকোসিস্টেম হাসপাতাল'}</div>
              <div><strong>অভিজ্ঞতা:</strong> {selectedDocModal.experience || '১ বছর+'}</div>
              <div><strong>পরামর্শ ফি:</strong> {selectedDocModal.fee || '৳৮০০'}</div>
              <div><strong>পরামর্শের সময়:</strong> {selectedDocModal.consultationHours || 'প্রতিদিন বিকাল ৫:০০ - রাত ৯:০০'}</div>
              <div><strong>বিভাগ / জেলা:</strong> {selectedDocModal.district || 'ঢাকা'}, {selectedDocModal.division || ''}</div>
              <div><strong>চেম্বার ঠিকানা:</strong> {selectedDocModal.address || 'ঢাকা'}</div>
            </div>

            {/* Submitted Documents Inspection Area */}
            <div style={{ marginBottom: '1.75rem' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: '800', color: '#ffffff', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FileCheck size={18} color="#38bdf8" />
                <span>দাখিলকৃত সনদপত্র ও প্রমাণাদি (Verification Documents)</span>
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {(selectedDocModal.submittedDocuments || [
                  { type: 'BMDC Certificate', name: `BMDC_Reg_${selectedDocModal.bmdcReg}.pdf` },
                  { type: 'MBBS Degree Certificate', name: `${selectedDocModal.degree || 'MBBS'}_Certificate.pdf` },
                  { type: 'NID / Passport Scan', name: 'NID_Scan_Document.pdf' }
                ]).map((doc, i) => (
                  <div
                    key={i}
                    style={{
                      background: '#0f172a',
                      borderRadius: '12px',
                      border: '1px solid #334155',
                      padding: '0.85rem 1rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <FileText size={20} color="#38bdf8" />
                      <div>
                        <div style={{ fontSize: '0.88rem', fontWeight: '700', color: '#ffffff' }}>{doc.type || doc.name}</div>
                        <div style={{ fontSize: '0.72rem', color: '#64748b' }}>ডিজিটাল ফাইল • প্রিভিউ ও যাচাই প্রস্তুত</div>
                      </div>
                    </div>

                    <span style={{ fontSize: '0.74rem', background: '#064e3b', color: '#34d399', padding: '0.25rem 0.65rem', borderRadius: '6px', fontWeight: '800' }}>
                      ✓ ফাইল সংরক্ষিত
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons in Modal */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', borderTop: '1px solid #334155', paddingTop: '1.25rem' }}>
              <button
                onClick={() => setSelectedDocModal(null)}
                style={{ background: '#334155', color: '#ffffff', border: 'none', borderRadius: '10px', padding: '0.65rem 1.25rem', fontWeight: '700', cursor: 'pointer' }}
              >
                বন্ধ করুন
              </button>

              <button
                onClick={() => handleOpenReject(selectedDocModal)}
                style={{ background: '#7f1d1d', color: '#fca5a5', border: '1px solid #ef4444', borderRadius: '10px', padding: '0.65rem 1.25rem', fontWeight: '800', cursor: 'pointer' }}
              >
                বাতিল / রিজেক্ট
              </button>

              <button
                onClick={() => handleApprove(selectedDocModal)}
                style={{ background: 'linear-gradient(135deg, #059669, #10b981)', color: '#ffffff', border: 'none', borderRadius: '10px', padding: '0.65rem 1.5rem', fontWeight: '800', cursor: 'pointer' }}
              >
                ✓ অনুমোদন দিন (Approve)
              </button>
            </div>

          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 2: BMDC LIVE REGISTRY VALIDATOR SIMULATOR
          ========================================================================= */}
      {bmdcCheckModalDoc && bmdcCheckResult && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1200,
            background: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
        >
          <div
            style={{
              background: '#1e293b',
              borderRadius: '24px',
              width: '100%',
              maxWidth: '620px',
              border: '1.5px solid #0284c7',
              padding: '2rem',
              boxShadow: '0 25px 60px rgba(0,0,0,0.6)',
              position: 'relative'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Database size={22} color="#ffffff" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '900', color: '#ffffff', margin: 0 }}>
                  বাংলাদেশ মেডিকেল অ্যান্ড ডেন্টাল কাউন্সিল (BMDC) ডেটাবেজ যাচাই
                </h3>
                <div style={{ fontSize: '0.75rem', color: '#38bdf8' }}>
                  Government National Registry Query (Simulated)
                </div>
              </div>
            </div>

            {/* Results Card */}
            <div style={{ background: '#0f172a', borderRadius: '16px', padding: '1.25rem', border: '1px solid #334155', marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #1e293b', paddingBottom: '0.5rem' }}>
                <span style={{ color: '#94a3b8' }}>অনুরোধকৃত BMDC Reg:</span>
                <span style={{ fontWeight: '800', color: '#ffffff', fontFamily: 'monospace' }}>{bmdcCheckResult.query}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #1e293b', paddingBottom: '0.5rem' }}>
                <span style={{ color: '#94a3b8' }}>চিকিৎসকের নাম:</span>
                <span style={{ fontWeight: '800', color: '#38bdf8' }}>{bmdcCheckModalDoc.name}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #1e293b', paddingBottom: '0.5rem' }}>
                <span style={{ color: '#94a3b8' }}>রেজিস্ট্রেশন স্ট্যাটাস:</span>
                <span style={{ fontWeight: '800', color: '#34d399' }}>✓ ACTIVE REGISTERED</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #1e293b', paddingBottom: '0.5rem' }}>
                <span style={{ color: '#94a3b8' }}>প্র্যাকটিশনার ধরন:</span>
                <span style={{ fontWeight: '700', color: '#ffffff' }}>{bmdcCheckResult.registrationType}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #1e293b', paddingBottom: '0.5rem' }}>
                <span style={{ color: '#94a3b8' }}>মেয়াদকাল:</span>
                <span style={{ fontWeight: '700', color: '#ffffff' }}>{bmdcCheckResult.validTill} পর্যন্ত বৈধ</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#94a3b8' }}>ডিসিপ্লিনারি রেকর্ড:</span>
                <span style={{ fontWeight: '800', color: '#34d399' }}>{bmdcCheckResult.disciplinaryActions}</span>
              </div>
            </div>

            {/* Modal Actions */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button
                onClick={() => setBmdcCheckModalDoc(null)}
                style={{ background: '#334155', color: '#ffffff', border: 'none', borderRadius: '10px', padding: '0.65rem 1.25rem', fontWeight: '700', cursor: 'pointer' }}
              >
                বন্ধ করুন
              </button>

              <button
                onClick={() => handleApprove(bmdcCheckModalDoc)}
                style={{ background: 'linear-gradient(135deg, #059669, #10b981)', color: '#ffffff', border: 'none', borderRadius: '10px', padding: '0.65rem 1.5rem', fontWeight: '800', cursor: 'pointer' }}
              >
                ✓ এই তথ্যে নিশ্চিত হয়ে অনুমোদন দিন
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 3: REJECTION REASON INPUT MODAL
          ========================================================================= */}
      {rejectModalDoc && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1300,
            background: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
        >
          <div
            style={{
              background: '#1e293b',
              borderRadius: '24px',
              width: '100%',
              maxWidth: '540px',
              border: '1.5px solid #ef4444',
              padding: '2rem',
              boxShadow: '0 25px 60px rgba(0,0,0,0.6)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: '#ef4444' }}>
              <AlertTriangle size={24} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#ffffff', margin: 0 }}>
                ডাক্তার আবেদন বাতিলকরণ (Doctor Verification Rejection)
              </h3>
            </div>

            <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '1.25rem' }}>
              দয়া করে বাতিলের সুনির্দিষ্ট কারণ উল্লেখ করুন। কারণটি চিকিৎসকের নোটিফিকেশন ও প্রোফাইল ড্যাশবোর্ডে প্রেরিত হবে।
            </p>

            <form onSubmit={handleConfirmReject} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#cbd5e1', marginBottom: '0.35rem' }}>
                  বাতিলের কারণ (Rejection Reason) *
                </label>
                <textarea
                  rows={4}
                  value={rejectionReasonInput}
                  onChange={(e) => setRejectionReasonInput(e.target.value)}
                  required
                  placeholder="যেমন: BMDC রেজিস্ট্রেশন নম্বর ডাটাবেজে সঠিক পাওয়া যায়নি অথবা সনদপত্র অস্পষ্ট।"
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: '12px',
                    background: '#0f172a',
                    border: '1px solid #334155',
                    color: '#ffffff',
                    fontSize: '0.88rem',
                    resize: 'vertical'
                  }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                <button
                  type="button"
                  onClick={() => setRejectModalDoc(null)}
                  style={{ background: '#334155', color: '#ffffff', border: 'none', borderRadius: '10px', padding: '0.65rem 1.25rem', fontWeight: '700', cursor: 'pointer' }}
                >
                  ফিরে যান
                </button>

                <button
                  type="submit"
                  style={{
                    background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '0.65rem 1.5rem',
                    fontWeight: '800',
                    cursor: 'pointer'
                  }}
                >
                  বাতিল নিশ্চিত করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
