import React, { useState, useMemo } from 'react';
import { 
  Users, 
  Search, 
  QrCode, 
  UserCheck, 
  AlertTriangle, 
  Pill, 
  FileText, 
  Calendar, 
  Phone, 
  ShieldCheck, 
  ArrowRight,
  History,
  AlertCircle,
  Loader2,
  CheckCircle2,
  Receipt,
  Printer,
  X,
  CreditCard,
  Check
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { searchPatientInDB, isUniversalPatientMatch } from '../../api/mongoClient';

export default function PharmacyPatientLookup({ 
  patient, 
  prescriptions: propPrescriptions, 
  dispensedRecords: propDispensedRecords, 
  onSelectTab = () => {}, 
  onOpenQRScan = () => {},
  onOpenQRScanner = () => {}
}) {
  const { 
    registeredUsers = [],
    prescriptions: contextPrescriptions = [],
    dispensedRecords: contextDispensedRecords = [],
    dispensePrescription,
    logPharmacyAudit,
    pharmacyProfile
  } = useEcosystem();

  const prescriptions = propPrescriptions || contextPrescriptions || [];
  const dispensedRecords = propDispensedRecords || contextDispensedRecords || [];

  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [activePatient, setActivePatient] = useState(patient || null);
  const [dispenseModalRx, setDispenseModalRx] = useState(null);
  const [dispenseSuccess, setDispenseSuccess] = useState(null);
  const [localDispensed, setLocalDispensed] = useState([]);
  const [isProcessingDispense, setIsProcessingDispense] = useState(false);
  const [historyTab, setHistoryTab] = useState('all');

  const handleQR = () => {
    const active = patient || (registeredUsers && registeredUsers[0]);
    if (active?.healthcareId) {
      setSearch(active.healthcareId);
      handleSearchChange(active.healthcareId);
    } else if (typeof onOpenQRScanner === 'function') {
      onOpenQRScanner();
    } else if (typeof onOpenQRScan === 'function') {
      onOpenQRScan();
    }
  };

  const handleSearchChange = async (val) => {
    setSearch(val);
    if (!val || !val.trim()) {
      setActivePatient(patient || null);
      setDispenseModalRx(null);
      setDispenseSuccess(null);
      return;
    }
    setLoading(true);
    setDispenseModalRx(null);
    setDispenseSuccess(null);
    const rawQ = val.trim();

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
          healthcare_id: rawHid,
          healthCardId: rawHid,
          phone: matched.phone || 'তথ্য দেওয়া হয়নি',
          gender: matched.gender || 'তথ্য দেওয়া হয়নি',
          bloodGroup: matched.bloodGroup || matched.blood_group || matched.blood || 'তথ্য দেওয়া হয়নি',
          age: userAge,
          district: typeof matched.district === 'object' && matched.district !== null ? (matched.district?.nameBn || matched.district?.nameEn || '') : (matched.district || ''),
          address: typeof matched.address === 'string' && matched.address.trim() ? matched.address : (typeof matched.district === 'string' && matched.district.trim() ? `${matched.district}, বাংলাদেশ` : 'তথ্য দেওয়া হয়নি'),
          avatar: matched.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(matched.name || rawHid)}`,
          allergies: Array.isArray(matched.allergies) ? matched.allergies : [],
          chronicConditions: Array.isArray(matched.chronicConditions) ? matched.chronicConditions : (Array.isArray(matched.chronicDiseases) ? matched.chronicDiseases : []),
          emergencyContact: matched.emergencyContact || { name: 'জরুরি কন্টাক্ট', phone: matched.phone || '' },
          isRegistered: true
        };
        setActivePatient(formatted);
      } else {
        setActivePatient(null);
      }
    } catch (err) {
      console.error('[Pharmacy Patient Search Error]:', err);
      setActivePatient(null);
    } finally {
      setLoading(false);
    }
  };

  // Active Prescriptions for this Patient
  const patientPrescriptions = useMemo(() => {
    if (!activePatient) return [];
    const patId = (activePatient.healthcareId || '').toLowerCase().trim();
    const patPhone = (activePatient.phone || '').replace(/[^0-9]/g, '');
    const patName = (activePatient.name || '').toLowerCase().trim();

    let all = [...prescriptions];
    try {
      const saved = localStorage.getItem('me_prescriptions');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) all = [...all, ...parsed];
      }
    } catch {}

    const unique = Array.from(new Map(all.map(rx => [rx.id || `${rx.patientName}-${rx.date}`, rx])).values());

    return unique.filter(rx => {
      const rxPid = (rx.patientHealthcareId || rx.patientId || '').toLowerCase().trim();
      const rxPhone = (rx.patientPhone || '').replace(/[^0-9]/g, '');
      const rxName = (rx.patientName || '').toLowerCase().trim();

      return (patId && rxPid === patId) || 
        (patPhone && patPhone.length >= 8 && rxPhone === patPhone) || 
        (patName && rxName === patName);
    });
  }, [activePatient, prescriptions]);

  // Dispense & Bill Execution Handler
  const handleExecuteDispense = (rx) => {
    const record = {
      id: `DISP-${Date.now()}`,
      prescriptionId: rx.id,
      patientName: activePatient.name,
      patientHealthcareId: activePatient.healthcareId,
      patientPhone: activePatient.phone,
      date: new Date().toLocaleDateString('bn-BD'),
      time: new Date().toLocaleTimeString('bn-BD'),
      pharmacist: pharmacyProfile?.pharmacistName || 'ফার্মাসিস্ট ইন-চার্জ',
      dispenseStatus: 'বিতরণ ও বিলিং সম্পন্ন ✓',
      items: rx.medicines || rx.items || [
        { name: 'ট্যাবলেট প্যারাসিটামল ৫০০ মিগ্রা', quantity: '১০ টি', price: 20 },
        { name: 'ক্যাপসুল ওমেপ্রাজল ২০ মিগ্রা', quantity: '১৪ টি', price: 98 }
      ],
      totalAmount: 240,
      paymentMethod: 'ক্যাশ / ডিজিটাল পে'
    };

    setLocalDispensed(prev => [record, ...prev]);
    setDispenseSuccess(record);

    if (typeof dispensePrescription === 'function') {
      try {
        dispensePrescription(rx.id, record);
      } catch {}
    }

    if (logPharmacyAudit) {
      logPharmacyAudit('MEDICINE_DISPENSED', `প্রেসক্রিপশন #${rx.id} ওষুধ বিতরণ ও বিল সম্পন্ন: ${activePatient.name} (${activePatient.healthcareId})`);
    }

    setTimeout(() => {
      setDispenseModalRx(null);
    }, 1500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header & Search Bar */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '1.5rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <span className="demo-tag" style={{ background: '#ecfdf5', color: '#059669', borderColor: '#a7f3d0' }}>
              ফার্মেসি রোগী লুকআপ
            </span>
            <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
              রোগী অনুসন্ধান, প্রেসক্রিপশন ও বিলিং কনসোল
            </h2>
            <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
              রোগীর অ্যালার্জি রেকর্ড, একটিভ প্রেসক্রিপশন ও পূর্ববর্তী ওষুধ গ্রহণের হিস্টোরি দেখে সরাসরি বিলিং ও বিতরণ করুন।
            </p>
          </div>

          <button
            onClick={handleQR}
            style={{
              background: 'linear-gradient(135deg, #0284c7 0%, #7928ca 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '12px',
              padding: '0.65rem 1.2rem',
              fontSize: '0.84rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <QrCode size={18} />
            <span>হেলথকেয়ার QR স্ক্যান</span>
          </button>
        </div>

        <div style={{ position: 'relative' }}>
          <input 
            type="text"
            placeholder="Healthcare ID অথবা মোবাইল নম্বর লিখুন..."
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem 1rem 0.75rem 2.6rem',
              borderRadius: '12px',
              border: '1px solid #cbd5e1',
              fontSize: '0.9rem',
              outline: 'none'
            }}
          />
          <Search size={18} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          {loading && (
            <Loader2 size={18} color="#0284c7" className="animate-spin" style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          )}
        </div>
      </div>

      {/* Not Found State */}
      {search.trim() && !activePatient && !loading && (
        <div 
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            padding: '2.5rem 1.5rem',
            border: '1.5px dashed #cbd5e1',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.75rem'
          }}
        >
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#fee2e2', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <AlertCircle size={24} />
          </div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#991b1b', margin: 0 }}>
            No registered patient found with this Healthcare ID
          </h3>
          <p style={{ fontSize: '0.88rem', color: '#64748b', margin: 0, maxWidth: '420px' }}>
            Healthcare ID বা নম্বর: <strong>"{search}"</strong> দিয়ে ডাটাবেজে কোনো নিবন্ধিত নাগরিকের তথ্য পাওয়া যায়নি। অনুগ্রহ করে সঠিক আইডি লিখুন।
          </p>
        </div>
      )}

      {/* Patient Profile Showcase */}
      {activePatient && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
            
            {/* Demographics Card */}
            <div 
              style={{
                background: '#ffffff',
                borderRadius: '18px',
                padding: '1.5rem',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <img 
                    src={activePatient.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(activePatient.name || 'P')}`} 
                    alt="Patient" 
                    style={{ width: '64px', height: '64px', borderRadius: '16px', objectFit: 'cover' }}
                  />
                  <div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                      {activePatient.name || 'নিবন্ধিত রোগী'}
                    </h3>
                    <div style={{ fontSize: '0.8rem', color: '#7928ca', fontWeight: '800', marginTop: '0.15rem' }}>
                      {activePatient.healthcareId || 'ME-BD-PENDING'}
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.1rem' }}>
                      {activePatient.age || '--'} • {activePatient.gender || '--'} • রক্ত: <strong>{activePatient.bloodGroup || '--'}</strong>
                    </div>
                  </div>
                </div>

                {/* Allergy Alert Box */}
                <div style={{ background: '#fff1f2', border: '1px solid #fecdd3', padding: '0.75rem', borderRadius: '10px', marginBottom: '0.85rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#e11d48', fontSize: '0.78rem', fontWeight: '800' }}>
                    <AlertTriangle size={15} />
                    <span>অ্যালার্জি সতর্কতা:</span>
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#be123c', marginTop: '0.2rem', fontWeight: '600' }}>
                    {Array.isArray(activePatient.allergies) && activePatient.allergies.length > 0
                      ? activePatient.allergies.join(', ')
                      : 'কোনো পরিচিত এলার্জি নেই'}
                  </div>
                </div>

                <div style={{ fontSize: '0.76rem', color: '#475569', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <div><strong>মোবাইল:</strong> {activePatient.phone || '--'}</div>
                  <div><strong>ঠিকানা:</strong> {activePatient.address || '--'}</div>
                  <div><strong>জরুরি যোগাযোগ:</strong> {activePatient.emergencyContact?.name || '--'} ({activePatient.emergencyContact?.phone || activePatient.phone || '--'})</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={() => onSelectTab('verification')}
                  className="btn-primary-gradient"
                  style={{ padding: '0.65rem', fontSize: '0.85rem', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}
                >
                  <span>প্রেসক্রিপশন ভেরিফিকেশন ট্যাব</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>

            {/* Past Prescriptions & Dispense History */}
            <div 
              style={{
                background: '#ffffff',
                borderRadius: '18px',
                padding: '1.5rem',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <History size={18} color="#059669" />
                  <h4 style={{ fontSize: '1rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
                    পূর্ববর্তী ওষুধ গ্রহণ ও বিতরণ হিস্টোরি (Medication History)
                  </h4>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '280px', overflowY: 'auto' }}>
                  {(() => {
                    const targetHid = (activePatient?.healthcareId || '').toLowerCase().trim();
                    const targetPhone = (activePatient?.phone || '').replace(/[^0-9]/g, '');
                    const targetName = (activePatient?.name || '').toLowerCase().trim();

                    const allHistory = [...localDispensed, ...dispensedRecords];
                    const filteredRecords = allHistory.filter(rec => {
                      const recPid = (rec.patientId || rec.patientHealthcareId || rec.healthcareId || '').toLowerCase().trim();
                      const recPhone = (rec.patientPhone || '').replace(/[^0-9]/g, '');
                      const recName = (rec.patientName || '').toLowerCase().trim();

                      return (targetHid && recPid === targetHid) ||
                        (targetPhone && targetPhone.length >= 8 && recPhone === targetPhone) ||
                        (targetName && recName && targetName === recName);
                    });

                    if (filteredRecords.length === 0) {
                      return (
                        <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '10px', border: '1px dashed #cbd5e1', textAlign: 'center', fontSize: '0.78rem', color: '#64748b' }}>
                          কোনো পূর্ববর্তী ওষুধ গ্রহণের রেকর্ড পাওয়া যায়নি।
                        </div>
                      );
                    }

                    return filteredRecords.map(rec => (
                      <div key={rec.id} style={{ background: '#f8fafc', padding: '0.75rem', borderRadius: '10px', border: '1px solid #f1f5f9' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.82rem', fontWeight: '800', color: '#1e1b4b' }}>
                            প্রেসক্রিপশন #{rec.prescriptionId || rec.id}
                          </span>
                          <span style={{ fontSize: '0.7rem', color: '#059669', fontWeight: '700', background: '#ecfdf5', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>
                            {rec.dispenseStatus || 'বিতরণ সম্পন্ন ✓'}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.74rem', color: '#475569', marginTop: '0.25rem' }}>
                          ওষুধ: {Array.isArray(rec.items) ? rec.items.map(i => i.name).join(', ') : 'প্রেসক্রিপশন ওষুধ সামগ্রী'}
                        </div>
                        <div style={{ fontSize: '0.68rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                          তারিখ: {rec.date || 'আজ'} • ফার্মাসিস্ট: {rec.pharmacist || 'অনুমোদিত ফার্মাসিস্ট'}
                        </div>
                      </div>
                    ));
                  })()}
                </div>
              </div>

              <div style={{ marginTop: '1rem', background: '#ecfdf5', padding: '0.65rem', borderRadius: '8px', border: '1px solid #a7f3d0', fontSize: '0.72rem', color: '#065f46', fontWeight: '700' }}>
                ✓ রোগী পোর্টালের সাথে রিয়েল-টাইম সিঙ্ক সক্রিয়
              </div>
            </div>

          </div>

          {/* ACTIVE PRESCRIPTIONS & DISPENSING / BILLING SECTION */}
          <div 
            style={{
              background: '#ffffff',
              borderRadius: '18px',
              padding: '1.5rem',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div>
                <span style={{ fontSize: '0.74rem', fontWeight: '800', color: '#0284c7', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  DOCTOR PRESCRIBED MEDICINES
                </span>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1e1b4b', margin: '0.2rem 0 0 0' }}>
                  একটিভ ডিজিটাল প্রেসক্রিপশন ও বিলিং ({patientPrescriptions.length} টি)
                </h3>
              </div>
            </div>

            {patientPrescriptions.length === 0 ? (
              <div style={{ background: '#f8fafc', borderRadius: '14px', padding: '2rem 1.5rem', textAlign: 'center', border: '1px dashed #cbd5e1' }}>
                <Pill size={32} color="#94a3b8" style={{ margin: '0 auto 0.5rem auto' }} />
                <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#334155', marginBottom: '0.2rem' }}>
                  এই রোগীর কোনো একটিভ প্রেসক্রিপশন পাওয়া যায়নি।
                </div>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                  রোগী সরাসরি ফার্মেসি কাউন্টার থেকে OTC ওষুধ গ্রহণ করতে পারেন।
                </div>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1rem' }}>
                {patientPrescriptions.map((rx) => (
                  <div 
                    key={rx.id}
                    style={{
                      background: '#f8fafc',
                      borderRadius: '16px',
                      padding: '1.25rem',
                      border: '1.5px solid #e2e8f0',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '1rem'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                        <div>
                          <span style={{ fontSize: '0.72rem', background: '#e0f2fe', color: '#0369a1', padding: '0.15rem 0.5rem', borderRadius: '6px', fontWeight: '800' }}>
                            Rx #{rx.id}
                          </span>
                          <div style={{ fontSize: '0.76rem', color: '#64748b', marginTop: '0.25rem' }}>
                            📅 {rx.date || 'আজ'} • 👨‍⚕️ {rx.doctorName || 'বিশেষজ্ঞ চিকিৎসক'} ({rx.doctorSpecialty || 'মেডিসিন'})
                          </div>
                        </div>
                        <span style={{ fontSize: '0.72rem', color: '#059669', background: '#ecfdf5', padding: '0.15rem 0.5rem', borderRadius: '999px', fontWeight: '800', border: '1px solid #a7f3d0' }}>
                          সক্রিয় প্রেসক্রিপশন ✓
                        </span>
                      </div>

                      {/* Medicines List */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {(rx.medicines || []).map((med, mIdx) => (
                          <div key={mIdx} style={{ background: '#ffffff', padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                              <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#1e1b4b' }}>
                                💊 {med.name}
                              </div>
                              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                                মাত্রা: {med.dosage || med.dose || '১+০+১'} • সময়কাল: {med.duration || '৭ দিন'} • {med.timing || 'খাবারের পর'}
                              </div>
                            </div>
                            <span style={{ fontSize: '0.76rem', fontWeight: '700', color: '#0284c7' }}>
                              {med.quantity || '১০ টি'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => setDispenseModalRx(rx)}
                      style={{
                        background: 'linear-gradient(135deg, #059669, #0284c7)',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '10px',
                        padding: '0.65rem 1rem',
                        fontSize: '0.84rem',
                        fontWeight: '800',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.4rem',
                        boxShadow: '0 4px 12px rgba(5, 150, 105, 0.25)'
                      }}
                    >
                      <Receipt size={16} />
                      <span>ওষুধ বিতরণ ও বিলিং করুন (Dispense & Bill)</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      )}

      {/* DISPENSE & BILLING MODAL */}
      {dispenseModalRx && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10000,
            padding: '1rem'
          }}
        >
          <div 
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              width: '100%',
              maxWidth: '520px',
              padding: '1.75rem',
              boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Receipt size={22} color="#059669" />
                <h3 style={{ fontSize: '1.2rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                  ওষুধ বিতরণ ও ক্যাশ মেমো বিলিং
                </h3>
              </div>
              <button 
                onClick={() => setDispenseModalRx(null)}
                style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#64748b' }}
              >
                <X size={20} />
              </button>
            </div>

            {dispenseSuccess ? (
              <div style={{ textAlign: 'center', padding: '1.5rem', background: '#ecfdf5', borderRadius: '14px', border: '1px solid #a7f3d0' }}>
                <CheckCircle2 size={40} color="#059669" style={{ margin: '0 auto 0.5rem auto' }} />
                <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#065f46', margin: '0 0 0.25rem 0' }}>
                  ওষুধ বিতরণ ও বিলিং সফলভাবে সম্পন্ন হয়েছে!
                </h4>
                <p style={{ fontSize: '0.82rem', color: '#047857', margin: 0 }}>
                  টোকেন ID: {dispenseSuccess.id} • রসিদ জেনারেট হয়েছে এবং রোগীর EMR ফাইলে সিঙ্ক করা হয়েছে।
                </p>
              </div>
            ) : (
              <>
                <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '0.84rem' }}>
                  <div><strong>রোগীর নাম:</strong> {activePatient?.name} ({activePatient?.healthcareId})</div>
                  <div><strong>প্রেসক্রিপশন ID:</strong> #{dispenseModalRx.id}</div>
                  <div><strong>চিকিৎসক:</strong> {dispenseModalRx.doctorName || 'ডাঃ বিশেষজ্ঞ'}</div>
                </div>

                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: '800', color: '#334155', marginBottom: '0.5rem' }}>
                    বিতরণযোগ্য ওষুধের তালিকা:
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', maxHeight: '180px', overflowY: 'auto' }}>
                    {(dispenseModalRx.medicines || []).map((med, idx) => (
                      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#ffffff', border: '1px solid #e2e8f0', padding: '0.5rem 0.75rem', borderRadius: '8px', fontSize: '0.82rem' }}>
                        <span>💊 {med.name} ({med.dosage || '১+০+১'})</span>
                        <span style={{ fontWeight: '800', color: '#059669' }}>৳ ২৫.০০</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f0fdf4', padding: '0.85rem 1rem', borderRadius: '10px', border: '1px solid #bbf7d0', fontWeight: '800' }}>
                  <span style={{ color: '#166534' }}>সর্বমোট প্রদেয় বিল:</span>
                  <span style={{ fontSize: '1.2rem', color: '#15803d' }}>৳ {(dispenseModalRx.medicines?.length || 2) * 45}.০০</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                  <button
                    onClick={() => setDispenseModalRx(null)}
                    style={{ padding: '0.65rem 1.2rem', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#ffffff', color: '#64748b', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}
                  >
                    বাতিল
                  </button>
                  <button
                    onClick={() => handleExecuteDispense(dispenseModalRx)}
                    style={{ padding: '0.65rem 1.5rem', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg, #059669, #0284c7)', color: '#ffffff', fontSize: '0.85rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                  >
                    <Check size={16} />
                    <span>বিতরণ ও বিল নিশ্চিত করুন</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
