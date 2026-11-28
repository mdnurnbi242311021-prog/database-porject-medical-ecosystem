import React, { useState } from 'react';
import { 
  FileCheck, 
  Printer, 
  Download, 
  CheckCircle2, 
  User, 
  Building2, 
  Calendar, 
  ShieldCheck, 
  Save, 
  FileText,
  AlertTriangle 
} from 'lucide-react';

export default function DischargeWorkspace({ 
  admissions = [], 
  onDischargePatient,
  hospitalProfile
}) {
  const [selectedAdmId, setSelectedAdmId] = useState(admissions[0]?.id || 'ADM-8901');
  const [dischargeDiagnosis, setDischargeDiagnosis] = useState('Sinus Tachycardia (Resolved) with General Fatigue');
  const [treatmentSummary, setTreatmentSummary] = useState('Patient received 48h cardiac telemetry monitoring, oral Beta-blocker (Propranolol) therapy, and IV hydration. Symptoms resolved successfully.');
  const [dischargeMeds, setDischargeMeds] = useState('Tab. Indever 10mg (1+0+1 for 14 days), Cap. Seclo 20mg (1+0+1 ac for 14 days), Tab. Coral-D (0+0+1 pc for 1 month)');
  const [followUpDate, setFollowUpDate] = useState('৩০ মে, ২০২৫ (১৫ দিন পর)');
  const [specialInstructions, setSpecialInstructions] = useState('পর্যাপ্ত পানি পান করবেন। ভারী পরিশ্রম ও ক্যাফেইন পরিহার করুন। বুকে ব্যথা বা শ্বাসকষ্ট হলে অবিলম্বে হাসপাতালে যোগাযোগ করুন।');
  const [isDischarged, setIsDischarged] = useState(false);

  const selectedAdm = admissions.find(a => a.id === selectedAdmId) || admissions[0];

  const handleConfirmDischarge = (e) => {
    e.preventDefault();
    if (selectedAdm && onDischargePatient) {
      onDischargePatient({
        admissionId: selectedAdm.id,
        patientName: selectedAdm.patientName,
        bedNo: selectedAdm.bed,
        dischargeNotes: treatmentSummary,
        followUp: followUpDate
      });
      setIsDischarged(true);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '1.5rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div>
          <span className="demo-tag" style={{ background: '#ecfdf5', color: '#059669', borderColor: '#a7f3d0' }}>
            ক্লিনিক্যাল ছাড়পত্র ও সামারি
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            ডিজিটাল ডিসচার্জ সামারি ও ছাড়পত্র সার্টিফিকেট
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            চিকিৎসা সমাপ্তি, ডিসচার্জ প্রেসক্রিপশন, ফলো-আপ শিডিউল ও রোগী পোর্টালে ডিজিটাল সামারি প্রকাশ।
          </p>
        </div>

        <select
          value={selectedAdmId}
          onChange={(e) => setSelectedAdmId(e.target.value)}
          style={{ padding: '0.55rem 1rem', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: '800', fontSize: '0.82rem', color: '#1e1b4b' }}
        >
          {admissions.map(a => (
            <option key={a.id} value={a.id}>
              {a.patientName} (বেড: {a.bed} • {a.status})
            </option>
          ))}
        </select>
      </div>

      {/* Discharge Form & Printable Paper */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.25fr', gap: '1.5rem' }}>
        
        {/* Discharge Form */}
        <div 
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            padding: '1.5rem',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <FileCheck size={20} color="#059669" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              ছাড়পত্র তথ্য পূরণ করুন
            </h3>
          </div>

          <form onSubmit={handleConfirmDischarge} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>চূড়ান্ত ডায়াগনোসিস (Final Diagnosis)</label>
              <input type="text" value={dischargeDiagnosis} onChange={(e) => setDischargeDiagnosis(e.target.value)} required style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>চিকিৎসার সারসংক্ষেপ (Treatment Summary)</label>
              <textarea rows="3" value={treatmentSummary} onChange={(e) => setTreatmentSummary(e.target.value)} required style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>ডিসচার্জের সময় ব্যবস্থাপত্র (Discharge Medication)</label>
              <textarea rows="2" value={dischargeMeds} onChange={(e) => setDischargeMeds(e.target.value)} required style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>ফলো-আপ সাক্ষাতের তারিখ</label>
              <input type="text" value={followUpDate} onChange={(e) => setFollowUpDate(e.target.value)} required style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>রোগীর জন্য বিশেষ নির্দেশিকা</label>
              <textarea rows="2" value={specialInstructions} onChange={(e) => setSpecialInstructions(e.target.value)} required style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem', borderTop: '1px solid #f1f5f9', paddingTop: '0.85rem' }}>
              <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: '700' }}>
                {isDischarged ? '✓ ডিসচার্জ সফল ও বেড মুক্ত করা হয়েছে!' : 'ডিজিটাল ছাড়পত্র রোগী পোর্টালে সিঙ্ক হবে'}
              </div>

              <button
                type="submit"
                className="btn-primary-gradient"
                style={{ padding: '0.65rem 1.5rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <FileCheck size={16} />
                <span>ছাড়পত্র অনুমোদন ও প্রকাশ করুন</span>
              </button>
            </div>
          </form>
        </div>

        {/* Printable Official Discharge Certificate */}
        <div 
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            padding: '1.75rem',
            border: '2px solid #e2e8f0',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            fontFamily: 'inherit'
          }}
          className="printable-discharge-paper"
        >
          <div>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px solid #0284c7', paddingBottom: '0.85rem' }}>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                  {hospitalProfile?.name || 'মেডিকেল ইকোসিস্টেম জেনারেল হাসপাতাল'}
                </h3>
                <div style={{ fontSize: '0.7rem', color: '#64748b' }}>
                  {hospitalProfile?.address} • DGHS রেজি: {hospitalProfile?.licenseNo}
                </div>
              </div>

              <span style={{ background: '#ecfdf5', color: '#059669', padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.72rem', fontWeight: '900', border: '1px solid #a7f3d0' }}>
                DISCHARGE SUMMARY
              </span>
            </div>

            {/* Patient Info */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem', background: '#f8fafc', padding: '0.75rem', borderRadius: '10px', margin: '0.85rem 0', fontSize: '0.78rem' }}>
              <div><strong>রোগীর নাম:</strong> {selectedAdm?.patientName}</div>
              <div><strong>Healthcare ID:</strong> <span style={{ color: '#7928ca', fontWeight: '700' }}>{selectedAdm?.healthcareId}</span></div>
              <div><strong>ভর্তির তারিখ:</strong> {selectedAdm?.admissionDate}</div>
              <div><strong>ছাড়পত্রের তারিখ:</strong> আজ</div>
              <div><strong>ওয়ার্ড ও বেড:</strong> {selectedAdm?.ward} ({selectedAdm?.bed})</div>
              <div><strong>কনসালটেন্ট:</strong> {selectedAdm?.doctor}</div>
            </div>

            {/* Clinical Content */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.78rem' }}>
              <div><strong>চূড়ান্ত ডায়াগনোসিস:</strong> {dischargeDiagnosis}</div>
              <div><strong>চিকিৎসার সারসংক্ষেপ:</strong> {treatmentSummary}</div>
              <div style={{ background: '#f0f9ff', padding: '0.6rem', borderRadius: '8px', border: '1px solid #bae6fd' }}>
                <strong style={{ color: '#0284c7' }}>ডিসচার্জের ওষুধ নির্দেশিকা:</strong>
                <div style={{ marginTop: '0.2rem', color: '#1e1b4b' }}>{dischargeMeds}</div>
              </div>
              <div><strong>ফলো-আপ শিডিউল:</strong> <strong style={{ color: '#7928ca' }}>{followUpDate}</strong></div>
              <div><strong>বিশেষ পরামর্শ:</strong> {specialInstructions}</div>
            </div>
          </div>

          {/* Footer Signature */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px dashed #cbd5e1' }}>
            <div style={{ fontSize: '0.68rem', color: '#64748b' }}>
              ইকোসিস্টেম ডিজিটাল কিউআর সার্টিফাইড ছাড়পত্র
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '0.76rem', fontWeight: '800', color: '#1e1b4b', borderBottom: '1px solid #334155', paddingBottom: '0.2rem' }}>
                {selectedAdm?.doctor || 'কনসালট্যান্ট স্পেশালিস্ট'}
              </div>
              <div style={{ fontSize: '0.65rem', color: '#64748b' }}>
                কনসালটেন্ট ডিজিটাল স্বাক্ষর ও সিল
              </div>
            </div>
          </div>

          <button
            onClick={() => window.print()}
            style={{
              background: '#f8fafc',
              border: '1px solid #cbd5e1',
              borderRadius: '8px',
              padding: '0.5rem',
              marginTop: '1rem',
              fontSize: '0.78rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.35rem'
            }}
          >
            <Printer size={14} />
            <span>প্রিন্ট ডিসচার্জ সামারি</span>
          </button>
        </div>

      </div>

    </div>
  );
}
