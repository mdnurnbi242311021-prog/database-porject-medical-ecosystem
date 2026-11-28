import React from 'react';
import { 
  FileText, 
  Plus, 
  Droplet, 
  Clock, 
  CheckCircle2, 
  Users, 
  MapPin, 
  Phone,
  AlertCircle 
} from 'lucide-react';

export default function MyRequestsWorkspace({
  bloodRequests = [],
  onOpenEmergencyModal,
  patient
}) {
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
            রিকোয়েস্ট ট্র্যাকিং
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            আমার রক্তের রিকোয়েস্ট ও সমন্বয় স্ট্যাটাস (My Blood Requests)
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            আপনার বা পরিবারের রোগীর জন্য রক্ত খোঁজার লাইভ ম্যাচিং অগ্রগতি ও কনফার্মড রক্তদাতার তথ্য।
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

      {/* 2. Requests Tracker Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {bloodRequests.map((req) => {
          const isFulfilled = req.status === 'FULFILLED';
          const remainingUnits = Math.max(0, req.unitsNeeded - (req.unitsConfirmed || 0));

          return (
            <div
              key={req.id}
              style={{
                background: '#ffffff',
                borderRadius: '18px',
                padding: '1.5rem',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div 
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '14px',
                      background: '#ef4444',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '900',
                      fontSize: '1.2rem'
                    }}
                  >
                    {req.bloodGroup}
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                        {req.patientName}
                      </h3>
                      <span style={{ fontSize: '0.74rem', color: '#7928ca', fontWeight: '800' }}>
                        ID: {req.healthcareId}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '0.2rem' }}>
                      হাসপাতাল: <strong>{req.hospital}</strong> ({req.department}) • প্রয়োজন: <strong style={{ color: '#dc2626' }}>{req.unitsNeeded} ব্যাগ</strong>
                    </div>
                  </div>
                </div>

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
              </div>

              {/* Progress Bar */}
              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', marginBottom: '0.35rem' }}>
                  <span style={{ fontWeight: '800', color: '#334155' }}>ম্যাচিং ও নিশ্চিতকরণ অগ্রগতি:</span>
                  <strong style={{ color: '#059669' }}>{req.unitsConfirmed || 0} / {req.unitsNeeded} ব্যাগ নিশ্চিত</strong>
                </div>

                <div style={{ width: '100%', height: '8px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
                  <div 
                    style={{
                      width: `${Math.min(100, ((req.unitsConfirmed || 0) / req.unitsNeeded) * 100)}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, #ef4444, #059669)',
                      borderRadius: '999px'
                    }}
                  />
                </div>

                {/* Matched Donors Section */}
                <div style={{ marginTop: '0.85rem' }}>
                  <div style={{ fontSize: '0.74rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                    অ্যালার্ট প্রাপ্ত ডোনারদের তালিকা:
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    {req.matchedDonors?.map((donor, idx) => (
                      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#ffffff', padding: '0.45rem 0.75rem', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '0.76rem' }}>
                        <div>
                          <strong>{donor.name}</strong> • দূরত্ব: {donor.distance}
                        </div>
                        <span style={{ color: donor.status === 'ACCEPTED' ? '#059669' : '#d97706', fontWeight: '800' }}>
                          {donor.status === 'ACCEPTED' ? '✓ রক্তদানে সম্মত' : '⏳ নোটিফিকেশন পাঠানো হয়েছে'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
