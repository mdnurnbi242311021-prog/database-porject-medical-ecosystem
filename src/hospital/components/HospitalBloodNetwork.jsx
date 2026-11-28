import React, { useState } from 'react';
import { 
  Droplet, 
  Plus, 
  CheckCircle2, 
  Clock, 
  Phone, 
  MapPin, 
  Users, 
  ShieldAlert, 
  Sparkles,
  Search 
} from 'lucide-react';

export default function HospitalBloodNetwork({ 
  bloodRequests = [], 
  onCreateBloodRequest,
  hospitalProfile
}) {
  const [showModal, setShowModal] = useState(false);
  const [patientName, setPatientName] = useState('রহিম চৌধুরী');
  const [healthcareId, setHealthcareId] = useState('ME-BD-90214433');
  const [bloodGroup, setBloodGroup] = useState('O-');
  const [units, setUnits] = useState(2);
  const [department, setDepartment] = useState('Emergency & Trauma');
  const [urgency, setUrgency] = useState('STAT Emergency 🔴');

  const bloodCompatibility = {
    'O-': ['O-'],
    'O+': ['O+', 'O-'],
    'A-': ['A-', 'O-'],
    'A+': ['A+', 'A-', 'O+', 'O-'],
    'B-': ['B-', 'O-'],
    'B+': ['B+', 'B-', 'O+', 'O-'],
    'AB-': ['AB-', 'A-', 'B-', 'O-'],
    'AB+': ['AB+', 'AB-', 'A+', 'A-', 'B+', 'B-', 'O+', 'O-']
  };

  const handleCreate = (e) => {
    e.preventDefault();
    onCreateBloodRequest({
      patientName,
      healthcareId,
      bloodGroup,
      unitsNeeded: parseInt(units) || 1,
      department,
      urgency,
      matchingDonors: [
        { name: 'তানভীর আহমেদ', phone: '01712-998877', distance: '১.২ কি.মি.', ready: true },
        { name: 'শামীম হাসান', phone: '01819-445566', distance: '২.৫ কি.মি.', ready: true }
      ]
    });
    setShowModal(false);
  };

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
          <span className="demo-tag" style={{ background: '#fee2e2', color: '#dc2626', borderColor: '#fecaca' }}>
            জাতীয় রক্তদান নেটওয়ার্ক ইন্টিগ্রেশন
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            জরুরি ব্লাড ব্যাংক রিকুইজিশন ও লাইভ ডোনার ফাইন্ডার
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            সার্জারি ও ইমার্জেন্সি রোগীদের জন্য তাৎক্ষণিক রক্তের গ্রুপ ম্যাচিং ও নিবন্ধিত রক্তদাতাদের স্বয়ংক্রিয় অ্যালার্ট।
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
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
          <span>+ নতুন জরুরি রক্তের অনুরোধ</span>
        </button>
      </div>

      {/* Active Blood Requests Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '1.25rem' }}>
        {bloodRequests.map((req) => (
          <div 
            key={req.id}
            style={{
              background: '#ffffff',
              borderRadius: '18px',
              padding: '1.5rem',
              border: '2px solid #fecaca',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1rem'
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <span style={{ background: '#fee2e2', color: '#dc2626', padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.72rem', fontWeight: '900' }}>
                    {req.urgency}
                  </span>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', margin: '0.4rem 0 0' }}>
                    রোগী: {req.patientName}
                  </h3>
                  <div style={{ fontSize: '0.74rem', color: '#64748b' }}>
                    ID: {req.healthcareId} • বিভাগ: {req.department}
                  </div>
                </div>

                <div 
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: '#dc2626',
                    color: '#ffffff',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '900'
                  }}
                >
                  <span style={{ fontSize: '1.1rem', lineHeight: 1 }}>{req.bloodGroup}</span>
                  <span style={{ fontSize: '0.62rem' }}>{req.unitsNeeded} ব্যাগ</span>
                </div>
              </div>

              {/* Compatible Blood Groups */}
              <div style={{ background: '#f8fafc', padding: '0.75rem', borderRadius: '10px', marginTop: '0.85rem', fontSize: '0.74rem' }}>
                <span style={{ fontWeight: '800', color: '#334155' }}>গ্রহণযোগ্য গ্রুপ: </span>
                <span style={{ color: '#dc2626', fontWeight: '800' }}>
                  {bloodCompatibility[req.bloodGroup]?.join(', ') || req.bloodGroup}
                </span>
              </div>

              {/* Matching Donors List */}
              <div style={{ marginTop: '0.85rem' }}>
                <div style={{ fontSize: '0.74rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  কাছাকাছি প্রস্তুত রক্তদাতা (Matching Donors):
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {req.matchingDonors?.map((donor, idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#ecfdf5', padding: '0.45rem 0.75rem', borderRadius: '8px', border: '1px solid #a7f3d0', fontSize: '0.76rem' }}>
                      <div>
                        <strong style={{ color: '#1e1b4b' }}>{donor.name}</strong> • দূরত্ব: {donor.distance}
                      </div>
                      <a href={`tel:${donor.phone}`} style={{ color: '#059669', fontWeight: '800', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                        <Phone size={12} />
                        <span>{donor.phone}</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.72rem', color: '#64748b' }}>
              <span>হাসপাতাল হটলাইন: 10678</span>
              <span style={{ color: '#059669', fontWeight: '800' }}>● ব্রডকাস্ট সক্রিয় ✓</span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '500px', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1e1b4b', marginBottom: '1rem' }}>
              জরুরি রক্তের অনুরোধ তৈরি করুন
            </h3>

            <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>রোগীর নাম</label>
                <input type="text" value={patientName} onChange={(e) => setPatientName(e.target.value)} required style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>রক্তের গ্রুপ</label>
                  <select value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}>
                    <option value="O-">O- (Negative)</option>
                    <option value="O+">O+ (Positive)</option>
                    <option value="A-">A- (Negative)</option>
                    <option value="A+">A+ (Positive)</option>
                    <option value="B-">B- (Negative)</option>
                    <option value="B+">B+ (Positive)</option>
                    <option value="AB-">AB- (Negative)</option>
                    <option value="AB+">AB+ (Positive)</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>প্রয়োজনীয় পরিমাণ (ব্যাগ)</label>
                  <input type="number" value={units} onChange={(e) => setUnits(e.target.value)} min="1" required style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>হাসপাতাল বিভাগ</label>
                <input type="text" value={department} onChange={(e) => setDepartment(e.target.value)} required style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '0.5rem' }}>
                <button type="button" onClick={() => setShowModal(false)} style={{ padding: '0.6rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: '700', cursor: 'pointer' }}>
                  বাতিল
                </button>
                <button type="submit" style={{ padding: '0.6rem 1.4rem', borderRadius: '8px', border: 'none', background: '#dc2626', color: '#ffffff', fontWeight: '800', cursor: 'pointer' }}>
                  রক্তের রিকোয়েস্ট পাঠান
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
