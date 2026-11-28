import React, { useState } from 'react';
import { X, Droplets, MapPin, Phone, Heart, Search, CheckCircle2, AlertCircle } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function BloodNetworkModal({ isOpen, onClose, onNavigateToBloodPortal }) {
  const { donors = [], registeredUsers = [] } = useEcosystem();
  const [selectedGroup, setSelectedGroup] = useState('all');
  const [selectedDivision, setSelectedDivision] = useState('all');
  const [callAlert, setCallAlert] = useState(null);

  if (!isOpen) return null;

  const bloodGroups = ['all', 'A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
  const divisions = ['all', 'ঢাকা', 'চট্টগ্রাম', 'রাজশাহী', 'খুলনা', 'বরিশাল', 'সিলেট', 'রংপুর', 'ময়মনসিংহ'];

  // Consolidate real registered donors
  const realDonorsList = [
    ...donors,
    ...registeredUsers.filter(u => u.role === 'blood' && !donors.some(d => d.id === u.id))
  ];

  const filteredDonors = realDonorsList.filter(donor => {
    const matchGroup = selectedGroup === 'all' || donor.bloodGroup === selectedGroup;
    const matchDiv = selectedDivision === 'all' || donor.division === selectedDivision || (donor.district && donor.district.includes(selectedDivision));
    return matchGroup && matchDiv;
  });

  const handleCall = (donor) => {
    setCallAlert(`রক্তদাতা ${donor.name} (${donor.bloodGroup}) এর সাথে যোগাযোগ নম্বর: ${donor.phone || '০১৭xxxxxxxx'}`);
    setTimeout(() => setCallAlert(null), 4000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()} 
        style={{ maxWidth: '820px', padding: '2.5rem' }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.2rem' }}>
              <span className="demo-tag" style={{ background: '#fee2e2', color: '#dc2626', borderColor: '#fca5a5' }}>
                জরুরি রক্ত নেটওয়ার্ক
              </span>
              <span style={{ fontSize: '0.78rem', color: '#dc2626', fontWeight: '700' }}>✓ ২৪/৭ ইমার্জেন্সি ম্যাচিং</span>
            </div>
            <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#1e1b4b' }}>
              নিকটস্থ রক্তদাতা খুঁজুন
            </h3>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            {onNavigateToBloodPortal && (
              <button
                onClick={() => {
                  onClose();
                  onNavigateToBloodPortal();
                }}
                style={{
                  background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '0.5rem 0.95rem',
                  fontSize: '0.78rem',
                  fontWeight: '800',
                  cursor: 'pointer'
                }}
              >
                সম্পূর্ণ পোর্টালে প্রবেশ →
              </button>
            )}

            <button 
              onClick={onClose}
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: '#f1f5f9',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={20} color="#64748b" />
            </button>
          </div>
        </div>

        {/* Filters: Blood Group & Division */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.75rem' }}>
          {/* Blood Group Selector */}
          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.4rem' }}>
              রক্তের গ্রুপ নির্বাচন করুন:
            </label>
            <div style={{ display: 'flex', gap: '0.4rem', overflowX: 'auto', paddingBottom: '4px' }}>
              {bloodGroups.map(bg => (
                <button
                  key={bg}
                  onClick={() => setSelectedGroup(bg)}
                  style={{
                    padding: '0.4rem 0.85rem',
                    borderRadius: '10px',
                    border: selectedGroup === bg ? '2px solid #ef4444' : '1px solid #e2e8f0',
                    background: selectedGroup === bg ? '#fef2f2' : '#ffffff',
                    color: selectedGroup === bg ? '#dc2626' : '#475569',
                    fontSize: '0.85rem',
                    fontWeight: '800',
                    cursor: 'pointer'
                  }}
                >
                  {bg === 'all' ? 'সকল গ্রুপ' : bg}
                </button>
              ))}
            </div>
          </div>

          {/* Division Selector */}
          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.4rem' }}>
              বিভাগ নির্বাচন করুন:
            </label>
            <div style={{ display: 'flex', gap: '0.4rem', overflowX: 'auto', paddingBottom: '4px' }}>
              {divisions.map(div => (
                <button
                  key={div}
                  onClick={() => setSelectedDivision(div)}
                  style={{
                    padding: '0.35rem 0.8rem',
                    borderRadius: '999px',
                    border: selectedDivision === div ? '1.5px solid #7928ca' : '1px solid #e2e8f0',
                    background: selectedDivision === div ? '#f3e8ff' : '#ffffff',
                    color: selectedDivision === div ? '#7928ca' : '#475569',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  {div === 'all' ? 'বাংলাদেশ (সকল)' : div}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Call Alert Simulation */}
        {callAlert && (
          <div 
            style={{
              background: '#ecfdf5',
              border: '1.5px solid #10b981',
              borderRadius: '14px',
              padding: '0.85rem 1.25rem',
              marginBottom: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              fontSize: '0.88rem',
              color: '#065f46',
              fontWeight: '700'
            }}
          >
            <Phone size={18} color="#059669" />
            <span>{callAlert}</span>
          </div>
        )}

        {/* Donor List */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', maxHeight: '380px', overflowY: 'auto' }}>
          {filteredDonors.length === 0 ? (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem 1rem', color: '#64748b' }}>
              এই ফিল্টারে বর্তমানে কোনো রক্তদাতা পাওয়া যায়নি।
            </div>
          ) : (
            filteredDonors.map(donor => (
              <div 
                key={donor.id}
                style={{
                  background: '#ffffff',
                  borderRadius: '18px',
                  border: '1px solid #e2e8f0',
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '0.85rem',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.02)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1e1b4b' }}>{donor.name}</h4>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.78rem', color: '#64748b', marginTop: '0.2rem' }}>
                      <MapPin size={12} color="#dc2626" />
                      <span>{donor.location}</span>
                    </div>
                  </div>

                  <div 
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      background: '#fee2e2',
                      color: '#dc2626',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '900',
                      fontSize: '1.05rem'
                    }}
                  >
                    {donor.bloodGroup}
                  </div>
                </div>

                <div style={{ fontSize: '0.75rem', color: '#475569', background: '#f8fafc', padding: '0.5rem 0.75rem', borderRadius: '10px' }}>
                  <div>দান করেছেন: <strong>{donor.donationsCount} বার</strong></div>
                  <div>সর্বশেষ দান: <strong>{donor.lastDonated}</strong></div>
                </div>

                <button
                  onClick={() => handleCall(donor)}
                  style={{
                    background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '0.6rem',
                    fontSize: '0.85rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem',
                    boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)'
                  }}
                >
                  <Phone size={14} />
                  <span>যোগাযোগ করুন</span>
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
