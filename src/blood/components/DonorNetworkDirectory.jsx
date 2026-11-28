import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Droplet, 
  MapPin, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  Phone, 
  Filter 
} from 'lucide-react';

export default function DonorNetworkDirectory({ donors = [] }) {
  const [search, setSearch] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('ALL');

  const filtered = donors.filter(d => {
    if (selectedGroup !== 'ALL' && d.bloodGroup !== selectedGroup) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        d.name.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q) ||
        d.bloodGroup.toLowerCase().includes(q)
      );
    }
    return true;
  });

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
          <span className="demo-tag" style={{ background: '#ecfdf5', color: '#059669', borderColor: '#a7f3d0' }}>
            জাতীয় ডাটাবেজ
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            নিবন্ধিত রক্তদাতা ডিরেক্টরি (Verified Donor Network)
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            সারাদেশের ভেরিফায়েড রক্তদাতাদের তালিকা, ব্যাজ ও এলাকাভিত্তিক প্রাপ্যতা।
          </p>
        </div>

        <div style={{ position: 'relative', width: '280px' }}>
          <input 
            type="text" 
            placeholder="ডোনারের নাম বা এলাকা খুঁজুন..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', padding: '0.5rem 0.85rem 0.5rem 2.2rem', borderRadius: '999px', border: '1px solid #cbd5e1', fontSize: '0.82rem', outline: 'none' }}
          />
          <Search size={14} color="#94a3b8" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
        </div>
      </div>

      {/* 2. Blood Group Filter Pills */}
      <div style={{ display: 'flex', gap: '0.4rem', overflowX: 'auto', paddingBottom: '4px' }}>
        {['ALL', 'O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(bg => (
          <button
            key={bg}
            onClick={() => setSelectedGroup(bg)}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '999px',
              border: selectedGroup === bg ? '1.5px solid #dc2626' : '1px solid #e2e8f0',
              background: selectedGroup === bg ? '#fee2e2' : '#ffffff',
              color: selectedGroup === bg ? '#dc2626' : '#475569',
              fontSize: '0.78rem',
              fontWeight: selectedGroup === bg ? '800' : '600',
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
          >
            {bg === 'ALL' ? 'সকল গ্রুপ' : bg}
          </button>
        ))}
      </div>

      {/* 3. Donor Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
        {filtered.map(d => {
          const isAvail = d.availability === 'AVAILABLE';

          return (
            <div
              key={d.id}
              style={{
                background: '#ffffff',
                borderRadius: '18px',
                padding: '1.4rem',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.85rem'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <div 
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '12px',
                        background: '#ef4444',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '900',
                        fontSize: '1.1rem'
                      }}
                    >
                      {d.bloodGroup}
                    </div>

                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <h4 style={{ fontSize: '0.98rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                          {d.name}
                        </h4>
                        {d.verified && (
                          <span style={{ background: '#ecfdf5', color: '#059669', padding: '0.1rem 0.35rem', borderRadius: '4px', fontSize: '0.6rem', fontWeight: '800' }}>
                            ✓ ভেরিফায়েড
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.2rem', marginTop: '0.15rem' }}>
                        <MapPin size={11} color="#dc2626" />
                        <span>{d.location}</span>
                      </div>
                    </div>
                  </div>

                  <span 
                    style={{
                      background: isAvail ? '#ecfdf5' : '#fffbeb',
                      color: isAvail ? '#059669' : '#d97706',
                      border: `1px solid ${isAvail ? '#a7f3d0' : '#fde68a'}`,
                      padding: '0.15rem 0.45rem',
                      borderRadius: '999px',
                      fontSize: '0.65rem',
                      fontWeight: '800'
                    }}
                  >
                    {isAvail ? '● প্রস্তুত' : 'স্থগিত'}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', background: '#f8fafc', padding: '0.65rem 0.75rem', borderRadius: '10px', marginTop: '0.75rem', fontSize: '0.74rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#64748b' }}>ব্যাজ:</span>
                    <strong style={{ color: '#7928ca' }}>{d.badge}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#64748b' }}>মোট রক্তদান:</span>
                    <strong style={{ color: '#059669' }}>{d.totalDonations} বার</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#64748b' }}>সর্বশেষ রক্তদান:</span>
                    <span>{d.lastDonationDate}</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', borderTop: '1px solid #f1f5f9', paddingTop: '0.65rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.72rem', color: '#64748b' }}>
                  <span>যোগাযোগ: 🔒 {d.maskedPhone || d.phone}</span>
                  <span style={{ color: '#0284c7', fontWeight: '700' }}>প্রাইভেসি শিল্ড ✓</span>
                </div>

                {/* Bottom Account Type Tag */}
                <div 
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.66rem',
                    background: d.isDemo !== false ? '#fffbeb' : '#f0fdf4',
                    border: d.isDemo !== false ? '1px dashed #fed7aa' : '1px dashed #bbf7d0',
                    padding: '0.2rem 0.55rem',
                    borderRadius: '6px',
                    color: d.isDemo !== false ? '#b45309' : '#047857',
                    fontWeight: '800'
                  }}
                >
                  <span>{d.isDemo !== false ? '🏷️ ডেমো একাউন্ট (Demo Profile)' : '🟢 নিবন্ধিত রক্তদাতা (Real User)'}</span>
                  <span style={{ fontSize: '0.62rem', color: d.isDemo !== false ? '#92400e' : '#059669' }}>
                    {d.isDemo !== false ? 'বোঝার সুবিধার্থে প্রদর্শিত' : 'ইকোসিস্টেম মেম্বার'}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
