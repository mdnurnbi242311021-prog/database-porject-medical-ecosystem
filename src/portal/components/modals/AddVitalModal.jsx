import React, { useState } from 'react';
import { 
  X, 
  Plus, 
  Activity, 
  Heart, 
  Droplets, 
  Thermometer, 
  Scale, 
  CheckCircle2, 
  AlertCircle,
  Wind,
  Ruler,
  Calendar,
  Sparkles
} from 'lucide-react';
import { useEcosystem } from '../../../context/EcosystemContext';

export default function AddVitalModal({ isOpen, onClose }) {
  const { addVital, addTimelineEvent } = useEcosystem();

  const [activeMode, setActiveMode] = useState('sheet'); // 'sheet' (Comprehensive) | 'quick' (Single metric)
  
  // Sheet Form State
  const [heartRate, setHeartRate] = useState('');
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [bloodGlucose, setBloodGlucose] = useState('');
  const [glucoseContext, setGlucoseContext] = useState('Fasting'); // Fasting | Random | 2hr Post Meal
  const [temperature, setTemperature] = useState('');
  const [tempUnit, setTempUnit] = useState('°F'); // °F | °C
  const [spo2, setSpo2] = useState('');
  const [respiratoryRate, setRespiratoryRate] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');

  // Quick Form State
  const [vitalType, setVitalType] = useState('Blood Pressure');
  const [quickVal1, setQuickVal1] = useState('');
  const [quickVal2, setQuickVal2] = useState('');
  const [quickSingleVal, setQuickSingleVal] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  // Auto-calculated BMI
  const calculatedBMI = (() => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (w > 0 && h > 0) {
      const heightInMeters = h / 100;
      const bmi = (w / (heightInMeters * heightInMeters)).toFixed(1);
      return bmi;
    }
    return null;
  })();

  const getBMICategory = (bmi) => {
    if (!bmi) return '';
    const num = parseFloat(bmi);
    if (num < 18.5) return 'Underweight (কম ওজন)';
    if (num < 24.9) return 'Normal (স্বাভাবিক)';
    if (num < 29.9) return 'Overweight (অতিরিক্ত ওজন)';
    return 'Obese (স্থূলতা)';
  };

  const handleSheetSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    let recordedCount = 0;
    const nowStr = new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' }) + ', ' + new Date().toLocaleDateString('bn-BD');

    // 1. Blood Pressure
    if (systolic || diastolic) {
      const sys = parseInt(systolic);
      const dia = parseInt(diastolic);
      if (isNaN(sys) || isNaN(dia) || sys < 50 || sys > 260 || dia < 30 || dia > 160) {
        setErrorMsg('রক্তচাপের সঠিক মান দিন (Systolic: ৫০-২৬০, Diastolic: ৩০-১৬০ mmHg)।');
        return;
      }
      const bpStatus = sys < 120 && dia < 80 ? 'Optimal' : (sys <= 139 || dia <= 89 ? 'Pre-hypertension' : 'Elevated (উচ্চ রক্তচাপ)');
      addVital({
        type: 'Blood Pressure',
        value: `${sys}/${dia}`,
        unit: 'mmHg',
        status: bpStatus,
        trend: sys > 130 ? 'up' : 'normal',
        date: 'আজ, ' + nowStr
      });
      recordedCount++;
    }

    // 2. Heart Rate
    if (heartRate) {
      const hr = parseInt(heartRate);
      if (isNaN(hr) || hr < 30 || hr > 240) {
        setErrorMsg('হার্ট রেটের সঠিক মান দিন (৩০-২৪০ bpm)।');
        return;
      }
      const hrStatus = hr >= 60 && hr <= 100 ? 'Normal (স্বাভাবিক)' : (hr < 60 ? 'Bradycardia' : 'Tachycardia');
      addVital({
        type: 'Heart Rate',
        value: `${hr}`,
        unit: 'bpm',
        status: hrStatus,
        trend: hr > 100 ? 'up' : 'normal',
        date: 'আজ, ' + nowStr
      });
      recordedCount++;
    }

    // 3. Blood Glucose
    if (bloodGlucose) {
      const gl = parseFloat(bloodGlucose);
      if (isNaN(gl) || gl < 1.0 || gl > 35.0) {
        setErrorMsg('ব্লাড গ্লুকোজের সঠিক মান দিন (১.০-৩৫.০ mmol/L)।');
        return;
      }
      const glStatus = gl <= 6.1 ? `${glucoseContext} Normal` : `${glucoseContext} High`;
      addVital({
        type: 'Blood Glucose',
        value: `${gl}`,
        unit: 'mmol/L',
        status: glStatus,
        trend: gl > 7.0 ? 'up' : 'normal',
        date: 'আজ, ' + nowStr
      });
      recordedCount++;
    }

    // 4. Temperature
    if (temperature) {
      const temp = parseFloat(temperature);
      if (isNaN(temp) || (tempUnit === '°F' && (temp < 90 || temp > 110)) || (tempUnit === '°C' && (temp < 32 || temp > 43))) {
        setErrorMsg('শরীরের তাপমাত্রার সঠিক মান দিন।');
        return;
      }
      const tempStatus = (tempUnit === '°F' && temp > 99.5) || (tempUnit === '°C' && temp > 37.5) ? 'Fever (জ্বর)' : 'Normal';
      addVital({
        type: 'Temperature',
        value: `${temp}`,
        unit: tempUnit,
        status: tempStatus,
        trend: tempStatus.includes('Fever') ? 'up' : 'normal',
        date: 'আজ, ' + nowStr
      });
      recordedCount++;
    }

    // 5. SpO2
    if (spo2) {
      const sp = parseInt(spo2);
      if (isNaN(sp) || sp < 50 || sp > 100) {
        setErrorMsg('SpO2 এর সঠিক মান দিন (৫০-১০০%)।');
        return;
      }
      const spStatus = sp >= 95 ? 'Healthy (স্বাভাবিক)' : 'Low SpO2 (সতর্কতা)';
      addVital({
        type: 'SpO2',
        value: `${sp}`,
        unit: '%',
        status: spStatus,
        trend: sp < 95 ? 'down' : 'normal',
        date: 'আজ, ' + nowStr
      });
      recordedCount++;
    }

    // 6. Respiratory Rate
    if (respiratoryRate) {
      const rr = parseInt(respiratoryRate);
      if (isNaN(rr) || rr < 5 || rr > 60) {
        setErrorMsg('শ্বাসের গতির সঠিক মান দিন (৫-৬০ breaths/min)।');
        return;
      }
      addVital({
        type: 'Respiratory Rate',
        value: `${rr}`,
        unit: 'breaths/min',
        status: rr >= 12 && rr <= 20 ? 'Normal' : 'Abnormal',
        trend: 'normal',
        date: 'আজ, ' + nowStr
      });
      recordedCount++;
    }

    // 7. Weight & Height & BMI
    if (weight) {
      const wt = parseFloat(weight);
      if (isNaN(wt) || wt < 2 || wt > 300) {
        setErrorMsg('ওজনের সঠিক মান দিন (২-৩০০ kg)।');
        return;
      }
      addVital({
        type: 'Weight',
        value: `${wt}`,
        unit: 'kg',
        status: 'Recorded',
        trend: 'normal',
        date: 'আজ, ' + nowStr
      });
      recordedCount++;

      if (calculatedBMI) {
        addVital({
          type: 'BMI',
          value: `${calculatedBMI}`,
          unit: 'kg/m²',
          status: getBMICategory(calculatedBMI),
          trend: 'normal',
          date: 'আজ, ' + nowStr
        });
      }
    }

    if (recordedCount === 0) {
      setErrorMsg('কমপক্ষে একটি স্বাস্থ্য পরিমাপের মান প্রদান করুন।');
      return;
    }

    addTimelineEvent(
      'স্বাস্থ্য মেট্রিক্স এন্ট্রি',
      'Patient Self-Log',
      `${recordedCount}টি স্বাস্থ্য পরিমাপ সফলভাবে সংরক্ষিত হয়েছে।`
    );

    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '640px', padding: '2rem', maxHeight: '90vh', overflowY: 'auto' }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.2rem' }}>
              <span className="demo-tag">HEALTH METRICS MANAGER</span>
              <span style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: '800' }}>✓ REAL DATA ONLY</span>
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#1e1b4b' }}>
              স্বাস্থ্য পরিমাপ ও ভাইটালস এন্ট্রি
            </h3>
          </div>

          <button 
            onClick={onClose}
            style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#f1f5f9', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <X size={18} color="#64748b" />
          </button>
        </div>

        {/* Error Alert Box */}
        {errorMsg && (
          <div 
            style={{
              background: '#fef2f2',
              border: '1.5px solid #ef4444',
              borderRadius: '14px',
              padding: '0.85rem 1rem',
              marginBottom: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: '#991b1b',
              fontSize: '0.85rem',
              fontWeight: '700'
            }}
          >
            <AlertCircle size={18} color="#dc2626" />
            <span>{errorMsg}</span>
          </div>
        )}

        {isSuccess ? (
          <div style={{ textAlign: 'center', padding: '2.5rem 1rem' }}>
            <CheckCircle2 size={52} color="#10b981" style={{ margin: '0 auto 0.75rem auto' }} />
            <h4 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.3rem' }}>
              স্বাস্থ্য ডাটা সফলভাবে সংরক্ষিত হয়েছে!
            </h4>
            <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
              আপনার রিয়েল-টাইম স্বাস্থ্য ওভারভিউ ও টাইমলাইন স্বয়ংক্রিয়ভাবে আপডেট হয়েছে।
            </p>
          </div>
        ) : (
          <form onSubmit={handleSheetSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            
            {/* 1. Blood Pressure & Heart Rate Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1rem' }}>
              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: '800', color: '#7928ca', marginBottom: '0.5rem' }}>
                  <Activity size={16} />
                  <span>রক্তচাপ (Blood Pressure)</span>
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input 
                    type="number"
                    placeholder="Systolic (120)"
                    value={systolic}
                    onChange={(e) => setSystolic(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.9rem' }}
                  />
                  <span style={{ fontWeight: '800', color: '#94a3b8' }}>/</span>
                  <input 
                    type="number"
                    placeholder="Diastolic (80)"
                    value={diastolic}
                    onChange={(e) => setDiastolic(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.9rem' }}
                  />
                </div>
                <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: '0.3rem' }}>একক: mmHg</div>
              </div>

              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: '800', color: '#ec4899', marginBottom: '0.5rem' }}>
                  <Heart size={16} />
                  <span>হার্ট রেট (Heart Rate)</span>
                </label>
                <input 
                  type="number"
                  placeholder="যেমন: 72"
                  value={heartRate}
                  onChange={(e) => setHeartRate(e.target.value)}
                  style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.9rem' }}
                />
                <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: '0.3rem' }}>একক: bpm</div>
              </div>
            </div>

            {/* 2. Blood Glucose & SpO2 Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1rem' }}>
              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: '800', color: '#0891b2' }}>
                    <Droplets size={16} />
                    <span>ব্লাড সুগার (Glucose)</span>
                  </label>
                  <select 
                    value={glucoseContext}
                    onChange={(e) => setGlucoseContext(e.target.value)}
                    style={{ fontSize: '0.72rem', padding: '0.2rem 0.4rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  >
                    <option value="Fasting">Fasting</option>
                    <option value="Random">Random</option>
                    <option value="2hr Post Meal">2hr Post Meal</option>
                  </select>
                </div>
                <input 
                  type="number"
                  step="0.1"
                  placeholder="যেমন: 5.6"
                  value={bloodGlucose}
                  onChange={(e) => setBloodGlucose(e.target.value)}
                  style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.9rem' }}
                />
                <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: '0.3rem' }}>একক: mmol/L</div>
              </div>

              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: '800', color: '#10b981', marginBottom: '0.5rem' }}>
                  <Activity size={16} />
                  <span>অক্সিজেন স্যাচুরেশন (SpO2)</span>
                </label>
                <input 
                  type="number"
                  placeholder="যেমন: 98"
                  value={spo2}
                  onChange={(e) => setSpo2(e.target.value)}
                  style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.9rem' }}
                />
                <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: '0.3rem' }}>একক: %</div>
              </div>
            </div>

            {/* 3. Temperature & Respiratory Rate */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: '800', color: '#f59e0b' }}>
                    <Thermometer size={16} />
                    <span>তাপমাত্রা (Temperature)</span>
                  </label>
                  <select 
                    value={tempUnit}
                    onChange={(e) => setTempUnit(e.target.value)}
                    style={{ fontSize: '0.72rem', padding: '0.2rem 0.4rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  >
                    <option value="°F">°F</option>
                    <option value="°C">°C</option>
                  </select>
                </div>
                <input 
                  type="number"
                  step="0.1"
                  placeholder={tempUnit === '°F' ? 'যেমন: 98.6' : 'যেমন: 37.0'}
                  value={temperature}
                  onChange={(e) => setTemperature(e.target.value)}
                  style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.9rem' }}
                />
              </div>

              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: '800', color: '#6366f1', marginBottom: '0.5rem' }}>
                  <Wind size={16} />
                  <span>শ্বাসের গতি (Respiratory Rate)</span>
                </label>
                <input 
                  type="number"
                  placeholder="যেমন: 16"
                  value={respiratoryRate}
                  onChange={(e) => setRespiratoryRate(e.target.value)}
                  style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.9rem' }}
                />
                <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: '0.3rem' }}>একক: breaths/min</div>
              </div>
            </div>

            {/* 4. Weight, Height & Auto-Calculated BMI */}
            <div style={{ background: '#f5f3ff', padding: '1.15rem', borderRadius: '18px', border: '1.5px solid #ddd6fe' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: '800', color: '#7928ca' }}>
                  <Scale size={18} />
                  <span>বডি ইনডেক্স (Weight, Height & BMI)</span>
                </label>
                {calculatedBMI && (
                  <span style={{ fontSize: '0.78rem', background: '#7928ca', color: '#ffffff', padding: '0.2rem 0.6rem', borderRadius: '999px', fontWeight: '800' }}>
                    BMI: {calculatedBMI} ({getBMICategory(calculatedBMI)})
                  </span>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '700', color: '#475569', marginBottom: '0.3rem' }}>
                    ওজন (Weight in kg)
                  </label>
                  <input 
                    type="number"
                    step="0.5"
                    placeholder="যেমন: 65"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.9rem', background: '#ffffff' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '700', color: '#475569', marginBottom: '0.3rem' }}>
                    উচ্চতা (Height in cm)
                  </label>
                  <input 
                    type="number"
                    step="1"
                    placeholder="যেমন: 168"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.9rem', background: '#ffffff' }}
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="btn-primary-gradient" 
              style={{ width: '100%', padding: '0.85rem', fontSize: '1rem', marginTop: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
            >
              <span>স্বাস্থ্য ডাটা সংরক্ষণ করুন (Save Vitals)</span>
              <CheckCircle2 size={18} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
