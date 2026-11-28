import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  HeartPulse, 
  Stethoscope, 
  ShieldCheck, 
  FlaskConical, 
  Eye, 
  ArrowRight, 
  FileText, 
  Pill, 
  Scissors, 
  Syringe, 
  Calendar, 
  User, 
  Clock, 
  Building2 
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function MedicalRecordsManager({ onOpenReportView, initialCategory = 'testAdvices' }) {
  const { 
    patient, 
    setPatient, 
    currentUser, 
    updateUserProfile,
    addTimelineEvent, 
    testRequests = [], 
    patientTestAdvices = [], 
    language, 
    t 
  } = useEcosystem();

  const isEn = language === 'en';
  const activePatient = patient || currentUser || {};

  const currentPid = (currentUser?.role === 'patient' ? currentUser?.healthcareId : patient?.healthcareId) || patient?.healthcareId;
  const currentPname = (currentUser?.role === 'patient' ? currentUser?.name : patient?.name) || patient?.name;

  // Published official diagnostic reports
  const publishedReports = (testRequests || []).filter(t => 
    (!t.healthcareId || t.healthcareId === currentPid || t.patientId === currentPid || (t.patientName && currentPname && t.patientName.includes(currentPname))) &&
    (t.status === 'REPORT_PUBLISHED' || t.status === 'COMPLETED')
  );

  // Doctor's Prescribed Test Advices for this patient
  const myTestAdvices = (patientTestAdvices || []).filter(a => {
    if (!a) return false;
    if (!a.patientHealthcareId && !a.patientName) return true;
    if (currentPid && a.patientHealthcareId && (a.patientHealthcareId === currentPid || a.patientHealthcareId.toLowerCase() === currentPid.toLowerCase())) return true;
    if (currentPname && a.patientName && a.patientName.toLowerCase().includes(currentPname.toLowerCase())) return true;
    return !a.patientHealthcareId || a.patientHealthcareId === 'ME-BD-XXXXXX' || a.patientHealthcareId === 'ME-BD-99482110';
  });

  const [activeCategory, setActiveCategory] = useState(initialCategory || 'testAdvices');
  const [newItemText, setNewItemText] = useState('');

  const parseList = (...fields) => {
    let combined = [];
    fields.forEach(val => {
      if (Array.isArray(val)) {
        combined = [...combined, ...val];
      } else if (typeof val === 'string' && val && val !== 'নেই' && val !== 'কোনোটি নয়' && val !== 'none' && val !== '--' && val.trim()) {
        combined = [...combined, ...val.split(',').map(s => s.trim())];
      }
    });
    return Array.from(new Set(combined.filter(Boolean)));
  };

  const allergiesList = parseList(activePatient.allergies);
  const chronicList = parseList(activePatient.chronicConditions, activePatient.chronicDiseases);
  const surgeriesList = parseList(activePatient.surgeries, activePatient.pastSurgeries, activePatient.previousSurgeries);
  const immunizationList = parseList(activePatient.immunization, activePatient.vaccines);

  const categories = [
    { 
      id: 'testAdvices', 
      label: isEn ? "Doctor's Test Advices" : 'ডাক্তারের টেস্ট পরামর্শসমূহ', 
      items: myTestAdvices, 
      icon: Stethoscope, 
      color: '#059669', 
      isAdviceTab: true 
    },
    { 
      id: 'allergies', 
      label: isEn ? 'Allergies' : 'অ্যালার্জি (Allergies)', 
      items: allergiesList, 
      icon: ShieldAlert, 
      color: '#ef4444' 
    },
    { 
      id: 'chronic', 
      label: isEn ? 'Chronic Conditions' : 'দীর্ঘমেয়াদী রোগ (Chronic)', 
      items: chronicList, 
      icon: HeartPulse, 
      color: '#7928ca' 
    },
    { 
      id: 'surgeries', 
      label: isEn ? 'Previous Surgeries' : 'সার্জারি হিস্ট্রি (Surgeries)', 
      items: surgeriesList, 
      icon: Scissors, 
      color: '#d97706' 
    },
    { 
      id: 'immunization', 
      label: isEn ? 'Immunization' : 'টিকাদান রেকর্ড (Vaccines)', 
      items: immunizationList, 
      icon: Syringe, 
      color: '#0284c7' 
    },
    { 
      id: 'diagnostic', 
      label: isEn ? 'Diagnostic Reports' : 'ডায়াগনস্টিক রিপোর্টস', 
      items: publishedReports, 
      icon: FlaskConical, 
      color: '#0891b2', 
      isReportTab: true 
    }
  ];

  const currentCategoryObj = categories.find(c => c.id === activeCategory) || categories[0];

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItemText.trim() || currentCategoryObj.isReportTab || currentCategoryObj.isAdviceTab) return;

    const val = newItemText.trim();
    let updates = {};

    if (activeCategory === 'allergies') {
      const updatedList = [...allergiesList.filter(i => i !== val), val];
      updates = { allergies: updatedList };
      setPatient(prev => ({ ...prev, allergies: updatedList }));
    } else if (activeCategory === 'chronic') {
      const updatedList = [...chronicList.filter(i => i !== val), val];
      updates = { chronicConditions: updatedList, chronicDiseases: updatedList };
      setPatient(prev => ({ ...prev, chronicConditions: updatedList, chronicDiseases: updatedList }));
    } else if (activeCategory === 'surgeries') {
      const updatedList = [...surgeriesList.filter(i => i !== val), val];
      updates = { surgeries: updatedList, pastSurgeries: updatedList.join(', '), previousSurgeries: updatedList };
      setPatient(prev => ({ ...prev, surgeries: updatedList, pastSurgeries: updatedList.join(', '), previousSurgeries: updatedList }));
    } else if (activeCategory === 'immunization') {
      const updatedList = [...immunizationList.filter(i => i !== val), val];
      updates = { immunization: updatedList, vaccines: updatedList };
      setPatient(prev => ({ ...prev, immunization: updatedList, vaccines: updatedList }));
    }

    if (updateUserProfile) {
      updateUserProfile('patient', updates);
    }

    addTimelineEvent(
      isEn ? 'Medical Record Updated' : 'মেডিকেল রেকর্ড যুক্ত',
      isEn ? 'Patient Entry' : 'Patient Entry',
      `${currentCategoryObj.label}: "${val}"`
    );
    setNewItemText('');
  };

  const handleDeleteItem = (itemToDelete) => {
    let updates = {};

    if (activeCategory === 'allergies') {
      const updatedList = allergiesList.filter(i => i !== itemToDelete);
      updates = { allergies: updatedList };
      setPatient(prev => ({ ...prev, allergies: updatedList }));
    } else if (activeCategory === 'chronic') {
      const updatedList = chronicList.filter(i => i !== itemToDelete);
      updates = { chronicConditions: updatedList, chronicDiseases: updatedList };
      setPatient(prev => ({ ...prev, chronicConditions: updatedList, chronicDiseases: updatedList }));
    } else if (activeCategory === 'surgeries') {
      const updatedList = surgeriesList.filter(i => i !== itemToDelete);
      updates = { surgeries: updatedList, pastSurgeries: updatedList.join(', '), previousSurgeries: updatedList };
      setPatient(prev => ({ ...prev, surgeries: updatedList, pastSurgeries: updatedList.join(', '), previousSurgeries: updatedList }));
    } else if (activeCategory === 'immunization') {
      const updatedList = immunizationList.filter(i => i !== itemToDelete);
      updates = { immunization: updatedList, vaccines: updatedList };
      setPatient(prev => ({ ...prev, immunization: updatedList, vaccines: updatedList }));
    }

    if (updateUserProfile) {
      updateUserProfile('patient', updates);
    }
  };

  return (
    <div 
      className="glass-card"
      style={{
        background: '#ffffff',
        borderRadius: '24px',
        padding: '1.75rem 2rem',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 15px rgba(0,0,0,0.02)',
        margin: '1.5rem 0'
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <div style={{ fontSize: '0.78rem', fontWeight: '800', color: '#059669', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {isEn ? 'CENTRAL HEALTH PROFILE & CLINICAL RECORDS' : 'ক্লিনিক্যাল হিস্ট্রি ও সেন্ট্রাল হেলথ রেকর্ড'}
          </div>
          <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: '#1e1b4b', margin: '0.2rem 0 0 0' }}>
            {isEn ? 'Medical Records & Prescribed Advices' : 'মেডিকেল রেকর্ড ও চিকিৎসকের টেস্ট পরামর্শ'}
          </h3>
        </div>
      </div>

      {/* 1. TOP MEDICAL SUMMARY BANNER (Allergies, Chronic, Meds, Surgeries) */}
      <div 
        style={{
          background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
          borderRadius: '16px',
          padding: '1rem 1.25rem',
          border: '1px solid #e2e8f0',
          marginBottom: '1.4rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '0.85rem'
        }}
      >
        {/* Allergies */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#fee2e2', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <ShieldAlert size={16} />
          </div>
          <div>
            <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: '700' }}>
              {isEn ? 'Allergies' : 'অ্যালার্জি'}
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: '800', color: allergiesList.length > 0 ? '#dc2626' : '#059669' }}>
              {allergiesList.length > 0 ? allergiesList.join(', ') : (isEn ? 'None recorded' : 'নেই')}
            </div>
          </div>
        </div>

        {/* Chronic Conditions */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#f3e8ff', color: '#7928ca', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <HeartPulse size={16} />
          </div>
          <div>
            <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: '700' }}>
              {isEn ? 'Chronic Conditions' : 'দীর্ঘমেয়াদী রোগ'}
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: '800', color: chronicList.length > 0 ? '#7928ca' : '#475569' }}>
              {chronicList.length > 0 ? chronicList.join(', ') : (isEn ? 'None' : 'কোনোটি নয়')}
            </div>
          </div>
        </div>

        {/* Active Medications */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Pill size={16} />
          </div>
          <div>
            <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: '700' }}>
              {isEn ? 'Active Medications' : 'চলমান ওষুধ'}
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#0284c7' }}>
              {activePatient.currentMedications || (isEn ? 'None' : 'নেই')}
            </div>
          </div>
        </div>

        {/* Previous Surgeries */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#fef3c7', color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Scissors size={16} />
          </div>
          <div>
            <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: '700' }}>
              {isEn ? 'Previous Surgeries' : 'সার্জারি হিস্ট্রি'}
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: '800', color: surgeriesList.length > 0 ? '#d97706' : '#64748b' }}>
              {surgeriesList.length > 0 ? surgeriesList.join(', ') : (isEn ? 'None' : 'নেই')}
            </div>
          </div>
        </div>
      </div>

      {/* 2. CATEGORY TABS */}
      <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem', marginBottom: '1.25rem' }}>
        {categories.map(cat => {
          const IconC = cat.icon;
          const isSel = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                padding: '0.55rem 0.95rem',
                borderRadius: '12px',
                border: isSel ? `1.5px solid ${cat.color}` : '1px solid #e2e8f0',
                background: isSel ? '#f8fafc' : '#ffffff',
                color: isSel ? cat.color : '#475569',
                fontSize: '0.85rem',
                fontWeight: isSel ? '800' : '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s'
              }}
            >
              <IconC size={16} color={isSel ? cat.color : '#94a3b8'} />
              <span>{cat.label}</span>
              <span style={{ fontSize: '0.7rem', background: isSel ? `${cat.color}20` : '#f1f5f9', color: isSel ? cat.color : '#334155', padding: '0.1rem 0.45rem', borderRadius: '999px', fontWeight: '800' }}>
                {cat.items.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3. ADD NEW RECORD FORM (Only for editable lists: Allergies, Chronic, Surgeries, Immunization) */}
      {!currentCategoryObj.isReportTab && !currentCategoryObj.isAdviceTab && (
        <form onSubmit={handleAddItem} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <input 
            type="text"
            placeholder={isEn ? `Add new ${currentCategoryObj.label}...` : `নতুন ${currentCategoryObj.label} যোগ করুন...`}
            value={newItemText}
            onChange={(e) => setNewItemText(e.target.value)}
            style={{
              flex: 1,
              padding: '0.65rem 1rem',
              border: '1px solid #cbd5e1',
              borderRadius: '12px',
              fontSize: '0.9rem',
              outline: 'none'
            }}
          />
          <button
            type="submit"
            className="btn-primary-gradient"
            style={{ padding: '0.65rem 1.25rem', fontSize: '0.85rem', borderRadius: '12px' }}
          >
            <Plus size={16} />
            <span>{isEn ? 'Add' : 'যোগ করুন'}</span>
          </button>
        </form>
      )}

      {/* 4. CONTENT RENDERING */}

      {/* A. DOCTOR'S PRESCRIBED TEST ADVICE TAB */}
      {currentCategoryObj.isAdviceTab ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '12px', padding: '0.65rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div style={{ fontSize: '0.82rem', color: '#065f46', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={16} color="#059669" />
              <span>{isEn ? 'Doctor Prescribed Orders (Open for any Diagnostic Center)' : 'চিকিৎসকের প্রেসক্রিপশন টেস্ট পরামর্শ (যেকোনো ল্যাবে গ্রহণযোগ্য)'}</span>
            </div>
            <span style={{ fontSize: '0.72rem', background: '#ffffff', color: '#059669', padding: '0.15rem 0.55rem', borderRadius: '999px', fontWeight: '800', border: '1px solid #a7f3d0' }}>
              {myTestAdvices.length} {isEn ? 'Test Orders' : 'টি টেস্ট অর্ডার'}
            </span>
          </div>

          {myTestAdvices.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', background: '#f8fafc', borderRadius: '16px', border: '1px dashed #cbd5e1', color: '#64748b' }}>
              <Stethoscope size={36} color="#94a3b8" style={{ margin: '0 auto 0.5rem auto' }} />
              <div style={{ fontWeight: '800', color: '#1e1b4b' }}>
                {isEn ? 'No doctor test advice records yet.' : 'বর্তমানে কোনো ডাক্তারের টেস্ট পরামর্শ নেই।'}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.2rem' }}>
                {isEn ? 'When a doctor prescribes medical tests during consultation, they will appear here automatically.' : 'ডাক্তার অ্যাপয়েন্টমেন্ট বা চেম্বারে টেস্ট লিখলে তা এখানে স্বয়ংক্রিয়ভাবে প্রদর্শিত হবে।'}
              </div>
            </div>
          ) : (
            myTestAdvices.map((adv) => (
              <div
                key={adv.id}
                style={{
                  background: '#ffffff',
                  border: '1.5px solid #bbf7d0',
                  borderRadius: '16px',
                  padding: '1.15rem 1.35rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.85rem',
                  boxShadow: '0 2px 10px rgba(5, 150, 105, 0.05)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#059669', flexShrink: 0 }}>
                    <FlaskConical size={22} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '1.05rem', fontWeight: '900', color: '#1e1b4b' }}>
                        {adv.testName}
                      </span>
                      <span style={{ fontSize: '0.68rem', background: '#ecfdf5', color: '#059669', padding: '0.12rem 0.5rem', borderRadius: '999px', fontWeight: '800', border: '1px solid #a7f3d0' }}>
                        AVAILABLE FOR TEST ✓
                      </span>
                      {adv.priority === 'STAT' && (
                        <span style={{ fontSize: '0.68rem', background: '#fee2e2', color: '#dc2626', padding: '0.12rem 0.45rem', borderRadius: '999px', fontWeight: '800' }}>
                          STAT / জরুরি
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#475569', marginTop: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                      <span><strong>👨‍⚕️ চিকিৎসক:</strong> {adv.advisingDoctorName || 'ডাঃ বিশেষজ্ঞ চিকিৎসক'}</span>
                      <span>•</span>
                      <span><strong>📅 তারিখ:</strong> {adv.adviceDate || adv.adviceDateEn}</span>
                    </div>
                    {adv.instructions && (
                      <div style={{ fontSize: '0.75rem', color: '#059669', fontWeight: '600', marginTop: '0.25rem', background: '#f0fdf4', padding: '0.2rem 0.6rem', borderRadius: '6px', display: 'inline-block' }}>
                        💡 নির্দেশিকা: {adv.instructions}
                      </div>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.35rem' }}>
                  <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: '700' }}>
                    {isEn ? 'Present QR/ID at Diagnostic Center' : 'ল্যাবে গিয়ে Healthcare ID দেখান'}
                  </span>
                  <div style={{ background: '#f0fdf4', color: '#15803d', border: '1px solid #bbf7d0', padding: '0.3rem 0.65rem', borderRadius: '8px', fontSize: '0.74rem', fontWeight: '800' }}>
                    যেকোনো ল্যাবে গ্রহণযোগ্য
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      ) : currentCategoryObj.isReportTab ? (
        /* B. DIAGNOSTIC REPORTS TAB */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {publishedReports.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', background: '#f8fafc', borderRadius: '16px', border: '1px dashed #cbd5e1', color: '#64748b' }}>
              <FlaskConical size={36} color="#94a3b8" style={{ margin: '0 auto 0.5rem auto' }} />
              <div style={{ fontWeight: '800', color: '#1e1b4b' }}>
                {isEn ? 'No verified diagnostic reports in your medical record yet.' : 'আপনার মেডিকেল রেকর্ডে এখনও কোনো ভেরিফায়েড ডায়াগনস্টিক রিপোর্ট নেই।'}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.2rem' }}>
                {isEn ? 'Diagnostic Centers will publish certified test results here automatically.' : 'ডায়াগনস্টিক সেন্টার রিপোর্ট প্রকাশ করলে তা স্বয়ংক্রিয়ভাবে এখানে সিঙ্ক হবে।'}
              </div>
            </div>
          ) : (
            publishedReports.map((rep) => {
              const paramCount = (rep.results || rep.parameters || []).length;
              return (
                <div
                  key={rep.id}
                  style={{
                    background: '#ffffff',
                    border: '1.5px solid #a7f3d0',
                    borderRadius: '16px',
                    padding: '1.1rem 1.25rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                    boxShadow: '0 2px 8px rgba(16, 185, 129, 0.05)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#ecfdf5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#059669' }}>
                      <FlaskConical size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '1rem', fontWeight: '800', color: '#1e1b4b' }}>
                        {rep.name || rep.testName}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '0.15rem' }}>
                        🏥 {rep.center} • 📅 {rep.publishedAt || rep.date}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: '700', marginTop: '0.2rem' }}>
                        ✓ {isEn ? `LIS Certified (${paramCount} parameters)` : `প্যাথলজিস্ট ভেরিফাইড (${paramCount} টি প্যারামিটার)`}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <span style={{ background: '#d1fae5', color: '#065f46', padding: '0.2rem 0.55rem', borderRadius: '6px', fontSize: '0.72rem', fontWeight: '800' }}>
                      REPORT_PUBLISHED ✓
                    </span>
                    <button
                      onClick={() => onOpenReportView && onOpenReportView(rep)}
                      style={{
                        background: 'linear-gradient(135deg, #059669, #10b981)',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '10px',
                        padding: '0.45rem 0.9rem',
                        fontSize: '0.8rem',
                        fontWeight: '800',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        boxShadow: '0 2px 8px rgba(5, 150, 105, 0.25)'
                      }}
                    >
                      <Eye size={14} />
                      <span>{isEn ? 'View Report' : 'রিপোর্ট দেখুন'}</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      ) : (
        /* C. REGULAR CATEGORY ITEMS (Allergies, Chronic, Surgeries, Immunization) */
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
          {currentCategoryObj.items.length === 0 ? (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '2rem', color: '#94a3b8', fontSize: '0.88rem' }}>
              {isEn ? 'No records entered in this category yet.' : 'এই ক্যাটাগরিতে এখনও কোনো তথ্য যোগ করা হয়নি।'}
            </div>
          ) : (
            currentCategoryObj.items.map((item, idx) => (
              <div
                key={idx}
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '14px',
                  padding: '0.75rem 1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle2 size={16} color={currentCategoryObj.color} />
                  <span style={{ fontSize: '0.88rem', fontWeight: '700', color: '#1e1b4b' }}>
                    {item}
                  </span>
                </div>

                <button
                  onClick={() => handleDeleteItem(item)}
                  style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '2px' }}
                  title={isEn ? 'Delete item' : 'মুছে ফেলুন'}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
