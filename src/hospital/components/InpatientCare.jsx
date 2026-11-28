import React, { useState } from 'react';
import { 
  HeartPulse, 
  BedDouble, 
  Activity, 
  Stethoscope, 
  ClipboardList, 
  Pill, 
  FileCheck, 
  AlertTriangle, 
  Search, 
  CheckCircle2,
  Calendar,
  Clock 
} from 'lucide-react';

export default function InpatientCare({
  admissions = [],
  onSelectTab,
  onOpenDischarge
}) {
  const [search, setSearch] = useState('');
  const [selectedAdmission, setSelectedAdmission] = useState(admissions[0] || null);

  const filtered = admissions.filter(a => 
    a.patientName.toLowerCase().includes(search.toLowerCase()) || 
    a.healthcareId.toLowerCase().includes(search.toLowerCase()) ||
    a.bed.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* 1. Header */}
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
          <span className="demo-tag" style={{ background: '#e0f2fe', color: '#0284c7', borderColor: '#bae6fd' }}>
            ইন-পেশেন্ট ক্লিনিক্যাল ওয়ার্কস্পেস
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            ভর্তি রোগী ব্যবস্থাপনা ও সার্বক্ষণিক ক্লিনিক্যাল কেয়ার
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            ওয়ার্ডের সকল ভর্তি রোগীর ভাইটালস ট্রেন্ড, ডায়াগনোসিস, নার্সিং কেয়ার ও মেডিকেশন ট্র্যাকিং।
          </p>
        </div>

        <div style={{ position: 'relative', width: '280px' }}>
          <input 
            type="text"
            placeholder="রোগীর নাম, আইডি বা বেড নং..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', padding: '0.5rem 0.85rem 0.5rem 2.2rem', borderRadius: '999px', border: '1px solid #cbd5e1', fontSize: '0.82rem', outline: 'none' }}
          />
          <Search size={14} color="#94a3b8" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
        </div>
      </div>

      {/* 2. Inpatients Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.25rem' }}>
        {filtered.map(adm => {
          const isSelected = selectedAdmission?.id === adm.id;

          return (
            <div
              key={adm.id}
              onClick={() => setSelectedAdmission(adm)}
              style={{
                background: '#ffffff',
                borderRadius: '18px',
                padding: '1.4rem',
                border: isSelected ? '2px solid #0284c7' : '1px solid #e2e8f0',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem',
                cursor: 'pointer'
              }}
            >
              <div>
                {/* Top Patient & Bed */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <h4 style={{ fontSize: '1.1rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                        {adm.patientName}
                      </h4>
                      <span style={{ fontSize: '0.74rem', color: '#7928ca', fontWeight: '800' }}>
                        ({adm.healthcareId})
                      </span>
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.15rem' }}>
                      বয়স: {adm.age || 28} • {adm.gender || 'Female'} • রক্ত: <strong>{adm.bloodGroup || 'O+'}</strong>
                    </div>
                  </div>

                  <span 
                    style={{
                      background: '#e0f2fe',
                      color: '#0369a1',
                      border: '1px solid #bae6fd',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '999px',
                      fontSize: '0.72rem',
                      fontWeight: '800'
                    }}
                  >
                    বেড: {adm.bed}
                  </span>
                </div>

                {/* Ward & Doctor */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.85rem', fontSize: '0.78rem', background: '#f8fafc', padding: '0.75rem', borderRadius: '10px', border: '1px solid #f1f5f9' }}>
                  <div><strong>ওয়ার্ড:</strong> {adm.ward}</div>
                  <div><strong>কনসালটেন্ট:</strong> {adm.doctor}</div>
                  <div><strong>ডায়াগনোসিস:</strong> {adm.diagnosis}</div>
                  <div><strong>ভর্তির তারিখ:</strong> {adm.admissionDate}</div>
                </div>

                {/* Vitals Summary Pill Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.4rem', marginTop: '0.75rem' }}>
                  <div style={{ background: '#f1f5f9', padding: '0.4rem', borderRadius: '6px', textAlign: 'center' }}>
                    <div style={{ fontSize: '0.62rem', color: '#64748b' }}>BP</div>
                    <div style={{ fontSize: '0.8rem', fontWeight: '800', color: '#1e1b4b' }}>{adm.latestVitals?.bp || '120/80'}</div>
                  </div>
                  <div style={{ background: '#f1f5f9', padding: '0.4rem', borderRadius: '6px', textAlign: 'center' }}>
                    <div style={{ fontSize: '0.62rem', color: '#64748b' }}>HR</div>
                    <div style={{ fontSize: '0.8rem', fontWeight: '800', color: '#dc2626' }}>{adm.latestVitals?.hr || '72 bpm'}</div>
                  </div>
                  <div style={{ background: '#f1f5f9', padding: '0.4rem', borderRadius: '6px', textAlign: 'center' }}>
                    <div style={{ fontSize: '0.62rem', color: '#64748b' }}>SpO2</div>
                    <div style={{ fontSize: '0.8rem', fontWeight: '800', color: '#059669' }}>{adm.latestVitals?.spo2 || '98%'}</div>
                  </div>
                  <div style={{ background: '#f1f5f9', padding: '0.4rem', borderRadius: '6px', textAlign: 'center' }}>
                    <div style={{ fontSize: '0.62rem', color: '#64748b' }}>Temp</div>
                    <div style={{ fontSize: '0.8rem', fontWeight: '800', color: '#1e1b4b' }}>{adm.latestVitals?.temp || '98.6°F'}</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.4rem', borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem' }}>
                <button
                  onClick={() => onSelectTab('rounds')}
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    padding: '0.5rem',
                    fontSize: '0.74rem',
                    fontWeight: '700',
                    color: '#334155',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.3rem'
                  }}
                >
                  <ClipboardList size={13} />
                  <span>রাউন্ড নোটস</span>
                </button>

                <button
                  onClick={() => onSelectTab('mar')}
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    padding: '0.5rem',
                    fontSize: '0.74rem',
                    fontWeight: '700',
                    color: '#7928ca',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.3rem'
                  }}
                >
                  <Pill size={13} />
                  <span>ওষুধ চার্ট (MAR)</span>
                </button>

                <button
                  onClick={() => onSelectTab('nursing')}
                  style={{
                    background: '#ecfdf5',
                    border: '1px solid #a7f3d0',
                    borderRadius: '8px',
                    padding: '0.5rem',
                    fontSize: '0.74rem',
                    fontWeight: '700',
                    color: '#059669',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.3rem'
                  }}
                >
                  <Activity size={13} />
                  <span>নার্সিং ভাইটালস</span>
                </button>

                <button
                  onClick={() => onSelectTab('discharge')}
                  style={{
                    background: '#fee2e2',
                    border: '1px solid #fecaca',
                    borderRadius: '8px',
                    padding: '0.5rem',
                    fontSize: '0.74rem',
                    fontWeight: '700',
                    color: '#dc2626',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.3rem'
                  }}
                >
                  <FileCheck size={13} />
                  <span>ছাড়পত্র (Discharge)</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
