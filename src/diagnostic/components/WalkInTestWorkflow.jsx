import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  User, 
  FlaskConical, 
  CheckCircle2, 
  Printer, 
  CreditCard, 
  ShieldCheck, 
  Receipt, 
  Percent, 
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function WalkInTestWorkflow({ onOrderCompleted }) {
  const { testCatalog, patient, createWalkInOrder, diagnosticCenter } = useEcosystem();

  const [step, setStep] = useState(1); // 1: Patient info, 2: Select Tests, 3: Review & Payment, 4: Confirmed Invoice
  const [patientData, setPatientData] = useState({
    name: patient?.name || '',
    healthcareId: patient?.healthcareId || '',
    phone: patient?.phone || '',
    age: patient?.age || '',
    gender: patient?.gender || 'পুরুষ',
    doctorRef: 'রেফারকারী চিকিৎসক',
    instructions: '১২ ঘণ্টা খালি পেটে নমুনা সংগ্রহ করতে হবে।'
  });

  const [selectedTests, setSelectedTests] = useState(() => {
    if (!testCatalog || testCatalog.length === 0) return [];
    return [testCatalog[0]].filter(Boolean);
  });

  const [discountAmount, setDiscountAmount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [generatedInvoice, setGeneratedInvoice] = useState(null);

  const subtotal = (selectedTests || []).reduce((acc, t) => acc + (t?.price || 0), 0);
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const handleToggleTest = (test) => {
    if (selectedTests.some(t => t.id === test.id)) {
      setSelectedTests(selectedTests.filter(t => t.id !== test.id));
    } else {
      setSelectedTests([...selectedTests, test]);
    }
  };

  const handleConfirmOrder = () => {
    const inv = createWalkInOrder({
      patientName: patientData.name,
      healthcareId: patientData.healthcareId,
      phone: patientData.phone,
      doctorRef: patientData.doctorRef,
      instructions: patientData.instructions,
      tests: selectedTests,
      subtotal: subtotal,
      discount: discountAmount,
      total: finalTotal,
      paid: finalTotal,
      due: 0,
      paymentMethod: paymentMethod,
      status: 'PAID'
    });

    setGeneratedInvoice(inv);
    setStep(4);
  };

  return (
    <div style={{ marginBottom: '1.75rem' }}>
      
      {/* Title */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.3rem' }}>
          নতুন ওয়াক-ইন টেস্ট বুকিং (Walk-in Test Booking)
        </h2>
        <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
          সরাসরি আসা রোগীর জন্য টেস্ট সিলেক্ট করুন, বিল তৈরি করুন এবং তাৎক্ষণিক নমুনা টোকেন ইস্যু করুন।
        </p>
      </div>

      {/* 4-Step Progress Indicator */}
      <div 
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          background: '#ffffff',
          padding: '1rem 1.5rem',
          borderRadius: '18px',
          border: '1px solid #e2e8f0',
          marginBottom: '1.75rem',
          position: 'relative'
        }}
      >
        {[
          { num: 1, label: '১. রোগীর তথ্য' },
          { num: 2, label: '২. টেস্ট নির্বাচন' },
          { num: 3, label: '৩. বিলিং ও পেমেন্ট' },
          { num: 4, label: '৪. ডিজিটাল রসিদ' }
        ].map((s) => {
          const isDone = step > s.num;
          const isCurrent = step === s.num;
          return (
            <div key={s.num} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div 
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: isDone ? '#10b981' : isCurrent ? '#0891b2' : '#f1f5f9',
                  color: isDone || isCurrent ? '#ffffff' : '#64748b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '800',
                  fontSize: '0.8rem'
                }}
              >
                {isDone ? '✓' : s.num}
              </div>
              <span style={{ fontSize: '0.85rem', fontWeight: isCurrent ? '800' : '600', color: isCurrent ? '#0891b2' : '#475569' }}>
                {s.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* STEP 1: PATIENT INFO */}
      {step === 1 && (
        <div 
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '2rem',
            border: '1px solid #e2e8f0'
          }}
        >
          <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '1.25rem' }}>
            ধাপ ১: রোগীর বিবরণ ও রেফারেল তথ্য
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                রোগীর নাম:
              </label>
              <input 
                type="text" 
                value={patientData.name} 
                onChange={(e) => setPatientData({ ...patientData, name: e.target.value })} 
                style={{ width: '100%', padding: '0.7rem', borderRadius: '12px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }} 
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                Healthcare ID:
              </label>
              <input 
                type="text" 
                value={patientData.healthcareId} 
                onChange={(e) => setPatientData({ ...patientData, healthcareId: e.target.value })} 
                style={{ width: '100%', padding: '0.7rem', borderRadius: '12px', border: '1px solid #cbd5e1', fontSize: '0.9rem', fontFamily: 'monospace' }} 
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                মোবাইল নম্বর:
              </label>
              <input 
                type="text" 
                value={patientData.phone} 
                onChange={(e) => setPatientData({ ...patientData, phone: e.target.value })} 
                style={{ width: '100%', padding: '0.7rem', borderRadius: '12px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }} 
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                রেফারকারী চিকিৎসক (Doctor Reference):
              </label>
              <input 
                type="text" 
                value={patientData.doctorRef} 
                onChange={(e) => setPatientData({ ...patientData, doctorRef: e.target.value })} 
                style={{ width: '100%', padding: '0.7rem', borderRadius: '12px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }} 
              />
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                বিশেষ নির্দেশনা (Instructions):
              </label>
              <input 
                type="text" 
                value={patientData.instructions} 
                onChange={(e) => setPatientData({ ...patientData, instructions: e.target.value })} 
                style={{ width: '100%', padding: '0.7rem', borderRadius: '12px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }} 
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              onClick={() => setStep(2)}
              className="btn-primary-gradient"
              style={{ padding: '0.75rem 1.75rem', fontSize: '0.9rem' }}
            >
              <span>পরবর্তী: টেস্ট নির্বাচন করুন</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: SELECT TESTS */}
      {step === 2 && (
        <div 
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '2rem',
            border: '1px solid #e2e8f0'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e1b4b' }}>
              ধাপ ২: টেস্ট ক্যাটালগ থেকে পরীক্ষা নির্বাচন ({selectedTests.length} টি নির্বাচিত)
            </h3>
            <span style={{ fontSize: '0.88rem', fontWeight: '800', color: '#0891b2' }}>
              মোট ফি: {subtotal} ৳
            </span>
          </div>

          {/* Test Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem', marginBottom: '1.5rem' }}>
            {testCatalog.map((test) => {
              const isSelected = selectedTests.some(t => t.id === test.id);
              return (
                <div
                  key={test.id}
                  onClick={() => handleToggleTest(test)}
                  style={{
                    background: isSelected ? '#e0f2fe' : '#f8fafc',
                    border: isSelected ? '2px solid #0891b2' : '1px solid #e2e8f0',
                    borderRadius: '14px',
                    padding: '1rem',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    minHeight: '100px',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#1e1b4b' }}>{test.name}</div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{test.category} • {test.sampleType}</div>
                    </div>
                    <input type="checkbox" checked={isSelected} onChange={() => {}} />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.6rem', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '0.4rem' }}>
                    <span style={{ fontSize: '0.72rem', color: '#64748b' }}>TAT: {test.tat}</span>
                    <span style={{ fontSize: '0.95rem', fontWeight: '800', color: '#0891b2' }}>{test.price} ৳</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button
              onClick={() => setStep(1)}
              style={{ background: '#f1f5f9', border: 'none', borderRadius: '12px', padding: '0.7rem 1.4rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#64748b' }}
            >
              <ArrowLeft size={16} />
              <span>পূর্ববর্তী</span>
            </button>

            <button
              onClick={() => setStep(3)}
              disabled={selectedTests.length === 0}
              className="btn-primary-gradient"
              style={{ padding: '0.75rem 1.75rem', fontSize: '0.9rem', opacity: selectedTests.length === 0 ? 0.5 : 1 }}
            >
              <span>বিলিং ও পেমেন্টে যান ({finalTotal} ৳)</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: BILLING & PAYMENT */}
      {step === 3 && (
        <div 
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '2rem',
            border: '1px solid #e2e8f0',
            maxWidth: '680px',
            margin: '0 auto'
          }}
        >
          <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '1.25rem' }}>
            ধাপ ৩: বিল পর্যালোচনা ও পেমেন্ট
          </h3>

          {/* Test Summary List */}
          <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0', marginBottom: '1.5rem' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.75rem' }}>
              নির্বাচিত টেস্টসমূহ:
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {selectedTests.map((t, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                  <span style={{ color: '#334155' }}>{idx + 1}. {t.name}</span>
                  <strong style={{ color: '#1e1b4b' }}>{t.price} ৳</strong>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1.5px dashed #cbd5e1', margin: '0.85rem 0', paddingTop: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                <span>সাবটোটাল (Subtotal):</span>
                <span>{subtotal} ৳</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: '#059669' }}>
                <span>বিশেষ ছাড় (Discount):</span>
                <span>- {discountAmount} ৳</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.15rem', fontWeight: '900', color: '#0891b2', borderTop: '1px solid #e2e8f0', paddingTop: '0.5rem' }}>
                <span>পরিশোধযোগ্য মোট (Total Payable):</span>
                <span>{finalTotal} ৳</span>
              </div>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.4rem' }}>
              পেমেন্ট মাধ্যম (Payment Method):
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
              {['Cash (নগদ)', 'bKash / Nagad', 'Card (কার্ড)', 'Online'].map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  style={{
                    padding: '0.6rem',
                    borderRadius: '10px',
                    border: paymentMethod === method ? '2px solid #0891b2' : '1px solid #cbd5e1',
                    background: paymentMethod === method ? '#e0f2fe' : '#ffffff',
                    color: paymentMethod === method ? '#0369a1' : '#334155',
                    fontSize: '0.78rem',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button
              onClick={() => setStep(2)}
              style={{ background: '#f1f5f9', border: 'none', borderRadius: '12px', padding: '0.7rem 1.4rem', fontWeight: '700', cursor: 'pointer' }}
            >
              পূর্ববর্তী
            </button>

            <button
              onClick={handleConfirmOrder}
              className="btn-primary-gradient"
              style={{ padding: '0.75rem 1.8rem', fontSize: '0.92rem', background: 'linear-gradient(135deg, #059669, #10b981)' }}
            >
              <CheckCircle2 size={16} />
              <span>পেমেন্ট নিশ্চিত ও অর্ডার সম্পন্ন করুন</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: DIGITAL RECEIPT INVOICE */}
      {step === 4 && generatedInvoice && (
        <div 
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '2.5rem',
            border: '2px solid #10b981',
            maxWidth: '680px',
            margin: '0 auto',
            boxShadow: '0 15px 35px rgba(16, 185, 129, 0.15)'
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#d1fae5', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.75rem auto' }}>
              <CheckCircle2 size={32} color="#059669" />
            </div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#1e1b4b' }}>
              অর্ডার সফল হয়েছে ও রসিদ তৈরি হয়েছে!
            </h3>
            <div style={{ fontSize: '0.85rem', color: '#64748b' }}>
              ইনভয়েস নম্বর: <strong style={{ color: '#0891b2', fontFamily: 'monospace' }}>{generatedInvoice.invoiceNo}</strong>
            </div>
          </div>

          {/* Printable Receipt Paper */}
          <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '18px', border: '1px solid #e2e8f0', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.75rem', marginBottom: '0.75rem' }}>
              <div>
                <strong>{diagnosticCenter.name}</strong>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{diagnosticCenter.licenseNo}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div>তারিখ: {generatedInvoice.date}</div>
                <div style={{ fontSize: '0.75rem', color: '#059669', fontWeight: '800' }}>PAID IN FULL ✓</div>
              </div>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <div>রোগীর নাম: <strong>{generatedInvoice.patientName}</strong></div>
              <div>Healthcare ID: <strong style={{ fontFamily: 'monospace' }}>{generatedInvoice.healthcareId}</strong></div>
              <div>রেফারকারী: {generatedInvoice.doctorRef}</div>
            </div>

            <div style={{ borderTop: '1px dashed #cbd5e1', paddingTop: '0.75rem', display: 'flex', justifyContent: 'space-between', fontWeight: '800', fontSize: '1rem', color: '#0891b2' }}>
              <span>মোট পরিশোধিত:</span>
              <span>{generatedInvoice.total} ৳ ({generatedInvoice.paymentMethod})</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
            <button
              onClick={() => window.print()}
              style={{
                background: '#f8fafc',
                border: '1.5px solid #cbd5e1',
                borderRadius: '12px',
                padding: '0.65rem 1.4rem',
                fontSize: '0.85rem',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              <Printer size={16} />
              <span>রসিদ প্রিন্ট করুন</span>
            </button>

            <button
              onClick={() => {
                setStep(1);
                setSelectedTests([]);
                if (onOrderCompleted) onOrderCompleted();
              }}
              className="btn-primary-gradient"
              style={{ padding: '0.65rem 1.5rem', fontSize: '0.85rem' }}
            >
              <span>+ নতুন টেস্ট অর্ডার</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
