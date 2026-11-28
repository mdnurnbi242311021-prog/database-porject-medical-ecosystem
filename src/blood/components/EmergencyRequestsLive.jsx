import React, { useState } from 'react';
import { 
  Flame, 
  Droplet, 
  Hospital, 
  Clock, 
  CheckCircle2, 
  UserCheck, 
  Plus, 
  Search, 
  Phone, 
  MapPin, 
  AlertTriangle,
  Send,
  X 
} from 'lucide-react';

export default function EmergencyRequestsLive({
  bloodRequests = [],
  onAcceptRequest,
  onDeclineRequest,
  onOpenEmergencyModal,
  donorProfile
}) {
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [search, setSearch] = useState('');

  const filtered = bloodRequests.filter(r => {
    if (filterStatus !== 'ALL' && r.status !== filterStatus) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        r.patientName?.toLowerCase().includes(q) ||
        r.hospital?.toLowerCase().includes(q) ||
        r.bloodGroup?.toLowerCase().includes(q) ||
        r.healthcareId?.toLowerCase().includes(q)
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
          <span className="demo-tag" style={{ background: '#fee2e2', color: '#dc2626', borderColor: '#fecaca' }}>
            লাইভ এমার্জেন্সি ব্লাড ফিড
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            জরুরি রক্তের অনুরোধ ও সমন্বয় ফিড (Emergency Requests)
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            হাসপাতাল ও রোগীদের লাইভ রিকুইজিশন, প্রয়োজনীয় ব্যাগের সংখ্যা, ম্যাচিং ডোনারের অবস্থা ও গ্রহণ প্রক্রিয়া।
          </p>
        </div>

        <button
          onClick={onOpenEmergencyModal}
          style={{
            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            color: '#ffffff',
            border: 'none',
            borderRadius: '12px',
            padding: '0.65rem 1.25rem',
            fontSize: '0.85rem',
            fontWeight: '800',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            boxShadow: '0 4px 14px rgba(239, 68, 68, 0.3)'
          }}
        >
          <Plus size={16} />
          <span>+ নতুন রক্তের অনুরোধ পোস্ট করুন</span>
        </button>
      </div>

      {/* 2. Filters Bar */}
      <div style={{ background: '#ffffff', borderRadius: '14px', padding: '0.75rem 1.25rem', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {[
            { id: 'ALL', label: 'সকল অনুরোধ' },
            { id: 'MATCHING', label: 'ম্যাচিং চলমান' },
            { id: 'PARTIALLY_FULFILLED', label: 'আংশিক পূরণ' },
            { id: 'FULFILLED', label: 'সম্পূর্ণ পূরণ ✓' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilterStatus(tab.id)}
              style={{
                padding: '0.35rem 0.75rem',
                borderRadius: '999px',
                border: filterStatus === tab.id ? '1px solid #dc2626' : '1px solid #e2e8f0',
                background: filterStatus === tab.id ? '#fee2e2' : '#ffffff',
                color: filterStatus === tab.id ? '#dc2626' : '#475569',
                fontSize: '0.76rem',
                fontWeight: filterStatus === tab.id ? '800' : '600',
                cursor: 'pointer'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div style={{ position: 'relative', width: '240px' }}>
          <input 
            type="text" 
            placeholder="রোগী বা হাসপাতাল খুঁজুন..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', padding: '0.4rem 0.75rem 0.4rem 2rem', borderRadius: '999px', border: '1px solid #cbd5e1', fontSize: '0.78rem', outline: 'none' }}
          />
          <Search size={13} color="#94a3b8" style={{ position: 'absolute', left: '8px', top: '50%', transform: 'translateY(-50%)' }} />
        </div>
      </div>

      {/* 3. Requests Cards List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {filtered.map(req => {
          const isStat = req.urgency?.includes('STAT') || req.urgency?.includes('Emergency');
          const isFulfilled = req.status === 'FULFILLED';
          const remainingUnits = Math.max(0, req.unitsNeeded - (req.unitsConfirmed || 0));

          return (
            <div
              key={req.id}
              style={{
                background: '#ffffff',
                borderRadius: '18px',
                padding: '1.5rem',
                border: `2px solid ${isStat && !isFulfilled ? '#fca5a5' : '#e2e8f0'}`,
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem'
              }}
            >
              {/* Header Info */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div 
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '16px',
                      background: isStat ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' : 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '900',
                      fontSize: '1.35rem',
                      boxShadow: '0 4px 14px rgba(239, 68, 68, 0.3)'
                    }}
                  >
                    {req.bloodGroup}
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                        {req.patientName}
                      </h3>
                      <span style={{ fontSize: '0.74rem', color: '#7928ca', fontWeight: '800' }}>
                        ID: {req.healthcareId}
                      </span>
                      <span 
                        style={{
                          background: isStat ? '#fee2e2' : '#e0f2fe',
                          color: isStat ? '#dc2626' : '#0284c7',
                          padding: '0.15rem 0.5rem',
                          borderRadius: '6px',
                          fontSize: '0.7rem',
                          fontWeight: '800'
                        }}
                      >
                        {req.urgency}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <span>হাসপাতাল: <strong style={{ color: '#1e1b4b' }}>{req.hospital}</strong></span>
                      <span>•</span>
                      <span>ওয়ার্ড: {req.department}</span>
                      <span>•</span>
                      <span>প্রয়োজনের সময়: <strong style={{ color: '#0284c7' }}>{req.requiredDate}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Fulfillment Status Pill */}
                <div style={{ textAlign: 'right' }}>
                  <span 
                    style={{
                      background: isFulfilled ? '#ecfdf5' : '#fffbeb',
                      color: isFulfilled ? '#059669' : '#d97706',
                      border: `1px solid ${isFulfilled ? '#a7f3d0' : '#fde68a'}`,
                      padding: '0.25rem 0.75rem',
                      borderRadius: '999px',
                      fontSize: '0.75rem',
                      fontWeight: '800'
                    }}
                  >
                    {isFulfilled ? 'FULFILLED (পূরণ সম্পন্ন ✓)' : `${req.status} (বাকি: ${remainingUnits} ব্যাগ)`}
                  </span>
                  <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.25rem' }}>
                    পোস্ট করা হয়েছে: {req.createdAt}
                  </div>
                </div>
              </div>

              {/* Progress & Contact Card */}
              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px solid #f1f5f9', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1rem', alignItems: 'center' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', marginBottom: '0.35rem' }}>
                    <span style={{ fontWeight: '800', color: '#334155' }}>রক্তের ইউনিট পূরণ অগ্রগতি:</span>
                    <strong style={{ color: '#dc2626' }}>{req.unitsConfirmed || 0} / {req.unitsNeeded} ব্যাগ</strong>
                  </div>
                  <div style={{ width: '100%', height: '8px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
                    <div 
                      style={{
                        width: `${Math.min(100, ((req.unitsConfirmed || 0) / req.unitsNeeded) * 100)}%`,
                        height: '100%',
                        background: 'linear-gradient(90deg, #ef4444, #059669)',
                        borderRadius: '999px',
                        transition: 'width 0.3s'
                      }}
                    />
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '0.35rem' }}>
                    ক্লিনিক্যাল কারণ: {req.reason || 'জরুরি সার্জারি / ট্রমা ম্যানেজমেন্ট'}
                  </div>
                </div>

                <div style={{ borderLeft: '1px solid #e2e8f0', paddingLeft: '1rem', fontSize: '0.76rem' }}>
                  <div style={{ color: '#64748b' }}>যোগাযোগ ব্যক্তি: <strong>{req.contactPerson || 'হাসপাতাল কর্তৃপক্ষ'}</strong></div>
                  <div style={{ color: '#0284c7', fontWeight: '800', marginTop: '0.2rem' }}>ফোন: {req.contact}</div>
                </div>
              </div>

              {/* Action Buttons: Accept / Decline */}
              {!isFulfilled && (
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem' }}>
                  <button
                    onClick={() => onDeclineRequest(req.id)}
                    style={{
                      background: '#f8fafc',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      padding: '0.5rem 1rem',
                      fontSize: '0.76rem',
                      fontWeight: '700',
                      color: '#64748b',
                      cursor: 'pointer'
                    }}
                  >
                    অক্ষমতা জানান
                  </button>

                  <button
                    onClick={() => onAcceptRequest(req.id)}
                    style={{
                      background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '0.5rem 1.25rem',
                      fontSize: '0.76rem',
                      fontWeight: '800',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      boxShadow: '0 2px 8px rgba(5, 150, 105, 0.3)'
                    }}
                  >
                    <CheckCircle2 size={14} />
                    <span>রক্তদান গ্রহণে সম্মতি দিন (Accept)</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
}
