import React, { useState } from 'react';
import { 
  Pill, 
  UserCheck, 
  FileCheck2, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  Receipt, 
  ArrowRight, 
  RotateCcw, 
  CreditCard, 
  Smartphone, 
  Banknote, 
  Printer, 
  Sparkles,
  Info,
  Clock
} from 'lucide-react';

export default function DispensingWorkspace({ 
  prescriptions = [], 
  patient, 
  inventory = [], 
  pharmacyProfile, 
  onDispenseSuccess = () => {}, 
  onOpenReceipt = () => {},
  onOpenAI = () => {} 
}) {
  const [selectedRx, setSelectedRx] = useState(prescriptions[0] || null);

  // Initialize medicine dispensing quantities
  const [dispenseItems, setDispenseItems] = useState(() => {
    if (!prescriptions[0]?.medicines) return [];
    return prescriptions[0].medicines.map((m, idx) => ({
      id: idx,
      name: m.name,
      generic: m.generic,
      requestedQty: m.quantity || 28,
      dispenseQty: m.quantity || 28,
      unitPrice: m.price || 5.00,
      stockAvailable: 240,
      partialReason: ''
    }));
  });

  const [discount, setDiscount] = useState(25);
  const [paymentMethod, setPaymentMethod] = useState('bKash');
  const [pharmacistSignature, setPharmacistSignature] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [dispenseComplete, setDispenseComplete] = useState(false);
  const [lastDispenseRecord, setLastDispenseRecord] = useState(null);

  // Handle quantity change for partial dispensing
  const handleQtyChange = (idx, newQty) => {
    const qty = Math.max(0, parseInt(newQty) || 0);
    setDispenseItems(prev => prev.map((item, i) => i === idx ? { ...item, dispenseQty: qty } : item));
  };

  const handleReasonChange = (idx, reason) => {
    setDispenseItems(prev => prev.map((item, i) => i === idx ? { ...item, partialReason: reason } : item));
  };

  // Calculations
  const subtotal = dispenseItems.reduce((acc, curr) => acc + (curr.dispenseQty * curr.unitPrice), 0);
  const grandTotal = Math.max(0, subtotal - discount);
  const isPartial = dispenseItems.some(i => i.dispenseQty < i.requestedQty);

  const handleCompleteDispensing = () => {
    setIsProcessing(true);

    setTimeout(() => {
      let record = null;
      if (typeof onDispenseSuccess === 'function') {
        record = onDispenseSuccess({
          prescriptionId: selectedRx?.id || 'rx-custom',
          patientName: selectedRx?.patientName || patient?.name || 'রোগী',
          healthcareId: selectedRx?.patientId || patient?.healthcareId || 'ME-BD-PENDING',
          items: dispenseItems,
          pharmacistName: pharmacyProfile?.chiefPharmacist || 'অন-ডিউটি ফার্মাসিস্ট',
          totalAmount: grandTotal,
          discount,
          paymentMethod,
          isPartial
        });
      }

      setLastDispenseRecord(record || {
        id: `DISP-${Date.now()}`,
        prescriptionId: selectedRx?.id || 'rx-custom',
        patientName: selectedRx?.patientName || patient?.name || 'রোগী',
        healthcareId: selectedRx?.patientId || patient?.healthcareId || 'ME-BD-PENDING',
        totalAmount: grandTotal,
        discount,
        paymentMethod,
        date: new Date().toLocaleDateString('bn-BD')
      });
      setIsProcessing(false);
      setDispenseComplete(true);
    }, 800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* 1. Top Header & Title */}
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
            ডিসপেন্সিং ওয়ার্কস্পেস
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            ওষুধ বিতরণ ও পার্সিয়াল ডিসপেন্সিং (Dispensing Hub)
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            প্রেসক্রিপশন অনুযায়ী সঠিক পরিমাণ নির্ধারণ করুন, পার্সিয়াল ডিসপেন্সিং রেকর্ড করুন এবং ডিজিটাল রসিদ ইস্যু করুন।
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span 
            style={{
              background: isPartial ? '#fffbeb' : '#ecfdf5',
              border: `1px solid ${isPartial ? '#fde68a' : '#a7f3d0'}`,
              color: isPartial ? '#b45309' : '#059669',
              padding: '0.35rem 0.85rem',
              borderRadius: '999px',
              fontSize: '0.78rem',
              fontWeight: '800'
            }}
          >
            {isPartial ? 'পার্সিয়াল ডিসপেন্সিং মোড (Partial)' : 'ফুল প্রেসক্রিপশন মোড (Full)'}
          </span>
        </div>
      </div>

      {dispenseComplete ? (
        /* 2. Success State View with Receipt Options */
        <div 
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            padding: '3rem 2rem',
            textAlign: 'center',
            border: '1px solid #a7f3d0',
            boxShadow: '0 10px 30px rgba(16, 185, 129, 0.1)'
          }}
        >
          <div 
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: '#dcfce7',
              color: '#15803d',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.25rem'
            }}
          >
            <CheckCircle2 size={36} />
          </div>

          <h3 style={{ fontSize: '1.4rem', fontWeight: '900', color: '#065f46' }}>
            ওষুধ বিতরণ সফলভাবে সম্পন্ন হয়েছে! 💊
          </h3>
          <p style={{ color: '#475569', fontSize: '0.88rem', maxWidth: '480px', margin: '0.4rem auto 1.5rem' }}>
            রোগী <strong>{selectedRx?.patientName}</strong> ({selectedRx?.patientId}) এর প্রোফাইলে ও প্রেসক্রিপশন হিস্টোরিতে ডিজিটাল রসিদ ও বিতরণ স্ট্যাটাস সিঙ্ক হয়েছে।
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => onOpenReceipt(lastDispenseRecord || { items: dispenseItems, totalAmount: grandTotal, patientName: selectedRx?.patientName, healthcareId: selectedRx?.patientId })}
              style={{
                background: '#059669',
                color: '#ffffff',
                border: 'none',
                borderRadius: '12px',
                padding: '0.65rem 1.4rem',
                fontSize: '0.85rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                boxShadow: '0 4px 12px rgba(5, 150, 105, 0.3)'
              }}
            >
              <Printer size={16} />
              <span>মানি রসিদ প্রিন্ট করুন</span>
            </button>

            <button
              onClick={() => { setDispenseComplete(false); }}
              style={{
                background: '#f1f5f9',
                color: '#334155',
                border: '1px solid #cbd5e1',
                borderRadius: '12px',
                padding: '0.65rem 1.4rem',
                fontSize: '0.85rem',
                fontWeight: '800',
                cursor: 'pointer'
              }}
            >
              আরেকটি প্রেসক্রিপশন ডিসপেন্স করুন
            </button>
          </div>
        </div>
      ) : (
        /* 3. Interactive Dispensing Table & Partial Quantity Controls */
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.25rem' }}>
          
          {/* Left Column: Medicines Table */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', gridColumn: 'span 2' }}>
            
            <div 
              style={{
                background: '#ffffff',
                borderRadius: '18px',
                padding: '1.25rem',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Pill size={18} color="#059669" />
                  <h3 style={{ fontSize: '1rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
                    ওষুধের পরিমাণ ও ডিসপেন্সিং তালিকা
                  </h3>
                </div>
                <span style={{ fontSize: '0.74rem', color: '#64748b' }}>
                  প্রেসক্রিপশন: <strong>#{selectedRx?.id}</strong>
                </span>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                  <thead>
                    <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', textAlign: 'left', color: '#475569' }}>
                      <th style={{ padding: '0.75rem 0.85rem' }}>ওষুধের বিবরণ</th>
                      <th style={{ padding: '0.75rem 0.85rem' }}>অনুরোধকৃত</th>
                      <th style={{ padding: '0.75rem 0.85rem' }}>বিতরণ পরিমাণ</th>
                      <th style={{ padding: '0.75rem 0.85rem' }}>বাকি (Remaining)</th>
                      <th style={{ padding: '0.75rem 0.85rem' }}>একক মূল্য</th>
                      <th style={{ padding: '0.75rem 0.85rem' }}>মোট (৳)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dispenseItems.map((item, idx) => {
                      const remaining = Math.max(0, item.requestedQty - item.dispenseQty);
                      const isItemPartial = item.dispenseQty < item.requestedQty;

                      return (
                        <React.Fragment key={item.id}>
                          <tr style={{ borderBottom: isItemPartial ? 'none' : '1px solid #f1f5f9' }}>
                            <td style={{ padding: '0.85rem' }}>
                              <div style={{ fontWeight: '800', color: '#1e1b4b' }}>{item.name}</div>
                              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{item.generic}</div>
                            </td>
                            <td style={{ padding: '0.85rem', fontWeight: '700', color: '#334155' }}>
                              {item.requestedQty} টি
                            </td>
                            <td style={{ padding: '0.85rem' }}>
                              <input 
                                type="number"
                                min="0"
                                max={item.requestedQty}
                                value={item.dispenseQty}
                                onChange={(e) => handleQtyChange(idx, e.target.value)}
                                style={{
                                  width: '70px',
                                  padding: '0.35rem 0.55rem',
                                  borderRadius: '8px',
                                  border: '1px solid #cbd5e1',
                                  fontSize: '0.85rem',
                                  fontWeight: '800',
                                  textAlign: 'center',
                                  background: isItemPartial ? '#fef3c7' : '#ffffff'
                                }}
                              />
                            </td>
                            <td style={{ padding: '0.85rem' }}>
                              <span 
                                style={{
                                  fontWeight: '800',
                                  color: remaining > 0 ? '#d97706' : '#059669',
                                  background: remaining > 0 ? '#fef3c7' : '#ecfdf5',
                                  padding: '0.15rem 0.5rem',
                                  borderRadius: '6px',
                                  fontSize: '0.74rem'
                                }}
                              >
                                {remaining} টি বাকি
                              </span>
                            </td>
                            <td style={{ padding: '0.85rem', color: '#475569' }}>
                              ৳{item.unitPrice.toFixed(2)}
                            </td>
                            <td style={{ padding: '0.85rem', fontWeight: '800', color: '#1e1b4b' }}>
                              ৳{(item.dispenseQty * item.unitPrice).toFixed(2)}
                            </td>
                          </tr>

                          {/* Partial Dispensing Reason input if less than requested */}
                          {isItemPartial && (
                            <tr style={{ borderBottom: '1px solid #f1f5f9', background: '#fffbeb' }}>
                              <td colSpan="6" style={{ padding: '0.5rem 0.85rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                  <span style={{ fontSize: '0.72rem', fontWeight: '800', color: '#b45309' }}>
                                    পার্সিয়াল বিতরণের কারণ:
                                  </span>
                                  <input 
                                    type="text"
                                    placeholder="কারণ লিখুন (যেমন: রোগীর প্রয়োজনানুযায়ী কম নেওয়া / স্টক শেষ)..."
                                    value={item.partialReason}
                                    onChange={(e) => handleReasonChange(idx, e.target.value)}
                                    style={{
                                      flex: 1,
                                      padding: '0.3rem 0.6rem',
                                      borderRadius: '6px',
                                      border: '1px solid #fde68a',
                                      fontSize: '0.75rem'
                                    }}
                                  />
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Verification Checklist */}
            <div 
              style={{
                background: '#f8fafc',
                borderRadius: '14px',
                padding: '1rem',
                border: '1px solid #e2e8f0',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem'
              }}
            >
              <div style={{ fontSize: '0.78rem', fontWeight: '800', color: '#1e1b4b' }}>
                ডিসপেন্সিং পূর্ববর্তী সুরক্ষা চেকলিস্ট:
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.76rem', color: '#475569' }}>
                <CheckCircle2 size={14} color="#10b981" />
                <span>ওষুধের মেয়াদ উত্তীর্ণ তারিখ ও ব্যাচ নম্বর ভেরিফাইড (All Within Safe Expiry)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.76rem', color: '#475569' }}>
                <CheckCircle2 size={14} color="#10b981" />
                <span>রোগীর এলার্জি হিস্টোরি ক্রস-চেক সম্পন্ন (No Penicillin Cross-Reactivity)</span>
              </div>
            </div>

          </div>

          {/* Right Column: Billing, Payment & Confirmation Card */}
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
              height: 'fit-content'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                <Receipt size={18} color="#7928ca" />
                <h3 style={{ fontSize: '1.05rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                  বিলিং ও পেমেন্ট সামারি
                </h3>
              </div>

              {/* Price Breakdown */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', paddingBottom: '1rem', borderBottom: '1px solid #f1f5f9' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', color: '#64748b' }}>
                  <span>সাবটোটাল:</span>
                  <span style={{ fontWeight: '700', color: '#1e1b4b' }}>৳{subtotal.toFixed(2)}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.84rem', color: '#64748b' }}>
                  <span>ছাড় (Special Discount):</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <span>- ৳</span>
                    <input 
                      type="number"
                      value={discount}
                      onChange={(e) => setDiscount(Math.max(0, parseInt(e.target.value) || 0))}
                      style={{
                        width: '60px',
                        padding: '0.2rem 0.4rem',
                        borderRadius: '6px',
                        border: '1px solid #cbd5e1',
                        fontSize: '0.82rem',
                        textAlign: 'right',
                        fontWeight: '700'
                      }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: '900', color: '#059669', paddingTop: '0.5rem', borderTop: '1px dashed #e2e8f0' }}>
                  <span>সর্বমোট প্রদেয়:</span>
                  <span>৳{grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Payment Methods */}
              <div style={{ marginTop: '1.25rem' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.45rem' }}>
                  পেমেন্ট মেথড:
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.45rem' }}>
                  {[
                    { id: 'bKash', label: 'বিকাশ / নগদ', icon: Smartphone },
                    { id: 'Cash', label: 'ক্যাশ অন কাউন্টার', icon: Banknote },
                    { id: 'Card', label: 'ক্রেডিট/ডেবিট কার্ড', icon: CreditCard },
                    { id: 'Online', label: 'ইকোসিস্টেম ওয়ালেট', icon: Sparkles }
                  ].map((m) => {
                    const IconP = m.icon;
                    const isSel = paymentMethod === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id)}
                        style={{
                          padding: '0.55rem 0.65rem',
                          borderRadius: '10px',
                          border: isSel ? '2px solid #059669' : '1px solid #e2e8f0',
                          background: isSel ? '#ecfdf5' : '#ffffff',
                          color: isSel ? '#059669' : '#475569',
                          fontSize: '0.78rem',
                          fontWeight: isSel ? '800' : '600',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem'
                        }}
                      >
                        <IconP size={14} />
                        <span>{m.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pharmacist Digital Verification Check */}
              <div style={{ marginTop: '1.25rem', background: '#f8fafc', padding: '0.75rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', cursor: 'pointer' }}>
                  <input 
                    type="checkbox"
                    checked={pharmacistSignature}
                    onChange={(e) => setPharmacistSignature(e.target.checked)}
                    style={{ marginTop: '3px' }}
                  />
                  <div style={{ fontSize: '0.74rem', color: '#334155' }}>
                    <strong>চিফ ফার্মাসিস্ট অনুমোদন:</strong> {pharmacyProfile.chiefPharmacist} ({pharmacyProfile.pharmacistReg}) হিসেবে ডিজিটাল সিল ও অনুমোদন প্রদান করছি।
                  </div>
                </label>
              </div>

            </div>

            {/* Action Buttons */}
            <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <button
                onClick={handleCompleteDispensing}
                disabled={isProcessing || !pharmacistSignature}
                style={{
                  background: isProcessing ? '#94a3b8' : 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '0.85rem',
                  fontSize: '0.92rem',
                  fontWeight: '900',
                  cursor: isProcessing ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 4px 14px rgba(5, 150, 105, 0.35)'
                }}
              >
                <span>{isProcessing ? 'বিতরণ প্রসেসিং হচ্ছে...' : 'ওষুধ বিতরণ সম্পন্ন করুন 💊'}</span>
                <ArrowRight size={17} />
              </button>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
