import React from 'react';
import { 
  FileText, 
  ShoppingBag, 
  Pill, 
  AlertTriangle, 
  Clock, 
  CircleDollarSign, 
  Search, 
  QrCode, 
  UserCheck, 
  PlusCircle, 
  Boxes, 
  Truck, 
  Receipt, 
  Sparkles, 
  ShieldCheck, 
  ThermometerSnowflake, 
  CheckCircle2, 
  AlertCircle,
  ArrowRight,
  ExternalLink
} from 'lucide-react';

export default function PharmacyDashboard({ 
  pharmacyProfile, 
  inventory = [], 
  orders = [], 
  prescriptions = [], 
  dispensedRecords = [], 
  patient = null,
  lang, 
  onSelectTab = () => {}, 
  onNavigate = () => {},
  onOpenQRScan = () => {},
  onOpenQRScanner = () => {},
  onOpenAddMed = () => {},
  onOpenAI = () => {}
}) {
  const handleNav = (tab) => {
    if (typeof onSelectTab === 'function') onSelectTab(tab);
    else if (typeof onNavigate === 'function') onNavigate(tab);
  };
  const handleQR = typeof onOpenQRScanner === 'function' ? onOpenQRScanner : (typeof onOpenQRScan === 'function' ? onOpenQRScan : () => handleNav('verification'));
  // Compute KPI counts dynamically from real state
  const pendingOrdersCount = orders.filter(o => o.status !== 'DELIVERED' && o.status !== 'CANCELLED').length;
  const lowStockCount = inventory.filter(i => i.status === 'LOW_STOCK').length;
  const nearExpiryCount = inventory.filter(i => i.status === 'NEAR_EXPIRY' || i.status === 'EXPIRED').length;
  const totalDispensedCount = dispensedRecords.reduce((acc, curr) => acc + (curr.items?.length || 0), 0);
  const todayRevenue = dispensedRecords.reduce((acc, curr) => acc + (curr.totalAmount || 0), 0);

  const kpis = [
    {
      id: 'kpi-rx',
      titleBn: 'আজকের প্রেসক্রিপশন',
      titleEn: "Today's Prescriptions",
      value: `${prescriptions.length} টি`,
      change: 'রিয়েল-টাইম সিঙ্কড',
      icon: FileText,
      color: '#7928ca',
      bg: '#f3e8ff',
      border: 'rgba(121, 40, 202, 0.2)',
      tab: 'verification'
    },
    {
      id: 'kpi-orders',
      titleBn: 'অপেক্ষমাণ অর্ডার',
      titleEn: 'Pending Orders',
      value: `${pendingOrdersCount} টি`,
      change: 'ডেলিভারি প্রস্তুত',
      icon: ShoppingBag,
      color: '#0284c7',
      bg: '#e0f2fe',
      border: 'rgba(2, 132, 199, 0.2)',
      tab: 'orders'
    },
    {
      id: 'kpi-dispensed',
      titleBn: 'বিতরণ করা ওষুধ',
      titleEn: 'Medicines Dispensed',
      value: `${totalDispensedCount} টি`,
      change: '১০০% ভেরিফাইড',
      icon: Pill,
      color: '#059669',
      bg: '#ecfdf5',
      border: 'rgba(5, 150, 105, 0.2)',
      tab: 'dispensing'
    },
    {
      id: 'kpi-lowstock',
      titleBn: 'কম স্টক অ্যালার্ট',
      titleEn: 'Low Stock Items',
      value: `${lowStockCount} আইটেম`,
      change: 'রি-অর্ডার প্রয়োজন',
      icon: AlertTriangle,
      color: '#d97706',
      bg: '#fef3c7',
      border: 'rgba(217, 119, 6, 0.2)',
      tab: 'inventory'
    },
    {
      id: 'kpi-expiry',
      titleBn: 'শীঘ্রই মেয়াদ শেষ',
      titleEn: 'Expiring Soon',
      value: `${nearExpiryCount} টি`,
      change: 'মনিটরিং সক্রিয়',
      icon: Clock,
      color: '#dc2626',
      bg: '#fee2e2',
      border: 'rgba(220, 38, 38, 0.2)',
      tab: 'expiry'
    },
    {
      id: 'kpi-revenue',
      titleBn: 'আজকের বিক্রয়',
      titleEn: "Today's Revenue",
      value: `৳${todayRevenue.toLocaleString('en-IN')}`,
      change: 'ক্যাশ ও ডিজিটাল',
      icon: CircleDollarSign,
      color: '#10b981',
      bg: '#f0fdf4',
      border: 'rgba(16, 185, 129, 0.2)',
      tab: 'billing'
    }
  ];

  const quickActions = [
    { labelBn: 'প্রেসক্রিপশন যাচাই', labelEn: 'Verify Prescription', icon: Search, tab: 'verification', color: '#7928ca', bg: '#f3e8ff' },
    { labelBn: 'হেলথকেয়ার QR স্ক্যান', labelEn: 'Scan Healthcare QR', icon: QrCode, action: handleQR, color: '#0284c7', bg: '#e0f2fe' },
    { labelBn: 'রোগী খুঁজুন', labelEn: 'Search Patient', icon: UserCheck, tab: 'patients', color: '#059669', bg: '#ecfdf5' },
    { labelBn: 'ওষুধ বিতরণ করুন', labelEn: 'Dispense Medicine', icon: Pill, tab: 'dispensing', color: '#d946ef', bg: '#fdf4ff' },
    { labelBn: 'নতুন ওষুধ যুক্ত করুন', labelEn: 'Add Medicine', icon: PlusCircle, action: onOpenAddMed, color: '#0891b2', bg: '#ecfeff' },
    { labelBn: 'স্টক আপডেট করুন', labelEn: 'Update Stock', icon: Boxes, tab: 'inventory', color: '#ea580c', bg: '#fff7ed' },
    { labelBn: 'নতুন অনলাইন অর্ডার', labelEn: 'New Online Order', icon: Truck, tab: 'orders', color: '#4f46e5', bg: '#eef2ff' },
    { labelBn: 'ইনভয়েস তৈরি করুন', labelEn: 'Create Invoice', icon: Receipt, tab: 'billing', color: '#16a34a', bg: '#f0fdf4' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      
      {/* 1. Welcome & Pharmacy Profile Showcase */}
      <div 
        style={{
          background: 'linear-gradient(135deg, #ffffff 0%, #fdf4ff 50%, #f0fdf4 100%)',
          borderRadius: '20px',
          padding: '1.5rem 1.75rem',
          border: '1px solid rgba(168, 85, 247, 0.25)',
          boxShadow: '0 10px 30px -10px rgba(121, 40, 202, 0.08)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.25rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <img 
            src={pharmacyProfile?.avatar || "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&q=80&w=300"} 
            alt="Pharmacy" 
            style={{ width: '64px', height: '64px', borderRadius: '16px', objectFit: 'cover', border: '2px solid #ffffff', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
          />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: '1.4rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                {pharmacyProfile?.name || 'মডেল ফার্মেসি ও ড্রাগ হাব'}
              </h2>
              <span 
                style={{
                  background: '#dcfce7',
                  color: '#15803d',
                  padding: '0.2rem 0.65rem',
                  borderRadius: '999px',
                  fontSize: '0.72rem',
                  fontWeight: '800',
                  border: '1px solid #86efac',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}
              >
                <ShieldCheck size={13} />
                <span>লাইসেন্স ভেরিফাইড (DGDA Model Pharmacy)</span>
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginTop: '0.4rem', color: '#475569', fontSize: '0.82rem', flexWrap: 'wrap' }}>
              <div>
                <strong>লাইসেন্স নং:</strong> <span style={{ color: '#059669', fontWeight: '700' }}>{pharmacyProfile?.drugLicenseNo || 'DGDA-PENDING'}</span>
              </div>
              <div>
                <strong>চিফ ফার্মাসিস্ট:</strong> <span style={{ fontWeight: '700', color: '#1e1b4b' }}>{pharmacyProfile?.chiefPharmacist || 'অন-ডিউটি ফার্মাসিস্ট'}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#0284c7', fontWeight: '700' }}>
                <ThermometerSnowflake size={14} />
                <span>{pharmacyProfile?.coldChainStorage || 'কোাল্ড চেইন ২°-৮°C সক্রিয়'}</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem' }}>
          <button
            onClick={() => onSelectTab('profile')}
            style={{
              background: '#ffffff',
              border: '1px solid #cbd5e1',
              padding: '0.55rem 1rem',
              borderRadius: '12px',
              fontSize: '0.82rem',
              fontWeight: '700',
              color: '#334155',
              cursor: 'pointer'
            }}
          >
            ফার্মেসি প্রোফাইল
          </button>
          <button
            onClick={() => onSelectTab('verification')}
            className="btn-primary-gradient"
            style={{
              padding: '0.55rem 1.25rem',
              fontSize: '0.82rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <span>প্রেসক্রিপশন যাচাই</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {/* 2. STAT / Clinical Safety Alert Banner */}
      <div 
        style={{
          background: (patient?.allergies && patient.allergies.length > 0) ? 'linear-gradient(90deg, #fff1f2 0%, #fff7ed 100%)' : 'linear-gradient(90deg, #f0fdf4 0%, #ecfeff 100%)',
          border: (patient?.allergies && patient.allergies.length > 0) ? '1px solid #fecdd3' : '1px solid #bbf7d0',
          borderRadius: '16px',
          padding: '0.85rem 1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.03)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div 
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: (patient?.allergies && patient.allergies.length > 0) ? '#ffe4e6' : '#dcfce7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: (patient?.allergies && patient.allergies.length > 0) ? '#e11d48' : '#16a34a'
            }}
          >
            {(patient?.allergies && patient.allergies.length > 0) ? <AlertCircle size={20} /> : <CheckCircle2 size={20} />}
          </div>
          <div>
            {(patient?.allergies && patient.allergies.length > 0) ? (
              <>
                <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#9f1239' }}>
                  ফার্মেসি সেফটি এলার্ট: {patient.name} ({patient.healthcareId}) এর {patient.allergies.join(', ')} এলার্জি রয়েছে ⚠
                </div>
                <div style={{ fontSize: '0.74rem', color: '#be123c', marginTop: '0.1rem' }}>
                  সংশ্লিষ্ট গ্রুপের ওষুধ বা বিকল্প ডিসপেনস করার সময় সতর্কতা অবলম্বন করুন।
                </div>
              </>
            ) : (
              <>
                <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#166534' }}>
                  স্মার্ট ড্রাগ ডিসপেনসিং ও প্রেসক্রিপশন অডিট সক্রিয় ✓
                </div>
                <div style={{ fontSize: '0.74rem', color: '#15803d', marginTop: '0.1rem' }}>
                  ডিজিটাল হেলথ আইডি দিয়ে প্রেসক্রিপশন ও ওষুধ স্টক রিয়েল-টাইমে যাচাই করা যাবে।
                </div>
              </>
            )}
          </div>
        </div>

        <button
          onClick={() => onSelectTab('verification')}
          style={{
            background: '#e11d48',
            color: '#ffffff',
            border: 'none',
            borderRadius: '8px',
            padding: '0.4rem 0.85rem',
            fontSize: '0.76rem',
            fontWeight: '800',
            cursor: 'pointer',
            whiteSpace: 'nowrap'
          }}
        >
          প্রেসক্রিপশন চেক করুন
        </button>
      </div>

      {/* 3. 6 Real-Time KPI Cards */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem'
        }}
      >
        {kpis.map((kpi) => {
          const IconC = kpi.icon;
          return (
            <div
              key={kpi.id}
              onClick={() => onSelectTab(kpi.tab)}
              style={{
                background: '#ffffff',
                borderRadius: '18px',
                padding: '1.25rem',
                border: `1px solid ${kpi.border}`,
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.03)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
              className="kpi-card-hover"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: '700', color: '#64748b' }}>
                    {lang === 'bn' ? kpi.titleBn : kpi.titleEn}
                  </div>
                  <div style={{ fontSize: '1.65rem', fontWeight: '900', color: '#1e1b4b', marginTop: '0.35rem' }}>
                    {kpi.value}
                  </div>
                </div>

                <div 
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: kpi.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: kpi.color
                  }}
                >
                  <IconC size={20} strokeWidth={2.3} />
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.85rem', paddingTop: '0.65rem', borderTop: '1px solid #f1f5f9' }}>
                <span style={{ fontSize: '0.72rem', fontWeight: '700', color: kpi.color }}>
                  {kpi.change}
                </span>
                <ArrowRight size={13} color="#94a3b8" />
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. Quick Actions Panel */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
            {lang === 'bn' ? 'কুইক অ্যাকশন হাব' : 'Quick Actions Hub'}
          </h3>
          <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
            দ্রুত প্রেসক্রিপশন ভেরিফিকেশন ও ডিসপেন্সিং
          </span>
        </div>

        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '0.85rem'
          }}
        >
          {quickActions.map((qa, idx) => {
            const IconQA = qa.icon;
            return (
              <button
                key={idx}
                onClick={() => {
                  if (qa.action) qa.action();
                  else if (qa.tab) onSelectTab(qa.tab);
                }}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '14px',
                  padding: '0.9rem 1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.02)'
                }}
                className="qa-btn-hover"
              >
                <div 
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    background: qa.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: qa.color,
                    flexShrink: 0
                  }}
                >
                  <IconQA size={18} strokeWidth={2.3} />
                </div>
                <div style={{ fontSize: '0.82rem', fontWeight: '800', color: '#1e1b4b', lineHeight: 1.2 }}>
                  {lang === 'bn' ? qa.labelBn : qa.labelEn}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. Live Queue Snapshot (Prescriptions & Deliveries) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.25rem' }}>
        
        {/* Left: Active Prescriptions Pending Dispensing */}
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
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
              <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
                {lang === 'bn' ? 'প্রেসক্রিপশন কিউ (Dispensing Queue)' : 'Active Prescriptions Queue'}
              </h4>
            </div>
            <button
              onClick={() => onSelectTab('verification')}
              style={{ background: 'none', border: 'none', color: '#7928ca', fontSize: '0.78rem', fontWeight: '700', cursor: 'pointer' }}
            >
              সব দেখুন →
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {prescriptions.map((rx) => (
              <div 
                key={rx.id}
                style={{
                  padding: '0.85rem',
                  borderRadius: '12px',
                  background: '#f8fafc',
                  border: '1px solid #f1f5f9',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#1e1b4b' }}>
                    {rx.patientName} <span style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: '600' }}>({rx.patientId})</span>
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#475569', marginTop: '0.2rem' }}>
                    ডাঃ: {rx.doctorName} • {rx.medicines?.length || 0} টি ওষুধ
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.15rem' }}>
                    তারিখ: {rx.date}
                  </div>
                </div>

                <button
                  onClick={() => onSelectTab('dispensing')}
                  style={{
                    background: 'linear-gradient(135deg, #059669, #10b981)',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '0.45rem 0.85rem',
                    fontSize: '0.76rem',
                    fontWeight: '800',
                    cursor: 'pointer'
                  }}
                >
                  ডিসপেন্স 💊
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Active Delivery Orders */}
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
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#0284c7' }} />
              <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
                {lang === 'bn' ? 'চলমান হোম ডেলিভারি' : 'Active Home Deliveries'}
              </h4>
            </div>
            <button
              onClick={() => onSelectTab('delivery')}
              style={{ background: 'none', border: 'none', color: '#0284c7', fontSize: '0.78rem', fontWeight: '700', cursor: 'pointer' }}
            >
              ট্র্যাকিং দেখুন →
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {orders.map((ord) => (
              <div 
                key={ord.id}
                style={{
                  padding: '0.85rem',
                  borderRadius: '12px',
                  background: '#f8fafc',
                  border: '1px solid #f1f5f9',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#1e1b4b' }}>
                    {ord.patientName} <span style={{ color: '#0284c7', fontSize: '0.74rem' }}>#{ord.id}</span>
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#475569', marginTop: '0.2rem' }}>
                    ঠিকানা: {ord.deliveryAddress}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#059669', fontWeight: '700', marginTop: '0.15rem' }}>
                    রাইডার: {ord.rider?.name || 'অ্যাসাইন হচ্ছে'}
                  </div>
                </div>

                <span 
                  style={{
                    background: ord.status === 'OUT_FOR_DELIVERY' ? '#e0f2fe' : '#ecfdf5',
                    color: ord.status === 'OUT_FOR_DELIVERY' ? '#0284c7' : '#059669',
                    padding: '0.25rem 0.65rem',
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    fontWeight: '800'
                  }}
                >
                  {ord.status === 'OUT_FOR_DELIVERY' ? 'অন দ্য ওয়ে 🚴' : 'প্যাকড ✓'}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        .kpi-card-hover:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.06) !important;
        }
        .qa-btn-hover:hover {
          border-color: #7928ca !important;
          transform: translateY(-2px);
          box-shadow: 0 6px 15px rgba(121, 40, 202, 0.08) !important;
        }
      `}</style>
    </div>
  );
}
