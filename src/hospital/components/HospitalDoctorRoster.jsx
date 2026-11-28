import React, { useState } from 'react';
import { 
  UserCheck, 
  Stethoscope, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  Phone, 
  ShieldCheck,
  Search 
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function HospitalDoctorRoster() {
  const { registeredUsers = [], doctor } = useEcosystem();
  const [search, setSearch] = useState('');

  const registeredDoctors = (registeredUsers || []).filter(u => u.role === 'doctor').map((d, idx) => ({
    id: d.id || `reg-doc-${idx}`,
    name: d.name?.startsWith('ডাঃ') ? d.name : `ডাঃ ${d.name || 'চিকিৎসক'}`,
    nameEn: d.nameEn || d.name,
    specialty: d.specialty || 'কনসালট্যান্ট ফিজিশিয়ান',
    degree: d.degrees || d.degree || 'MBBS, FCPS',
    bmdcReg: d.bmdcReg || 'BMDC-A-VERIFIED',
    department: d.department || 'Clinical Medicine',
    dutyShift: 'কনসালটেশন ও রাউন্ডস (সক্রিয়)',
    status: 'ON_DUTY',
    assignedInpatients: 0,
    phone: d.phone || '--',
    avatar: d.avatar || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200'
  }));

  const doctors = registeredDoctors.length > 0 ? registeredDoctors : (doctor ? [{
    id: doctor.id || 'doc-current',
    name: doctor.name?.startsWith('ডাঃ') ? doctor.name : `ডাঃ ${doctor.name}`,
    nameEn: doctor.nameEn || doctor.name,
    specialty: doctor.specialty || 'কনসালট্যান্ট',
    degree: doctor.degrees || doctor.degree || 'MBBS',
    bmdcReg: doctor.bmdcReg || 'BMDC-A',
    department: 'Hospital Practice',
    dutyShift: 'অন-ডিউটি',
    status: 'ON_DUTY',
    assignedInpatients: 0,
    phone: doctor.phone || '--',
    avatar: doctor.avatar || ''
  }] : []);

  const filtered = doctors.filter(d => 
    (d.name || '').toLowerCase().includes(search.toLowerCase()) || 
    (d.specialty || '').toLowerCase().includes(search.toLowerCase()) ||
    (d.department || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header */}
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
            কনসালটেন্ট ও রেজিস্টার্ড চিকিৎসক
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            হাসপাতাল ডাক্তার ডিরেক্টরি ও ডিউটি রোস্টার
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            বিভাগীয় বিশেষজ্ঞ, অন-কল ট্রমা টিম ও সার্বক্ষণিক কর্তব্যরত চিকিৎসকদের লাইভ তালিকা।
          </p>
        </div>

        <div style={{ position: 'relative', width: '280px' }}>
          <input 
            type="text"
            placeholder="ডাক্তারের নাম বা বিভাগ..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', padding: '0.5rem 0.85rem 0.5rem 2.2rem', borderRadius: '999px', border: '1px solid #cbd5e1', fontSize: '0.82rem', outline: 'none' }}
          />
          <Search size={14} color="#94a3b8" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
        </div>
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.25rem' }}>
        {filtered.map(doc => {
          const isOnDuty = doc.status === 'ON_DUTY';
          const isInOT = doc.status === 'IN_OT';

          return (
            <div 
              key={doc.id}
              style={{
                background: '#ffffff',
                borderRadius: '18px',
                padding: '1.5rem',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', gap: '0.85rem' }}>
                    {doc?.avatar ? (
                      <img 
                        src={doc.avatar} 
                        alt={doc?.name || 'Doctor'} 
                        style={{ width: '54px', height: '54px', borderRadius: '14px', objectFit: 'cover', border: '2px solid #f1f5f9' }}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(doc?.name || 'D')}`;
                        }}
                      />
                    ) : (
                      <div style={{ width: '54px', height: '54px', borderRadius: '14px', background: '#0284c7', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '1.3rem' }}>
                        {(doc?.name || 'D').charAt(0)}
                      </div>
                    )}
                    <div>
                      <h4 style={{ fontSize: '1.05rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                        {doc.name}
                      </h4>
                      <div style={{ fontSize: '0.74rem', color: '#0284c7', fontWeight: '700', marginTop: '0.15rem' }}>
                        {doc.specialty}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#64748b' }}>
                        {doc.degree} • <strong style={{ color: '#059669' }}>{doc.bmdcReg}</strong>
                      </div>
                    </div>
                  </div>

                  <span 
                    style={{
                      background: isOnDuty ? '#ecfdf5' : isInOT ? '#f3e8ff' : '#f8fafc',
                      color: isOnDuty ? '#059669' : isInOT ? '#7928ca' : '#64748b',
                      border: `1px solid ${isOnDuty ? '#a7f3d0' : isInOT ? '#d8b4fe' : '#cbd5e1'}`,
                      padding: '0.2rem 0.55rem',
                      borderRadius: '999px',
                      fontSize: '0.68rem',
                      fontWeight: '800'
                    }}
                  >
                    {isOnDuty ? '● ON DUTY' : isInOT ? '● IN OT' : 'OFF DUTY'}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '1rem', background: '#f8fafc', padding: '0.75rem', borderRadius: '10px', fontSize: '0.76rem', border: '1px solid #f1f5f9' }}>
                  <div><strong>বিভাগ:</strong> {doc.department}</div>
                  <div><strong>ডিউটি শিফট:</strong> {doc.dutyShift}</div>
                  <div><strong>ভর্তি রোগী দায়িত্বে:</strong> <strong style={{ color: '#7928ca' }}>{doc.assignedInpatients} জন</strong></div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem' }}>
                <a 
                  href={`tel:${doc.phone}`}
                  style={{ color: '#0284c7', fontSize: '0.76rem', fontWeight: '800', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                >
                  <Phone size={13} />
                  <span>জরুরি কল: {doc.phone}</span>
                </a>

                <button
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    padding: '0.35rem 0.75rem',
                    fontSize: '0.74rem',
                    fontWeight: '700',
                    color: '#334155',
                    cursor: 'pointer'
                  }}
                >
                  রোস্টার পরিবর্তন
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
