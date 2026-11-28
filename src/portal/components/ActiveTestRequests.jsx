import React from 'react';
import { FlaskConical, CheckCircle2, Clock, Eye, Download, AlertCircle, ShieldCheck, Building2, User, Stethoscope } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function ActiveTestRequests({ onOpenReportView }) {
  const { testRequests = [], patientTestAdvices = [], prescriptions = [], patient, currentUser, language, t } = useEcosystem();
  const isEn = language === 'en';

  const currentPid = (currentUser?.role === 'patient' ? (currentUser?.healthcareId || currentUser?.healthcare_id) : patient?.healthcareId) || patient?.healthcareId;
  const currentPname = (currentUser?.role === 'patient' ? (currentUser?.name || currentUser?.full_name) : patient?.name) || patient?.name;

  // Get current patient's available test advices (from patientTestAdvices AND from latest prescriptions)
  const myAdvices = React.useMemo(() => {
    const list = (patientTestAdvices || []).filter(a => {
      if (!a) return false;
      if (!a.patientHealthcareId && !a.patientName) return true;
      if (currentPid && a.patientHealthcareId && (a.patientHealthcareId === currentPid || a.patientHealthcareId.toLowerCase() === currentPid.toLowerCase())) return true;
      if (currentPname && a.patientName && a.patientName.toLowerCase().includes(currentPname.toLowerCase())) return true;
      return false;
    });

    // Also look for tests in prescriptions for this patient
    const pHistory = patient?.prescriptionHistory || currentUser?.prescriptionHistory;
    const combinedRx = [...(Array.isArray(pHistory) ? pHistory : []), ...(Array.isArray(prescriptions) ? prescriptions : [])];

    combinedRx.forEach(rx => {
      const rxPid = rx.patientHealthcareId || rx.patientId;
      if (!currentPid || !rxPid || rxPid === currentPid || rxPid.toLowerCase() === currentPid.toLowerCase()) {
        if (Array.isArray(rx.tests) && rx.tests.length > 0) {
          rx.tests.forEach((tItem, idx) => {
            const tName = typeof tItem === 'string' ? tItem : (tItem.name || tItem.testName || 'Test');
            const exists = list.some(a => a.testName?.toLowerCase() === tName.toLowerCase());
            if (!exists) {
              list.push({
                id: `adv-rx-${rx.id || 'rx'}-${idx}`,
                testName: tName,
                patientHealthcareId: currentPid,
                patientName: currentPname || 'রোগী',
                advisingDoctorName: rx.doctorName || 'ডাঃ বিশেষজ্ঞ চিকিৎসক',
                adviceDate: rx.date || 'আজ',
                instructions: rx.advice || 'প্রেসক্রিপশন অনুযায়ী ল্যাব টেস্ট',
                status: 'AVAILABLE_FOR_TEST'
              });
            }
          });
        }
      }
    });

    return list;
  }, [patientTestAdvices, prescriptions, patient, currentUser, currentPid, currentPname]);

  const availableAdvices = myAdvices.filter(a => a.status === 'AVAILABLE_FOR_TEST' || a.status === 'DECLINED' || a.status === 'PENDING_CENTER_RESPONSE' || !a.status);

  const myTestRequests = (testRequests || []).filter(t => 
    !t.healthcareId || t.healthcareId === currentPid || t.patientId === currentPid || (t.patientName && currentPname && t.patientName.includes(currentPname))
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case 'AVAILABLE_FOR_TEST':
        return <span style={{ background: '#ecfdf5', color: '#059669', padding: '0.2rem 0.55rem', borderRadius: '999px', fontSize: '0.7rem', fontWeight: '800', border: '1px solid #a7f3d0' }}>AVAILABLE ✓</span>;
      case 'PENDING_CENTER_RESPONSE':
      case 'PENDING':
        return <span style={{ background: '#fffbeb', color: '#b45309', padding: '0.2rem 0.55rem', borderRadius: '999px', fontSize: '0.7rem', fontWeight: '800', border: '1px solid #fde68a' }}>PENDING</span>;
      case 'ACCEPTED':
      case 'BILLED':
        return <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '0.2rem 0.55rem', borderRadius: '999px', fontSize: '0.7rem', fontWeight: '800', border: '1px solid #bae6fd' }}>ACCEPTED BY LAB</span>;
      case 'SAMPLE_COLLECTED':
        return <span style={{ background: '#fee2e2', color: '#991b1b', padding: '0.2rem 0.55rem', borderRadius: '999px', fontSize: '0.7rem', fontWeight: '800' }}>SAMPLE COLLECTED</span>;
      case 'PROCESSING':
        return <span style={{ background: '#f3e8ff', color: '#7928ca', padding: '0.2rem 0.55rem', borderRadius: '999px', fontSize: '0.7rem', fontWeight: '800' }}>PROCESSING ⚙</span>;
      case 'REPORT_PUBLISHED':
      case 'COMPLETED':
        return <span style={{ background: '#d1fae5', color: '#065f46', padding: '0.2rem 0.55rem', borderRadius: '999px', fontSize: '0.7rem', fontWeight: '800' }}>REPORT READY ✓</span>;
      case 'DECLINED':
        return <span style={{ background: '#fee2e2', color: '#dc2626', padding: '0.2rem 0.55rem', borderRadius: '999px', fontSize: '0.7rem', fontWeight: '800' }}>DECLINED</span>;
      default:
        return <span style={{ background: '#f1f5f9', color: '#475569', padding: '0.2rem 0.55rem', borderRadius: '999px', fontSize: '0.7rem', fontWeight: '700' }}>{status}</span>;
    }
  };

  return (
    <div style={{ margin: '1rem 0 1.5rem 0' }}>
      
      {/* 2-COLUMN SIDE-BY-SIDE (পাশাপাশি) GRID */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.25rem',
          alignItems: 'stretch'
        }}
      >
        {/* CARD 1: AVAILABLE TEST ADVICE FROM DOCTOR (AVAILABLE_FOR_TEST) */}
        <div 
          id="active-test-advices-section"
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '22px',
            padding: '1.4rem 1.5rem',
            border: '1.5px solid #86efac',
            boxShadow: '0 4px 15px rgba(0,0,0,0.02)',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem', gap: '0.5rem' }}>
            <div>
              <div style={{ fontSize: '0.72rem', fontWeight: '800', color: '#16a34a', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {isEn ? 'DOCTOR PRESCRIBED ORDERS' : 'চিকিৎসকের প্রেসক্রিপশন টেস্ট পরামর্শ'}
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#1e1b4b', margin: '0.15rem 0 0 0' }}>
                {isEn ? 'Available Test Advice' : 'ডাক্তারের টেস্ট পরামর্শসমূহ'} <span style={{ fontSize: '0.88rem', color: '#16a34a', fontWeight: '700' }}>({availableAdvices.length})</span>
              </h3>
            </div>

            <div style={{ background: '#f0fdf4', padding: '0.25rem 0.65rem', borderRadius: '999px', fontSize: '0.72rem', color: '#15803d', fontWeight: '700', border: '1px solid #bbf7d0', display: 'flex', alignItems: 'center', gap: '0.3rem', flexShrink: 0 }}>
              <ShieldCheck size={14} />
              <span>{isEn ? 'Open for any Lab' : 'যেকোনো ল্যাবে গ্রহণযোগ্য'}</span>
            </div>
          </div>

          <p style={{ fontSize: '0.78rem', color: '#64748b', margin: '0 0 0.85rem 0' }}>
            {isEn 
              ? 'Tests advised by your doctor. Present your Healthcare ID at any diagnostic center.'
              : 'চিকিৎসকের পরামর্শকৃত টেস্ট। যেকোনো ডায়াগনস্টিক সেন্টারে Healthcare ID দেখালেই টেস্ট সম্পন্ন হবে।'
            }
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', flex: 1 }}>
            {availableAdvices.length === 0 ? (
              <div style={{ padding: '2rem 1rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.8rem', background: '#f8fafc', borderRadius: '14px', border: '1px dashed #cbd5e1', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1 }}>
                <Stethoscope size={26} color="#94a3b8" style={{ marginBottom: '0.35rem' }} />
                <div>{isEn ? 'No pending doctor test advice available at the moment.' : 'বর্তমানে কোনো অপেক্ষমাণ ডাক্তারের টেস্ট পরামর্শ নেই।'}</div>
              </div>
            ) : (
              availableAdvices.map((adv) => (
                <div
                  key={adv.id}
                  style={{
                    background: '#f0fdf4',
                    borderRadius: '14px',
                    padding: '0.85rem 1rem',
                    border: '1.5px solid #bbf7d0',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.6rem'
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.15rem' }}>
                      <FlaskConical size={16} color="#16a34a" />
                      <h4 style={{ fontSize: '0.96rem', fontWeight: '800', color: '#1e1b4b', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {adv.testName}
                      </h4>
                    </div>
                    <div style={{ fontSize: '0.73rem', color: '#475569' }}>
                      👨‍⚕️ <strong style={{ color: '#1e1b4b' }}>{adv.advisingDoctorName}</strong> • 📅 {adv.adviceDate}
                    </div>
                    {adv.instructions && (
                      <div style={{ fontSize: '0.7rem', color: '#047857', marginTop: '0.15rem', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        ℹ️ {adv.instructions}
                      </div>
                    )}
                  </div>

                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    {getStatusBadge(adv.status)}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* CARD 2: ACTIVE LAB TEST REQUESTS & COMPLETED REPORTS */}
        <div 
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '22px',
            padding: '1.4rem 1.5rem',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 15px rgba(0,0,0,0.02)',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem', gap: '0.5rem' }}>
            <div>
              <div style={{ fontSize: '0.72rem', fontWeight: '800', color: '#0891b2', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {isEn ? 'CENTER WORKFLOW TRACKER' : 'ল্যাব ওয়ার্কফ্লো ও টেস্ট ট্র্যাকিং'}
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#1e1b4b', margin: '0.15rem 0 0 0' }}>
                {isEn ? 'In-Progress & Published Lab Tests' : 'চলমান ও প্রকাশিত ল্যাব টেস্টসমূহ'} <span style={{ fontSize: '0.88rem', color: '#64748b', fontWeight: '600' }}>({myTestRequests.length})</span>
              </h3>
            </div>

            <div style={{ background: '#f0f9ff', padding: '0.25rem 0.65rem', borderRadius: '999px', fontSize: '0.72rem', color: '#0284c7', fontWeight: '700', border: '1px solid #bae6fd', display: 'flex', alignItems: 'center', gap: '0.3rem', flexShrink: 0 }}>
              <FlaskConical size={14} />
              <span>{isEn ? 'Lab Processing' : 'ল্যাব প্রসেসিং'}</span>
            </div>
          </div>

          <p style={{ fontSize: '0.78rem', color: '#64748b', margin: '0 0 0.85rem 0' }}>
            {isEn 
              ? 'Track tests admitted at diagnostic centers. Reports appear automatically once ready.'
              : 'ল্যাব সেন্টারে অ্যাডমিট হওয়া টেস্টের লাইভ অগ্রগতি ও ফলাফল প্রকাশ হলে সরাসরি রিপোর্ট দেখুন।'
            }
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', flex: 1 }}>
            {myTestRequests.length === 0 ? (
              <div style={{ padding: '2rem 1rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.8rem', background: '#f8fafc', borderRadius: '14px', border: '1px dashed #cbd5e1', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1 }}>
                <FlaskConical size={26} color="#94a3b8" style={{ marginBottom: '0.35rem' }} />
                <div>{isEn ? 'No active lab tests currently registered at diagnostic centers.' : 'কোনো ল্যাব টেস্টের অর্ডার চলমান নেই।'}</div>
              </div>
            ) : (
              myTestRequests.map((test) => (
                <div
                  key={test.id}
                  style={{
                    background: '#f8fafc',
                    borderRadius: '14px',
                    padding: '0.85rem 1rem',
                    border: '1px solid #e2e8f0',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.6rem'
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.15rem' }}>
                      <FlaskConical size={16} color="#0891b2" />
                      <h4 style={{ fontSize: '0.96rem', fontWeight: '800', color: '#1e1b4b', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {test.name || test.testName}
                      </h4>
                    </div>
                    <div style={{ fontSize: '0.73rem', color: '#64748b' }}>
                      🏥 <strong style={{ color: '#334155' }}>{test.center || 'ডায়াগনস্টিক ল্যাব'}</strong> • {test.date || 'আজ'}
                    </div>
                  </div>

                  <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.3rem', flexShrink: 0 }}>
                    {getStatusBadge(test.status)}

                    {(test.status === 'REPORT_PUBLISHED' || test.status === 'COMPLETED') && (
                      <button
                        onClick={() => onOpenReportView && onOpenReportView(test)}
                        style={{
                          background: '#ffffff',
                          border: '1.5px solid #0891b2',
                          color: '#0891b2',
                          borderRadius: '8px',
                          padding: '0.22rem 0.6rem',
                          fontSize: '0.72rem',
                          fontWeight: '800',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}
                      >
                        <Eye size={12} />
                        <span>{isEn ? 'View' : 'রিপোর্ট দেখুন'}</span>
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
