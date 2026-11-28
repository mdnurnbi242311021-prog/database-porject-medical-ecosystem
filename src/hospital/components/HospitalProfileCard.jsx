import React, { useState } from 'react';
import { 
  Building2, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Clock, 
  BedDouble, 
  Truck, 
  Flame, 
  Edit, 
  Users, 
  CheckCircle2,
  ExternalLink,
  Camera,
  Upload
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { uploadAvatar } from '../../api/mongoClient';

export default function HospitalProfileCard({ hospitalProfile: propProfile, onSelectTab }) {
  const { hospitalProfile, setHospitalProfile, currentUser, updateUserProfile } = useEcosystem();
  const [showEditModal, setShowEditModal] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const activeSource = hospitalProfile || propProfile || {};
  const [profile, setProfile] = useState({
    name: activeSource?.name || 'ঢাকা সেন্ট্রাল স্পেশালাইজড হাসপাতাল',
    nameEn: activeSource?.nameEn || 'Dhaka Central Specialized Hospital',
    avatar: activeSource?.avatar || '',
    licenseNo: activeSource?.licenseNo || 'HIS-10023',
    director: activeSource?.director || 'ব্রিগেডিয়ার জেনারেল (অবঃ) ডাঃ এম. এ. রশিদ',
    address: activeSource?.address || 'মিরপুর রোড, ঢাকা - ১২০৭',
    phone: activeSource?.phone || '০১৭১৩০০০০০৫',
    emergencyHotline: activeSource?.emergencyHotline || '10678, +8801713000005',
    email: activeSource?.email || 'info@dhakacentralhospital.org',
    verificationStatus: activeSource?.verificationStatus || 'VERIFIED'
  });

  const handleLogoUpload = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setProfile(prev => ({ ...prev, avatar: dataUrl }));
      if (setHospitalProfile) {
        setHospitalProfile(prev => ({ ...prev, avatar: dataUrl }));
      }
      
      // 1. Instantly update global store & UI
      if (updateUserProfile) {
        updateUserProfile('hospital', { avatar: dataUrl });
      }

      // 2. Background sync to Supabase Storage
      uploadAvatar(file, currentUser?.id || activeSource?.id).then(res => {
        if (res?.url && !res.isBase64 && updateUserProfile) {
          updateUserProfile('hospital', { avatar: res.url });
        }
      }).catch(err => console.warn('[Hospital Avatar Upload Error]:', err));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (setHospitalProfile) {
      setHospitalProfile(prev => ({ ...prev, ...profile }));
    }
    if (updateUserProfile) {
      updateUserProfile('hospital', profile);
    }
    setShowEditModal(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const active = {
    ...profile,
    ...(hospitalProfile || {})
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {saveSuccess && (
        <div 
          style={{
            background: '#ecfdf5',
            border: '1.5px solid #10b981',
            borderRadius: '14px',
            padding: '0.75rem 1.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: '#065f46',
            fontWeight: '700'
          }}
        >
          <CheckCircle2 size={18} color="#059669" />
          <span>হাসপাতাল প্রোফাইলের তথ্য সফলভাবে সংরক্ষিত ও আপডেট হয়েছে! ✓</span>
        </div>
      )}
      
      {/* 1. Hospital Profile Hero Card */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '20px',
          padding: '2rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.03)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '1.5rem'
        }}
      >
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative' }}>
            <img 
              src={active?.avatar || "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=300"} 
              alt="Hospital Building" 
              style={{ width: '100px', height: '100px', borderRadius: '20px', objectFit: 'cover', border: '3px solid #0284c7' }}
            />
            <label 
              style={{
                position: 'absolute',
                bottom: '-6px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: '#0284c7',
                color: '#ffffff',
                padding: '0.15rem 0.5rem',
                borderRadius: '6px',
                fontSize: '0.65rem',
                fontWeight: '800',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                boxShadow: '0 2px 6px rgba(0,0,0,0.2)'
              }}
            >
              <span>📷 লোগো</span>
              <input 
                type="file" 
                accept="image/*" 
                style={{ display: 'none' }}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleLogoUpload(file);
                }}
              />
            </label>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                {active?.name}
              </h2>
              <span 
                style={{
                  background: active?.verificationStatus === 'VERIFIED' ? '#ecfdf5' : '#fef3c7',
                  color: active?.verificationStatus === 'VERIFIED' ? '#059669' : '#92400e',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '999px',
                  fontSize: '0.75rem',
                  fontWeight: '800',
                  border: active?.verificationStatus === 'VERIFIED' ? '1px solid #a7f3d0' : '1px solid #fde68a',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                <ShieldCheck size={14} />
                {active?.verificationStatus === 'VERIFIED' ? 'DGHS টারশিয়ারি হাসপাতাল অনুমোদিত' : 'অনুমোদন প্রক্রিয়াধীন'}
              </span>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.6rem', color: '#64748b', fontSize: '0.85rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Building2 size={16} color="#0284c7" />
                <span>DGHS লাইসেন্স: <strong>{active?.licenseNo}</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Users size={16} color="#7928ca" />
                <span>পরিচালক: <strong>{active?.director}</strong></span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.4rem', color: '#64748b', fontSize: '0.85rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <MapPin size={16} color="#dc2626" />
                <span>{active?.address}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Phone size={16} color="#059669" />
                <span>জরুরি হটলাইন: <strong>{active?.emergencyHotline || active?.phone}</strong></span>
              </div>
            </div>
          </div>
        </div>

        <button 
          onClick={() => {
            setProfile({
              name: activeSource?.name || 'ঢাকা সেন্ট্রাল স্পেশালাইজড হাসপাতাল',
              nameEn: activeSource?.nameEn || 'Dhaka Central Specialized Hospital',
              avatar: activeSource?.avatar || '',
              licenseNo: activeSource?.licenseNo || 'HIS-10023',
              director: activeSource?.director || 'ব্রিগেডিয়ার জেনারেল (অবঃ) ডাঃ এম. এ. রশিদ',
              address: activeSource?.address || 'মিরপুর রোড, ঢাকা - ১২০৭',
              phone: activeSource?.phone || '০১৭১৩০০০০০৫',
              emergencyHotline: activeSource?.emergencyHotline || '10678, +8801713000005',
              email: activeSource?.email || 'info@dhakacentralhospital.org',
              verificationStatus: activeSource?.verificationStatus || 'VERIFIED'
            });
            setShowEditModal(true);
          }}
          style={{
            background: '#f8fafc',
            border: '1px solid #cbd5e1',
            borderRadius: '12px',
            padding: '0.65rem 1.25rem',
            fontSize: '0.85rem',
            fontWeight: '800',
            color: '#1e293b',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            cursor: 'pointer'
          }}
        >
          <Edit size={16} />
          প্রোফাইল সম্পাদনা
        </button>
      </div>

      {/* 2. Hospital Core Operational Highlights */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
        <div style={{ background: '#eff6ff', borderRadius: '16px', padding: '1.25rem', border: '1px solid #bfdbfe', display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff' }}>
            <BedDouble size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.78rem', color: '#1e40af', fontWeight: '800' }}>সেন্ট্রাল বেড ক্যাপাসিটি</div>
            <div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#1e3a8a' }}>২৫০ টি শয্যা (HIS সিঙ্কড)</div>
            <div style={{ fontSize: '0.72rem', color: '#2563eb' }}>আইসিইউ, সিসিইউ ও কেবিন সক্রিয়</div>
          </div>
        </div>

        <div style={{ background: '#fef2f2', borderRadius: '16px', padding: '1.25rem', border: '1px solid #fecaca', display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff' }}>
            <Flame size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.78rem', color: '#991b1b', fontWeight: '800' }}>ইমার্জেন্সি ট্রায়াজ ও ট্রমা</div>
            <div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#7f1d1d' }}>লেভেল-১ ট্রমা হাব</div>
            <div style={{ fontSize: '0.72rem', color: '#dc2626' }}>২৪/৭ অ্যাম্বুলেন্স ও ব্লাড ব্যাংক সাপোর্ট</div>
          </div>
        </div>

        <div style={{ background: '#ecfdf5', borderRadius: '16px', padding: '1.25rem', border: '1px solid #a7f3d0', display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff' }}>
            <Truck size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.78rem', color: '#065f46', fontWeight: '800' }}>অ্যাম্বুলেন্স ফ্লিট</div>
            <div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#064e3b' }}>৪ টি ICU অ্যাম্বুলেন্স প্রস্তুত</div>
            <div style={{ fontSize: '0.72rem', color: '#047857' }}>জিপিএস লাইভ ট্র্যাকিং সংযুক্ত</div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '540px', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1e1b4b', marginBottom: '1.2rem' }}>
              হাসপাতাল প্রোফাইল সম্পাদনা
            </h3>

            <form 
              onSubmit={handleSaveProfile}
              style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
            >
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>হাসপাতালের নাম</label>
                <input 
                  type="text" 
                  value={profile.name} 
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })} 
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} 
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>DGDA / DGHS লাইসেন্স নম্বর</label>
                  <input 
                    type="text" 
                    value={profile.licenseNo} 
                    onChange={(e) => setProfile({ ...profile, licenseNo: e.target.value })} 
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} 
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>পরিচালক / সুপারিনটেনডেন্ট</label>
                  <input 
                    type="text" 
                    value={profile.director} 
                    onChange={(e) => setProfile({ ...profile, director: e.target.value })} 
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} 
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>হটলাইন ও জরুরি ফোন</label>
                  <input 
                    type="text" 
                    value={profile.phone} 
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })} 
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} 
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>ইমার্জেন্সি হটলাইন (Short Code)</label>
                  <input 
                    type="text" 
                    value={profile.emergencyHotline} 
                    onChange={(e) => setProfile({ ...profile, emergencyHotline: e.target.value })} 
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} 
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>হাসপাতালের ঠিকানা</label>
                <input 
                  type="text" 
                  value={profile.address} 
                  onChange={(e) => setProfile({ ...profile, address: e.target.value })} 
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} 
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>অফিসিয়াল ইমেইল</label>
                <input 
                  type="email" 
                  value={profile.email} 
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })} 
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} 
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '0.8rem' }}>
                <button 
                  type="button" 
                  onClick={() => setShowEditModal(false)} 
                  style={{ padding: '0.6rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: '700', cursor: 'pointer' }}
                >
                  বাতিল
                </button>
                <button 
                  type="submit" 
                  className="btn-primary-gradient" 
                  style={{ padding: '0.6rem 1.4rem', borderRadius: '8px', fontWeight: '800' }}
                >
                  সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
