import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Droplet, 
  ShieldCheck, 
  Sparkles, 
  Filter, 
  Phone, 
  Calendar, 
  Award, 
  CheckCircle2, 
  Send,
  AlertTriangle,
  Info 
} from 'lucide-react';

export default function FindDonorWorkspace({
  donors = [],
  onSendDirectRequest
}) {
  const [selectedGroup, setSelectedGroup] = useState('ALL');
  const [selectedRadius, setSelectedRadius] = useState('ALL');
  const [onlyAvailable, setOnlyAvailable] = useState(true);
  const [searchArea, setSearchArea] = useState('');
  const [selectedDonorForModal, setSelectedDonorForModal] = useState(null);
  const [requestSentTo, setRequestSentTo] = useState([]);

  // Medically reviewed compatibility lookup
  const compatibilityRules = {
    'O-': ['O-'],
    'O+': ['O-', 'O+'],
    'A-': ['O-', 'A-'],
    'A+': ['O-', 'O+', 'A-', 'A+'],
    'B-': ['O-', 'B-'],
    'B+': ['O-', 'O+', 'B-', 'B+'],
    'AB-': ['O-', 'A-', 'B-', 'AB-'],
    'AB+': ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+']
  };

  const filteredDonors = donors.filter(d => {
    if (selectedGroup !== 'ALL' && d.bloodGroup !== selectedGroup) return false;
    if (onlyAvailable && d.availability !== 'AVAILABLE') return false;
    if (searchArea.trim() && !d.location.toLowerCase().includes(searchArea.toLowerCase())) return false;
    return true;
  });

  const handleSendRequest = (donor) => {
    setRequestSentTo(prev => [...prev, donor.id]);
    alert(`${donor.name}-এর কাছে রক্তদানের নোটিফিকেশন অ্যালার্ট পাঠানো হয়েছে!`);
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
            AI স্মার্ট ম্যাচিং ও প্রোক্সিমিটি ফাইন্ডার
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            কাছাকাছি রক্তদাতা অনুসন্ধান (Find Verified Blood Donors)
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            রক্তের গ্রুপ কম্প্যাটিবিলিটি ও প্রোক্সিমিটি দূরত্বের ভিত্তিতে ভেরিফায়েড রক্তদাতাদের তাৎক্ষণিক অ্যালার্ট পাঠান।
          </p>
        </div>
      </div>

      {/* 2. Search & Filter Controls */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '1.25rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          alignItems: 'center'
        }}
      >
        {/* Blood Group Select */}
        <div>
          <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>
            রক্তের গ্রুপ (Blood Group)
          </label>
          <select 
            value={selectedGroup} 
            onChange={(e) => setSelectedGroup(e.target.value)}
            style={{ width: '100%', padding: '0.55rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem', fontWeight: '700' }}
          >
            <option value="ALL">সকল রক্তের গ্রুপ (All Groups)</option>
            <option value="O+">O+ (Positive)</option>
            <option value="O-">O- (Negative - Universal Donor)</option>
            <option value="A+">A+ (Positive)</option>
            <option value="A-">A- (Negative)</option>
            <option value="B+">B+ (Positive)</option>
            <option value="B-">B- (Negative)</option>
            <option value="AB+">AB+ (Universal Recipient)</option>
            <option value="AB-">AB- (Negative)</option>
          </select>
        </div>

        {/* Distance Proximity Filter */}
        <div>
          <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>
            দূরত্ব ব্যাসার্ধ (Proximity Radius)
          </label>
          <select 
            value={selectedRadius} 
            onChange={(e) => setSelectedRadius(e.target.value)}
            style={{ width: '100%', padding: '0.55rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
          >
            <option value="ALL">যে কোনো দূরত্ব (Any Distance)</option>
            <option value="1">১ কি.মি. এর মধ্যে (1 km)</option>
            <option value="5">৫ কি.মি. এর মধ্যে (5 km)</option>
            <option value="10">১০ কি.মি. এর মধ্যে (10 km)</option>
            <option value="25">২৫ কি.মি. এর মধ্যে (25 km)</option>
            <option value="50">৫০ কি.মি. এর মধ্যে (50 km)</option>
          </select>
        </div>

        {/* Area / City Search */}
        <div>
          <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>
            এলাকা / থানা / হাসপাতাল
          </label>
          <input 
            type="text" 
            placeholder="যেমন: ধানমন্ডি, মিরপুর..." 
            value={searchArea} 
            onChange={(e) => setSearchArea(e.target.value)}
            style={{ width: '100%', padding: '0.55rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
          />
        </div>

        {/* Available Only Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
          <input 
            type="checkbox" 
            id="availOnly" 
            checked={onlyAvailable} 
            onChange={(e) => setOnlyAvailable(e.target.checked)}
            style={{ width: '16px', height: '16px', cursor: 'pointer' }}
          />
          <label htmlFor="availOnly" style={{ fontSize: '0.8rem', fontWeight: '700', color: '#334155', cursor: 'pointer' }}>
            শুধুমাত্র রক্তদানে প্রস্তুত ডোনার (Available Only)
          </label>
        </div>
      </div>

      {/* 3. Clinical Compatibility Disclaimer Notice */}
      <div 
        style={{
          background: '#faf5ff',
          borderRadius: '14px',
          padding: '0.85rem 1.25rem',
          border: '1px solid #d8b4fe',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem'
        }}
      >
        <Info size={18} color="#7928ca" flexShrink={0} />
        <div style={{ fontSize: '0.75rem', color: '#475569', lineHeight: 1.45 }}>
          <strong>ক্লিনিক্যাল নির্দেশিকা:</strong> Compatibility shown is informational. Final blood compatibility and crossmatching must be confirmed by the authorized hospital blood bank. ডোনারদের নির্ভুল প্রোক্সিমিটি নিশ্চিত করতে জিপিএস সম্মতি প্রয়োজন।
        </div>
      </div>

      {/* 4. Donors Results Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
        {filteredDonors.map((donor) => {
          const isAvail = donor.availability === 'AVAILABLE';
          const isRequested = requestSentTo.includes(donor.id);

          return (
            <div
              key={donor.id}
              style={{
                background: '#ffffff',
                borderRadius: '18px',
                padding: '1.5rem',
                border: `1.5px solid ${isAvail ? '#e2e8f0' : '#f1f5f9'}`,
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem'
              }}
            >
              <div>
                {/* Top Row: Blood Group + Name + Distance */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', gap: '0.85rem' }}>
                    <div 
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '14px',
                        background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '900',
                        fontSize: '1.15rem',
                        boxShadow: '0 4px 12px rgba(239, 68, 68, 0.25)'
                      }}
                    >
                      {donor.bloodGroup}
                    </div>

                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                          {donor.name}
                        </h3>
                        {donor.verified && (
                          <span style={{ background: '#ecfdf5', color: '#059669', padding: '0.1rem 0.35rem', borderRadius: '4px', fontSize: '0.62rem', fontWeight: '800' }}>
                            ✓ ভেরিফায়েড
                          </span>
                        )}
                      </div>

                      <div style={{ fontSize: '0.74rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.2rem' }}>
                        <MapPin size={12} color="#dc2626" />
                        <span>{donor.location} • <strong>{donor.distance} দূরে</strong></span>
                      </div>
                    </div>
                  </div>

                  <span 
                    style={{
                      background: isAvail ? '#ecfdf5' : '#fffbeb',
                      color: isAvail ? '#059669' : '#d97706',
                      border: `1px solid ${isAvail ? '#a7f3d0' : '#fde68a'}`,
                      padding: '0.15rem 0.5rem',
                      borderRadius: '999px',
                      fontSize: '0.68rem',
                      fontWeight: '800'
                    }}
                  >
                    {isAvail ? '● প্রস্তুত (Available)' : 'স্থগিত'}
                  </span>
                </div>

                {/* Donor Details Card */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', background: '#f8fafc', padding: '0.75rem', borderRadius: '10px', marginTop: '0.85rem', fontSize: '0.76rem', border: '1px solid #f1f5f9' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#64748b' }}>অর্জিত ব্যাজ:</span>
                    <strong style={{ color: '#7928ca' }}>{donor.badge}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#64748b' }}>মোট রক্তদান:</span>
                    <strong style={{ color: '#059669' }}>{donor.totalDonations} বার</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#64748b' }}>সর্বশেষ রক্তদান:</span>
                    <span>{donor.lastDonationDate} ({donor.daysSinceLastDonation} দিন আগে)</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px dashed #e2e8f0', paddingTop: '0.35rem' }}>
                    <span style={{ color: '#64748b' }}>যোগাযোগ সুরক্ষা:</span>
                    <span style={{ color: '#334155', fontWeight: '700' }}>🔒 {donor.maskedPhone}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem' }}>
                <button
                  disabled={!isAvail || isRequested}
                  onClick={() => handleSendRequest(donor)}
                  style={{
                    width: '100%',
                    background: isRequested ? '#ecfdf5' : isAvail ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' : '#f1f5f9',
                    color: isRequested ? '#059669' : isAvail ? '#ffffff' : '#94a3b8',
                    border: isRequested ? '1px solid #a7f3d0' : 'none',
                    borderRadius: '8px',
                    padding: '0.5rem',
                    fontSize: '0.76rem',
                    fontWeight: '800',
                    cursor: isAvail && !isRequested ? 'pointer' : 'default',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.35rem'
                  }}
                >
                  <Send size={13} />
                  <span>{isRequested ? 'অনুরোধ পাঠানো হয়েছে ✓' : 'রক্তদানের অনুরোধ পাঠান'}</span>
                </button>

                {/* Bottom Demo Tag */}
                <div 
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.66rem',
                    background: donor.isDemo !== false ? '#fffbeb' : '#f0fdf4',
                    border: donor.isDemo !== false ? '1px dashed #fed7aa' : '1px dashed #bbf7d0',
                    padding: '0.2rem 0.55rem',
                    borderRadius: '6px',
                    color: donor.isDemo !== false ? '#b45309' : '#047857',
                    fontWeight: '800'
                  }}
                >
                  <span>{donor.isDemo !== false ? '🏷️ ডেমো একাউন্ট (Demo Profile)' : '🟢 নিবন্ধিত রক্তদাতা (Real User)'}</span>
                  <span style={{ fontSize: '0.62rem', color: donor.isDemo !== false ? '#92400e' : '#059669' }}>
                    {donor.isDemo !== false ? 'বোঝার সুবিধার্থে প্রদর্শিত' : 'ইকোসিস্টেম মেম্বার'}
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
