import React, { useState, useMemo } from 'react';
import { Activity, Heart, Droplets, Scale, TrendingUp, Calendar, Wind, Plus, Info } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function HealthTrendsChart({ onOpenAddVital }) {
  const { vitalsHistory = [], vitals = [], testRequests = [], patient, language, t } = useEcosystem();
  const isEn = language === 'en';

  const [selectedMetric, setSelectedMetric] = useState('heartRate'); // 'heartRate', 'bp', 'glucose', 'cholesterol', 'ldl', 'hba1c', 'creatinine', 'hemoglobin', 'spo2', 'weight'
  const [selectedRange, setSelectedRange] = useState('7d'); // '7d', '30d', '3m', '6m', '1y'

  // Metric Configuration including Vital Signs and Laboratory Analytes
  const metricConfigs = {
    heartRate: {
      typeKey: 'Heart Rate',
      title: isEn ? 'Heart Rate Trend' : 'Heart Rate Trend (হৃদস্পন্দন ধারা)',
      unit: 'BPM',
      color: '#ec4899',
      gradColor: 'rgba(236, 72, 153, 0.15)',
      icon: Heart,
      parser: (val) => parseFloat(val) || 0
    },
    bp: {
      typeKey: 'Blood Pressure',
      title: isEn ? 'Blood Pressure (Systolic)' : 'Blood Pressure Trend (রক্তচাপ ধারা - Systolic)',
      unit: 'mmHg',
      color: '#7928ca',
      gradColor: 'rgba(121, 40, 202, 0.15)',
      icon: Activity,
      parser: (val) => {
        if (!val) return 0;
        const parts = val.toString().split('/');
        return parseFloat(parts[0]) || 0;
      }
    },
    glucose: {
      typeKey: 'Glucose',
      title: isEn ? 'Blood Glucose Trend' : 'Blood Glucose Trend (রক্তের শর্করা ধারা)',
      unit: 'mmol/L',
      color: '#06b6d4',
      gradColor: 'rgba(6, 182, 212, 0.15)',
      icon: Droplets,
      parser: (val) => parseFloat(val) || 0
    },
    cholesterol: {
      typeKey: 'Cholesterol',
      title: isEn ? 'Total Cholesterol' : 'Total Cholesterol (কোলেস্টেরল ধারা)',
      unit: 'mg/dL',
      color: '#f59e0b',
      gradColor: 'rgba(245, 158, 11, 0.15)',
      icon: Activity,
      parser: (val) => parseFloat(val) || 0
    },
    ldl: {
      typeKey: 'LDL',
      title: isEn ? 'LDL Cholesterol' : 'LDL Cholesterol (খারাপ কোলেস্টেরল)',
      unit: 'mg/dL',
      color: '#ea580c',
      gradColor: 'rgba(234, 88, 12, 0.15)',
      icon: Activity,
      parser: (val) => parseFloat(val) || 0
    },
    hba1c: {
      typeKey: 'HbA1c',
      title: isEn ? 'HbA1c (Glycated Hb)' : 'HbA1c (গ্লাইকেটেড হিমোগ্লোবিন)',
      unit: '%',
      color: '#8b5cf6',
      gradColor: 'rgba(139, 92, 246, 0.15)',
      icon: Droplets,
      parser: (val) => parseFloat(val) || 0
    },
    creatinine: {
      typeKey: 'Creatinine',
      title: isEn ? 'Serum Creatinine' : 'Serum Creatinine (ক্রিয়েটিনিন ধারা)',
      unit: 'mg/dL',
      color: '#0284c7',
      gradColor: 'rgba(2, 132, 199, 0.15)',
      icon: Activity,
      parser: (val) => parseFloat(val) || 0
    },
    hemoglobin: {
      typeKey: 'Hemoglobin',
      title: isEn ? 'Hemoglobin' : 'Hemoglobin Level (হিমোগ্লোবিন লেভেল)',
      unit: 'g/dL',
      color: '#e11d48',
      gradColor: 'rgba(225, 29, 72, 0.15)',
      icon: Droplets,
      parser: (val) => parseFloat(val) || 0
    },
    spo2: {
      typeKey: 'SpO2',
      title: isEn ? 'Oxygen Saturation (SpO₂)' : 'Oxygen Saturation Trend (SpO₂ ধারা)',
      unit: '%',
      color: '#10b981',
      gradColor: 'rgba(16, 185, 129, 0.15)',
      icon: Wind,
      parser: (val) => parseFloat(val) || 0
    },
    weight: {
      typeKey: 'Weight',
      title: isEn ? 'Weight Tracking' : 'Weight Tracking Trend (ওজন পরিবর্তন ধারা)',
      unit: 'kg',
      color: '#6366f1',
      gradColor: 'rgba(99, 102, 241, 0.15)',
      icon: Scale,
      parser: (val) => parseFloat(val) || 0
    }
  };

  const activeConfig = metricConfigs[selectedMetric] || metricConfigs.heartRate;

  // Filter real measurements by selected metric and time range from vitalsHistory, vitals, and published lab results
  const { filteredRecords, values, labels } = useMemo(() => {
    const now = Date.now();
    let cutoff = now - 7 * 24 * 3600 * 1000;
    if (selectedRange === '30d') cutoff = now - 30 * 24 * 3600 * 1000;
    else if (selectedRange === '3m') cutoff = now - 90 * 24 * 3600 * 1000;
    else if (selectedRange === '6m') cutoff = now - 180 * 24 * 3600 * 1000;
    else if (selectedRange === '1y') cutoff = now - 365 * 24 * 3600 * 1000;

    // Collect from vitalsHistory and vitals
    const pool = [...vitalsHistory, ...vitals];

    // Also extract matching parameters from verified published diagnostic reports for this patient
    (testRequests || []).forEach(tr => {
      if (tr.status === 'REPORT_PUBLISHED' || tr.status === 'COMPLETED') {
        const isThisPatient = !tr.healthcareId || tr.healthcareId === patient?.healthcareId || tr.patientId === patient?.healthcareId;
        if (isThisPatient && tr.results && Array.isArray(tr.results)) {
          tr.results.forEach(res => {
            const num = parseFloat(res.value || res.result);
            if (!isNaN(num)) {
              pool.push({
                type: res.parameter,
                value: `${num}`,
                unit: res.unit || '',
                date: tr.publishedAt || tr.date,
                timestamp: Date.now() - 1000,
                source: tr.center || 'ডায়াগনস্টিক ল্যাব'
              });
            }
          });
        }
      }
    });

    const allMatching = pool.filter(v => 
      v.type && v.type.toLowerCase().includes(activeConfig.typeKey.toLowerCase())
    );

    // De-duplicate by timestamp or date
    const unique = [];
    const seen = new Set();
    allMatching.forEach(item => {
      const key = `${item.timestamp || item.date}_${item.value}`;
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(item);
      }
    });

    // Sort chronologically ascending
    unique.sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));

    const records = unique.filter(u => !u.timestamp || u.timestamp >= cutoff);
    const parsedValues = records.map(r => activeConfig.parser(r.value)).filter(v => !isNaN(v) && v > 0);
    const parsedLabels = records.map(r => r.date ? r.date.split(',')[0] : 'তারিখ');

    return {
      filteredRecords: records,
      values: parsedValues,
      labels: parsedLabels
    };
  }, [vitalsHistory, vitals, testRequests, patient, activeConfig, selectedRange]);

  // Compute SVG Geometry
  const svgData = useMemo(() => {
    if (values.length < 2) return null;
    const width = 620;
    const height = 180;
    const padding = 20;

    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = (max - min) === 0 ? 1 : (max - min);

    const step = (width - padding * 2) / (values.length - 1);
    const points = values.map((val, idx) => {
      const x = padding + idx * step;
      const y = height - padding - ((val - min) / range) * (height - padding * 2 - 20);
      return { x, y, val };
    });

    const pathD = `M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`;
    const areaD = `${pathD} L ${points[points.length - 1].x},${height} L ${points[0].x},${height} Z`;

    return { points, pathD, areaD, min, max, width, height };
  }, [values]);

  const latestVal = values.length > 0 ? values[values.length - 1] : null;

  return (
    <div 
      className="glass-card"
      style={{
        background: '#ffffff',
        borderRadius: '24px',
        padding: '1.75rem 2rem',
        border: '1.5px solid #e2e8f0',
        boxShadow: '0 8px 24px -6px rgba(109, 40, 217, 0.08)',
        margin: '1.75rem 0'
      }}
    >
      {/* Top Header & Range Filters */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
        <div>
          <span style={{ background: 'rgba(121, 40, 202, 0.1)', color: '#7928ca', padding: '0.15rem 0.55rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800' }}>
            রিয়েল-টাইম ক্লিনিক্যাল অ্যানালিটিক্স
          </span>
          <h3 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.2rem 0 0 0' }}>
            স্বাস্থ্য পরিবর্তনের ধারা (Health Trends)
          </h3>
        </div>

        {/* Time Range Selector */}
        <div style={{ display: 'flex', background: '#f8fafc', padding: '0.25rem', borderRadius: '12px', border: '1px solid #e2e8f0', gap: '0.2rem' }}>
          {[
            { id: '7d', label: '7 Days' },
            { id: '30d', label: '30 Days' },
            { id: '3m', label: '3 Months' },
            { id: '6m', label: '6 Months' },
            { id: '1y', label: '1 Year' }
          ].map(r => (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelectedRange(r.id)}
              style={{
                padding: '0.35rem 0.75rem',
                borderRadius: '8px',
                border: 'none',
                background: selectedRange === r.id ? 'linear-gradient(135deg, #7928ca, #9333ea)' : 'transparent',
                color: selectedRange === r.id ? '#ffffff' : '#64748b',
                fontSize: '0.76rem',
                fontWeight: '800',
                cursor: 'pointer',
                transition: 'all 0.15s'
              }}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Metric Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem', marginBottom: '1.25rem' }}>
        {Object.entries(metricConfigs).map(([key, cfg]) => {
          const IconC = cfg.icon;
          const isSelected = selectedMetric === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedMetric(key)}
              style={{
                padding: '0.5rem 0.95rem',
                borderRadius: '14px',
                border: isSelected ? `1.5px solid ${cfg.color}` : '1px solid #e2e8f0',
                background: isSelected ? `${cfg.color}15` : '#ffffff',
                color: isSelected ? cfg.color : '#475569',
                fontSize: '0.8rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s'
              }}
            >
              <IconC size={15} color={cfg.color} />
              <span>{cfg.title.split('(')[0]}</span>
            </button>
          );
        })}
      </div>

      {/* Graph Area / Insufficient Data State */}
      {values.length < 2 ? (
        <div 
          style={{
            background: '#f8fafc',
            border: '1.5px dashed #cbd5e1',
            borderRadius: '20px',
            padding: '2.5rem 1.5rem',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.6rem'
          }}
        >
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#e0e7ff', color: '#4f46e5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Info size={24} />
          </div>
          <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
            পর্যাপ্ত ডেটা এখনও যোগ করা হয়নি (Not enough data available yet)
          </h4>
          <p style={{ fontSize: '0.82rem', color: '#64748b', maxWidth: '380px', margin: 0 }}>
            ট্রেন্ড গ্রাফ দেখার জন্য অন্তত ২টি ভিন্ন তারিখের পরিমাপ প্রয়োজন। নিয়মিত নতুন স্বাস্থ্য তথ্য রেকর্ড করুন।
          </p>
          {onOpenAddVital && (
            <button
              type="button"
              onClick={onOpenAddVital}
              className="btn-primary-gradient"
              style={{ padding: '0.45rem 1.15rem', borderRadius: '999px', fontSize: '0.82rem', fontWeight: '800', marginTop: '0.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <Plus size={15} />
              <span>নতুন মান যোগ করুন</span>
            </button>
          )}
        </div>
      ) : (
        <div style={{ background: '#fdfcfe', borderRadius: '20px', padding: '1.25rem', border: '1px solid #f1f5f9' }}>
          
          {/* Latest Metric Banner */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div>
              <div style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: '700' }}>{activeConfig.title}</div>
              <div style={{ fontSize: '1.5rem', fontWeight: '900', color: activeConfig.color }}>
                {latestVal} <span style={{ fontSize: '0.85rem', fontWeight: '700' }}>{activeConfig.unit}</span>
              </div>
            </div>
            <div style={{ fontSize: '0.78rem', color: '#059669', background: '#dcfce7', padding: '0.2rem 0.6rem', borderRadius: '999px', fontWeight: '800' }}>
              ✓ প্রকৃত ডেটা অনুযায়ী
            </div>
          </div>

          {/* SVG Line & Area Graph */}
          {svgData && (
            <div style={{ width: '100%', overflowX: 'auto' }}>
              <svg viewBox={`0 0 ${svgData.width} ${svgData.height}`} style={{ width: '100%', height: 'auto', minWidth: '400px' }}>
                <defs>
                  <linearGradient id={`grad-${selectedMetric}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={activeConfig.color} stopOpacity="0.25" />
                    <stop offset="100%" stopColor={activeConfig.color} stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Grid Lines */}
                <line x1="0" y1="30" x2={svgData.width} y2="30" stroke="#f1f5f9" strokeDasharray="4 4" />
                <line x1="0" y1="90" x2={svgData.width} y2="90" stroke="#f1f5f9" strokeDasharray="4 4" />
                <line x1="0" y1="150" x2={svgData.width} y2="150" stroke="#f1f5f9" strokeDasharray="4 4" />

                {/* Area */}
                <path d={svgData.areaD} fill={`url(#grad-${selectedMetric})`} />

                {/* Line */}
                <path d={svgData.pathD} fill="none" stroke={activeConfig.color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

                {/* Data Points */}
                {svgData.points.map((pt, idx) => (
                  <g key={idx}>
                    <circle cx={pt.x} cy={pt.y} r="5" fill="#ffffff" stroke={activeConfig.color} strokeWidth="3" />
                    <text x={pt.x} y={pt.y - 10} textAnchor="middle" fontSize="10" fontWeight="800" fill="#1e1b4b">
                      {pt.val}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          )}

          {/* X-Axis Labels */}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#94a3b8', marginTop: '0.5rem', fontWeight: '700' }}>
            {labels.map((lbl, idx) => (
              <span key={idx}>{lbl}</span>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}
