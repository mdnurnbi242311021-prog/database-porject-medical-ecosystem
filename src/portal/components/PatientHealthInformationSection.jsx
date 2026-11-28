import React, { useState, useMemo } from 'react';
import { 
  Heart, 
  Scale, 
  ShieldAlert, 
  Activity, 
  Pill, 
  Scissors, 
  FileText, 
  Edit3, 
  CheckCircle2, 
  Droplets,
  Plus
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import EditPatientProfileModal from './modals/EditPatientProfileModal';

export default function PatientHealthInformationSection() {
  const { patient, currentUser } = useEcosystem();
  const [isEditOpen, setIsEditOpen] = useState(false);

  const activePatient = currentUser?.role === 'patient' ? { ...patient, ...currentUser } : patient;

  const height = activePatient?.heightCm || activePatient?.height || '';
  const weight = activePatient?.weightKg || activePatient?.weight || '';
  const bloodGroup = activePatient?.bloodGroup || 'যোগ করা হয়নি';

  // Calculate BMI dynamically from real height & weight
  const bmiData = useMemo(() => {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    if (!h || !w || h <= 0 || w <= 0) {
      return { 
        value: '---', 
        category: 'উচ্চতা ও ওজন যোগ করুন', 
        color: '#64748b', 
        bg: '#f8fafc' 
      };
    }
    const hM = h / 100;
    const val = (w / (hM * hM)).toFixed(1);
    let category = 'স্বাভাবিক (Normal)';
    let color = '#059669';
    let bg = '#dcfce7';

    if (val < 18.5) {
      category = 'কম ওজন (Underweight)';
      color = '#d97706';
      bg = '#fef3c7';
    } else if (val >= 18.5 && val <= 24.9) {
      category = 'স্বাভাবিক ওজন (Normal)';
      color = '#059669';
      bg = '#dcfce7';
    } else if (val >= 25 && val <= 29.9) {
      category = 'অতিরিক্ত ওজন (Overweight)';
      color = '#ea580c';
      bg = '#ffedd5';
    } else {
      category = 'স্থূলতা (Obese)';
      color = '#dc2626';
      bg = '#fee2e2';
    }
    return { value: val, category, color, bg };
  }, [height, weight]);

  const allergies = Array.isArray(activePatient?.allergies) ? activePatient.allergies : [];
  const chronic = Array.isArray(activePatient?.chronicConditions) ? activePatient.chronicConditions : [];
  const medications = activePatient?.currentMedications || '';
  const surgeries = activePatient?.pastSurgeries || (Array.isArray(activePatient?.surgeries) ? activePatient.surgeries.join(', ') : '');

  return (
    <>
      <div 
        className="glass-card"
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          padding: '1.75rem 2rem',
          border: '1.5px solid #e2e8f0',
          boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
          marginBottom: '1.75rem'
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.85rem' }}>
          <div>
            <span style={{ background: 'rgba(236, 72, 153, 0.1)', color: '#db2777', padding: '0.15rem 0.55rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800' }}>
              ক্লিনিক্যাল রেকর্ডস
            </span>
            <h3 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.2rem 0 0 0' }}>
              স্বাস্থ্য তথ্য ও শারীরিক প্রোফাইল (Health Information)
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setIsEditOpen(true)}
            style={{
              background: '#f8fafc',
              border: '1px solid #cbd5e1',
              color: '#7928ca',
              padding: '0.4rem 0.85rem',
              borderRadius: '10px',
              fontSize: '0.8rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            <Edit3 size={14} />
            <span>সম্পাদনা (Edit)</span>
          </button>
        </div>

        {/* Top 4 Real Health Snapshot Parameter Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
          
          {/* Blood Group */}
          <div style={{ background: '#fef2f2', border: '1px solid #fee2e2', borderRadius: '16px', padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#dc2626', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Droplets size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: '#7f1d1d', fontWeight: '700' }}>রক্তের গ্রুপ</div>
              <div style={{ fontSize: '1.25rem', fontWeight: '900', color: '#dc2626' }}>
                {bloodGroup}
              </div>
            </div>
          </div>

          {/* Height */}
          <div style={{ background: '#f0fdf4', border: '1px solid #dcfce7', borderRadius: '16px', padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#16a34a', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Activity size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: '#14532d', fontWeight: '700' }}>উচ্চতা (Height)</div>
              <div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#15803d' }}>
                {height ? `${height} cm` : <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '600' }}>যোগ করা হয়নি</span>}
              </div>
            </div>
          </div>

          {/* Weight */}
          <div style={{ background: '#eff6ff', border: '1px solid #dbeafe', borderRadius: '16px', padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#2563eb', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Scale size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: '#1e3a8a', fontWeight: '700' }}>ওজন (Weight)</div>
              <div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#1d4ed8' }}>
                {weight ? `${weight} kg` : <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '600' }}>যোগ করা হয়নি</span>}
              </div>
            </div>
          </div>

          {/* Auto Calculated BMI */}
          <div style={{ background: bmiData.bg, border: `1px solid ${bmiData.color}`, borderRadius: '16px', padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: bmiData.color, color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Heart size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: '#334155', fontWeight: '700' }}>স্বয়ংক্রিয় BMI</div>
              <div style={{ fontSize: '1.15rem', fontWeight: '900', color: bmiData.color }}>
                {bmiData.value !== '---' ? (
                  <>
                    {bmiData.value} <span style={{ fontSize: '0.75rem', fontWeight: '700' }}>({bmiData.category})</span>
                  </>
                ) : (
                  <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>{bmiData.category}</span>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* Detailed Medical Information Blocks */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
          
          {/* Allergies */}
          <div style={{ background: '#f8fafc', borderRadius: '16px', padding: '1rem', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: '800', color: '#334155', marginBottom: '0.5rem' }}>
              <ShieldAlert size={15} color="#dc2626" />
              <span>এলার্জি (Allergies)</span>
            </div>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              {allergies.length > 0 ? (
                allergies.map((a, i) => (
                  <span key={i} style={{ background: '#fee2e2', color: '#b91c1c', fontSize: '0.74rem', fontWeight: '700', padding: '0.15rem 0.55rem', borderRadius: '6px' }}>
                    {a}
                  </span>
                ))
              ) : (
                <span style={{ fontSize: '0.78rem', color: '#64748b' }}>কোনো এলার্জি তথ্য যোগ করা হয়নি (Not added yet)</span>
              )}
            </div>
          </div>

          {/* Chronic Conditions */}
          <div style={{ background: '#f8fafc', borderRadius: '16px', padding: '1rem', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: '800', color: '#334155', marginBottom: '0.5rem' }}>
              <Activity size={15} color="#7928ca" />
              <span>দীর্ঘস্থায়ী রোগ (Chronic Conditions)</span>
            </div>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              {chronic.length > 0 ? (
                chronic.map((c, i) => (
                  <span key={i} style={{ background: '#f3e8ff', color: '#7928ca', fontSize: '0.74rem', fontWeight: '700', padding: '0.15rem 0.55rem', borderRadius: '6px' }}>
                    {c}
                  </span>
                ))
              ) : (
                <span style={{ fontSize: '0.78rem', color: '#64748b' }}>কোনো ক্রনিক রোগ যোগ করা হয়নি (Not added yet)</span>
              )}
            </div>
          </div>

          {/* Current Medications */}
          <div style={{ background: '#f8fafc', borderRadius: '16px', padding: '1rem', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
              <Pill size={15} color="#059669" />
              <span>চলমান ওষুধ (Current Medications)</span>
            </div>
            <div style={{ fontSize: '0.78rem', color: '#475569', lineHeight: 1.4 }}>
              {medications || 'বর্তমানে কোনো ওষুধ যোগ করা হয়নি (Not added yet)'}
            </div>
          </div>

          {/* Past Surgeries */}
          <div style={{ background: '#f8fafc', borderRadius: '16px', padding: '1rem', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
              <Scissors size={15} color="#ea580c" />
              <span>অতীতের সার্জারি (Past Surgeries)</span>
            </div>
            <div style={{ fontSize: '0.78rem', color: '#475569', lineHeight: 1.4 }}>
              {surgeries || 'কোনো পূর্ববর্তী অপারেশন রেকর্ড নেই (Not added yet)'}
            </div>
          </div>

        </div>

      </div>

      <EditPatientProfileModal 
        isOpen={isEditOpen} 
        onClose={() => setIsEditOpen(false)} 
      />
    </>
  );
}
