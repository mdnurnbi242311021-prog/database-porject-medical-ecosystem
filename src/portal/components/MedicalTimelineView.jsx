import React, { useMemo } from 'react';
import { Activity, Pill, FlaskConical, Stethoscope, UploadCloud, Calendar, HeartPulse, Eye, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function MedicalTimelineView({ onOpenReportView, onOpenPrescriptionModal }) {
  const { timeline = [], prescriptions = [], testRequests = [], vitalsHistory = [], patient, language, t } = useEcosystem();
  const isEn = language === 'en';

  // Dynamically assemble timeline events strictly from authentic clinical records
  const dynamicTimeline = useMemo(() => {
    const events = [];

    // 1. Map Prescriptions for this patient
    (prescriptions || []).forEach(rx => {
      events.push({
        id: `rx-${rx.id}`,
        rawDate: rx.date || rx.createdAt || '',
        date: rx.date || 'সাম্প্রতিক',
        event: isEn ? 'Digital Prescription Issued' : 'ডিজিটাল প্রেসক্রিপশন প্রদান',
        provider: rx.doctorName || rx.doctor || 'বিশেষজ্ঞ চিকিৎসক',
        desc: isEn 
          ? `Diagnosis: ${rx.diagnosis || 'Clinical Consultation'} • Medicines: ${(rx.medicines || []).length} items`
          : `ডায়াগনসিস: ${rx.diagnosis || 'পরামর্শ প্রদান করা হয়েছে'} • ওষুধ সংখ্যা: ${(rx.medicines || []).length} টি`,
        type: 'prescription',
        rxData: rx
      });
    });

    // 2. Map Diagnostic Lab Reports / Orders for this patient
    (testRequests || []).forEach(test => {
      const isPub = test.status === 'REPORT_PUBLISHED' || test.status === 'COMPLETED';
      events.push({
        id: `test-${test.id}`,
        rawDate: test.date || test.publishedAt || '',
        date: test.publishedAt || test.date || 'সাম্প্রতিক',
        event: isPub 
          ? (isEn ? `Diagnostic Report: ${test.name || test.testName}` : `ডায়াগনস্টিক রিপোর্ট (${test.name || test.testName})`)
          : (isEn ? `Lab Test Advised: ${test.name || test.testName}` : `ডায়াগনস্টিক টেস্ট পরামর্শ (${test.name || test.testName})`),
        provider: test.center || test.lab || 'ডায়াগনস্টিক ল্যাব',
        desc: isPub 
          ? (isEn ? `Verified report published. Pathologist: ${test.pathologist || 'Senior Pathologist'}` : `টেস্ট রিপোর্ট ভেরিফাই ও প্রস্তুত করা হয়েছে। (${test.conclusion || 'ফলাফল তৈরি'})`)
          : (isEn ? `Test order status: ${test.status}` : `টেস্ট স্ট্যাটাস: ${test.status || 'প্রক্রিয়াধীন'}`),
        type: 'lab',
        isPublished: isPub,
        reportData: test
      });
    });

    // 3. Map Vitals History
    (vitalsHistory || []).slice(0, 10).forEach((v, idx) => {
      events.push({
        id: `vit-${v.id || idx}`,
        rawDate: v.date || '',
        date: v.date || 'সাম্প্রতিক',
        event: isEn ? `Clinical Parameter Record (${v.type || 'Vital'})` : `স্বাস্থ্য রেকর্ড (${v.type || 'ভাইটাল'})`,
        provider: v.source || (isEn ? 'Patient Telemetry / Lab' : 'রোগীর স্ব-পর্যবেক্ষণ / ক্লিনিক'),
        desc: `${v.type}: ${v.value} ${v.unit || ''} ${v.status ? `• ${v.status}` : ''}`,
        type: 'vitals'
      });
    });

    // 4. Any explicit timeline items from context
    (timeline || []).forEach(t => {
      if (!events.some(e => e.id === t.id)) {
        events.push(t);
      }
    });

    return events;
  }, [prescriptions, testRequests, vitalsHistory, timeline, isEn]);

  const getEventIcon = (type, eventName) => {
    if (type === 'prescription' || (eventName && eventName.includes('প্রেসক্রিপশন'))) return Pill;
    if (type === 'lab' || (eventName && (eventName.includes('রিপোর্ট') || eventName.includes('টেস্ট')))) return FlaskConical;
    if (type === 'vitals' || (eventName && eventName.includes('ভাইটালস'))) return HeartPulse;
    if (eventName && (eventName.includes('ডাক্তার') || eventName.includes('কনসালটেশন'))) return Stethoscope;
    return Activity;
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
        margin: '1.75rem 0'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <div style={{ fontSize: '0.78rem', fontWeight: '800', color: '#7928ca', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {isEn ? 'LONGITUDINAL HEALTH RECORD' : 'লংগিটিউডিনাল মেডিকেল রেকর্ড'}
          </div>
          <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
            {isEn ? 'Medical Timeline & History' : 'মেডিকেল টাইমলাইন (Medical Timeline)'}
          </h3>
        </div>

        {dynamicTimeline.length > 0 && (
          <span style={{ fontSize: '0.78rem', fontWeight: '800', background: '#f3e8ff', color: '#7928ca', padding: '0.25rem 0.65rem', borderRadius: '999px' }}>
            {isEn ? `${dynamicTimeline.length} Records` : `${dynamicTimeline.length} টি রেকর্ড`}
          </span>
        )}
      </div>

      {/* Dynamic Connected Flow or Zero Empty State */}
      {dynamicTimeline.length === 0 ? (
        <div 
          className="py-6 text-center text-slate-400 text-xs" 
          style={{ 
            textAlign: 'center', 
            padding: '2.5rem 1.5rem', 
            color: '#94a3b8', 
            fontSize: '0.82rem', 
            background: '#f8fafc', 
            borderRadius: '16px', 
            border: '1px dashed #cbd5e1' 
          }}
        >
          <Activity size={28} color="#cbd5e1" style={{ margin: '0 auto 0.5rem auto' }} />
          <div>{isEn ? 'No medical records or timeline events found.' : 'কোনো মেডিকেল রেকর্ড বা টাইমলাইন ইভেন্ট পাওয়া যায়নি।'}</div>
        </div>
      ) : (
        <div style={{ position: 'relative', paddingLeft: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Continuous timeline vertical line */}
          <div 
            style={{
              position: 'absolute',
              left: '9px',
              top: '8px',
              bottom: '8px',
              width: '2px',
              background: 'linear-gradient(180deg, #7928ca 0%, #d946ef 50%, #06b6d4 100%)'
            }}
          />

          {dynamicTimeline.map((item) => {
            const IconC = getEventIcon(item.type, item.event);
            const isReportEvent = item.type === 'lab' && (item.isPublished || item.reportData?.status === 'REPORT_PUBLISHED');
            
            return (
              <div key={item.id} style={{ position: 'relative' }}>
                {/* Timeline Node Dot */}
                <div 
                  style={{
                    position: 'absolute',
                    left: '-1.75rem',
                    top: '0',
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    background: '#ffffff',
                    border: isReportEvent ? '3px solid #10b981' : '3px solid #7928ca',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: isReportEvent ? '0 0 8px rgba(16, 185, 129, 0.4)' : '0 0 8px rgba(121, 40, 202, 0.3)'
                  }}
                />

                <div 
                  style={{
                    background: isReportEvent ? '#ffffff' : '#f8fafc',
                    borderRadius: '16px',
                    padding: '1rem 1.25rem',
                    border: isReportEvent ? '1.5px solid #a7f3d0' : '1px solid #e2e8f0',
                    boxShadow: isReportEvent ? '0 3px 10px rgba(16, 185, 129, 0.05)' : 'none'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', flexWrap: 'wrap', gap: '0.4rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <IconC size={16} color={isReportEvent ? '#059669' : '#7928ca'} />
                      <span style={{ fontSize: '0.95rem', fontWeight: '800', color: '#1e1b4b' }}>
                        {item.event}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: '600' }}>
                      {item.date}
                    </span>
                  </div>

                  <div style={{ fontSize: '0.78rem', color: isReportEvent ? '#059669' : '#7928ca', fontWeight: '700', marginBottom: '0.25rem' }}>
                    {isEn ? 'Provider:' : 'প্রোভাইডার:'} {item.provider}
                  </div>

                  <p style={{ fontSize: '0.84rem', color: '#475569', lineHeight: 1.45, margin: 0 }}>
                    {item.desc}
                  </p>

                  {/* Direct Action for Lab Reports */}
                  {isReportEvent && item.reportData && (
                    <div style={{ marginTop: '0.75rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <button
                        onClick={() => onOpenReportView && onOpenReportView(item.reportData)}
                        style={{
                          background: 'linear-gradient(135deg, #059669, #10b981)',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '8px',
                          padding: '0.35rem 0.8rem',
                          fontSize: '0.76rem',
                          fontWeight: '800',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          boxShadow: '0 2px 6px rgba(5, 150, 105, 0.25)'
                        }}
                      >
                        <Eye size={13} />
                        <span>{isEn ? 'View Published Report' : 'প্রকাশিত রিপোর্ট দেখুন'}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

