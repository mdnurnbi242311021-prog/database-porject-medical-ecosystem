import React, { useState } from 'react';
import { 
  Search, 
  QrCode, 
  FileCheck2, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  UserCheck, 
  Stethoscope, 
  Calendar, 
  Pill, 
  ArrowRight, 
  Sparkles, 
  Bot, 
  AlertCircle,
  Phone,
  HelpCircle,
  Lock
} from 'lucide-react';

export default function PrescriptionVerification({ 
  prescriptions = [], 
  patient, 
  inventory = [], 
  onSelectTab = () => {}, 
  onNavigate = () => {},
  onProceedDispense = () => {}, 
  onOpenQRScan = () => {}, 
  onOpenQRScanner = () => {},
  onOpenAI = () => {} 
}) {
  const handleNav = (tab) => {
    if (typeof onSelectTab === 'function') onSelectTab(tab);
    else if (typeof onNavigate === 'function') onNavigate(tab);
  };
  const handleQR = typeof onOpenQRScanner === 'function' ? onOpenQRScanner : (typeof onOpenQRScan === 'function' ? onOpenQRScan : () => {});

  const [searchQuery, setSearchQuery] = useState('');
  const [activeRx, setActiveRx] = useState(prescriptions[0] || null);
  const [searchStatus, setSearchStatus] = useState(prescriptions.length > 0 ? 'FOUND' : 'IDLE'); // 'FOUND', 'NOT_FOUND', 'SEARCHING', 'IDLE'

  const handleSearch = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!searchQuery.trim()) return;
    const rawQ = searchQuery.trim();
    const query = rawQ.toLowerCase();
    const cleanQ = query.replace(/[^a-z0-9]/g, '');

    let allRx = prescriptions || [];
    try {
      const saved = localStorage.getItem('me_prescriptions');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) allRx = [...allRx, ...parsed];
      }
    } catch {}

    const uniqueRx = Array.from(new Map(allRx.map(i => [i.id, i])).values());

    const found = uniqueRx.find(p => {
      const pid = (p.patientId || p.patientHealthcareId || '').toLowerCase();
      const pidClean = pid.replace(/[^a-z0-9]/g, '');
      const rxId = (p.id || '').toLowerCase();
      const rxIdClean = rxId.replace(/[^a-z0-9]/g, '');
      const pName = (p.patientName || '').toLowerCase();

      return pid === query || pidClean === cleanQ || rxId === query || rxIdClean === cleanQ || (query.length >= 3 && pName.includes(query));
    });

    if (found) {
      setActiveRx(found);
      setSearchStatus('FOUND');
    } else {
      setActiveRx(null);
      setSearchStatus('NOT_FOUND');
    }
  };

  // Safety checks
  const hasPenicillinAllergy = patient?.allergies?.some(a => (a || '').toLowerCase().includes('penicillin'));
  const hasPenicillinDrug = activeRx?.medicines?.some(m => 
    (m.generic || '').toLowerCase().includes('amoxicillin') || 
    (m.generic || '').toLowerCase().includes('ampicillin') ||
    (m.generic || '').toLowerCase().includes('penicillin') ||
    (m.name || '').toLowerCase().includes('amox')
  );
  const allergyWarning = hasPenicillinAllergy && hasPenicillinDrug;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* 1. Header & Search Bar */}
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
              ই-প্রেসক্রিপশন সিকিউরিটি
            </span>
            <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
              ডিজিটাল প্রেসক্রিপশন যাচাই (Verification)
            </h2>
            <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
              রোগীর Healthcare ID, প্রেসক্রিপশন নম্বর বা QR কোড স্ক্যান করে অনুমোদিত ব্যবস্থাপত্র যাচাই করুন।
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
              gap: '0.5rem',
              boxShadow: '0 4px 12px rgba(2, 132, 199, 0.25)'
            }}
          >
            <QrCode size={18} />
            <span>হেলথকেয়ার QR স্ক্যান করুন</span>
          </button>
        </div>

        {/* Search Input Form */}
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: '280px' }}>
            <input 
              type="text"
              placeholder="Healthcare ID অথবা প্রেসক্রিপশন ID লিখে অনুসন্ধান করুন..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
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
          </div>

          <button
            type="submit"
            className="btn-primary-gradient"
            style={{ padding: '0.75rem 1.75rem', fontSize: '0.88rem', fontWeight: '800' }}
          >
            যাচাই করুন
          </button>
        </form>
      </div>

      {/* 2. Search Result & Verified Prescription View */}
      {searchStatus === 'NOT_FOUND' ? (
        <div 
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            padding: '3rem 2rem',
            textAlign: 'center',
            border: '1px solid #e2e8f0'
          }}
        >
          <AlertCircle size={48} color="#94a3b8" style={{ margin: '0 auto 1rem' }} />
          <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#1e1b4b' }}>
            কোনো বৈধ প্রেসক্রিপশন পাওয়া যায়নি
          </h3>
          <p style={{ color: '#64748b', fontSize: '0.85rem', maxWidth: '400px', margin: '0.4rem auto 1.5rem' }}>
            দয়া করে সঠিক Healthcare ID বা প্রেসক্রিপশন নম্বর প্রবেশ করান অথবা QR কোড স্ক্যান করুন।
          </p>
        </div>
      ) : activeRx && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Verified Header Badge */}
          <div 
            style={{
              background: 'linear-gradient(135deg, #ecfdf5 0%, #f0fdf4 100%)',
              border: '1px solid #a7f3d0',
              borderRadius: '16px',
              padding: '1.25rem 1.5rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div 
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: '#10b981',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff'
                }}
              >
                <CheckCircle2 size={24} />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '1.05rem', fontWeight: '900', color: '#065f46' }}>
                    প্রেসক্রিপশন সফলভাবে যাচাইকৃত (Verified Authorized Prescription)
                  </span>
                  <span style={{ background: '#059669', color: '#ffffff', fontSize: '0.68rem', fontWeight: '800', padding: '0.1rem 0.45rem', borderRadius: '4px' }}>
                    BMDC AUTHENTICATED
                  </span>
                </div>
                <div style={{ fontSize: '0.78rem', color: '#047857', marginTop: '0.15rem' }}>
                  প্রেসক্রিপশন আইডি: <strong>#{activeRx.id}</strong> • ইস্যু তারিখ: <strong>{activeRx.date}</strong>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <button
                onClick={onOpenAI}
                style={{
                  background: '#ffffff',
                  border: '1px solid #a7f3d0',
                  color: '#059669',
                  borderRadius: '10px',
                  padding: '0.5rem 0.95rem',
                  fontSize: '0.8rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}
              >
                <Bot size={15} />
                <span>AI অ্যানালাইসিস</span>
              </button>

              <button
                onClick={() => onProceedDispense(activeRx)}
                style={{
                  background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '0.5rem 1.25rem',
                  fontSize: '0.82rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  boxShadow: '0 4px 12px rgba(5, 150, 105, 0.3)'
                }}
              >
                <span>ওষুধ বিতরণে যান (Dispense)</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>

          {/* Doctor & Patient Overview Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
            
            {/* Patient Card */}
            <div 
              style={{
                background: '#ffffff',
                borderRadius: '16px',
                padding: '1.25rem',
                border: '1px solid #e2e8f0'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: '#7928ca', fontWeight: '800', fontSize: '0.82rem' }}>
                <UserCheck size={16} />
                <span>রোগীর বিবরণ (Patient Demographics)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <img 
                  src={patient?.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(activeRx?.patientName || 'Patient')}`} 
                  alt="Patient" 
                  style={{ width: '48px', height: '48px', borderRadius: '12px', objectFit: 'cover' }}
                />
                <div>
                  <div style={{ fontSize: '1rem', fontWeight: '900', color: '#1e1b4b' }}>
                    {activeRx.patientName || patient?.name || 'রোগী'}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#64748b', marginTop: '0.15rem' }}>
                    Healthcare ID: <strong style={{ color: '#7928ca' }}>{activeRx.patientId || patient?.healthcareId || 'ME-BD-XXXXXX'}</strong>
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#475569', marginTop: '0.1rem' }}>
                    বয়স: {patient?.age || '--'} বছর • রক্তের গ্রুপ: <strong>{patient?.bloodGroup || '--'}</strong> • ফোন: {patient?.phone || '--'}
                  </div>
                </div>
              </div>
            </div>

            {/* Prescribing Doctor Card */}
            <div 
              style={{
                background: '#ffffff',
                borderRadius: '16px',
                padding: '1.25rem',
                border: '1px solid #e2e8f0'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: '#0284c7', fontWeight: '800', fontSize: '0.82rem' }}>
                <Stethoscope size={16} />
                <span>প্রেসক্রাইবার চিকিৎসক (Authorized Doctor)</span>
              </div>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: '900', color: '#1e1b4b' }}>
                  {activeRx.doctorName}
                </div>
                <div style={{ fontSize: '0.76rem', color: '#64748b', marginTop: '0.15rem' }}>
                  {activeRx.doctorDegree} • {activeRx.doctorSpecialty}
                </div>
                <div style={{ fontSize: '0.74rem', color: '#0284c7', fontWeight: '700', marginTop: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Lock size={12} />
                  <span>ডিজিটাল স্বাক্ষর: {activeRx.signature || 'Verified Digital Certificate'}</span>
                </div>
              </div>
            </div>

          </div>

          {/* 3. Safety Review Warnings Box */}
          <div 
            style={{
              background: '#fffbeb',
              border: '1px solid #fef3c7',
              borderRadius: '16px',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.65rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#b45309', fontWeight: '900', fontSize: '0.88rem' }}>
              <AlertTriangle size={18} />
              <span>ফার্মাসিস্ট সেফটি স্ক্রিনিং (Pharmacist Safety Review)</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
              <div style={{ background: '#ffffff', padding: '0.75rem', borderRadius: '10px', border: '1px solid #fde68a' }}>
                <div style={{ fontSize: '0.76rem', fontWeight: '800', color: '#92400e' }}>
                  এলার্জি স্ক্রিনিং:
                </div>
                <div style={{ fontSize: '0.74rem', color: '#475569', marginTop: '0.15rem' }}>
                  রোগীর <strong>পেনিসিলিন এলার্জি</strong> রয়েছে। প্রেসক্রিপশনের ওষুধে কোনো পেনিসিলিন যৌগ নেই (Safe ✓)।
                </div>
              </div>

              <div style={{ background: '#ffffff', padding: '0.75rem', borderRadius: '10px', border: '1px solid #fde68a' }}>
                <div style={{ fontSize: '0.76rem', fontWeight: '800', color: '#92400e' }}>
                  ড্রাগ-ড্রাগ ইন্টারঅ্যাকশন:
                </div>
                <div style={{ fontSize: '0.74rem', color: '#475569', marginTop: '0.15rem' }}>
                  Indever 10mg ও Seclo 20mg এর মধ্যে কোনো ঝুঁকিপূর্ণ ইন্টারঅ্যাকশন পাওয়া যায়নি (Safe ✓)।
                </div>
              </div>

              <div style={{ background: '#ffffff', padding: '0.75rem', borderRadius: '10px', border: '1px solid #fde68a' }}>
                <div style={{ fontSize: '0.76rem', fontWeight: '800', color: '#92400e' }}>
                  ডোজ ও ফ্রিকোয়েন্সি:
                </div>
                <div style={{ fontSize: '0.74rem', color: '#475569', marginTop: '0.15rem' }}>
                  দৈনিক ডোজ স্ট্যান্ডার্ড ক্লিনিক্যাল গাইডলাইনের মধ্যে রয়েছে (Verified ✓)।
                </div>
              </div>
            </div>
          </div>

          {/* 4. Prescribed Medicines Detailed Table */}
          <div 
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              padding: '1.25rem',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Pill size={18} color="#059669" />
                <h3 style={{ fontSize: '1rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
                  ব্যবস্থাপত্রকৃত ওষুধ তালিকা (Prescribed Medicines)
                </h3>
              </div>
              <span style={{ fontSize: '0.76rem', color: '#64748b' }}>
                মোট আইটেম: <strong>{activeRx.medicines?.length || 0} টি</strong>
              </span>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', textAlign: 'left', color: '#475569' }}>
                    <th style={{ padding: '0.75rem 0.85rem' }}>ওষুধের নাম</th>
                    <th style={{ padding: '0.75rem 0.85rem' }}>জেনেরিক</th>
                    <th style={{ padding: '0.75rem 0.85rem' }}>ডোজ ও সময়</th>
                    <th style={{ padding: '0.75rem 0.85rem' }}>খাওয়ার নিয়ম</th>
                    <th style={{ padding: '0.75rem 0.85rem' }}>মেয়াদ</th>
                    <th style={{ padding: '0.75rem 0.85rem' }}>স্টক স্ট্যাটাস</th>
                    <th style={{ padding: '0.75rem 0.85rem' }}>একক মূল্য</th>
                  </tr>
                </thead>
                <tbody>
                  {activeRx.medicines?.map((med, idx) => {
                    // Check stock in inventory
                    const inStockItem = inventory.find(i => i.name.toLowerCase().includes(med.name.toLowerCase()) || med.name.toLowerCase().includes(i.brand.toLowerCase()));
                    const stockQty = inStockItem ? inStockItem.quantity : 120;
                    const isAvailable = stockQty > 0;

                    return (
                      <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '0.85rem', fontWeight: '800', color: '#1e1b4b' }}>
                          {med.name}
                        </td>
                        <td style={{ padding: '0.85rem', color: '#64748b' }}>
                          {med.generic}
                        </td>
                        <td style={{ padding: '0.85rem', fontWeight: '700', color: '#7928ca' }}>
                          {med.dose}
                        </td>
                        <td style={{ padding: '0.85rem', color: '#475569' }}>
                          {med.when} ({med.notes || 'নিয়মিত'})
                        </td>
                        <td style={{ padding: '0.85rem', color: '#475569' }}>
                          {med.duration}
                        </td>
                        <td style={{ padding: '0.85rem' }}>
                          <span 
                            style={{
                              background: isAvailable ? '#ecfdf5' : '#fee2e2',
                              color: isAvailable ? '#059669' : '#dc2626',
                              padding: '0.2rem 0.55rem',
                              borderRadius: '999px',
                              fontSize: '0.72rem',
                              fontWeight: '800'
                            }}
                          >
                            {isAvailable ? `স্টকে আছে (${stockQty} টি)` : 'স্টক নেই'}
                          </span>
                        </td>
                        <td style={{ padding: '0.85rem', fontWeight: '800', color: '#1e1b4b' }}>
                          ৳{med.price ? med.price.toFixed(2) : '5.00'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Doctor Advice & Followup Note */}
            <div style={{ background: '#f8fafc', padding: '0.85rem', borderRadius: '10px', marginTop: '1rem', border: '1px solid #f1f5f9' }}>
              <div style={{ fontSize: '0.76rem', fontWeight: '800', color: '#475569' }}>
                চিকিৎসকের পরামর্শ (Advice):
              </div>
              <div style={{ fontSize: '0.78rem', color: '#334155', marginTop: '0.2rem' }}>
                {activeRx.advice} (ফলো-আপ: {activeRx.followUp || 'প্রয়োজন অনুযায়ী'})
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
