import React, { useState } from 'react';
import { 
  Receipt, 
  Printer, 
  Download, 
  CreditCard, 
  CheckCircle2, 
  DollarSign, 
  User, 
  ShieldCheck,
  Plus,
  Search,
  QrCode,
  AlertTriangle,
  Building2,
  Calendar,
  Clock,
  Sparkles,
  HeartPulse,
  Stethoscope,
  Pill,
  Scissors,
  Droplet,
  Trash2,
  FileCheck,
  Info
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { searchPatientInDB } from '../../api/mongoClient';

export default function HospitalBilling({ 
  admissions = [], 
  patient,
  hospitalProfile 
}) {
  const { logHospitalAudit } = useEcosystem();

  // Search by Healthcare ID
  const [searchQuery, setSearchQuery] = useState('ME-BD-90421882');
  const [selectedAdmId, setSelectedAdmId] = useState(admissions[0]?.id || 'ADM-8901');
  const [discount, setDiscount] = useState(800);
  const [paymentMethod, setPaymentMethod] = useState('bKash');
  const [transactionId, setTransactionId] = useState('TRX-9988210-DGHS');
  const [cashierName, setCashierName] = useState('তাহমিনা পারভীন (ক্যাশিয়ার-০২)');
  const [isPaid, setIsPaid] = useState(true);
  const [showAddServiceModal, setShowAddServiceModal] = useState(false);

  // Pre-configured In-Patient Billing Profiles keyed by Healthcare ID
  const [patientBillsDatabase, setPatientBillsDatabase] = useState({
    'ME-BD-90421882': {
      patientName: 'সাইমা জাহান',
      nameEn: 'Saima Jahan',
      healthcareId: 'ME-BD-90421882',
      age: '২৮ বছর',
      gender: 'নারী',
      bloodGroup: 'B+',
      phone: '01712-345678',
      ward: 'আইসিইউ - নিবিড় পরিচর্যা কেন্দ্র (ICU)',
      bed: 'ICU-BED-02',
      doctor: 'ডাঃ মোসাদ্দেক হোসেন (চিফ ইনটেনসিভিস্ট)',
      diagnosis: 'তীব্র ব্রঙ্কিয়াল অ্যাজমা ও রেসপিরেটরি ডিসট্রেস (Acute Hypoxia)',
      admissionDate: '১৭ আগস্ট, ২০২৬',
      dischargeDate: 'আজ (১৯ আগস্ট, ২০২৬)',
      daysStayed: 3,
      items: [
        { id: 1, desc: 'ICU Ventilator Bed Charges (3 Days @ ৳৫,০০০/দিন)', category: 'বেড ও রুম', qty: 3, unitPrice: 5000, amount: 15000 },
        { id: 2, desc: 'চিফ ইনটেনসিভিস্ট ডাঃ মোসাদ্দেক হোসেন (৩টি ডেলি রাউন্ড ভিজিট @ ৳১,০০০)', category: 'ডাক্তার ফি', qty: 3, unitPrice: 1000, amount: 3000 },
        { id: 3, desc: '২৪/৭ স্পেশালিস্ট নার্সিং ও কার্ডিয়াক টেলিমেট্রি মনিটরিং (৩ দিন @ ৳৮০০)', category: 'নার্সিং কেয়ার', qty: 3, unitPrice: 800, amount: 2400 },
        { id: 4, desc: 'হাই-রেজোলিউশন চেস্ট সিটি স্ক্যান (HRCT Chest Multi-Slice)', category: 'ডায়াগনস্টিক', qty: 1, unitPrice: 4500, amount: 4500 },
        { id: 5, desc: 'আর্টেরিয়াল ব্লাড গ্যাস অ্যানালাইসিস (ABG Analysis) × ২ টেস্ট', category: 'ডায়াগনস্টিক', qty: 2, unitPrice: 800, amount: 1600 },
        { id: 6, desc: '১২-লিড রেস্টিং ইসিজি ট্রেসিং ও ইন্টারপ্রিটেশন', category: 'কার্ডিওলজি', qty: 1, unitPrice: 600, amount: 600 },
        { id: 7, desc: 'কমপ্লিট ব্লাড কাউন্ট (CBC with ESR, Serum IgE)', category: 'ল্যাব টেস্ট', qty: 1, unitPrice: 950, amount: 950 },
        { id: 8, desc: 'ইন-পেশেন্ট ওষুধ ও আইভি ইনফিউশন (Inj. Hydrocortisone, IV Saline, Nebulizer)', category: 'ফার্মেসি ও MAR', qty: 1, unitPrice: 2850, amount: 2850 },
        { id: 9, desc: 'সেন্ট্রাল মেডিকেল অক্সিজেন লাইন ও সাকশন (৭২ ঘণ্টা ফ্লো)', category: 'লাইফ সাপোর্ট', qty: 1, unitPrice: 2200, amount: 2200 }
      ]
    },
    'ME-BD-90214433': {
      patientName: 'রহিম চৌধুরী',
      nameEn: 'Rahim Chowdhury',
      healthcareId: 'ME-BD-90214433',
      age: '৫২ বছর',
      gender: 'পুরুষ',
      bloodGroup: 'O-',
      phone: '01819-456789',
      ward: 'সিসিইউ - করোনারি কেয়ার ইউনিট (CCU)',
      bed: 'CCU-BED-01',
      doctor: 'ডাঃ এস এম জামান (কার্ডিওলজিস্ট)',
      diagnosis: 'Acute Coronary Syndrome (Inferior Wall STEMI)',
      admissionDate: '১৬ আগস্ট, ২০২৬',
      dischargeDate: 'আজ (১৯ আগস্ট, ২০২৬)',
      daysStayed: 4,
      items: [
        { id: 1, desc: 'CCU Cardiac Bed Charges (4 Days @ ৳৪,০০০/দিন)', category: 'বেড ও রুম', qty: 4, unitPrice: 4000, amount: 16000 },
        { id: 2, desc: 'কনসালটেন্ট কার্ডিওলজিস্ট ডাঃ এস এম জামান ভিজিট ফি (৪ দিন @ ৳১,২০০)', category: 'ডাক্তার ফি', qty: 4, unitPrice: 1200, amount: 4800 },
        { id: 3, desc: '২৪/৭ সিসিইউ আইসিইউ নার্সিং কেয়ার ও টেলিমেট্রি (৪ দিন @ ৳৭০০)', category: 'নার্সিং কেয়ার', qty: 4, unitPrice: 700, amount: 2800 },
        { id: 4, desc: 'Serum Troponin-I STAT Quantitative Cardiac Marker', category: 'ডায়াগনস্টিক', qty: 1, unitPrice: 1500, amount: 1500 },
        { id: 5, desc: 'ইকোকার্ডিওগ্রাফি (2D Echo with Color Doppler)', category: 'কার্ডিওলজি', qty: 1, unitPrice: 3500, amount: 3500 },
        { id: 6, desc: '১২-লিড সিরিয়াল ইসিজি টেস্ট (৪টি)', category: 'কার্ডিওলজি', qty: 4, unitPrice: 500, amount: 2000 },
        { id: 7, desc: 'ল্যাব প্রোফাইল (Serum Electrolytes, Lipid Profile, HbA1c)', category: 'ল্যাব টেস্ট', qty: 1, unitPrice: 1800, amount: 1800 },
        { id: 8, desc: 'কার্ডিয়াক ইমার্জেন্সি ইনজেকশন ও আইভি থেরাপি (Streptokinase, Heparin, Nitroglycerin)', category: 'ফার্মেসি ও MAR', qty: 1, unitPrice: 4200, amount: 4200 }
      ]
    },
    'ME-BD-47290344': {
      patientName: 'সাদিয়া রহমান',
      nameEn: 'Sadia Rahman',
      healthcareId: 'ME-BD-47290344',
      age: '৩৫ বছর',
      gender: 'নারী',
      bloodGroup: 'A+',
      phone: '01911-234567',
      ward: 'জেনারেল মেডিসিন ওয়ার্ড',
      bed: 'GEN-BED-04',
      doctor: 'ডাঃ তানভীর হাসান (মেডিসিন স্পেশালিস্ট)',
      diagnosis: 'Sinus Tachycardia with Severe Dehydration',
      admissionDate: '১৮ আগস্ট, ২০২৬',
      dischargeDate: 'আজ (১৯ আগস্ট, ২০২৬)',
      daysStayed: 2,
      items: [
        { id: 1, desc: 'General Ward Bed Charges (2 Days @ ৳১,৫০০/দিন)', category: 'বেড ও রুম', qty: 2, unitPrice: 1500, amount: 3000 },
        { id: 2, desc: 'মেডিসিন কনসালটেন্ট ভিজিট ফি (২ দিন @ ৳৬০০)', category: 'ডাক্তার ফি', qty: 2, unitPrice: 600, amount: 1200 },
        { id: 3, desc: 'নার্সিং স্টেশন ও ভাইটালস চার্টিং চার্জ', category: 'নার্সিং কেয়ার', qty: 2, unitPrice: 400, amount: 800 },
        { id: 4, desc: 'ল্যাব টেস্ট (CBC with ESR, Serum Electrolytes, Urine R/E)', category: 'ল্যাব টেস্ট', qty: 1, unitPrice: 1450, amount: 1450 },
        { id: 5, desc: 'আইভি স্যালাইন ও অ্যান্টিমেটিক মেডিসিন (IV Cholera Saline × 3 Bags)', category: 'ফার্মেসি ও MAR', qty: 1, unitPrice: 980, amount: 980 }
      ]
    }
  });

  // Current active patient bill
  const currentBill = patientBillsDatabase[searchQuery] || patientBillsDatabase['ME-BD-90421882'];

  // Add Custom Service Form State
  const [newServiceName, setNewServiceName] = useState('');
  const [newServiceCategory, setNewServiceCategory] = useState('অন্যান্য');
  const [newServiceQty, setNewServiceQty] = useState(1);
  const [newServicePrice, setNewServicePrice] = useState(500);

  const subtotal = currentBill.items.reduce((acc, curr) => acc + curr.amount, 0);
  const grandTotal = Math.max(0, subtotal - discount);

  const handleSearchPatient = async (e) => {
    if (e) e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;

    // 1. Check if patient already exists in local bills database
    if (patientBillsDatabase[q]) {
      return;
    }

    // 2. Query Central Sync Relay & Supabase for live cross-device patient record
    try {
      const livePatient = await searchPatientInDB(q);
      if (livePatient) {
        const liveHid = livePatient.healthcareId || livePatient.healthcare_id || livePatient.id;
        const generated = {
          patientName: livePatient.name || livePatient.nameEn || 'নিবন্ধিত রোগী',
          nameEn: livePatient.nameEn || livePatient.name || 'In-Patient Citizen',
          healthcareId: liveHid,
          age: livePatient.age || '২৮ বছর',
          gender: livePatient.gender || 'পুরুষ',
          bloodGroup: livePatient.bloodGroup || 'B+',
          phone: livePatient.phone || '01700-000000',
          ward: 'জেনারেল মেডিসিন ওয়ার্ড',
          bed: 'GEN-BED-08',
          doctor: 'ডাঃ তানভীর হাসান (মেডিসিন স্পেশালিস্ট)',
          diagnosis: 'Acute Febrile Illness & Clinical Observation',
          admissionDate: '১৭ আগস্ট, ২০২৬',
          dischargeDate: 'আজ',
          daysStayed: 2,
          items: [
            { id: 1, desc: 'General Ward Bed Charges (2 Days @ ৳১,৫০০/দিন)', category: 'বেড ও রুম', qty: 2, unitPrice: 1500, amount: 3000 },
            { id: 2, desc: 'কনসালটেন্ট স্পেশালিস্ট ভিজিট ফি (২ দিন @ ৳৮০০)', category: 'ডাক্তার ফি', qty: 2, unitPrice: 800, amount: 1600 },
            { id: 3, desc: 'হাসপাতাল ল্যাবরেটরি টেস্ট (CBC, Electrolytes, RBS)', category: 'ডায়াগনস্টিক', qty: 1, unitPrice: 1650, amount: 1650 },
            { id: 4, desc: 'ইন-পেশেন্ট ওষুধ ও সাপ্লাই', category: 'ফার্মেসি ও MAR', qty: 1, unitPrice: 1250, amount: 1250 }
          ]
        };

        setPatientBillsDatabase(prev => ({
          ...prev,
          [liveHid]: generated
        }));
        setSearchQuery(liveHid);
        return;
      }
    } catch (err) {
      console.warn('[Billing patient lookup error]:', err);
    }

    // 3. Check if matches a name in existing mock list
    let foundKey = Object.keys(patientBillsDatabase).find(k => 
      patientBillsDatabase[k].patientName.toLowerCase().includes(q.toLowerCase()) ||
      patientBillsDatabase[k].healthcareId.toLowerCase().includes(q.toLowerCase())
    );

    if (foundKey) {
      setSearchQuery(foundKey);
    } else {
      // Generate a new clinical in-patient bill dynamically for this healthcare ID
      const generated = {
        patientName: q.startsWith('ME-') ? 'নিবন্ধিত রোগী' : q,
        nameEn: 'In-Patient Citizen',
        healthcareId: q.startsWith('ME-') ? q : `ME-BD-${Math.floor(10000000 + Math.random() * 90000000)}`,
        age: '৪০ বছর',
        gender: 'পুরুষ',
        bloodGroup: 'B+',
        phone: '01700-000000',
        ward: 'জেনারেল মেডিসিন ওয়ার্ড',
        bed: 'GEN-BED-08',
        doctor: 'ডাঃ তানভীর হাসান (মেডিসিন স্পেশালিস্ট)',
        diagnosis: 'Acute Febrile Illness & Post-Op Observation',
        admissionDate: '১৭ আগস্ট, ২০২৬',
        dischargeDate: 'আজ',
        daysStayed: 3,
        items: [
          { id: 1, desc: 'General Ward Bed Charges (3 Days @ ৳১,৫০০/দিন)', category: 'বেড ও রুম', qty: 3, unitPrice: 1500, amount: 4500 },
          { id: 2, desc: 'কনসালটেন্ট স্পেশালিস্ট ভিজিট ফি (৩ দিন @ ৳৮০০)', category: 'ডাক্তার ফি', qty: 3, unitPrice: 800, amount: 2400 },
          { id: 3, desc: '২৪/৭ নার্সিং ও ভাইটালস চার্টিং চার্জ (৩ দিন @ ৳৪০০)', category: 'নার্সিং কেয়ার', qty: 3, unitPrice: 400, amount: 1200 },
          { id: 4, desc: 'হাসপাতাল ল্যাবরেটরি টেস্ট (CBC, Electrolytes, Serum Creatinine)', category: 'ডায়াগনস্টিক', qty: 1, unitPrice: 1650, amount: 1650 },
          { id: 5, desc: 'ইন-পেশেন্ট ওষুধ ও আইভি স্যালাইন (MAR চার্ট অনুযায়ী)', category: 'ফার্মেসি ও MAR', qty: 1, unitPrice: 1850, amount: 1850 }
        ]
      };

      setPatientBillsDatabase(prev => ({
        ...prev,
        [generated.healthcareId]: generated
      }));
      setSearchQuery(generated.healthcareId);
    }
  };

  const handleAddCustomService = (e) => {
    e.preventDefault();
    if (!newServiceName) return;

    const newItem = {
      id: Date.now(),
      desc: newServiceName,
      category: newServiceCategory,
      qty: Number(newServiceQty) || 1,
      unitPrice: Number(newServicePrice) || 0,
      amount: (Number(newServiceQty) || 1) * (Number(newServicePrice) || 0)
    };

    setPatientBillsDatabase(prev => {
      const updatedList = { ...prev };
      if (updatedList[searchQuery]) {
        updatedList[searchQuery] = {
          ...updatedList[searchQuery],
          items: [...updatedList[searchQuery].items, newItem]
        };
      }
      return updatedList;
    });

    setNewServiceName('');
    setShowAddServiceModal(false);
  };

  const handleRemoveItem = (itemId) => {
    setPatientBillsDatabase(prev => {
      const updatedList = { ...prev };
      if (updatedList[searchQuery]) {
        updatedList[searchQuery] = {
          ...updatedList[searchQuery],
          items: updatedList[searchQuery].items.filter(i => i.id !== itemId)
        };
      }
      return updatedList;
    });
  };

  const handleCompletePaymentClearance = () => {
    setIsPaid(true);
    logHospitalAudit('DISCHARGE_PAYMENT_CLEARED', `Invoice for ${currentBill.patientName} (${currentBill.healthcareId}) cleared. Amount: ৳${grandTotal}`);
    alert(`✓ পেমেন্ট ক্লিয়ারেন্স সম্পন্ন হয়েছে!\nরোগী: ${currentBill.patientName}\nপরিশোধিত অর্থ: ৳${grandTotal.toLocaleString('en-IN')}\n\nরোগীর ডিজিটাল মানি রসিদ প্রস্তুত এবং ডিসচার্জ ছাড়পত্র ইস্যু করা হয়েছে।`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      
      {/* 1. Header & Central Zero-Harassment Model Information */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '1.25rem 1.6rem',
          border: '1.5px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div 
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 10px rgba(5, 150, 105, 0.25)'
              }}
            >
              <Receipt size={22} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                  সেন্ট্রালাইজড বিলিং ও ফাইনাল ডিসচার্জ রসিদ (Centralized Discharge Billing)
                </h2>
                <span style={{ background: '#ecfdf5', color: '#059669', fontSize: '0.7rem', fontWeight: '900', padding: '0.12rem 0.5rem', borderRadius: '999px', border: '1px solid #a7f3d0' }}>
                  জিরো-হ্যারাসমেন্ট ইন-পেশেন্ট মডেল
                </span>
              </div>
              <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.78rem', color: '#64748b' }}>
                ভর্তি থাকার সময়ে কোনো নগদ টাকা দিতে হবে না। ছাড়পত্রের দিন হেলথ আইডি সার্চ করে সকল খরচের চূড়ান্ত রসিদ প্রিন্ট করুন।
              </p>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button
            onClick={() => window.print()}
            style={{
              background: '#ffffff',
              border: '1.5px solid #059669',
              color: '#059669',
              borderRadius: '10px',
              padding: '0.55rem 1.15rem',
              fontSize: '0.82rem',
              fontWeight: '900',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              boxShadow: '0 2px 8px rgba(5, 150, 105, 0.15)'
            }}
          >
            <Printer size={16} />
            <span>🖨️ প্রিন্ট মানি রসিদ (Print Receipt)</span>
          </button>
        </div>
      </div>

      {/* 2. Explanatory Notice Banner (ভর্তির পর থেকে কোনো টাকা নেওয়ার নিয়ম নেই) */}
      <div 
        style={{
          background: 'linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%)',
          border: '1.5px solid #a7f3d0',
          borderRadius: '14px',
          padding: '0.85rem 1.25rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          boxShadow: '0 2px 8px rgba(5, 150, 105, 0.06)'
        }}
      >
        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#059669', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <ShieldCheck size={18} />
        </div>
        <div style={{ fontSize: '0.8rem', color: '#065f46', lineHeight: 1.4 }}>
          <strong>সেন্ট্রালাইজড বিলিং নীতিমালা:</strong> রোগী হাসপাতালে ভর্তি থাকা অবস্থায় ফার্মেসি, নার্সিং বা ল্যাবে রোগীকে কোনো নগদ অর্থ দিতে হয় না। প্রতিটি সার্ভিস সেন্ট্রাল ডিজিটাল লেজারে স্বয়ংক্রিয়ভাবে জমা হয়। ছাড়পত্রের দিন এই কাউন্টার থেকে ১-ক্লিকে মোট হিসেব সমন্বয় ও অফিশিয়াল রসিদ প্রিন্ট করা হয়।
        </div>
      </div>

      {/* 3. Patient Search Bar by Healthcare ID / Name */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '16px',
          padding: '1.15rem 1.35rem',
          border: '1.5px solid #e2e8f0',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.02)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Search size={16} color="#059669" />
            <h3 style={{ fontSize: '0.92rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              ছাড়পত্রপ্রাপ্ত রোগীর বিলিং অনুসন্ধান (Search Patient Discharge Bill)
            </h3>
          </div>
          <span style={{ fontSize: '0.72rem', color: '#64748b' }}>হেলথ আইডি বা নাম দিয়ে সার্ভিস তালিকা লোড করুন</span>
        </div>

        <form onSubmit={handleSearchPatient} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '280px', position: 'relative' }}>
            <input 
              type="text"
              placeholder="🔍 রোগীর Healthcare ID (যেমন: ME-BD-90421882) অথবা মোবাইল নম্বর লিখুন..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.65rem 0.85rem 0.65rem 2.4rem',
                borderRadius: '10px',
                border: '1.5px solid #cbd5e1',
                fontSize: '0.84rem',
                fontWeight: '700',
                outline: 'none',
                background: '#ffffff',
                boxSizing: 'border-box'
              }}
            />
            <Search 
              size={17} 
              color="#059669" 
              style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} 
            />
          </div>

          <button
            type="submit"
            style={{
              background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '10px',
              padding: '0.65rem 1.35rem',
              fontSize: '0.82rem',
              fontWeight: '900',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              boxShadow: '0 2px 8px rgba(5, 150, 105, 0.25)'
            }}
          >
            <Receipt size={16} />
            <span>বিল ও রসিদ লোড করুন</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAddServiceModal(true)}
            style={{
              background: '#f8fafc',
              border: '1.2px solid #cbd5e1',
              color: '#334155',
              borderRadius: '10px',
              padding: '0.65rem 1rem',
              fontSize: '0.8rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            <Plus size={15} color="#059669" />
            <span>+ অতিরিক্ত সার্ভিস যুক্ত</span>
          </button>
        </form>

        {/* Quick Demo Patients Pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', marginTop: '0.15rem' }}>
          <span style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '800' }}>রোগীর প্রোফাইল কুইক লোড:</span>
          {Object.keys(patientBillsDatabase).map(k => {
            const p = patientBillsDatabase[k];
            const isSelected = searchQuery === k;
            return (
              <button
                type="button"
                key={k}
                onClick={() => setSearchQuery(k)}
                style={{
                  background: isSelected ? '#059669' : '#f8fafc',
                  color: isSelected ? '#ffffff' : '#334155',
                  border: `1px solid ${isSelected ? '#059669' : '#cbd5e1'}`,
                  borderRadius: '8px',
                  padding: '0.2rem 0.6rem',
                  fontSize: '0.72rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  transition: 'all 0.15s'
                }}
              >
                {p.patientName} ({p.ward.split(' ')[0]} - {p.bed})
              </button>
            );
          })}
        </div>
      </div>

      {/* ============================================================== */}
      {/* 4. OFFICIAL DISCHARGE MONEY RECEIPT & INVOICE (PRINTABLE)      */}
      {/* ============================================================== */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '20px',
          padding: '2.25rem',
          border: '2px solid #e2e8f0',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.04)',
          maxWidth: '900px',
          margin: '0 auto',
          width: '100%',
          boxSizing: 'border-box',
          position: 'relative'
        }}
        className="printable-hospital-bill"
        id="printable-bill-receipt"
      >
        {/* Top Hospital Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2.5px solid #059669', paddingBottom: '1.25rem', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'linear-gradient(135deg, #059669, #047857)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 10px rgba(5, 150, 105, 0.3)' }}>
              <Building2 size={26} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: 0, letterSpacing: '-0.01em' }}>
                {hospitalProfile?.name || 'রাজশাহী মেডিকেল হাসপাতাল (HIS)'}
              </h2>
              <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.15rem' }}>
                {hospitalProfile?.address || 'লহ্মীপুর, রাজশাহী'} • হটলাইন: {hospitalProfile?.phone || '০১৭০০-০০০০০০'}
              </div>
              <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: '800', marginTop: '0.1rem' }}>
                গণপ্রজাতন্ত্রী বাংলাদেশ সরকার DGHS অনুমোদিত লাইসেন্স: {hospitalProfile?.licenseNo || 'HIS-102537'}
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ display: 'inline-block', background: isPaid ? '#ecfdf5' : '#fee2e2', color: isPaid ? '#059669' : '#dc2626', border: `1.5px solid ${isPaid ? '#a7f3d0' : '#fca5a5'}`, padding: '0.25rem 0.75rem', borderRadius: '8px', fontSize: '0.76rem', fontWeight: '900' }}>
              {isPaid ? '✓ PAID MONEY RECEIPT' : 'DUE / PENDING'}
            </div>
            <div style={{ fontSize: '0.88rem', fontWeight: '900', color: '#1e1b4b', marginTop: '0.35rem' }}>
              রসিদ নং: REC-HOSP-2026-{currentBill.healthcareId.slice(-4)}
            </div>
            <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: '0.1rem' }}>
              প্রিন্ট তারিখ: {currentBill.dischargeDate}
            </div>
          </div>
        </div>

        {/* Patient In-Patient Details Box */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem', background: '#f8fafc', padding: '1rem 1.25rem', borderRadius: '14px', marginBottom: '1.25rem', border: '1px solid #e2e8f0', fontSize: '0.8rem' }}>
          <div>
            <div><strong>রোগীর নাম:</strong> <span style={{ fontSize: '0.92rem', fontWeight: '900', color: '#1e1b4b' }}>{currentBill.patientName}</span> ({currentBill.nameEn})</div>
            <div style={{ marginTop: '0.2rem' }}><strong>Healthcare ID:</strong> <span style={{ color: '#7928ca', fontWeight: '900' }}>{currentBill.healthcareId}</span></div>
            <div style={{ marginTop: '0.2rem' }}><strong>বয়স ও লিঙ্গ:</strong> {currentBill.age} • {currentBill.gender} • রক্ত: <strong style={{ color: '#dc2626' }}>{currentBill.bloodGroup}</strong></div>
          </div>
          <div>
            <div><strong>ভর্তি ওয়ার্ড ও বেড:</strong> <span style={{ color: '#0284c7', fontWeight: '800' }}>{currentBill.ward} ({currentBill.bed})</span></div>
            <div style={{ marginTop: '0.2rem' }}><strong>কনসালটেন্ট:</strong> {currentBill.doctor}</div>
            <div style={{ marginTop: '0.2rem' }}><strong>ডায়াগনোসিস:</strong> {currentBill.diagnosis}</div>
          </div>
          <div>
            <div><strong>ভর্তির তারিখ:</strong> {currentBill.admissionDate}</div>
            <div style={{ marginTop: '0.2rem' }}><strong>ছাড়পত্রের তারিখ:</strong> {currentBill.dischargeDate}</div>
            <div style={{ marginTop: '0.2rem' }}><strong>মোট অবস্থানকাল:</strong> <strong style={{ color: '#059669' }}>{currentBill.daysStayed} দিন</strong></div>
          </div>
        </div>

        {/* Itemized Service Breakdown Table */}
        <div style={{ overflowX: 'auto', marginBottom: '1.25rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
            <thead>
              <tr style={{ background: '#f1f5f9', borderBottom: '2px solid #cbd5e1', textAlign: 'left', color: '#1e1b4b' }}>
                <th style={{ padding: '0.75rem 0.85rem', width: '40px' }}>ক্র.</th>
                <th style={{ padding: '0.75rem 0.85rem' }}>গৃহীত সার্ভিসের বিবরণ (Service Description)</th>
                <th style={{ padding: '0.75rem 0.85rem' }}>বিভাগ / ক্যাটাগরি</th>
                <th style={{ padding: '0.75rem 0.85rem', textAlign: 'center' }}>পরিমাণ/দিন</th>
                <th style={{ padding: '0.75rem 0.85rem', textAlign: 'right' }}>দর (৳)</th>
                <th style={{ padding: '0.75rem 0.85rem', textAlign: 'right' }}>মোট (৳)</th>
                <th className="no-print" style={{ padding: '0.75rem 0.5rem', width: '30px' }}></th>
              </tr>
            </thead>
            <tbody>
              {currentBill.items.map((item, idx) => (
                <tr key={item.id || idx} style={{ borderBottom: '1px solid #f1f5f9', background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
                  <td style={{ padding: '0.7rem 0.85rem', color: '#64748b' }}>{idx + 1}.</td>
                  <td style={{ padding: '0.7rem 0.85rem', fontWeight: '800', color: '#1e1b4b' }}>
                    {item.desc}
                  </td>
                  <td style={{ padding: '0.7rem 0.85rem', color: '#64748b' }}>
                    <span style={{ background: '#f1f5f9', color: '#475569', fontSize: '0.7rem', padding: '0.12rem 0.45rem', borderRadius: '4px', fontWeight: '700' }}>
                      {item.category}
                    </span>
                  </td>
                  <td style={{ padding: '0.7rem 0.85rem', textAlign: 'center', fontWeight: '700' }}>{item.qty}</td>
                  <td style={{ padding: '0.7rem 0.85rem', textAlign: 'right' }}>৳{item.unitPrice.toLocaleString('en-IN')}.00</td>
                  <td style={{ padding: '0.7rem 0.85rem', textAlign: 'right', fontWeight: '900', color: '#1e1b4b' }}>
                    ৳{item.amount.toLocaleString('en-IN')}.00
                  </td>
                  <td className="no-print" style={{ padding: '0.7rem 0.5rem', textAlign: 'center' }}>
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(item.id)}
                      style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', opacity: 0.6 }}
                      title="আইটেমটি মুছুন"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Calculations, Discount & Grand Total */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '2px solid #e2e8f0', paddingTop: '1.15rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ fontSize: '0.78rem', color: '#475569' }}>
            <div>পেমেন্ট মেথড: <strong style={{ color: '#059669' }}>{paymentMethod}</strong> (TxID: {transactionId})</div>
            <div style={{ marginTop: '0.2rem' }}>দায়িত্বপ্রাপ্ত ক্যাশিয়ার: <strong>{cashierName}</strong></div>
            <div style={{ marginTop: '0.25rem', fontSize: '0.7rem', color: '#64748b' }}>
              🔒 ডিজিটালি ভেরিফায়েড সেন্ট্রাল ইনভয়েস • DGHS SHA-256 এনক্রিপ্টেড
            </div>
          </div>

          <div style={{ textAlign: 'right', fontSize: '0.85rem', minWidth: '220px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748b', marginBottom: '0.2rem' }}>
              <span>সর্বমোট সার্ভিসের খরচ:</span>
              <span>৳{subtotal.toLocaleString('en-IN')}.00</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#dc2626', fontWeight: '700', marginBottom: '0.35rem' }}>
              <span>ইকোসিস্টেম / সরকারি ছাড়:</span>
              <span>-৳{discount.toLocaleString('en-IN')}.00</span>
            </div>

            <div style={{ borderTop: '1.5px solid #cbd5e1', paddingTop: '0.45rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '1rem', fontWeight: '900', color: '#1e1b4b' }}>মোট পরিশোধযোগ্য:</span>
              <span style={{ fontSize: '1.45rem', fontWeight: '900', color: '#059669' }}>
                ৳{grandTotal.toLocaleString('en-IN')}.00
              </span>
            </div>
          </div>
        </div>

        {/* Official Hospital Seal & Signatures (for Print) */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '2.5rem', paddingTop: '1rem', borderTop: '1px dashed #cbd5e1' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: '130px', borderBottom: '1px solid #64748b', marginBottom: '0.3rem' }}></div>
            <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: '700' }}>রোগী / অভিভাবকের স্বাক্ষর</div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', padding: '0.25rem 0.65rem', borderRadius: '6px', fontSize: '0.68rem', color: '#059669', fontWeight: '800', marginBottom: '0.3rem' }}>
              ✓ HOSPITAL PAID & CLEARED
            </div>
            <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: '700' }}>অনুমোদিত ক্যাশিয়ার ও সিল</div>
          </div>
        </div>

        {/* Actions Bottom Bar (Excluded from Print) */}
        <div className="no-print" style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem', borderTop: '1px solid #e2e8f0', paddingTop: '1.15rem' }}>
          <button
            type="button"
            onClick={() => window.print()}
            style={{
              background: '#f8fafc',
              border: '1.5px solid #cbd5e1',
              borderRadius: '10px',
              padding: '0.65rem 1.35rem',
              fontSize: '0.85rem',
              fontWeight: '900',
              color: '#334155',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem'
            }}
          >
            <Printer size={16} />
            <span>🖨️ প্রিন্ট মানি রসিদ (Print Receipt)</span>
          </button>

          <button
            type="button"
            onClick={handleCompletePaymentClearance}
            style={{
              background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '10px',
              padding: '0.65rem 1.6rem',
              fontSize: '0.88rem',
              fontWeight: '900',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              boxShadow: '0 4px 14px rgba(5, 150, 105, 0.3)'
            }}
          >
            <CheckCircle2 size={17} />
            <span>পেমেন্ট ও ডিসচার্জ ক্লিয়ারেন্স সম্পন্ন করুন ✓</span>
          </button>
        </div>

      </div>

      {/* ============================================================== */}
      {/* 5. MODAL: ADD CUSTOM ADDITIONAL SERVICE TO BILL                */}
      {/* ============================================================== */}
      {showAddServiceModal && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(8px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          <div 
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              width: '100%',
              maxWidth: '520px',
              border: '2px solid #059669',
              padding: '1.5rem',
              boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Plus size={18} color="#059669" />
                <h3 style={{ fontSize: '1.1rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                  অতিরিক্ত সার্ভিস বা খরচ যোগ করুন
                </h3>
              </div>
              <button
                onClick={() => setShowAddServiceModal(false)}
                style={{ background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddCustomService} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div>
                <label style={{ fontSize: '0.76rem', fontWeight: '800', color: '#64748b' }}>সার্ভিসের নাম / বিবরণ *</label>
                <input 
                  type="text"
                  placeholder="যেমন: স্পেশাল এম্বুলেন্স ডিসপ্যাচ, এক্সট্রা ড্রেসিং"
                  value={newServiceName}
                  onChange={(e) => setNewServiceName(e.target.value)}
                  required
                  style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.82rem', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ fontSize: '0.76rem', fontWeight: '800', color: '#64748b' }}>ক্যাটাগরি</label>
                  <select 
                    value={newServiceCategory} 
                    onChange={(e) => setNewServiceCategory(e.target.value)}
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.8rem' }}
                  >
                    <option value="বেড ও রুম">বেড ও রুম</option>
                    <option value="ডাক্তার ফি">ডাক্তার ফি</option>
                    <option value="নার্সিং কেয়ার">নার্সিং কেয়ার</option>
                    <option value="ডায়াগনস্টিক">ডায়াগনস্টিক</option>
                    <option value="ফার্মেসি ও MAR">ফার্মেসি ও MAR</option>
                    <option value="অ্যাম্বুলেন্স">অ্যাম্বুলেন্স</option>
                    <option value="সার্জারি / ওটি">সার্জারি / ওটি</option>
                    <option value="অন্যান্য">অন্যান্য</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.76rem', fontWeight: '800', color: '#64748b' }}>পরিমাণ / দিন</label>
                  <input 
                    type="number" 
                    min="1" 
                    value={newServiceQty} 
                    onChange={(e) => setNewServiceQty(Number(e.target.value))}
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.8rem' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.76rem', fontWeight: '800', color: '#64748b' }}>একক মূল্য (৳) *</label>
                <input 
                  type="number" 
                  min="0" 
                  value={newServicePrice} 
                  onChange={(e) => setNewServicePrice(Number(e.target.value))}
                  required
                  style={{ width: '100%', padding: '0.5rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.85rem', fontWeight: '800', color: '#059669', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => setShowAddServiceModal(false)}
                  style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '0.5rem 1rem', fontSize: '0.8rem', fontWeight: '800', cursor: 'pointer' }}
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  style={{ background: '#059669', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '0.5rem 1.25rem', fontSize: '0.82rem', fontWeight: '900', cursor: 'pointer' }}
                >
                  + বিল আইটেমে যুক্ত করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Print CSS Styling */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-bill-receipt, #printable-bill-receipt * {
            visibility: visible;
          }
          #printable-bill-receipt {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            border: none !important;
            box-shadow: none !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

    </div>
  );
}
