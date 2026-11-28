import React, { useState } from 'react';
import { Droplet, MapPin, Phone, Heart, Plus, CheckCircle2, AlertCircle } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function BloodNetworkPortalView() {
  const { patient, addTimelineEvent, donors = [], addBloodRequest } = useEcosystem();
  const [selectedGroup, setSelectedGroup] = useState('all');
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [unitsNeeded, setUnitsNeeded] = useState(1);
  const [hospitalName, setHospitalName] = useState('ঢাকা মেডিকেল কলেজ হাসপাতাল');
  const [requestSuccess, setRequestSuccess] = useState(false);

  const bloodGroups = ['all', 'A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

  const filtered = (donors || []).filter(d => selectedGroup === 'all' || d.bloodGroup === selectedGroup);

  const handlePostRequest = (e) => {
    e.preventDefault();
    if (addBloodRequest) {
      addBloodRequest({
        patientName: patient?.name || 'রোগী',
        bloodGroup: patient?.bloodGroup || 'O+',
        units: unitsNeeded,
        hospital: hospitalName,
        location: patient?.address || 'ঢাকা',
        urgency: 'জরুরি',
        contact: patient?.phone || '',
        status: 'Searching'
      });
    }
    setRequestSuccess(true);
    addTimelineEvent('জরুরি রক্তের আবেদন', 'Blood Network', `${patient?.bloodGroup || ''} রক্তের ${unitsNeeded} ব্যাগের অনুরোধ ${hospitalName}-এ প্রচারিত হয়েছে।`);
    setTimeout(() => {
      setRequestSuccess(false);
      setShowRequestForm(false);
    }, 3000);
  };

  return (
    <div style={{ padding: '0.5rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.3rem' }}>
            রক্ত নেটওয়ার্ক (Blood Network)
          </h2>
          <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
            আপনার রক্তের গ্রুপ: <strong style={{ color: '#dc2626' }}>{patient?.bloodGroup || 'যোগ করা হয়নি'}</strong> • জরুরি রক্তদাতা ও রিকোয়েস্ট হাব।
          </p>
        </div>

        <button
          onClick={() => setShowRequestForm(!showRequestForm)}
          style={{
            background: 'linear-gradient(135deg, #ef4444, #dc2626)',
            color: '#ffffff',
            border: 'none',
            borderRadius: '999px',
            padding: '0.6rem 1.4rem',
            fontSize: '0.88rem',
            fontWeight: '800',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            boxShadow: '0 4px 15px rgba(239, 68, 68, 0.35)'
          }}
        >
          <Plus size={16} />
          <span>রক্তের জন্য আবেদন করুন</span>
        </button>
      </div>

      {requestSuccess && (
        <div 
          style={{
            background: '#ecfdf5',
            border: '1.5px solid #10b981',
            borderRadius: '16px',
            padding: '1rem 1.25rem',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            color: '#065f46',
            fontWeight: '700'
          }}
        >
          <CheckCircle2 size={22} color="#059669" />
          <span>রক্তের আবেদন সফলভাবে নেটওয়ার্কে সম্প্রচারিত হয়েছে! নিকটস্থ রক্তদাতাদের নোটিফিকেশন পাঠানো হচ্ছে। ✓</span>
        </div>
      )}

      {/* Emergency Request Form Modal */}
      {showRequestForm && (
        <div 
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '1.75rem',
            border: '1.5px solid #fecaca',
            boxShadow: '0 10px 25px rgba(239, 68, 68, 0.1)',
            marginBottom: '1.5rem'
          }}
        >
          <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '1rem' }}>
            জরুরি রক্তের রিকোয়েস্ট ফরম (Emergency Request)
          </h3>

          <form onSubmit={handlePostRequest} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                রক্তের গ্রুপ:
              </label>
              <input 
                type="text" 
                value={patient?.bloodGroup || 'O+'} 
                readOnly 
                style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: '800', color: '#dc2626' }} 
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                প্রয়োজনীয় ব্যাগ (Units):
              </label>
              <input 
                type="number" 
                min="1" 
                max="10" 
                value={unitsNeeded} 
                onChange={(e) => setUnitsNeeded(e.target.value)} 
                style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1' }} 
              />
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                হাসপাতাল / ক্লিনিকের নাম ও ঠিকানা:
              </label>
              <input 
                type="text" 
                value={hospitalName} 
                onChange={(e) => setHospitalName(e.target.value)} 
                style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1' }} 
              />
            </div>

            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
              <button type="submit" style={{ background: '#dc2626', color: '#ffffff', border: 'none', borderRadius: '10px', padding: '0.65rem 1.5rem', fontWeight: '800', cursor: 'pointer' }}>
                আবেদন প্রকাশ করুন
              </button>
              <button type="button" onClick={() => setShowRequestForm(false)} style={{ background: '#f1f5f9', color: '#64748b', border: 'none', borderRadius: '10px', padding: '0.65rem 1.25rem', fontWeight: '700', cursor: 'pointer' }}>
                বাতিল
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Donors filter */}
      <div style={{ display: 'flex', gap: '0.4rem', overflowX: 'auto', paddingBottom: '0.5rem', marginBottom: '1.25rem' }}>
        {bloodGroups.map(bg => (
          <button
            key={bg}
            onClick={() => setSelectedGroup(bg)}
            style={{
              padding: '0.35rem 0.8rem',
              borderRadius: '999px',
              border: selectedGroup === bg ? '1.5px solid #ef4444' : '1px solid #e2e8f0',
              background: selectedGroup === bg ? '#fee2e2' : '#ffffff',
              color: selectedGroup === bg ? '#dc2626' : '#475569',
              fontSize: '0.8rem',
              fontWeight: '800',
              cursor: 'pointer'
            }}
          >
            {bg === 'all' ? 'সকল রক্তদাতা' : bg}
          </button>
        ))}
      </div>

      {/* Donors list */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem 1.5rem', background: '#ffffff', borderRadius: '20px', border: '1px solid #e2e8f0', color: '#64748b' }}>
          <Droplet size={36} color="#ef4444" style={{ margin: '0 auto 0.5rem auto' }} />
          <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1e1b4b', margin: '0.25rem 0' }}>
            বর্তমানে কোনো রক্তদাতা পাওয়া যাচ্ছে না (No blood donors currently available)
          </h4>
          <p style={{ fontSize: '0.84rem', color: '#64748b', margin: 0 }}>
            এই রক্তের গ্রুপের কোনো রক্তদাতা বর্তমানে নিবন্ধিত নেই। জরুরি প্রয়োজনে আবেদন ফরম পূরণ করুন।
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {filtered.map(d => (
            <div
              key={d.id}
              style={{
                background: '#ffffff',
                borderRadius: '20px',
                border: '1px solid #e2e8f0',
                padding: '1.25rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.02)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.85rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1e1b4b' }}>{d.name}</h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.78rem', color: '#64748b', marginTop: '0.2rem' }}>
                    <MapPin size={13} color="#dc2626" />
                    <span>{d.location}</span>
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
                    fontSize: '1.1rem'
                  }}
                >
                  {d.bloodGroup}
                </div>
              </div>

              <div style={{ background: '#f8fafc', padding: '0.6rem 0.8rem', borderRadius: '12px', fontSize: '0.78rem', color: '#475569' }}>
                <div>মোট দান: <strong>{d.donationsCount || 0} বার</strong> • সর্বশেষ: {d.lastDonated || 'যোগ করা হয়নি'}</div>
              </div>

              <button
                onClick={() => alert(`রক্তদাতা ${d.name} (${d.phone || 'ফোন গোপন'}) এর সাথে সংযোগ করা হচ্ছে...`)}
                style={{
                  background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '0.55rem',
                  fontSize: '0.85rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem'
                }}
              >
                <Phone size={14} />
                <span>যোগাযোগ করুন</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
