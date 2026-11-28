import React from 'react';
import { 
  Plus, 
  Activity, 
  Heart, 
  Thermometer, 
  Droplets, 
  Scale, 
  Clock, 
  LineChart,
  Wind
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function HealthOverviewVitals({ onOpenAddVital, onOpenTrends }) {
  const { vitals = [] } = useEcosystem();

  const getMetricData = (type) => {
    return (vitals || []).find(v => v.type && v.type.toLowerCase().includes(type.toLowerCase())) || null;
  };

  const hr = getMetricData('Heart Rate');
  const bp = getMetricData('Blood Pressure');
  const spo2 = getMetricData('SpO2');
  const bg = getMetricData('Blood Glucose');
  const temp = getMetricData('Temperature');
  const weight = getMetricData('Weight');

  const snapshotMetrics = [
    {
      id: 'hr',
      type: 'Heart Rate',
      labelBn: 'হৃদস্পন্দন (Heart Rate)',
      value: hr ? hr.value : '---',
      unit: hr ? hr.unit : 'BPM',
      status: hr ? hr.status : 'যোগ করা হয়নি',
      statusColor: hr ? '#059669' : '#64748b',
      statusBg: hr ? '#dcfce7' : '#f1f5f9',
      date: hr ? hr.date : 'এখনও রেকর্ড করা হয়নি',
      isRecorded: !!hr,
      icon: Heart,
      color: '#ec4899',
      bg: '#fce7f3'
    },
    {
      id: 'bp',
      type: 'Blood Pressure',
      labelBn: 'রক্তচাপ (Blood Pressure)',
      value: bp ? bp.value : '---',
      unit: bp ? bp.unit : 'mmHg',
      status: bp ? bp.status : 'যোগ করা হয়নি',
      statusColor: bp ? '#059669' : '#64748b',
      statusBg: bp ? '#dcfce7' : '#f1f5f9',
      date: bp ? bp.date : 'এখনও রেকর্ড করা হয়নি',
      isRecorded: !!bp,
      icon: Activity,
      color: '#7928ca',
      bg: '#f3e8ff'
    },
    {
      id: 'spo2',
      type: 'SpO2',
      labelBn: 'অক্সিজেন স্যাচুরেশন (SpO₂)',
      value: spo2 ? spo2.value : '---',
      unit: spo2 ? spo2.unit : '%',
      status: spo2 ? spo2.status : 'যোগ করা হয়নি',
      statusColor: spo2 ? '#059669' : '#64748b',
      statusBg: spo2 ? '#dcfce7' : '#f1f5f9',
      date: spo2 ? spo2.date : 'এখনও রেকর্ড করা হয়নি',
      isRecorded: !!spo2,
      icon: Wind,
      color: '#0284c7',
      bg: '#e0f2fe'
    },
    {
      id: 'bg',
      type: 'Blood Glucose',
      labelBn: 'রক্তের শর্করা (Blood Glucose)',
      value: bg ? bg.value : '---',
      unit: bg ? bg.unit : 'mmol/L',
      status: bg ? bg.status : 'যোগ করা হয়নি',
      statusColor: bg ? '#059669' : '#64748b',
      statusBg: bg ? '#dcfce7' : '#f1f5f9',
      date: bg ? bg.date : 'এখনও রেকর্ড করা হয়নি',
      isRecorded: !!bg,
      icon: Droplets,
      color: '#0891b2',
      bg: '#cffafe'
    },
    {
      id: 'temp',
      type: 'Temperature',
      labelBn: 'শারীরিক তাপমাত্রা (Temperature)',
      value: temp ? temp.value : '---',
      unit: temp ? temp.unit : '°F',
      status: temp ? temp.status : 'যোগ করা হয়নি',
      statusColor: temp ? '#059669' : '#64748b',
      statusBg: temp ? '#dcfce7' : '#f1f5f9',
      date: temp ? temp.date : 'এখনও রেকর্ড করা হয়নি',
      isRecorded: !!temp,
      icon: Thermometer,
      color: '#d97706',
      bg: '#fef3c7'
    },
    {
      id: 'weight',
      type: 'Weight',
      labelBn: 'ওজন ও পরিমাপ (Weight)',
      value: weight ? weight.value : '---',
      unit: weight ? weight.unit : 'kg',
      status: weight ? weight.status : 'যোগ করা হয়নি',
      statusColor: weight ? '#059669' : '#64748b',
      statusBg: weight ? '#dcfce7' : '#f1f5f9',
      date: weight ? weight.date : 'এখনও রেকর্ড করা হয়নি',
      isRecorded: !!weight,
      icon: Scale,
      color: '#4f46e5',
      bg: '#e0e7ff'
    }
  ];

  return (
    <div style={{ margin: '1.75rem 0' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.6rem' }}>
        <div>
          <span style={{ background: 'rgba(121, 40, 202, 0.1)', color: '#7928ca', padding: '0.15rem 0.55rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800' }}>
            লাইভ ক্লিনিক্যাল স্ন্যাপশট
          </span>
          <h3 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.2rem 0 0 0' }}>
            স্বাস্থ্য স্ন্যাপশট ও ভাইটাল মেট্রিক্স (Health Snapshot)
          </h3>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {onOpenTrends && (
            <button
              type="button"
              onClick={onOpenTrends}
              style={{
                background: '#ffffff',
                border: '1.5px solid #7928ca',
                color: '#7928ca',
                borderRadius: '999px',
                padding: '0.45rem 1rem',
                fontSize: '0.82rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <LineChart size={15} />
              <span>স্বাস্থ্য ট্রেন্ড দেখুন</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenAddVital}
            className="btn-primary-gradient"
            style={{
              padding: '0.45rem 1.1rem',
              borderRadius: '999px',
              fontSize: '0.82rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            <Plus size={15} />
            <span>+ নতুন মেট্রিক যোগ</span>
          </button>
        </div>
      </div>

      {/* Snapshot Cards Grid */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem'
        }}
      >
        {snapshotMetrics.map((item) => {
          const IconC = item.icon;
          return (
            <div
              key={item.id}
              style={{
                background: '#ffffff',
                borderRadius: '20px',
                padding: '1.25rem',
                border: '1.5px solid #e2e8f0',
                boxShadow: '0 4px 15px rgba(0,0,0,0.02)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.75rem',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = item.color;
                e.currentTarget.style.boxShadow = `0 8px 25px ${item.color}15`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#e2e8f0';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.02)';
              }}
            >
              {/* Top Row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div 
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: item.bg,
                    color: item.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <IconC size={20} />
                </div>

                <span 
                  style={{
                    background: item.statusBg,
                    color: item.statusColor,
                    fontSize: '0.68rem',
                    fontWeight: '800',
                    padding: '0.15rem 0.5rem',
                    borderRadius: '999px'
                  }}
                >
                  {item.status}
                </span>
              </div>

              {/* Middle Value */}
              <div>
                <div style={{ fontSize: '0.76rem', fontWeight: '800', color: '#64748b', marginBottom: '0.15rem' }}>
                  {item.labelBn}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem' }}>
                  <span style={{ fontSize: '1.7rem', fontWeight: '900', color: item.isRecorded ? '#1e1b4b' : '#94a3b8', lineHeight: 1.1 }}>
                    {item.value}
                  </span>
                  {item.isRecorded && (
                    <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#64748b' }}>
                      {item.unit}
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Timestamp & Quick Add */}
              <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '0.6rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.7rem', color: '#64748b' }}>
                  <Clock size={11} />
                  <span>{item.date}</span>
                </div>

                <button
                  type="button"
                  onClick={onOpenAddVital}
                  title="আপডেট করুন"
                  style={{
                    background: item.bg,
                    border: 'none',
                    borderRadius: '6px',
                    color: item.color,
                    padding: '0.15rem 0.45rem',
                    fontSize: '0.7rem',
                    fontWeight: '800',
                    cursor: 'pointer'
                  }}
                >
                  {item.isRecorded ? '+ আপডেট' : '+ মাপ যোগ'}
                </button>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
