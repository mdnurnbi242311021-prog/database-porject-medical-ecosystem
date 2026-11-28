import React, { useState, useMemo } from 'react';
import { 
  Heart, 
  Scale, 
  ShieldAlert, 
  Activity, 
  Pill, 
  Scissors, 
  Edit3, 
  Droplets,
  Plus,
  Thermometer,
  Wind,
  LineChart,
  Zap
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import EditPatientProfileModal from './modals/EditPatientProfileModal';

export default function UnifiedHealthOverview({ onOpenAddVital = () => {}, onOpenTrends = () => {} }) {
  const { patient, currentUser, vitals = [], language } = useEcosystem();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const isEn = language === 'en';

  const activePatient = currentUser?.role === 'patient' ? { ...patient, ...currentUser } : patient;

  const height = activePatient?.heightCm || activePatient?.height || '';
  const weight = activePatient?.weightKg || activePatient?.weight || '';
  const bloodGroup = activePatient?.bloodGroup || (isEn ? 'N/A' : 'যোগ করা হয়নি');

  // Dynamic BMI Calculation
  const bmiData = useMemo(() => {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    if (!h || !w || h <= 0 || w <= 0) {
      return { 
        value: '---', 
        category: isEn ? 'N/A' : 'অজানা', 
        color: '#64748b', 
        bg: '#f8fafc',
        border: '#e2e8f0'
      };
    }
    const hM = h / 100;
    const val = (w / (hM * hM)).toFixed(1);
    let category = isEn ? 'Normal' : 'স্বাভাবিক';
    let color = '#059669';
    let bg = '#ecfdf5';
    let border = '#a7f3d0';

    if (val < 18.5) {
      category = isEn ? 'Underweight' : 'কম ওজন';
      color = '#d97706';
      bg = '#fffbeb';
      border = '#fde68a';
    } else if (val >= 18.5 && val <= 24.9) {
      category = isEn ? 'Normal' : 'স্বাভাবিক';
      color = '#059669';
      bg = '#ecfdf5';
      border = '#a7f3d0';
    } else if (val >= 25 && val <= 29.9) {
      category = isEn ? 'Overweight' : 'অতিরিক্ত';
      color = '#ea580c';
      bg = '#fff7ed';
      border = '#fed7aa';
    } else {
      category = isEn ? 'Obese' : 'স্থূলতা';
      color = '#dc2626';
      bg = '#fef2f2';
      border = '#fca5a5';
    }
    return { value: val, category, color, bg, border };
  }, [height, weight, isEn]);

  const allergies = Array.isArray(activePatient?.allergies) ? activePatient.allergies : [];
  const chronic = Array.isArray(activePatient?.chronicConditions) ? activePatient.chronicConditions : [];
  const medications = activePatient?.currentMedications || '';
  const surgeries = activePatient?.pastSurgeries || (Array.isArray(activePatient?.surgeries) ? activePatient.surgeries.join(', ') : '');

  // Live Vitals
  const getMetricData = (type) => {
    return (vitals || []).find(v => v.type && v.type.toLowerCase().includes(type.toLowerCase())) || null;
  };

  const hr = getMetricData('Heart Rate');
  const bp = getMetricData('Blood Pressure');
  const spo2 = getMetricData('SpO2');
  const bg = getMetricData('Blood Glucose');
  const temp = getMetricData('Temperature');

  const compactPills = [
    {
      id: 'blood',
      label: isEn ? 'Blood' : 'রক্ত',
      value: bloodGroup,
      unit: '',
      icon: Droplets,
      iconColor: '#dc2626',
      bg: '#fef2f2',
      border: '#fecaca',
      valColor: '#dc2626'
    },
    {
      id: 'height',
      label: isEn ? 'Height' : 'উচ্চতা',
      value: height ? `${height}` : '---',
      unit: height ? 'cm' : '',
      icon: Activity,
      iconColor: '#16a34a',
      bg: '#f0fdf4',
      border: '#bbf7d0',
      valColor: '#15803d'
    },
    {
      id: 'weight',
      label: isEn ? 'Weight' : 'ওজন',
      value: weight ? `${weight}` : '---',
      unit: weight ? 'kg' : '',
      icon: Scale,
      iconColor: '#2563eb',
      bg: '#eff6ff',
      border: '#bfdbfe',
      valColor: '#1d4ed8'
    },
    {
      id: 'bmi',
      label: 'BMI',
      value: bmiData.value,
      unit: bmiData.category !== 'N/A' && bmiData.category !== 'অজানা' ? `(${bmiData.category})` : '',
      icon: Zap,
      iconColor: bmiData.color,
      bg: bmiData.bg,
      border: bmiData.border,
      valColor: bmiData.color
    },
    {
      id: 'hr',
      label: isEn ? 'Pulse' : 'পালস',
      value: hr ? hr.value : '74',
      unit: 'bpm',
      icon: Heart,
      iconColor: '#e11d48',
      bg: '#fff1f2',
      border: '#fecdd3',
      valColor: '#be123c'
    },
    {
      id: 'bp',
      label: isEn ? 'BP' : 'রক্তচাপ',
      value: bp ? bp.value : '120/80',
      unit: '',
      icon: Activity,
      iconColor: '#7c3aed',
      bg: '#f5f3ff',
      border: '#ddd6fe',
      valColor: '#6d28d9'
    },
    {
      id: 'spo2',
      label: 'SpO₂',
      value: spo2 ? spo2.value : '98',
      unit: '%',
      icon: Wind,
      iconColor: '#0284c7',
      bg: '#f0f9ff',
      border: '#bae6fd',
      valColor: '#0369a1'
    },
    {
      id: 'bg',
      label: isEn ? 'Sugar' : 'সুগার',
      value: bg ? bg.value : '5.6',
      unit: 'mmol',
      icon: Droplets,
      iconColor: '#0d9488',
      bg: '#f0fdfa',
      border: '#99f6e4',
      valColor: '#0f766e'
    },
    {
      id: 'temp',
      label: isEn ? 'Temp' : 'তাপমাত্রা',
      value: temp ? temp.value : '98.4',
      unit: '°F',
      icon: Thermometer,
      iconColor: '#d97706',
      bg: '#fffbeb',
      border: '#fde68a',
      valColor: '#b45309'
    }
  ];

  return (
    <>
      <div 
        className="glass-card"
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '0.75rem 1rem',
          border: '1.5px solid #e2e8f0',
          boxShadow: '0 2px 10px rgba(0,0,0,0.02)',
          marginBottom: '1rem',
          position: 'relative'
        }}
      >
        {/* 1. Header Bar: Title + Compact Action Buttons */}
        <div 
          style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '0.55rem', 
            flexWrap: 'wrap', 
            gap: '0.4rem' 
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <div 
              style={{ 
                width: '26px', 
                height: '26px', 
                borderRadius: '8px', 
                background: 'linear-gradient(135deg, #ec4899, #8b5cf6)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: '#ffffff'
              }}
            >
              <Activity size={14} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span style={{ fontSize: '0.92rem', fontWeight: '900', color: '#1e1b4b', lineHeight: 1 }}>
                {isEn ? 'Health Profile & Vitals' : 'স্বাস্থ্য তথ্য ও ভাইটাল মেট্রিক্স'}
              </span>
              <span 
                style={{ 
                  fontSize: '0.62rem', 
                  background: '#ecfdf5', 
                  color: '#059669', 
                  padding: '0.05rem 0.35rem', 
                  borderRadius: '999px', 
                  fontWeight: '800',
                  border: '1px solid #a7f3d0'
                }}
              >
                LIVE
              </span>
            </div>
          </div>

          {/* Action Chips */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <button
              type="button"
              onClick={onOpenAddVital}
              style={{
                background: 'linear-gradient(135deg, #7928ca, #d946ef)',
                color: '#ffffff',
                border: 'none',
                padding: '0.22rem 0.55rem',
                borderRadius: '7px',
                fontSize: '0.7rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.2rem'
              }}
            >
              <Plus size={11} strokeWidth={3} />
              <span>{isEn ? 'Add Vital' : 'ভাইটাল যোগ'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenTrends}
              style={{
                background: '#f0f9ff',
                border: '1px solid #bae6fd',
                color: '#0284c7',
                padding: '0.22rem 0.5rem',
                borderRadius: '7px',
                fontSize: '0.7rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.2rem'
              }}
            >
              <LineChart size={11} />
              <span>{isEn ? 'Trends' : 'ট্রেন্ডস'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsEditOpen(true)}
              style={{
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                color: '#475569',
                padding: '0.22rem 0.5rem',
                borderRadius: '7px',
                fontSize: '0.7rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.2rem'
              }}
            >
              <Edit3 size={11} />
              <span>{isEn ? 'Edit' : 'এডিট'}</span>
            </button>
          </div>
        </div>

        {/* 2. Compact Colorful Metrics Horizontal Grid (All 9 parameters in high-density chips) */}
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(92px, 1fr))', 
            gap: '0.45rem',
            marginBottom: '0.5rem'
          }}
        >
          {compactPills.map((item) => {
            const Icon = item.icon;
            return (
              <div 
                key={item.id}
                style={{ 
                  background: item.bg, 
                  border: `1px solid ${item.border}`, 
                  borderRadius: '10px', 
                  padding: '0.4rem 0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}
              >
                <div 
                  style={{ 
                    width: '22px', 
                    height: '22px', 
                    borderRadius: '6px', 
                    background: '#ffffff', 
                    color: item.iconColor, 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: '0 1px 3px rgba(0,0,0,0.06)'
                  }}
                >
                  <Icon size={12} strokeWidth={2.5} />
                </div>

                <div style={{ minWidth: 0, lineHeight: 1.1 }}>
                  <div style={{ fontSize: '0.62rem', color: '#64748b', fontWeight: '700', whiteSpace: 'nowrap' }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: '0.86rem', fontWeight: '900', color: item.valColor, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.value} <span style={{ fontSize: '0.62rem', fontWeight: '700', opacity: 0.85 }}>{item.unit}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3. Ultra-Compact Clinical Tags Line */}
        <div 
          style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '0.4rem', 
            alignItems: 'center', 
            background: '#f8fafc', 
            padding: '0.35rem 0.6rem', 
            borderRadius: '9px',
            border: '1px solid #f1f5f9',
            fontSize: '0.7rem'
          }}
        >
          {/* Allergies */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: allergies.length > 0 ? '#dc2626' : '#059669', fontWeight: '700' }}>
            <ShieldAlert size={12} />
            <span>{isEn ? 'Allergies:' : 'অ্যালার্জি:'}</span>
            <span style={{ background: allergies.length > 0 ? '#fee2e2' : '#dcfce7', padding: '0.05rem 0.35rem', borderRadius: '5px', fontSize: '0.68rem' }}>
              {allergies.length > 0 ? allergies.join(', ') : (isEn ? 'None' : 'নেই')}
            </span>
          </div>

          <span style={{ color: '#cbd5e1' }}>•</span>

          {/* Chronic Conditions */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: '#7928ca', fontWeight: '700' }}>
            <Activity size={12} />
            <span>{isEn ? 'Chronic:' : 'দীর্ঘমেয়াদী রোগ:'}</span>
            <span style={{ background: '#f3e8ff', padding: '0.05rem 0.35rem', borderRadius: '5px', fontSize: '0.68rem' }}>
              {chronic.length > 0 ? chronic.join(', ') : (isEn ? 'None' : 'কোনোটি নয়')}
            </span>
          </div>

          <span style={{ color: '#cbd5e1' }}>•</span>

          {/* Medications */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: '#0284c7', fontWeight: '700' }}>
            <Pill size={12} />
            <span>{isEn ? 'Meds:' : 'ওষুধ:'}</span>
            <span style={{ background: '#e0f2fe', padding: '0.05rem 0.35rem', borderRadius: '5px', fontSize: '0.68rem' }}>
              {medications ? (typeof medications === 'string' ? medications : 'Active') : (isEn ? 'None' : 'নেই')}
            </span>
          </div>

          {surgeries && (
            <>
              <span style={{ color: '#cbd5e1' }}>•</span>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: '#d97706', fontWeight: '700' }}>
                <Scissors size={12} />
                <span>{isEn ? 'Surgery:' : 'সার্জারি:'}</span>
                <span style={{ background: '#fef3c7', padding: '0.05rem 0.35rem', borderRadius: '5px', fontSize: '0.68rem' }}>
                  {surgeries}
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Edit Profile Modal */}
      <EditPatientProfileModal 
        isOpen={isEditOpen} 
        onClose={() => setIsEditOpen(false)} 
      />
    </>
  );
}
