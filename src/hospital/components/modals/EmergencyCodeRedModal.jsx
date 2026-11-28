import React, { useState } from 'react';
import { 
  Flame, 
  X, 
  AlertTriangle, 
  Building2, 
  HeartPulse, 
  BedDouble, 
  Activity, 
  Stethoscope, 
  Clock, 
  CheckCircle2, 
  ShieldAlert, 
  Sparkles, 
  User,
  Zap,
  PhoneCall
} from 'lucide-react';
import { useEcosystem } from '../../../context/EcosystemContext';

export default function EmergencyCodeRedModal({
  isOpen,
  onClose,
  onTriggerSuccess,
  prefilledWardId = 'ward-icu'
}) {
  const {
    hospitalWards = [],
    patient,
    triggerWardEmergencyCodeRed
  } = useEcosystem();

  const [selectedWardId, setSelectedWardId] = useState(prefilledWardId);
  const [patientName, setPatientName] = useState(patient?.name || 'সাইমা জাহান');
  const [healthcareId, setHealthcareId] = useState(patient?.healthcareId || 'ME-BD-90421882');
  const [age, setAge] = useState(patient?.age || '২৮');
  const [gender, setGender] = useState(patient?.gender || 'নারী');
  const [bloodGroup, setBloodGroup] = useState(patient?.bloodGroup || 'B+');
  const [emergencyType, setEmergencyType] = useState('তীব্র শ্বাসকষ্ট ও Hypoxia (Low SpO2: 81%)');
  const [bp, setBp] = useState('85/55');
  const [hr, setHr] = useState('132 bpm');
  const [spo2, setSpo2] = useState('81%');
  const [allergies, setAllergies] = useState('Penicillin, Ceftriaxone');
  const [preArrivalNotes, setPreArrivalNotes] = useState('অক্সিজেন লেভেল কম (৮১%) এবং বুকে তীব্র চাপ। অনতিবিলম্বে সেন্ট্রাল O2, ভেন্টিলেটর বেড ও ক্র্যাশ-কার্ট প্রস্তুত রাখা প্রয়োজন।');
  const [etaMinutes, setEtaMinutes] = useState(3);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const emergencyOptions = [
    { label: 'তীব্র হার্ট অ্যাটাক (Acute STEMI / Severe Chest Pain)', ward: 'ward-ccu', notes: 'বুকে তীব্র ব্যথা ও ইসিজি এসটি-এলিভেশন। ডিফিব্রিলেটর, ইসিজি ও জরুরি থ্রম্বোলাইটিক্স প্রস্তুত রাখুন।' },
    { label: 'সড়ক দুর্ঘটনা ও পলিট্রমা (Road Accident / Heavy Bleeding)', ward: 'ward-trauma', notes: 'মাল্টিপল ফ্র্যাকচার ও তীব্র রক্তক্ষরণ। ট্রমা টিম, সেন্ট্রাল লাইন ও ও-নেগেটিভ রক্ত রেডি রাখুন।' },
    { label: 'তীব্র শ্বাসকষ্ট ও Hypoxia (Severe Respiratory Distress)', ward: 'ward-icu', notes: 'অক্সিজেন লেভেল কম (৮১%) এবং তীব্র শ্বাসকষ্ট। সেন্ট্রাল অক্সিজেন ও ভেন্টিলেটর বেড প্রস্তুত রাখুন।' },
    { label: 'তীব্র স্ট্রোক ও মস্তিষ্কে রক্তক্ষরণ (Acute Ischemic Stroke)', ward: 'ward-icu', notes: 'হঠাৎ প্যারালাইসিস ও সংজ্ঞাহীন অবস্থা। নিউরো আইসিইউ বেড ও সিটি স্ক্যান টিমকে অ্যালার্ট পাঠান।' },
    { label: 'সেপটিক শক ও লো বিপি (Septic Shock / Anaphylaxis)', ward: 'ward-icu', notes: 'রক্তচাপ আশঙ্কাজনকভাবে কম (৮০/৫০)। জরুরি নরঅ্যাড্রেনালিন ইনফিউশন ও আইসিইউ ক্র্যাশ-কার্ট রেডি রাখুন।' },
    { label: 'শিশু জরুরি অবস্থা ও খিঁচুনি (Pediatric Seizure / Trauma)', ward: 'ward-pediatric', notes: 'তীব্র জ্বর ও শ্বাসরোধক অবস্থা। পেডিয়াট্রিক ভেন্টিলেটর ও অ্যান্টি-কনভালস্যান্ট প্রস্তুত রাখুন।' }
  ];

  const handleSelectEmergencyType = (opt) => {
    setEmergencyType(opt.label);
    if (opt.ward) setSelectedWardId(opt.ward);
    if (opt.notes) setPreArrivalNotes(opt.notes);
  };

  const handleFillPatientDemo = () => {
    if (patient) {
      setPatientName(patient.name || 'সাইমা জাহান');
      setHealthcareId(patient.healthcareId || 'ME-BD-90421882');
      setAge(patient.age || '২৮');
      setGender(patient.gender || 'নারী');
      setBloodGroup(patient.bloodGroup || 'B+');
    } else {
      setPatientName('সাইমা জাহান');
      setHealthcareId('ME-BD-90421882');
      setAge('২৮');
      setGender('নারী');
      setBloodGroup('B+');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const allergyList = allergies ? allergies.split(',').map(a => a.trim()).filter(Boolean) : [];

    const triggeredAlert = triggerWardEmergencyCodeRed({
      targetWardId: selectedWardId,
      patientName,
      healthcareId,
      age,
      gender,
      bloodGroup,
      emergencyType,
      vitals: { bp, hr, spo2, temp: '99.4°F' },
      allergies: allergyList,
      preArrivalNotes,
      etaMinutes
    });

    setTimeout(() => {
      setIsSubmitting(false);
      if (onTriggerSuccess) {
        onTriggerSuccess(triggeredAlert, selectedWardId);
      }
      onClose();
    }, 400);
  };

  return (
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
          maxWidth: '780px',
          maxHeight: '92vh',
          overflowY: 'auto',
          border: '2px solid #ef4444',
          boxShadow: '0 25px 60px -15px rgba(220, 38, 38, 0.4)',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {/* Top High-Urgency Header */}
        <div 
          style={{
            background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
            color: '#ffffff',
            padding: '1.25rem 1.75rem',
            borderTopLeftRadius: '18px',
            borderTopRightRadius: '18px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'sticky',
            top: 0,
            zIndex: 10
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div 
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: '#ffffff',
                color: '#dc2626',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                animation: 'pulse 1.5s infinite'
              }}
            >
              <Flame size={26} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ background: '#991b1b', color: '#fef2f2', fontSize: '0.7rem', fontWeight: '900', padding: '0.15rem 0.5rem', borderRadius: '4px', border: '1px solid #f87171' }}>
                  STAT RAPID RESPONSE
                </span>
                <span style={{ fontSize: '0.78rem', color: '#fecaca', fontWeight: '700' }}>
                  ১-ক্লিক ইমার্জেন্সি ট্রিগার
                </span>
              </div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '900', margin: '0.2rem 0 0', color: '#ffffff', letterSpacing: '-0.01em' }}>
                🚨 EMERGENCY / CODE RED রেসপন্স অ্যাক্টিভেশন
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              border: 'none',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} style={{ padding: '1.5rem 1.75rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Notice Banner */}
          <div 
            style={{
              background: '#fff1f2',
              border: '1.2px solid #fecdd3',
              borderRadius: '12px',
              padding: '0.75rem 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldAlert size={18} color="#dc2626" />
              <span style={{ fontSize: '0.82rem', color: '#991b1b', fontWeight: '700' }}>
                বাটনে চাপামাত্রই সংশ্লিষ্ট ওয়ার্ডের মনিটরে সাইরেন অ্যালার্ম বাজবে এবং প্রি-অ্যারাইভাল চেকলিস্ট সক্রিয় হবে।
              </span>
            </div>
            <button
              type="button"
              onClick={handleFillPatientDemo}
              style={{
                background: '#ffffff',
                border: '1px solid #fca5a5',
                borderRadius: '8px',
                color: '#b91c1c',
                fontSize: '0.72rem',
                fontWeight: '800',
                padding: '0.3rem 0.65rem',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              🔄 রোগীর আইডি ডাটা লোড
            </button>
          </div>

          {/* 1. Destination Ward Selection */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '900', color: '#1e1b4b', marginBottom: '0.45rem' }}>
              ১. গন্তব্য ওয়ার্ড বা আইসিইউ ইউনিট নির্ধারণ করুন (Destination Ward) *
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.5rem' }}>
              {hospitalWards.map(w => {
                const isSelected = selectedWardId === w.id;
                return (
                  <button
                    type="button"
                    key={w.id}
                    onClick={() => setSelectedWardId(w.id)}
                    style={{
                      background: isSelected ? '#fee2e2' : '#f8fafc',
                      border: `1.5px solid ${isSelected ? '#dc2626' : '#e2e8f0'}`,
                      borderRadius: '10px',
                      padding: '0.65rem 0.75rem',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.15s',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem'
                    }}
                  >
                    <Building2 size={16} color={isSelected ? '#dc2626' : '#64748b'} />
                    <div>
                      <div style={{ fontSize: '0.78rem', fontWeight: '900', color: isSelected ? '#991b1b' : '#1e1b4b' }}>
                        {w.code} - {w.nameBn.split(' ')[0]}
                      </div>
                      <div style={{ fontSize: '0.66rem', color: isSelected ? '#b91c1c' : '#64748b' }}>
                        খালি: {w.availableBeds} টি বেড
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Quick Emergency Category / Issue */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '900', color: '#1e1b4b', marginBottom: '0.45rem' }}>
              ২. সমস্যার ধরন বা জরুরি ক্যাটাগরি (Emergency Issue) *
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.5rem' }}>
              {emergencyOptions.map((opt, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => handleSelectEmergencyType(opt)}
                  style={{
                    background: emergencyType === opt.label ? '#dc2626' : '#f1f5f9',
                    color: emergencyType === opt.label ? '#ffffff' : '#334155',
                    border: `1px solid ${emergencyType === opt.label ? '#dc2626' : '#cbd5e1'}`,
                    borderRadius: '8px',
                    padding: '0.35rem 0.65rem',
                    fontSize: '0.72rem',
                    fontWeight: '800',
                    cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}
                >
                  {opt.label.split('(')[0]}
                </button>
              ))}
            </div>
            <input 
              type="text"
              value={emergencyType}
              onChange={(e) => setEmergencyType(e.target.value)}
              placeholder="জরুরি সমস্যার কারণ লিখুন..."
              required
              style={{
                width: '100%',
                padding: '0.55rem 0.85rem',
                borderRadius: '10px',
                border: '1.5px solid #cbd5e1',
                fontSize: '0.82rem',
                fontWeight: '700',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* 3. Patient Vitals & Identification */}
          <div style={{ background: '#f8fafc', borderRadius: '14px', padding: '1rem', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: '900', color: '#1e1b4b', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <User size={16} color="#7928ca" />
              <span>রোগীর তাৎক্ষণিক তথ্য ও ভাইটালস (Health ID / QR Linked)</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <div>
                <label style={{ fontSize: '0.72rem', fontWeight: '700', color: '#64748b' }}>রোগীর নাম</label>
                <input 
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  style={{ width: '100%', padding: '0.45rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', fontWeight: '800', boxSizing: 'border-box' }}
                  required
                />
              </div>
              <div>
                <label style={{ fontSize: '0.72rem', fontWeight: '700', color: '#64748b' }}>Healthcare ID</label>
                <input 
                  type="text"
                  value={healthcareId}
                  onChange={(e) => setHealthcareId(e.target.value)}
                  style={{ width: '100%', padding: '0.45rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', fontWeight: '800', color: '#7928ca', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.72rem', fontWeight: '700', color: '#64748b' }}>বয়স / লিঙ্গ / রক্ত</label>
                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  <input 
                    type="text" 
                    value={age} 
                    onChange={(e) => setAge(e.target.value)} 
                    placeholder="বয়স" 
                    style={{ width: '33%', padding: '0.45rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.78rem', textAlign: 'center' }} 
                  />
                  <select 
                    value={gender} 
                    onChange={(e) => setGender(e.target.value)} 
                    style={{ width: '33%', padding: '0.45rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.78rem' }}
                  >
                    <option value="নারী">নারী</option>
                    <option value="পুরুষ">পুরুষ</option>
                    <option value="অন্যান্য">অন্যান্য</option>
                  </select>
                  <select 
                    value={bloodGroup} 
                    onChange={(e) => setBloodGroup(e.target.value)} 
                    style={{ width: '34%', padding: '0.45rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.78rem', fontWeight: '800', color: '#dc2626' }}
                  >
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="অজানা">অজানা</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Vitals Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.6rem' }}>
              <div>
                <label style={{ fontSize: '0.7rem', fontWeight: '800', color: '#dc2626' }}>রক্তচাপ (BP)</label>
                <input 
                  type="text" 
                  value={bp} 
                  onChange={(e) => setBp(e.target.value)} 
                  placeholder="85/55" 
                  style={{ width: '100%', padding: '0.4rem', borderRadius: '8px', border: '1px solid #fca5a5', fontSize: '0.78rem', fontWeight: '800', boxSizing: 'border-box' }} 
                />
              </div>
              <div>
                <label style={{ fontSize: '0.7rem', fontWeight: '800', color: '#b45309' }}>পালস / HR</label>
                <input 
                  type="text" 
                  value={hr} 
                  onChange={(e) => setHr(e.target.value)} 
                  placeholder="130 bpm" 
                  style={{ width: '100%', padding: '0.4rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.78rem', fontWeight: '800', boxSizing: 'border-box' }} 
                />
              </div>
              <div>
                <label style={{ fontSize: '0.7rem', fontWeight: '800', color: '#0284c7' }}>SpO2 লেভেল</label>
                <input 
                  type="text" 
                  value={spo2} 
                  onChange={(e) => setSpo2(e.target.value)} 
                  placeholder="82%" 
                  style={{ width: '100%', padding: '0.4rem', borderRadius: '8px', border: '1px solid #bae6fd', fontSize: '0.78rem', fontWeight: '900', color: '#0284c7', boxSizing: 'border-box' }} 
                />
              </div>
              <div>
                <label style={{ fontSize: '0.7rem', fontWeight: '800', color: '#e11d48' }}>ড্রাগ অ্যালার্জি (Allergies)</label>
                <input 
                  type="text" 
                  value={allergies} 
                  onChange={(e) => setAllergies(e.target.value)} 
                  placeholder="Penicillin, Sulfa" 
                  style={{ width: '100%', padding: '0.4rem', borderRadius: '8px', border: '1px solid #fecdd3', fontSize: '0.76rem', boxSizing: 'border-box' }} 
                />
              </div>
            </div>
          </div>

          {/* 4. Pre-Arrival Notes & ETA */}
          <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.35rem' }}>
                প্রাক-ভর্তি বিশেষ নির্দেশনা ও নোট (Pre-arrival Notes for Ward Team)
              </label>
              <textarea
                value={preArrivalNotes}
                onChange={(e) => setPreArrivalNotes(e.target.value)}
                rows={2}
                style={{
                  width: '100%',
                  padding: '0.5rem 0.75rem',
                  borderRadius: '10px',
                  border: '1px solid #cbd5e1',
                  fontSize: '0.78rem',
                  outline: 'none',
                  boxSizing: 'border-box',
                  resize: 'none'
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.35rem' }}>
                পৌঁছানোর সময় (ETA)
              </label>
              <select
                value={etaMinutes}
                onChange={(e) => setEtaMinutes(Number(e.target.value))}
                style={{
                  width: '100%',
                  padding: '0.55rem',
                  borderRadius: '10px',
                  border: '1.5px solid #dc2626',
                  fontSize: '0.8rem',
                  fontWeight: '900',
                  color: '#991b1b',
                  background: '#fef2f2'
                }}
              >
                <option value={1}>১ মিনিট (তাৎক্ষণিক)</option>
                <option value={2}>২ মিনিট</option>
                <option value={3}>৩ মিনিট</option>
                <option value={5}>৫ মিনিট</option>
              </select>
            </div>
          </div>

          {/* Submit Action Buttons */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                background: '#f8fafc',
                border: '1.5px solid #cbd5e1',
                borderRadius: '12px',
                padding: '0.75rem 1.25rem',
                fontSize: '0.85rem',
                fontWeight: '800',
                color: '#475569',
                cursor: 'pointer'
              }}
            >
              বাতিল
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '12px',
                padding: '0.75rem 1.75rem',
                fontSize: '0.92rem',
                fontWeight: '900',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 6px 20px rgba(220, 38, 38, 0.4)',
                animation: 'pulseGlow 2s infinite'
              }}
            >
              <Zap size={18} />
              <span>{isSubmitting ? 'ট্রিগার পাঠানো হচ্ছে...' : '🚨 ট্রিগার CODE RED ও সাইরেন অ্যালার্ম বাজান →'}</span>
            </button>
          </div>

        </form>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes pulseGlow {
          0% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.5); }
          70% { box-shadow: 0 0 0 12px rgba(220, 38, 38, 0); }
          100% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0); }
        }
      `}</style>
    </div>
  );
}
