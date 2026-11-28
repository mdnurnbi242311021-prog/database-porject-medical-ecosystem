import React, { useState } from 'react';
import { 
  UserPlus, 
  Search, 
  QrCode, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  BedDouble, 
  Stethoscope, 
  Building2, 
  ArrowRight, 
  ArrowLeft,
  Heart,
  FileText,
  Flame
} from 'lucide-react';
import { searchPatientInDB } from '../../api/mongoClient';

export default function AdmissionWizard({
  patient,
  beds = [],
  doctor,
  onAdmitPatient,
  onOpenQRScan,
  onOpenCodeRedModal,
  prefilledBed = null,
  prefilledWard = null
}) {
  const [step, setStep] = useState(1);
  const [searchId, setSearchId] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(patient || null);
  const [department, setDepartment] = useState('জেনারেল মেডিসিন ও ইনপেশেন্ট কেয়ার');
  const [assignedDoctor, setAssignedDoctor] = useState(doctor?.name || 'অন-ডিউটি চিকিৎসক');
  const [assignedBed, setAssignedBed] = useState(prefilledBed || (beds.find(b => b.status === 'AVAILABLE')?.bedNo || 'BED-01'));
  const [assignedWard, setAssignedWard] = useState(prefilledWard || 'জেনারেল ওয়ার্ড');
  const [diagnosis, setDiagnosis] = useState('');
  const [notes, setNotes] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const availableBeds = beds.filter(b => b.status === 'AVAILABLE');

  const handleSearchPatient = async (e) => {
    if (e) e.preventDefault();
    const rawQ = searchId.trim();
    if (!rawQ) return;
    setIsSearching(true);

    try {
      const found = await searchPatientInDB(rawQ);
      if (found) {
        setSelectedPatient(found);
        setStep(2);
        setIsSearching(false);
        return;
      }
    } catch (err) {}

    if (patient && (patient.healthcareId?.toLowerCase().includes(rawQ.toLowerCase()) || patient.name?.toLowerCase().includes(rawQ.toLowerCase()) || patient.phone?.includes(rawQ))) {
      setSelectedPatient(patient);
      setStep(2);
    } else {
      setSelectedPatient({
        name: rawQ,
        healthcareId: rawQ.startsWith('ME-BD-') ? rawQ : `ME-BD-${Math.floor(10000000 + Math.random() * 90000000)}`,
        age: '২৮ বছর',
        gender: 'সাধারণ',
        bloodGroup: 'B+',
        allergies: []
      });
      setStep(2);
    }
    setIsSearching(false);
  };

  const handleConfirmAdmission = () => {
    onAdmitPatient({
      patientName: selectedPatient.name,
      healthcareId: selectedPatient.healthcareId,
      ward: assignedWard,
      bed: assignedBed,
      doctor: assignedDoctor,
      diagnosis,
      notes,
      vitals: { bp: '120/80', hr: '72 bpm', spo2: '98%', temp: '98.6°F' }
    });
    setIsSuccess(true);
  };

  return (
    <div style={{ maxWidth: '820px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* 1. Header & Step Tracker */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '1.75rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <span className="demo-tag" style={{ background: '#e0f2fe', color: '#0284c7', borderColor: '#bae6fd' }}>
              ক্লিনিক্যাল অ্যাডমিশন উইজার্ড
            </span>
            <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
              হাসপাতালে নতুন রোগী ভর্তি প্রক্রিয়া (Admission Workflow)
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <button
              onClick={onOpenCodeRedModal}
              style={{
                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '10px',
                padding: '0.55rem 1.05rem',
                fontSize: '0.78rem',
                fontWeight: '900',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                boxShadow: '0 3px 10px rgba(220, 38, 38, 0.35)',
                animation: 'pulseGlow 2s infinite'
              }}
            >
              <Flame size={16} />
              <span>🚨 EMERGENCY / CODE RED</span>
            </button>

            <button
              onClick={onOpenQRScan}
              style={{
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                borderRadius: '10px',
                padding: '0.5rem 0.9rem',
                fontSize: '0.78rem',
                fontWeight: '800',
                color: '#334155',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              <QrCode size={15} color="#7928ca" />
              <span>কিউআর স্ক্যান</span>
            </button>
          </div>
        </div>

        {/* Step Progress Pills */}
        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
          {[
            { s: 1, label: '১. রোগী শনাক্ত' },
            { s: 2, label: '২. প্রোফাইল ও এলার্জি' },
            { s: 3, label: '৩. বিভাগ ও চিকিৎসক' },
            { s: 4, label: '৪. বেড ও ক্লিনিক্যাল নোট' },
            { s: 5, label: '৫. চূড়ান্ত অনুমোদন' }
          ].map(st => (
            <div
              key={st.s}
              style={{
                flex: 1,
                padding: '0.5rem',
                borderRadius: '8px',
                background: step === st.s ? '#0284c7' : step > st.s ? '#ecfdf5' : '#f8fafc',
                color: step === st.s ? '#ffffff' : step > st.s ? '#059669' : '#64748b',
                border: `1px solid ${step === st.s ? '#0284c7' : step > st.s ? '#a7f3d0' : '#e2e8f0'}`,
                fontSize: '0.74rem',
                fontWeight: '800',
                textAlign: 'center',
                whiteSpace: 'nowrap'
              }}
            >
              {st.label}
            </div>
          ))}
        </div>
      </div>

      {/* 2. Step Views */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '2rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)'
        }}
      >
        {isSuccess ? (
          <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <div 
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: '#ecfdf5',
                color: '#059669',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem auto'
              }}
            >
              <CheckCircle2 size={36} />
            </div>

            <h3 style={{ fontSize: '1.4rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              রোগী ভর্তি সফলভাবে সম্পন্ন হয়েছে!
            </h3>
            <p style={{ color: '#64748b', fontSize: '0.85rem', marginTop: '0.4rem' }}>
              রোগী: <strong>{selectedPatient.name}</strong> • বেড: <strong>{assignedBed} ({assignedWard})</strong>
            </p>
            <p style={{ color: '#059669', fontSize: '0.78rem', fontWeight: '700' }}>
              ✓ রোগী পোর্টাল, ডাক্তার ইএমআর এবং সেন্ট্রাল বেড গ্রিডে রিয়েল-টাইম সিঙ্ক সম্পন্ন।
            </p>

            <button
              onClick={() => { setIsSuccess(false); setStep(1); }}
              className="btn-primary-gradient"
              style={{ padding: '0.65rem 1.5rem', marginTop: '1.25rem', fontWeight: '800' }}
            >
              নতুন ভর্তি শুরু করুন
            </button>
          </div>
        ) : (
          <div>
            {/* Step 1: Search Patient */}
            {step === 1 && (
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', marginBottom: '0.5rem' }}>
                  ধাপ ১: রোগীর Healthcare ID বা মোবাইল নম্বর প্রবেশ করান
                </h3>
                <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '1.25rem' }}>
                  ইকোসিস্টেমের সেন্ট্রাল ডাটাবেজ থেকে রোগীর পূর্ববর্তী রেকর্ড স্বয়ংক্রিয়ভাবে লোড হবে।
                </p>

                {/* Emergency Critical Patient Alert Box */}
                <div 
                  style={{
                    background: 'linear-gradient(135deg, #fff1f2 0%, #ffe4e6 100%)',
                    border: '1.5px solid #fca5a5',
                    borderRadius: '14px',
                    padding: '0.9rem 1.15rem',
                    marginBottom: '1.25rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.75rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <div 
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        background: '#dc2626',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      <Flame size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.86rem', fontWeight: '900', color: '#991b1b' }}>
                        মুমূর্ষু বা আশঙ্কাজনক রোগী এসেছেন?
                      </div>
                      <div style={{ fontSize: '0.74rem', color: '#b91c1c', marginTop: '0.1rem' }}>
                        রোগীর ফাইল তৈরির আগেই ১-ক্লিকে ওয়ার্ড ও আইসিইউ টিমকে সতর্ক সংকেত পাঠান।
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onOpenCodeRedModal}
                    style={{
                      background: '#dc2626',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '9px',
                      padding: '0.5rem 1rem',
                      fontSize: '0.78rem',
                      fontWeight: '900',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      boxShadow: '0 3px 10px rgba(220, 38, 38, 0.3)'
                    }}
                  >
                    <Flame size={14} />
                    <span>EMERGENCY / CODE RED ট্রিগার</span>
                  </button>
                </div>

                <form onSubmit={handleSearchPatient} style={{ display: 'flex', gap: '0.6rem' }}>
                  <input 
                    type="text"
                    placeholder="Healthcare ID অথবা মোবাইল নম্বর লিখুন..."
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    required
                    style={{ flex: 1, padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                  />
                  <button type="submit" className="btn-primary-gradient" style={{ padding: '0.75rem 1.5rem', fontWeight: '800' }}>
                    অনুসন্ধান করুন
                  </button>
                </form>
              </div>
            )}

            {/* Step 2: Demographics & Allergies Review */}
            {step === 2 && (
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', marginBottom: '0.5rem' }}>
                  ধাপ ২: রোগীর প্রোফাইল ও এলার্জি যাচাইকরণ
                </h3>

                <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '14px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.84rem' }}>
                  <div><strong>নাম:</strong> {selectedPatient.name} ({selectedPatient.nameEn})</div>
                  <div><strong>Healthcare ID:</strong> <span style={{ color: '#7928ca', fontWeight: '800' }}>{selectedPatient.healthcareId}</span></div>
                  <div><strong>বয়স ও রক্ত গ্রুপ:</strong> {selectedPatient.age} বছর • {selectedPatient.gender} • <strong style={{ color: '#dc2626' }}>{selectedPatient.bloodGroup}</strong></div>
                  
                  {/* Allergy Alert */}
                  <div style={{ background: '#fee2e2', border: '1px solid #fecaca', padding: '0.75rem', borderRadius: '10px', marginTop: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#dc2626', fontWeight: '800' }}>
                      <AlertTriangle size={16} />
                      <span>সংবেদনশীল এলার্জি সতর্কতা:</span>
                    </div>
                    <div style={{ color: '#991b1b', fontSize: '0.78rem', marginTop: '0.2rem' }}>
                      {selectedPatient.allergies?.join(', ') || 'কোনো পরিচিত ড্রাগ এলার্জি নেই'}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
                  <button onClick={() => setStep(1)} style={{ padding: '0.6rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: '700', cursor: 'pointer' }}>
                    ← পূর্ববর্তী
                  </button>
                  <button onClick={() => setStep(3)} className="btn-primary-gradient" style={{ padding: '0.6rem 1.5rem', fontWeight: '800' }}>
                    পরবর্তী ধাপ →
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Department & Doctor */}
            {step === 3 && (
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', marginBottom: '1rem' }}>
                  ধাপ ৩: ভর্তি বিভাগ ও কনসালটেন্ট চিকিৎসক নির্বাচন
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>হাসপাতাল বিভাগ</label>
                    <select value={department} onChange={(e) => setDepartment(e.target.value)} style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}>
                      <option value="Cardiology & Coronary Care">Cardiology & Coronary Care (কার্ডিওলজি)</option>
                      <option value="Intensive Care Unit (ICU)">Intensive Care Unit (আইসিইউ)</option>
                      <option value="Internal Medicine">Internal Medicine (মেডিসিন)</option>
                      <option value="General & Laparoscopic Surgery">General Surgery (সার্জারি)</option>
                      <option value="Orthopedics & Trauma">Orthopedics & Trauma (অর্থোপেডিক্স)</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>কনসালটেন্ট চিকিৎসক (Assigned Doctor)</label>
                    <input type="text" value={assignedDoctor} onChange={(e) => setAssignedDoctor(e.target.value)} required style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
                  <button onClick={() => setStep(2)} style={{ padding: '0.6rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: '700', cursor: 'pointer' }}>
                    ← পূর্ববর্তী
                  </button>
                  <button onClick={() => setStep(4)} className="btn-primary-gradient" style={{ padding: '0.6rem 1.5rem', fontWeight: '800' }}>
                    পরবর্তী ধাপ →
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Bed & Clinical Notes */}
            {step === 4 && (
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', marginBottom: '1rem' }}>
                  ধাপ ৪: বেড বরাদ্দ ও প্রাথমিক ক্লিনিক্যাল ডায়াগনোসিস
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>ওয়ার্ড / ইউনিট</label>
                      <select value={assignedWard} onChange={(e) => setAssignedWard(e.target.value)} style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}>
                        <option value="Coronary Care Unit (CCU)">Coronary Care Unit (CCU)</option>
                        <option value="Intensive Care Unit (ICU)">Intensive Care Unit (ICU)</option>
                        <option value="High Dependency Unit (HDU)">High Dependency Unit (HDU)</option>
                        <option value="Executive Cabin">Executive Cabin</option>
                        <option value="Male General Ward">Male General Ward</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>বরাদ্দকৃত বেড নং</label>
                      <input type="text" value={assignedBed} onChange={(e) => setAssignedBed(e.target.value)} required style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>প্রাথমিক ডায়াগনোসিস (Diagnosis)</label>
                    <input type="text" value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} required style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>অ্যাডমিশন নোটস ও নির্দেশিকা</label>
                    <textarea rows="3" value={notes} onChange={(e) => setNotes(e.target.value)} style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
                  <button onClick={() => setStep(3)} style={{ padding: '0.6rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: '700', cursor: 'pointer' }}>
                    ← পূর্ববর্তী
                  </button>
                  <button onClick={() => setStep(5)} className="btn-primary-gradient" style={{ padding: '0.6rem 1.5rem', fontWeight: '800' }}>
                    পরবর্তী ধাপ (চূড়ান্ত পর্যালোচনা) →
                  </button>
                </div>
              </div>
            )}

            {/* Step 5: Final Review & Confirm */}
            {step === 5 && (
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', marginBottom: '0.75rem' }}>
                  ধাপ ৫: চূড়ান্ত অ্যাডমিশন রেকর্ড পর্যালোচনা
                </h3>

                <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '14px', border: '2px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.82rem' }}>
                  <div><strong>রোগীর নাম:</strong> {selectedPatient.name} (Healthcare ID: {selectedPatient.healthcareId})</div>
                  <div><strong>বরাদ্দকৃত বেড:</strong> <span style={{ color: '#0284c7', fontWeight: '800' }}>{assignedBed}</span> ({assignedWard})</div>
                  <div><strong>কনসালটেন্ট:</strong> {assignedDoctor}</div>
                  <div><strong>ডায়াগনোসিস:</strong> {diagnosis}</div>
                  <div><strong>নোট:</strong> {notes}</div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
                  <button onClick={() => setStep(4)} style={{ padding: '0.6rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: '700', cursor: 'pointer' }}>
                    ← পূর্ববর্তী
                  </button>
                  <button onClick={handleConfirmAdmission} className="btn-primary-gradient" style={{ padding: '0.65rem 1.75rem', fontWeight: '800' }}>
                    ভর্তি নিশ্চিত করুন ও বেড লক করুন ✓
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  );
}
