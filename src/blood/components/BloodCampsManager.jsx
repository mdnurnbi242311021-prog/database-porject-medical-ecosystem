import React, { useState } from 'react';
import { 
  Tent, 
  Calendar, 
  MapPin, 
  Clock, 
  Phone, 
  Users, 
  CheckCircle2, 
  Plus, 
  Bookmark 
} from 'lucide-react';

export default function BloodCampsManager({
  bloodCamps = [],
  onRegisterForCamp
}) {
  const [registeredCampIds, setRegisteredCampIds] = useState([]);

  const handleRegister = (campId) => {
    onRegisterForCamp(campId);
    setRegisteredCampIds(prev => [...prev, campId]);
  };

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
          <span className="demo-tag" style={{ background: '#f3e8ff', color: '#7928ca', borderColor: '#d8b4fe' }}>
            সামাজিক রক্তদান কর্মসূচি
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            রক্তদান ক্যাম্প ও সচেতনতা ড্রাইভ (Blood Donation Camps)
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            আসন্ন রক্তদান ক্যাম্পের তারিখ, স্লট প্রাপ্যতা ও অনলাইনে প্রি-রেজিস্ট্রেশন করুন।
          </p>
        </div>
      </div>

      {/* 2. Camps Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '1.5rem' }}>
        {bloodCamps.map(camp => {
          const isRegistered = registeredCampIds.includes(camp.id);
          const remainingSlots = Math.max(0, camp.totalSlots - camp.registeredCount);

          return (
            <div
              key={camp.id}
              style={{
                background: '#ffffff',
                borderRadius: '18px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                {/* Banner Image */}
                <div style={{ height: '160px', width: '100%', position: 'relative', overflow: 'hidden' }}>
                  <img 
                    src={camp.banner} 
                    alt={camp.name} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <span 
                    style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      background: 'rgba(30, 27, 75, 0.85)',
                      backdropFilter: 'blur(8px)',
                      color: '#ffffff',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '999px',
                      fontSize: '0.7rem',
                      fontWeight: '800'
                    }}
                  >
                    {camp.status}
                  </span>
                </div>

                {/* Content Area */}
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                    {camp.name}
                  </h3>

                  <div style={{ fontSize: '0.76rem', color: '#7928ca', fontWeight: '700', marginTop: '0.25rem' }}>
                    আয়োজক: {camp.organizer}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginTop: '1rem', fontSize: '0.78rem', color: '#475569', background: '#f8fafc', padding: '0.85rem', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <MapPin size={14} color="#dc2626" />
                      <span>{camp.location}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Calendar size={14} color="#0284c7" />
                      <span>{camp.date} ({camp.time})</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Phone size={14} color="#059669" />
                      <span>যোগাযোগ: {camp.contact}</span>
                    </div>
                  </div>

                  {/* Slot Progress */}
                  <div style={{ marginTop: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', marginBottom: '0.3rem' }}>
                      <span style={{ color: '#64748b' }}>স্লট পূরণ: <strong>{camp.registeredCount} / {camp.totalSlots}</strong></span>
                      <span style={{ color: '#059669', fontWeight: '800' }}>খালি: {remainingSlots} টি</span>
                    </div>
                    <div style={{ width: '100%', height: '6px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
                      <div 
                        style={{
                          width: `${(camp.registeredCount / camp.totalSlots) * 100}%`,
                          height: '100%',
                          background: '#7928ca',
                          borderRadius: '999px'
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ padding: '0 1.5rem 1.5rem', display: 'flex', gap: '0.5rem' }}>
                <button
                  disabled={isRegistered}
                  onClick={() => handleRegister(camp.id)}
                  style={{
                    flex: 1,
                    background: isRegistered ? '#ecfdf5' : 'linear-gradient(135deg, #7928ca 0%, #9333ea 100%)',
                    color: isRegistered ? '#059669' : '#ffffff',
                    border: isRegistered ? '1px solid #a7f3d0' : 'none',
                    borderRadius: '10px',
                    padding: '0.65rem',
                    fontSize: '0.82rem',
                    fontWeight: '800',
                    cursor: isRegistered ? 'default' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.35rem',
                    boxShadow: isRegistered ? 'none' : '0 4px 12px rgba(121, 40, 202, 0.25)'
                  }}
                >
                  <CheckCircle2 size={15} />
                  <span>{isRegistered ? 'প্রি-রেজিস্ট্রেশন সম্পন্ন ✓' : 'স্লট বুক করুন (Register)'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
