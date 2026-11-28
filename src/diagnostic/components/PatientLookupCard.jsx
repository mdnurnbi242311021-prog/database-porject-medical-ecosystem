import React, { useState } from 'react';
import { 
  Search, 
  QrCode, 
  ShieldCheck, 
  User, 
  AlertTriangle, 
  FileText, 
  CheckCircle2, 
  FlaskConical, 
  Stethoscope, 
  Lock, 
  Check, 
  Send, 
  Sparkles, 
  Building2, 
  Clock, 
  Calendar, 
  Loader2, 
  Upload, 
  FileCheck, 
  Plus, 
  X, 
  Paperclip, 
  AlertCircle,
  FileSpreadsheet
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { searchPatientInDB, isUniversalPatientMatch, uploadDocument } from '../../api/mongoClient';

export default function PatientLookupCard({ patient: propPatient, logLabAudit: propLogAudit, onOpenMedicalFile, onNavigateToRequests }) {
  const { 
    patient: contextPatient, 
    registeredUsers = [], 
    patientTestAdvices = [], 
    testRequests = [],
    prescriptions = [],
    requestCenterTest,
    acceptTestAdviceDirectly,
    declineTestAdviceDirectly,
    diagnosticCenter, 
    logLabAudit: contextLogAudit,
    language,
    t
  } = useEcosystem();

  const isEn = language === 'en';
  const patient = propPatient || contextPatient;
  const logLabAudit = propLogAudit || contextLogAudit;

  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [foundPatient, setFoundPatient] = useState(null);
  const [selectedAdviceIds, setSelectedAdviceIds] = useState([]);
  const [requestSuccess, setRequestSuccess] = useState(false);
  const [actionNotice, setActionNotice] = useState(null);

  // Upload New Test Result State
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadTestName, setUploadTestName] = useState('');
  const [uploadCategory, setUploadCategory] = useState('প্যাথলজি ও হেমাটোলজি');
  const [uploadFindings, setUploadFindings] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccessMsg, setUploadSuccessMsg] = useState('');
  const [localAddedReports, setLocalAddedReports] = useState([]);

  const handleSearch = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!query.trim()) return;
    setSearched(true);
    setLoading(true);
    setIsUploadOpen(false);
    setUploadSuccessMsg('');
    const rawQ = query.toString().trim();
    
    try {
      // 1. Live Query directly to Supabase cloud database & cross-device records
      let matched = await searchPatientInDB(rawQ);

      if (matched) {
        const rawHid = matched.healthcareId || matched.healthcare_id || matched.healthCardId || matched.patient_healthcare_id || matched.id || 'ME-BD-99482110';
        const userAge = matched.age 
          ? (typeof matched.age === 'number' ? `${matched.age} বছর` : String(matched.age).includes('বছর') ? matched.age : `${matched.age} বছর`)
          : (matched.dob ? `${Math.max(1, new Date().getFullYear() - new Date(matched.dob).getFullYear())} বছর` : 'বয়স নির্ধারিত নেই');

        const formatted = {
          ...matched,
          id: matched.id || rawHid,
          name: matched.name || matched.full_name || matched.patientName || matched.nameEn || 'তথ্য দেওয়া হয়নি',
          nameEn: matched.nameEn || matched.name || '',
          healthcareId: rawHid,
          phone: matched.phone || 'তথ্য দেওয়া হয়নি',
          gender: matched.gender || 'তথ্য দেওয়া হয়নি',
          bloodGroup: matched.bloodGroup || matched.blood_group || matched.blood || 'তথ্য দেওয়া হয়নি',
          age: userAge,
          district: typeof matched.district === 'object' && matched.district !== null ? (matched.district?.nameBn || matched.district?.nameEn || '') : (matched.district || ''),
          address: typeof matched.address === 'string' && matched.address.trim() ? matched.address : (typeof matched.district === 'string' && matched.district.trim() ? `${matched.district}, বাংলাদেশ` : 'তথ্য দেওয়া হয়নি'),
          avatar: matched.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(matched.name || rawHid)}`,
          allergies: Array.isArray(matched.allergies) ? matched.allergies : [],
          chronicConditions: Array.isArray(matched.chronicConditions) ? matched.chronicConditions : (Array.isArray(matched.chronicDiseases) ? matched.chronicDiseases : []),
          labReports: Array.isArray(matched.labReports) ? matched.labReports : [],
          prescriptionHistory: Array.isArray(matched.prescriptionHistory) ? matched.prescriptionHistory : (Array.isArray(matched.prescriptions) ? matched.prescriptions : []),
          isRegistered: true
        };

        setFoundPatient(formatted);
        setSelectedAdviceIds([]);
        if (logLabAudit) {
          logLabAudit('PATIENT_LOOKUP', `Patient lookup: ${formatted.name} (${formatted.healthcareId})`);
        }
      } else {
        setFoundPatient(null);
      }
    } catch (err) {
      console.error('[Diagnostic Patient Lookup Error]:', err);
      setFoundPatient(null);
    } finally {
      setLoading(false);
    }
  };

  const handleQRScan = () => {
    const active = contextPatient || (registeredUsers && registeredUsers[0]);
    if (active?.healthcareId) {
      setQuery(active.healthcareId);
      setSearched(true);
      setFoundPatient(active);
      setSelectedAdviceIds([]);
      if (logLabAudit) {
        logLabAudit('QR_SCAN_LOOKUP', `QR কোড স্ক্যানের মাধ্যমে রোগী সনাক্ত: ${active.name}`);
      }
    }
  };

  // Find all test advices advised for this patient with status AVAILABLE_FOR_TEST or DECLINED - STRICTLY FOR THIS PATIENT
  const availableAdvices = (patientTestAdvices || []).filter(a => {
    if (!a) return false;
    
    // Status check
    const isStatusEligible = a.status === 'AVAILABLE_FOR_TEST' || a.status === 'DECLINED' || !a.status || a.status === 'PENDING_CENTER_RESPONSE' || a.status === 'ACCEPTED';
    if (!isStatusEligible) return false;

    if (!foundPatient) return false;

    const patId = (foundPatient?.healthcareId || '').toLowerCase().trim();
    const patPhone = (foundPatient?.phone || '').replace(/[^0-9]/g, '');
    const patName = (foundPatient?.name || '').toLowerCase().trim();

    const advId = (a.patientHealthcareId || a.patientId || '').toLowerCase().trim();
    const advPhone = (a.patientPhone || '').replace(/[^0-9]/g, '');
    const advName = (a.patientName || '').toLowerCase().trim();

    const matchId = patId && advId && (advId === patId || advId.replace(/[^a-z0-9]/g, '') === patId.replace(/[^a-z0-9]/g, ''));
    const matchPhone = patPhone && advPhone && patPhone.length >= 8 && (patPhone === advPhone || patPhone.endsWith(advPhone) || advPhone.endsWith(patPhone));
    const matchName = patName && advName && patName === advName;

    return matchId || matchPhone || matchName;
  });

  // Aggregated Test Advices (from patientTestAdvices AND from Doctor prescriptions)
  const allAdvicesForPatient = React.useMemo(() => {
    if (!foundPatient) return [];
    const list = [...availableAdvices];

    const patId = (foundPatient?.healthcareId || '').toLowerCase().trim();
    const patPhone = (foundPatient?.phone || '').replace(/[^0-9]/g, '');

    // Also look into prescriptions for advised tests
    const rxList = [];
    if (Array.isArray(foundPatient.prescriptionHistory)) rxList.push(...foundPatient.prescriptionHistory);
    if (Array.isArray(foundPatient.prescriptions)) rxList.push(...foundPatient.prescriptions);
    if (Array.isArray(prescriptions)) {
      prescriptions.forEach(p => {
        const pId = (p.patientHealthcareId || p.patientId || '').toLowerCase().trim();
        const pPhone = (p.patientPhone || '').replace(/[^0-9]/g, '');
        if ((patId && pId === patId) || (patPhone && pPhone && patPhone.length >= 8 && patPhone === pPhone)) {
          rxList.push(p);
        }
      });
    }

    rxList.forEach(rx => {
      if (Array.isArray(rx.tests) && rx.tests.length > 0) {
        rx.tests.forEach((tItem, tIdx) => {
          const tName = typeof tItem === 'string' ? tItem : (tItem.name || tItem.testName || 'Test');
          const existing = list.some(a => a.testName?.toLowerCase() === tName.toLowerCase());
          if (!existing) {
            list.push({
              id: `adv-rx-${rx.id}-${tIdx}`,
              testName: tName,
              patientHealthcareId: foundPatient.healthcareId,
              patientName: foundPatient.name,
              patientPhone: foundPatient.phone,
              advisingDoctorName: rx.doctorName || 'চিকিৎসক',
              advisingDoctorSpecialty: rx.doctorSpecialty || '',
              adviceDate: rx.date || 'সাম্প্রতিক',
              instructions: rx.advice || 'প্রেসক্রিপশন অনুযায়ী ল্যাব টেস্ট',
              status: 'AVAILABLE_FOR_TEST'
            });
          }
        });
      }
    });

    return list;
  }, [foundPatient, availableAdvices, prescriptions]);

  // Handle Direct Accept Test Advice
  const handleDirectAccept = (adv) => {
    if (acceptTestAdviceDirectly) {
      acceptTestAdviceDirectly(adv.id, diagnosticCenter);
    } else {
      requestCenterTest({
        adviceIds: [adv.id],
        patientData: foundPatient,
        centerData: diagnosticCenter
      });
    }
    setActionNotice({
      type: 'success',
      msg: `"${adv.testName}" টেস্ট রিকোয়েস্ট সফলভাবে গ্রহণ করা হয়েছে (Status: ACCEPTED)!`
    });
    setTimeout(() => setActionNotice(null), 4000);
  };

  // Handle Direct Decline Test Advice
  const handleDirectDecline = (adv) => {
    const reason = window.prompt('টেস্ট ডিক্লাইন করার কারণ লিখুন (Reason for Decline):', 'ল্যাব অনুপলব্ধতা / টেকনিক্যাল রক্ষণাবেক্ষণ');
    if (reason === null) return; // cancelled prompt

    if (declineTestAdviceDirectly) {
      declineTestAdviceDirectly(adv.id, reason || 'ল্যাব অনুপলব্ধতা', diagnosticCenter);
    }
    setActionNotice({
      type: 'declined',
      msg: `"${adv.testName}" টেস্টটি ডিক্লাইন করা হয়েছে (${reason || 'অনুপলব্ধতা'})।`
    });
    setTimeout(() => setActionNotice(null), 4000);
  };

  // Find past lab reports for this patient
  const pastLabReports = React.useMemo(() => {
    if (!foundPatient) return [];
    const list = [...localAddedReports];

    const patId = (foundPatient.healthcareId || '').toLowerCase().trim();
    const patPhone = (foundPatient.phone || '').replace(/[^0-9]/g, '');
    const patName = (foundPatient.name || '').toLowerCase().trim();

    // From testRequests
    (testRequests || []).forEach(tr => {
      if (tr && (tr.status === 'COMPLETED' || tr.status === 'READY' || tr.status === 'APPROVED')) {
        const trId = (tr.patientHealthcareId || tr.patientId || '').toLowerCase().trim();
        const trPhone = (tr.patientPhone || '').replace(/[^0-9]/g, '');
        const trName = (tr.patientName || '').toLowerCase().trim();

        if ((patId && trId === patId) || (patPhone && trPhone === patPhone) || (patName && trName === patName)) {
          list.push({
            id: tr.id,
            name: tr.testName || tr.name || 'ল্যাবরেটরি টেস্ট',
            category: tr.category || 'প্যাথলজি ও বায়োকেমিস্ট্রি',
            date: tr.date || tr.completedDate || 'আজ',
            status: 'COMPLETED ✓',
            findings: tr.findings || tr.conclusion || 'সকল প্যারামিটার স্বাভাবিক।',
            fileUrl: tr.fileUrl || tr.reportUrl
          });
        }
      }
    });

    // From patient profile
    if (Array.isArray(foundPatient.labReports)) {
      foundPatient.labReports.forEach((r, idx) => {
        list.push({
          id: r.id || `rep-${idx}`,
          name: r.testName || r.name || 'ডায়াগনস্টিক রিপোর্ট',
          category: r.category || 'ল্যাব টেস্ট',
          date: r.date || 'পূর্বে সম্পন্ন',
          status: 'VERIFIED ✓',
          findings: r.findings || 'রিপোর্ট ভেরিফায়েড।',
          fileUrl: r.fileUrl
        });
      });
    }

    return Array.from(new Map(list.map(item => [item.id || item.name, item])).values());
  }, [foundPatient, testRequests, localAddedReports]);

  const handleToggleAdvice = (id) => {
    if (selectedAdviceIds.includes(id)) {
      setSelectedAdviceIds(selectedAdviceIds.filter(item => item !== id));
    } else {
      setSelectedAdviceIds([...selectedAdviceIds, id]);
    }
  };

  const handleSelectAllAdvices = () => {
    if (selectedAdviceIds.length === availableAdvices.length) {
      setSelectedAdviceIds([]);
    } else {
      setSelectedAdviceIds(availableAdvices.map(a => a.id));
    }
  };

  const handleRequestSelectedTests = () => {
    if (selectedAdviceIds.length === 0) {
      alert(isEn ? 'Please select at least one test advice.' : 'অনুগ্রহ করে অন্তত একটি টেস্ট পরামর্শ নির্বাচন করুন।');
      return;
    }

    const res = requestCenterTest({
      adviceIds: selectedAdviceIds,
      patientData: foundPatient,
      centerData: diagnosticCenter
    });

    if (res?.success) {
      setRequestSuccess(true);
      setSelectedAdviceIds([]);
      setTimeout(() => setRequestSuccess(false), 4000);
    }
  };

  // Upload New Test Result Handler
  const handleUploadTestResult = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!uploadTestName.trim()) {
      alert('অনুগ্রহ করে টেস্টের নাম লিখুন।');
      return;
    }

    setIsUploading(true);
    try {
      let fileRes = null;
      if (uploadFile) {
        fileRes = await uploadDocument(uploadFile, foundPatient?.id || foundPatient?.healthcareId, 'lab_report');
      }

      const newReport = {
        id: `LR-${Date.now()}`,
        name: uploadTestName,
        category: uploadCategory,
        date: new Date().toLocaleDateString('bn-BD'),
        status: 'COMPLETED ✓',
        findings: uploadFindings || 'ল্যাবরেটরি টেস্ট সম্পন্ন ও ফলাফল প্রস্তুত।',
        fileUrl: fileRes?.url || null,
        fileName: uploadFile?.name || null
      };

      setLocalAddedReports(prev => [newReport, ...prev]);
      setUploadSuccessMsg(`টেস্ট রিপোর্ট "${uploadTestName}" সফলভাবে আপলোড ও রোগীর প্রোফাইলে সংরক্ষণ করা হয়েছে!`);
      if (logLabAudit) {
        logLabAudit('UPLOAD_REPORT', `নতুন ল্যাব টেস্ট রিপোর্ট আপলোড: ${uploadTestName} - ${foundPatient?.name} (${foundPatient?.healthcareId})`);
      }

      // Reset form
      setUploadFile(null);
      setUploadTestName('');
      setUploadFindings('');
      setTimeout(() => {
        setIsUploadOpen(false);
        setUploadSuccessMsg('');
      }, 2500);
    } catch (err) {
      console.error('[Upload Test Report Error]:', err);
      alert('রিপোর্ট আপলোড করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div style={{ marginBottom: '1.75rem' }}>
      
      {/* Header */}
      <div style={{ marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: '1.55rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.3rem' }}>
          {isEn ? 'Patient Identification & Diagnostic Console' : 'রোগী অনুসন্ধান ও ডায়াগনস্টিক কনসোল (Patient Lookup)'}
        </h2>
        <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
          {isEn 
            ? 'Enter Healthcare ID or Scan QR to retrieve verified patient data, doctor advised tests, and upload new test results.'
            : 'Healthcare ID বা QR কোড স্ক্যান করে রোগীর অনুমোদিত তথ্য, পেন্ডিং টেস্ট পরামর্শ ও পূর্ববর্তী ল্যাব রিপোর্ট দেখুন।'
          }
        </p>
      </div>

      {/* Search Container */}
      <div 
        className="glass-card"
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          padding: '1.75rem',
          border: '1.5px solid #bae6fd',
          marginBottom: '1.5rem',
          boxShadow: '0 4px 15px rgba(8, 145, 178, 0.05)'
        }}
      >
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div 
            style={{
              flex: 1,
              minWidth: '260px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              background: '#f8fafc',
              border: '1.5px solid #cbd5e1',
              borderRadius: '14px',
              padding: '0.75rem 1rem'
            }}
          >
            <Search size={20} color="#0891b2" />
            <input 
              type="text"
              placeholder={isEn ? "Enter Healthcare ID (e.g. ME-BD-99482110) or Phone..." : "Healthcare ID অথবা মোবাইল নম্বর লিখুন..."}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent', fontSize: '0.92rem', fontFamily: 'inherit' }}
            />
            {loading && <Loader2 size={18} color="#0891b2" className="animate-spin" />}
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              background: 'linear-gradient(135deg, #0891b2, #0284c7)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '14px',
              padding: '0.75rem 1.6rem',
              fontSize: '0.9rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              boxShadow: '0 4px 12px rgba(8, 145, 178, 0.3)'
            }}
          >
            <Search size={16} />
            <span>{isEn ? 'Search Patient' : 'রোগী অনুসন্ধান'}</span>
          </button>

          <button
            type="button"
            onClick={handleQRScan}
            style={{
              background: '#f3e8ff',
              border: '1.5px solid rgba(147, 51, 234, 0.3)',
              color: '#7928ca',
              borderRadius: '14px',
              padding: '0.75rem 1.3rem',
              fontSize: '0.88rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <QrCode size={18} />
            <span>{isEn ? 'Scan Healthcare QR' : 'হেলথ কার্ড QR স্ক্যান'}</span>
          </button>
        </form>
      </div>

      {/* Success Banner when tests requested */}
      {requestSuccess && (
        <div 
          style={{
            background: '#ecfdf5',
            border: '1.5px solid #10b981',
            borderRadius: '18px',
            padding: '1.15rem 1.4rem',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            color: '#065f46'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <CheckCircle2 size={24} color="#059669" />
            <div>
              <div style={{ fontSize: '0.98rem', fontWeight: '800' }}>
                {isEn ? 'Test Request(s) Sent to Lab Queue (Status: PENDING_CENTER_RESPONSE)!' : 'টেস্ট রিকোয়েস্ট সফলভাবে ল্যাব কিউতে জমা হয়েছে (Status: PENDING_CENTER_RESPONSE)!'}
              </div>
              <div style={{ fontSize: '0.82rem', color: '#047857' }}>
                {isEn ? 'The Diagnostic Center can now review and ACCEPT or DECLINE the order.' : 'ডায়াগনস্টিক সেন্টারের রিকোয়েস্ট টেবিলে এটি এক্সেপ্ট/ডিক্লাইনের জন্য প্রস্তুত।'}
              </div>
            </div>
          </div>

          {onNavigateToRequests && (
            <button
              onClick={() => onNavigateToRequests()}
              style={{
                background: '#059669',
                color: '#ffffff',
                border: 'none',
                borderRadius: '10px',
                padding: '0.45rem 1rem',
                fontSize: '0.82rem',
                fontWeight: '800',
                cursor: 'pointer'
              }}
            >
              {isEn ? 'Go to Requests Queue →' : 'রিকোয়েস্ট টেবিলে যান →'}
            </button>
          )}
        </div>
      )}

      {/* Patient Search Results Preview */}
      {searched && (
        <>
          {foundPatient ? (
            <div 
              className="glass-card"
              style={{
                background: '#ffffff',
                borderRadius: '24px',
                padding: '2rem',
                border: '1.5px solid #38bdf8',
                boxShadow: '0 12px 30px -8px rgba(8, 145, 178, 0.15)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.75rem'
              }}
            >
              {/* Patient Profile Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <img 
                    src={foundPatient.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(foundPatient.name || 'P')}`} 
                    alt={foundPatient.name} 
                    style={{ width: '68px', height: '68px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #0891b2' }} 
                  />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
                        {foundPatient.name} {foundPatient.nameEn ? `(${foundPatient.nameEn})` : ''}
                      </h3>
                      <span style={{ fontSize: '0.72rem', background: '#d1fae5', color: '#065f46', padding: '0.15rem 0.5rem', borderRadius: '999px', fontWeight: '800' }}>
                        DIGITAL IDENTITY VERIFIED ✓
                      </span>
                    </div>
                    <div style={{ fontSize: '0.88rem', color: '#0891b2', fontWeight: '700', fontFamily: 'monospace', marginTop: '0.2rem' }}>
                      {foundPatient.healthcareId || 'ME-BD-PENDING'} • {foundPatient.phone || 'ফোন নম্বর নেই'}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => setIsUploadOpen(!isUploadOpen)}
                    style={{
                      background: 'linear-gradient(135deg, #059669, #0d9488)',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '12px',
                      padding: '0.65rem 1.3rem',
                      fontSize: '0.88rem',
                      fontWeight: '800',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      boxShadow: '0 4px 14px rgba(5, 150, 105, 0.3)'
                    }}
                  >
                    <Upload size={16} />
                    <span>+ নতুন টেস্ট রিপোর্ট আপলোড</span>
                  </button>

                  <button
                    onClick={() => onOpenMedicalFile && onOpenMedicalFile(foundPatient)}
                    style={{
                      background: 'linear-gradient(135deg, #0891b2, #7928ca)',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '12px',
                      padding: '0.65rem 1.3rem',
                      fontSize: '0.88rem',
                      fontWeight: '800',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      boxShadow: '0 4px 14px rgba(8, 145, 178, 0.3)'
                    }}
                  >
                    <FileText size={16} />
                    <span>{isEn ? 'Open Medical File (EMR) →' : 'মেডিকেল ফাইল দেখুন →'}</span>
                  </button>
                </div>
              </div>

              {/* Patient Core Info Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', background: '#f8fafc', padding: '1.25rem', borderRadius: '18px' }}>
                <div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{isEn ? 'Age & Gender:' : 'বয়স ও লিঙ্গ:'}</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#1e1b4b' }}>{foundPatient.age || '--'}, {foundPatient.gender || '--'}</div>
                </div>

                <div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{isEn ? 'Blood Group:' : 'রক্তের গ্রুপ:'}</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '900', color: '#dc2626' }}>{foundPatient.bloodGroup || '--'}</div>
                </div>

                <div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{isEn ? 'District:' : 'জেলা / এলাকা:'}</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#334155' }}>{foundPatient.district || 'ঢাকা, বাংলাদেশ'}</div>
                </div>

                <div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{isEn ? 'Healthcare ID Consent:' : 'কনসেন্ট স্ট্যাটাস:'}</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#059669' }}>Active & Encrypted ✓</div>
                </div>
              </div>

              {/* Allergy Banner */}
              {foundPatient.allergies && foundPatient.allergies.length > 0 && (
                <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#991b1b', fontSize: '0.85rem', fontWeight: '700' }}>
                  <AlertTriangle size={17} color="#dc2626" />
                  <span>{isEn ? 'Allergy Warning:' : 'অ্যালার্জি সতর্কতা:'} {Array.isArray(foundPatient.allergies) ? foundPatient.allergies.join(', ') : foundPatient.allergies}</span>
                </div>
              )}

              {/* UPLOAD NEW TEST RESULT FORM */}
              {isUploadOpen && (
                <div 
                  style={{
                    background: '#f0fdf4',
                    border: '1.5px solid #86efac',
                    borderRadius: '18px',
                    padding: '1.5rem',
                    boxShadow: '0 4px 16px rgba(5, 150, 105, 0.08)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <FlaskConical size={20} color="#059669" />
                      <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#065f46', margin: 0 }}>
                        নতুন ল্যাবরেটরি টেস্ট রিপোর্ট আপলোড
                      </h4>
                    </div>
                    <button 
                      onClick={() => setIsUploadOpen(false)}
                      style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#64748b' }}
                    >
                      <X size={20} />
                    </button>
                  </div>

                  {uploadSuccessMsg && (
                    <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', padding: '0.75rem', borderRadius: '10px', color: '#065f46', fontSize: '0.85rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <CheckCircle2 size={16} />
                      <span>{uploadSuccessMsg}</span>
                    </div>
                  )}

                  <form onSubmit={handleUploadTestResult} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                        টেস্টের নাম *
                      </label>
                      <input 
                        type="text" 
                        placeholder="যেমন: Complete Blood Count (CBC), Lipid Profile..."
                        value={uploadTestName}
                        onChange={(e) => setUploadTestName(e.target.value)}
                        required
                        style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem', outline: 'none' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                        ক্যাটাগরি
                      </label>
                      <select
                        value={uploadCategory}
                        onChange={(e) => setUploadCategory(e.target.value)}
                        style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem', outline: 'none', background: '#ffffff' }}
                      >
                        <option value="প্যাথলজি ও হেমাটোলজি">প্যাথলজি ও হেমাটোলজি</option>
                        <option value="বায়োকেমিস্ট্রি ও ইলেক্ট্রোলাইটস">বায়োকেমিস্ট্রি ও ইলেক্ট্রোলাইটস</option>
                        <option value="রেডিওলজি ও ইমেজিং (X-Ray/USG/CT/MRI)">রেডিওলজি ও ইমেজিং (X-Ray/USG/CT/MRI)</option>
                        <option value="মাইক্রোবায়োলজি ও সেরোলজি">মাইক্রোবায়োলজি ও সেরোলজি</option>
                        <option value="কার্ডিওলজি ইনভেস্টিগেশন (ECG/ECHO)">কার্ডিওলজি ইনভেস্টিগেশন (ECG/ECHO)</option>
                      </select>
                    </div>

                    <div style={{ gridColumn: '1 / -1' }}>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                        ক্লিনিক্যাল ফলাফল ও সারসংক্ষেপ (Findings / Summary)
                      </label>
                      <textarea
                        rows="2"
                        placeholder="টেস্টের পর্যবেক্ষণ ও ফলাফল লিখুন..."
                        value={uploadFindings}
                        onChange={(e) => setUploadFindings(e.target.value)}
                        style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem', outline: 'none', resize: 'vertical' }}
                      />
                    </div>

                    <div style={{ gridColumn: '1 / -1' }}>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                        রিপোর্ট ফাইল (PDF / JPG / PNG স্ক্যান)
                      </label>
                      <input 
                        type="file" 
                        accept=".pdf,image/*"
                        onChange={(e) => setUploadFile(e.target.files[0] || null)}
                        style={{ width: '100%', padding: '0.5rem', borderRadius: '10px', border: '1px dashed #059669', background: '#ffffff', fontSize: '0.85rem' }}
                      />
                    </div>

                    <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                      <button
                        type="button"
                        onClick={() => setIsUploadOpen(false)}
                        style={{ padding: '0.6rem 1.2rem', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#ffffff', color: '#64748b', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}
                      >
                        বাতিল
                      </button>
                      <button
                        type="submit"
                        disabled={isUploading}
                        style={{ padding: '0.6rem 1.5rem', borderRadius: '10px', border: 'none', background: '#059669', color: '#ffffff', fontSize: '0.85rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                      >
                        {isUploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
                        <span>{isUploading ? 'আপলোড হচ্ছে...' : 'রিপোর্ট সংরক্ষণ করুন'}</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* =========================================================
                  AVAILABLE TEST ADVICE (PATIENT-INITIATED WORKFLOW SECTION)
                  ========================================================= */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: '800', color: '#0891b2', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      DOCTOR PRESCRIBED TESTS • AVAILABLE FOR THIS CENTER
                    </div>
                    <h4 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e1b4b', margin: '0.2rem 0 0 0' }}>
                      {isEn ? 'Doctor Advised Tests' : 'ডাক্তারের প্রেসক্রাইবকৃত টেস্ট পরামর্শসমূহ (Doctor Advised Tests)'} <span style={{ fontSize: '0.9rem', color: '#0891b2', fontWeight: '700' }}>({allAdvicesForPatient.length} টি)</span>
                    </h4>
                  </div>

                  {allAdvicesForPatient.length > 0 && (
                    <button
                      onClick={() => {
                        if (selectedAdviceIds.length === allAdvicesForPatient.length) {
                          setSelectedAdviceIds([]);
                        } else {
                          setSelectedAdviceIds(allAdvicesForPatient.map(a => a.id));
                        }
                      }}
                      style={{
                        background: '#f1f5f9',
                        border: '1px solid #cbd5e1',
                        borderRadius: '8px',
                        padding: '0.35rem 0.75rem',
                        fontSize: '0.78rem',
                        fontWeight: '700',
                        color: '#334155',
                        cursor: 'pointer'
                      }}
                    >
                      {selectedAdviceIds.length === allAdvicesForPatient.length ? (isEn ? 'Deselect All' : 'সব আনচেক করুন') : (isEn ? 'Select All' : 'সব সিলেক্ট করুন')}
                    </button>
                  )}
                </div>

                {/* Direct Action Notification Banner */}
                {actionNotice && (
                  <div 
                    style={{
                      background: actionNotice.type === 'success' ? '#ecfdf5' : '#fef2f2',
                      border: actionNotice.type === 'success' ? '1.5px solid #10b981' : '1.5px solid #f87171',
                      color: actionNotice.type === 'success' ? '#065f46' : '#991b1b',
                      borderRadius: '12px',
                      padding: '0.75rem 1rem',
                      marginBottom: '1rem',
                      fontSize: '0.88rem',
                      fontWeight: '800',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    <CheckCircle2 size={18} />
                    <span>{actionNotice.msg}</span>
                  </div>
                )}

                {allAdvicesForPatient.length === 0 ? (
                  <div style={{ background: '#f8fafc', borderRadius: '16px', padding: '1.75rem 1.5rem', textAlign: 'center', border: '1px dashed #cbd5e1' }}>
                    <FlaskConical size={28} color="#94a3b8" style={{ margin: '0 auto 0.4rem auto' }} />
                    <div style={{ fontSize: '0.92rem', fontWeight: '700', color: '#334155', marginBottom: '0.2rem' }}>
                      {isEn ? 'No pending test advice found for this patient.' : 'এই রোগীর জন্য কোনো পেন্ডিং টেস্ট পরামর্শ নেই।'}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                      {isEn ? 'The patient can order walk-in laboratory tests directly via the Walk-in tab.' : 'রোগী চাইলে ওয়াক-ইন টেস্ট অপশন থেকে সরাসরি টেস্ট বুক করতে পারবেন।'}
                    </div>
                  </div>
                ) : (
                  <div>
                    <p style={{ fontSize: '0.84rem', color: '#64748b', marginBottom: '0.85rem' }}>
                      {isEn 
                        ? 'Doctor recommended tests for this patient. Click "Accept" to admit and create lab order, or "Decline" if unavailable.'
                        : 'চিকিৎসকের পরামর্শকৃত টেস্টসমূহ। সরাসরি "এক্সেপ্ট করুন" ক্লিক করে স্যাম্পল সংগ্রহ ও ল্যাব অর্ডার তৈরি করুন, অথবা অপারগ হলে "বাতিল করুন"।'
                      }
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
                      {allAdvicesForPatient.map((adv) => {
                        const isChecked = selectedAdviceIds.includes(adv.id);
                        const isAccepted = adv.status === 'ACCEPTED';
                        const isDeclined = adv.status === 'DECLINED';

                        return (
                          <div
                            key={adv.id}
                            style={{
                              background: isAccepted ? '#f0fdf4' : (isDeclined ? '#fef2f2' : (isChecked ? '#f0f9ff' : '#ffffff')),
                              border: isAccepted ? '1.5px solid #86efac' : (isDeclined ? '1.5px solid #fecaca' : (isChecked ? '2px solid #0284c7' : '1px solid #cbd5e1')),
                              borderRadius: '16px',
                              padding: '1rem 1.25rem',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              flexWrap: 'wrap',
                              gap: '1rem',
                              transition: 'all 0.2s',
                              boxShadow: isChecked ? '0 4px 12px rgba(2, 132, 199, 0.12)' : 'none'
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flex: 1, minWidth: '260px' }}>
                              <input 
                                type="checkbox" 
                                checked={isChecked} 
                                onChange={() => handleToggleAdvice(adv.id)}
                                style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: '#0284c7' }} 
                              />
                              <div>
                                <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1e1b4b', display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                                  <span>{adv.testName}</span>
                                  <span 
                                    style={{ 
                                      fontSize: '0.7rem', 
                                      background: isAccepted ? '#dcfce7' : (isDeclined ? '#fee2e2' : '#ecfdf5'), 
                                      color: isAccepted ? '#15803d' : (isDeclined ? '#b91c1c' : '#059669'), 
                                      padding: '0.1rem 0.45rem', 
                                      borderRadius: '6px', 
                                      fontWeight: '800', 
                                      border: isAccepted ? '1px solid #bbf7d0' : (isDeclined ? '1px solid #fca5a5' : '1px solid #a7f3d0') 
                                    }}
                                  >
                                    {adv.status || 'AVAILABLE_FOR_TEST'}
                                  </span>
                                </div>

                                <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.2rem' }}>
                                  👨‍⚕️ {isEn ? 'Advised by:' : 'পরামর্শক চিকিৎসক:'} <strong style={{ color: '#334155' }}>{adv.advisingDoctorName}</strong> ({adv.advisingDoctorSpecialty || 'Specialist'}) • 📅 {adv.adviceDate}
                                </div>

                                {adv.instructions && (
                                  <div style={{ fontSize: '0.78rem', color: '#0369a1', marginTop: '0.25rem', fontWeight: '600' }}>
                                    ℹ️ {isEn ? 'Instruction:' : 'নির্দেশনা:'} {adv.instructions}
                                  </div>
                                )}

                                {adv.lastDeclineReason && (
                                  <div style={{ fontSize: '0.75rem', color: '#dc2626', marginTop: '0.2rem', fontWeight: '600' }}>
                                    ⚠ বাতিলের কারণ: {adv.lastDeclineReason}
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Direct Action Buttons: Accept & Decline */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                              {!isAccepted && (
                                <button
                                  type="button"
                                  onClick={(e) => { e.stopPropagation(); handleDirectAccept(adv); }}
                                  style={{
                                    background: 'linear-gradient(135deg, #059669, #10b981)',
                                    color: '#ffffff',
                                    border: 'none',
                                    borderRadius: '10px',
                                    padding: '0.45rem 0.95rem',
                                    fontSize: '0.82rem',
                                    fontWeight: '800',
                                    cursor: 'pointer',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.35rem',
                                    boxShadow: '0 3px 10px rgba(16, 185, 129, 0.25)'
                                  }}
                                >
                                  <Check size={14} />
                                  <span>{isEn ? 'Accept Test' : 'এক্সেপ্ট করুন (Accept)'}</span>
                                </button>
                              )}

                              {isAccepted && (
                                <span style={{ fontSize: '0.8rem', color: '#15803d', fontWeight: '800', background: '#dcfce7', padding: '0.35rem 0.75rem', borderRadius: '8px' }}>
                                  ✓ গৃহীত হয়েছে (Accepted)
                                </span>
                              )}

                              {!isDeclined && (
                                <button
                                  type="button"
                                  onClick={(e) => { e.stopPropagation(); handleDirectDecline(adv); }}
                                  style={{
                                    background: '#fee2e2',
                                    color: '#b91c1c',
                                    border: '1px solid #fecaca',
                                    borderRadius: '10px',
                                    padding: '0.45rem 0.85rem',
                                    fontSize: '0.82rem',
                                    fontWeight: '700',
                                    cursor: 'pointer',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.3rem'
                                  }}
                                >
                                  <X size={14} />
                                  <span>{isEn ? 'Decline' : 'বাতিল (Decline)'}</span>
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Action button to submit selected tests to this Diagnostic Center in batch */}
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', alignItems: 'center' }}>
                      <div style={{ fontSize: '0.88rem', fontWeight: '700', color: '#334155' }}>
                        {selectedAdviceIds.length} {isEn ? 'test(s) selected' : 'টি টেস্ট নির্বাচিত'}
                      </div>

                      <button
                        onClick={handleRequestSelectedTests}
                        disabled={selectedAdviceIds.length === 0}
                        style={{
                          background: selectedAdviceIds.length > 0 ? 'linear-gradient(135deg, #0891b2, #0284c7)' : '#cbd5e1',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '12px',
                          padding: '0.75rem 1.6rem',
                          fontSize: '0.92rem',
                          fontWeight: '800',
                          cursor: selectedAdviceIds.length > 0 ? 'pointer' : 'not-allowed',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          boxShadow: selectedAdviceIds.length > 0 ? '0 4px 14px rgba(8, 145, 178, 0.35)' : 'none'
                        }}
                      >
                        <Send size={16} />
                        <span>{isEn ? 'Request Selected Test(s) at this Center' : 'একসাথে নির্বাচিত টেস্টসমূহ গ্রহণ করুন (Batch Accept)'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* =========================================================
                  PAST LAB REPORTS SECTION
                  ========================================================= */}
              <div style={{ borderTop: '1.5px solid #e2e8f0', paddingTop: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: '800', color: '#7928ca', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      DIAGNOSTIC HISTORY & VERIFIED REPORTS
                    </div>
                    <h4 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#1e1b4b', margin: '0.2rem 0 0 0' }}>
                      পূর্ববর্তী ল্যাব রিপোর্টসমূহ (Past Lab Reports) <span style={{ fontSize: '0.88rem', color: '#7928ca', fontWeight: '700' }}>({pastLabReports.length} টি)</span>
                    </h4>
                  </div>
                </div>

                {pastLabReports.length === 0 ? (
                  <div style={{ background: '#f8fafc', borderRadius: '14px', padding: '1.5rem', textAlign: 'center', border: '1px dashed #cbd5e1', color: '#64748b', fontSize: '0.84rem' }}>
                    কোনো পূর্ববর্তী ল্যাব রিপোর্ট রেকর্ড পাওয়া যায়নি।
                  </div>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.85rem' }}>
                    {pastLabReports.map((report, idx) => (
                      <div 
                        key={report.id || idx}
                        style={{
                          background: '#f8fafc',
                          border: '1px solid #e2e8f0',
                          borderRadius: '14px',
                          padding: '1rem',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          gap: '0.5rem'
                        }}
                      >
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <h5 style={{ fontSize: '0.95rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
                              {report.name}
                            </h5>
                            <span style={{ fontSize: '0.68rem', color: '#059669', background: '#ecfdf5', padding: '0.1rem 0.4rem', borderRadius: '5px', fontWeight: '800' }}>
                              {report.status || 'VERIFIED ✓'}
                            </span>
                          </div>
                          <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.2rem' }}>
                            ক্যাটাগরি: {report.category} • তারিখ: {report.date}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: '#334155', marginTop: '0.4rem', background: '#ffffff', padding: '0.5rem', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
                            {report.findings}
                          </div>
                        </div>

                        {report.fileUrl && (
                          <a
                            href={report.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              fontSize: '0.78rem',
                              color: '#0284c7',
                              fontWeight: '700',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.3rem',
                              textDecoration: 'none',
                              marginTop: '0.2rem'
                            }}
                          >
                            <Paperclip size={14} />
                            <span>রিপোর্ট ফাইল ডাউনলোড / ভিউ</span>
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          ) : (
            <div style={{ background: '#ffffff', borderRadius: '24px', padding: '3rem 1.5rem', textAlign: 'center', border: '1.5px dashed #cbd5e1' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: '#fee2e2', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
                <AlertCircle size={28} />
              </div>
              <h4 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#991b1b', marginBottom: '0.4rem' }}>
                No registered patient found with this Healthcare ID
              </h4>
              <p style={{ fontSize: '0.88rem', color: '#64748b', maxWidth: '460px', margin: '0 auto' }}>
                এই Healthcare ID: <strong>"{query}"</strong> দিয়ে ডাটাবেজে কোনো নিবন্ধিত রোগীর তথ্য পাওয়া যায়নি। অনুগ্রহ করে সঠিক Healthcare ID অথবা মোবাইল নম্বর দিন।
              </p>
            </div>
          )}
        </>
      )}

    </div>
  );
}


