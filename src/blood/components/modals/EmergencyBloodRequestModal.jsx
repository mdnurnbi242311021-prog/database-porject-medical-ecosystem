import React, { useState } from 'react';
import { 
  X, 
  Flame, 
  Droplet, 
  Hospital, 
  User, 
  Phone, 
  FileText, 
  Send, 
  AlertTriangle 
} from 'lucide-react';

export default function EmergencyBloodRequestModal({ 
  isOpen, 
  onClose, 
  onCreateRequest,
  patient 
}) {
  const [patientName, setPatientName] = useState(patient?.name || 'রহিম চৌধুরী');
  const [healthcareId, setHealthcareId] = useState(patient?.healthcareId || 'ME-BD-90214433');
  const [bloodGroup, setBloodGroup] = useState('O-');
  const [unitsNeeded, setUnitsNeeded] = useState(2);
  const [hospital, setHospital] = useState('মেডিকেল ইকোসিস্টেম জেনারেল হাসপাতাল');
  const [hospitalLocation, setHospitalLocation] = useState('ধানমন্ডি, ঢাকা');
  const [department, setDepartment] = useState('Emergency & Trauma');
  const [requiredDate, setRequiredDate] = useState('আজ (তাৎক্ষণিক)');
  const [urgency, setUrgency] = useState('STAT Emergency 🔴');
  const [contactPerson, setContactPerson] = useState('অন-কল মেডিকেল অফিসার (EMO)');
  const [contact, setContact] = useState('+880 1711-889900');
  const [reason, setReason] = useState('জরুরি ট্রমা ও অতিরিক্ত রক্তক্ষরণ');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onCreateRequest) {
      onCreateRequest({
        patientName,
        healthcareId,
        bloodGroup,
        unitsNeeded: parseInt(unitsNeeded) || 1,
        hospital,
        hospitalLocation,
        department,
        requiredDate,
        urgency,
        contactPerson,
        contact,
        reason
      });
    }
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()} 
        style={{ maxWidth: '580px', padding: '2rem', maxHeight: '90vh', overflowY: 'auto' }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)' }}>
              <Flame size={22} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                জরুরি রক্তের অনুরোধ পোস্ট করুন (Emergency Request)
              </h3>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                জাতীয় ব্লাড নেটওয়ার্কে ম্যাচিং রক্তদাতাদের কাছে লাইভ অ্যালার্ট পাঠানো হবে
              </div>
            </div>
          </div>

          <button onClick={onClose} style={{ background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <X size={16} color="#64748b" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>রোগীর নাম</label>
              <input type="text" value={patientName} onChange={(e) => setPatientName(e.target.value)} required style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>Healthcare ID</label>
              <input type="text" value={healthcareId} onChange={(e) => setHealthcareId(e.target.value)} required style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>রক্তের গ্রুপ</label>
              <select value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem', fontWeight: '800' }}>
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
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>পরিমাণ (ব্যাগ)</label>
              <input type="number" min="1" max="10" value={unitsNeeded} onChange={(e) => setUnitsNeeded(e.target.value)} required style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>জরুরিতা স্তর</label>
              <select value={urgency} onChange={(e) => setUrgency(e.target.value)} style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}>
                <option value="STAT Emergency 🔴">STAT Emergency 🔴</option>
                <option value="Urgent 🟠">Urgent 🟠</option>
                <option value="Routine 🟢">Routine 🟢</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>হাসপাতালের নাম</label>
              <input type="text" value={hospital} onChange={(e) => setHospital(e.target.value)} required style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>ওয়ার্ড / কেবিন</label>
              <input type="text" value={department} onChange={(e) => setDepartment(e.target.value)} required style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>যোগাযোগকারী ব্যক্তি</label>
              <input type="text" value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} required style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>মোবাইল নম্বর</label>
              <input type="text" value={contact} onChange={(e) => setContact(e.target.value)} required style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>ক্লিনিক্যাল কারণ / নোটস</label>
            <input type="text" value={reason} onChange={(e) => setReason(e.target.value)} style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '0.5rem', borderTop: '1px solid #f1f5f9', paddingTop: '1rem' }}>
            <button type="button" onClick={onClose} style={{ padding: '0.6rem 1.1rem', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: '700', cursor: 'pointer' }}>
              বাতিল
            </button>
            <button 
              type="submit" 
              style={{ 
                padding: '0.6rem 1.5rem', 
                borderRadius: '10px', 
                border: 'none', 
                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', 
                color: '#ffffff', 
                fontWeight: '800', 
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                boxShadow: '0 4px 14px rgba(239, 68, 68, 0.35)'
              }}
            >
              <Send size={15} />
              <span>অনুরোধ ব্রডকাস্ট করুন</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
