import React, { useState } from 'react';
import { Building2, ShieldCheck, MapPin, Phone, Clock, Award, CheckCircle2, Edit3, Settings, Users, BookOpen, Upload, FileText, Camera } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { uploadAvatar, uploadDocument } from '../../api/mongoClient';

export default function DiagnosticProfileCard({ onNavigate }) {
  const { diagnosticCenter, setDiagnosticCenter, currentUser, updateUserProfile } = useEcosystem();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: diagnosticCenter?.name || '',
    licenseNo: diagnosticCenter?.licenseNo || '',
    director: diagnosticCenter?.director || diagnosticCenter?.chiefPathologist || '',
    accreditation: diagnosticCenter?.accreditation || '',
    address: diagnosticCenter?.address || '',
    phone: diagnosticCenter?.phone || '',
    email: diagnosticCenter?.email || '',
    hours: diagnosticCenter?.hours || '২৪ ঘণ্টা খোলা (24/7)',
    totalBranches: diagnosticCenter?.totalBranches || 1,
    avatar: diagnosticCenter?.avatar || ''
  });
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);

  const handleLogoUpload = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setEditForm(prev => ({ ...prev, avatar: dataUrl }));
      setDiagnosticCenter(prev => ({ ...prev, avatar: dataUrl }));
      
      // Instantly sync to global state
      if (updateUserProfile) {
        updateUserProfile('diagnostic', { avatar: dataUrl });
      }

      // Background Supabase storage sync
      uploadAvatar(file, currentUser?.id || diagnosticCenter?.id).then(res => {
        if (res?.url && !res.isBase64 && updateUserProfile) {
          updateUserProfile('diagnostic', { avatar: res.url });
        }
      }).catch(err => console.warn('[Diagnostic Avatar Upload Error]:', err));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const updated = {
      ...diagnosticCenter,
      ...editForm
    };
    setDiagnosticCenter(updated);
    if (updateUserProfile) {
      updateUserProfile('diagnostic', updated);
    }
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div 
      className="glass-card"
      style={{
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 249, 255, 0.9) 60%, rgba(243, 232, 255, 0.85) 100%)',
        borderRadius: '26px',
        padding: '2rem 2.25rem',
        border: '1.5px solid rgba(255, 255, 255, 0.95)',
        boxShadow: '0 12px 30px -8px rgba(8, 145, 178, 0.12)',
        marginBottom: '1.75rem'
      }}
    >
      {saveSuccess && (
        <div 
          style={{
            background: '#ecfdf5',
            border: '1.5px solid #10b981',
            borderRadius: '14px',
            padding: '0.75rem 1.25rem',
            marginBottom: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: '#065f46',
            fontWeight: '700'
          }}
        >
          <CheckCircle2 size={18} color="#059669" />
          <span>ডায়াগনস্টিক সেন্টারের তথ্য সফলভাবে হালনাগাদ করা হয়েছে! ✓</span>
        </div>
      )}

      {!isEditing ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '2rem', alignItems: 'center' }} className="profile-card-grid">
          {/* Left Details */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <div style={{ position: 'relative' }}>
                <img 
                  src={diagnosticCenter?.avatar || "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=250"} 
                  alt={diagnosticCenter?.name}
                  style={{ width: '70px', height: '70px', borderRadius: '16px', objectFit: 'cover', border: '2px solid #0891b2' }}
                />
                <label 
                  style={{
                    position: 'absolute',
                    bottom: '-6px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: '#0891b2',
                    color: '#ffffff',
                    padding: '0.15rem 0.4rem',
                    borderRadius: '6px',
                    fontSize: '0.62rem',
                    fontWeight: '800',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap'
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
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.25rem' }}>
                  <span 
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: '800',
                      padding: '0.2rem 0.6rem',
                      background: diagnosticCenter?.verificationStatus === 'VERIFIED' ? '#d1fae5' : '#fef3c7',
                      color: diagnosticCenter?.verificationStatus === 'VERIFIED' ? '#065f46' : '#92400e',
                      borderRadius: '999px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem'
                    }}
                  >
                    <ShieldCheck size={13} />
                    {diagnosticCenter?.verificationStatus === 'VERIFIED' ? 'DGHS লাইসেন্স ভেরিফাইড' : 'PENDING VERIFICATION'}
                  </span>

                  <span style={{ fontSize: '0.78rem', color: '#0891b2', fontWeight: '700', fontFamily: 'monospace' }}>
                    {diagnosticCenter?.licenseNo}
                  </span>
                </div>

                <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#1e1b4b', lineHeight: 1.2, margin: 0 }}>
                  {diagnosticCenter?.name || 'ডায়াগনস্টিক অ্যান্ড ল্যাব কমপ্লেক্স'}
                </h2>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.85rem', color: '#475569', marginBottom: '1.4rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Award size={15} color="#7928ca" />
                <span>অ্যাক্রিডিটেশন: <strong>{diagnosticCenter?.accreditation || 'অ্যাক্রিডিটেশন প্রক্রিয়া চলমান'}</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <MapPin size={15} color="#0891b2" />
                <span>ঠিকানা: {diagnosticCenter?.address || 'যোগ করা হয়নি'}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Phone size={15} color="#059669" />
                <span>যোগাযোগ: <strong>{diagnosticCenter?.phone || 'যোগ করা হয়নি'}</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Clock size={15} color="#ec4899" />
                <span>অপারেটিং সময়: <strong style={{ color: '#059669' }}>{diagnosticCenter?.hours || '২৪ ঘণ্টা খোলা (24/7)'}</strong></span>
              </div>
            </div>

            {/* Profile Action Buttons */}
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => {
                  setEditForm({
                    name: diagnosticCenter?.name || '',
                    licenseNo: diagnosticCenter?.licenseNo || '',
                    director: diagnosticCenter?.director || diagnosticCenter?.chiefPathologist || '',
                    accreditation: diagnosticCenter?.accreditation || '',
                    address: diagnosticCenter?.address || '',
                    phone: diagnosticCenter?.phone || '',
                    email: diagnosticCenter?.email || '',
                    hours: diagnosticCenter?.hours || '২৪ ঘণ্টা খোলা (24/7)',
                    totalBranches: diagnosticCenter?.totalBranches || 1,
                    avatar: diagnosticCenter?.avatar || ''
                  });
                  setIsEditing(true);
                }}
                style={{
                  background: '#ffffff',
                  border: '1.5px solid #cbd5e1',
                  borderRadius: '12px',
                  padding: '0.55rem 1.15rem',
                  fontSize: '0.82rem',
                  fontWeight: '700',
                  color: '#334155',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}
              >
                <Edit3 size={15} />
                <span>Edit Profile</span>
              </button>

              <button
                onClick={() => onNavigate('catalog')}
                style={{
                  background: 'linear-gradient(135deg, #0891b2, #0284c7)',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '0.55rem 1.15rem',
                  fontSize: '0.82rem',
                  fontWeight: '800',
                  color: '#ffffff',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  boxShadow: '0 4px 12px rgba(8, 145, 178, 0.3)'
                }}
              >
                <BookOpen size={15} />
                <span>Manage Test Catalog</span>
              </button>

              <button
                onClick={() => onNavigate('staff')}
                style={{
                  background: '#f3e8ff',
                  border: '1.5px solid rgba(147, 51, 234, 0.3)',
                  borderRadius: '12px',
                  padding: '0.55rem 1.15rem',
                  fontSize: '0.82rem',
                  fontWeight: '800',
                  color: '#7928ca',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}
              >
                <Users size={15} />
                <span>Manage Staff</span>
              </button>
            </div>
          </div>

          {/* Right Status Banner */}
          <div 
            style={{
              background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0369a1 100%)',
              borderRadius: '22px',
              padding: '1.5rem',
              color: '#ffffff',
              boxShadow: '0 12px 28px rgba(15, 23, 42, 0.25)',
              position: 'relative'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <Building2 size={24} color="#38bdf8" />
              <span style={{ fontSize: '0.65rem', background: 'rgba(56, 189, 248, 0.2)', padding: '0.15rem 0.5rem', borderRadius: '999px', fontWeight: '800', color: '#38bdf8' }}>
                ONLINE HUB
              </span>
            </div>

            <div style={{ fontSize: '1.15rem', fontWeight: '800', marginBottom: '0.2rem' }}>
              জরুরি ল্যাব পরিষেবা: সক্রিয়
            </div>
            <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginBottom: '0.75rem' }}>
              পরিচালক: {diagnosticCenter?.director || diagnosticCenter?.chiefPathologist || 'প্রধান প্যাথলজিস্ট'}
            </div>

            <div style={{ borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: '0.6rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#cbd5e1' }}>
              <span>শাখা সংখ্যা: <strong>{diagnosticCenter?.totalBranches || 1} টি</strong></span>
              <span style={{ color: '#a7f3d0' }}>সিঙ্কড ডেটাবেজ ✓</span>
            </div>
          </div>
        </div>
      ) : (
        /* Edit Profile Form */
        <form onSubmit={handleSave} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>সেন্টার নাম:</label>
            <input 
              type="text" 
              value={editForm.name} 
              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} 
              style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1' }} 
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>লাইসেন্স নম্বর:</label>
            <input 
              type="text" 
              value={editForm.licenseNo} 
              onChange={(e) => setEditForm({ ...editForm, licenseNo: e.target.value })} 
              style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1' }} 
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>পরিচালক / প্রধান প্যাথলজিস্ট:</label>
            <input 
              type="text" 
              value={editForm.director} 
              onChange={(e) => setEditForm({ ...editForm, director: e.target.value })} 
              style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1' }} 
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>অ্যাক্রিডিটেশন মানদণ্ড:</label>
            <input 
              type="text" 
              value={editForm.accreditation} 
              onChange={(e) => setEditForm({ ...editForm, accreditation: e.target.value })} 
              placeholder="যেমনঃ ISO 15189:2022 Accredited"
              style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1' }} 
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>ঠিকানা:</label>
            <input 
              type="text" 
              value={editForm.address} 
              onChange={(e) => setEditForm({ ...editForm, address: e.target.value })} 
              style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1' }} 
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>ফোন নম্বর:</label>
            <input 
              type="text" 
              value={editForm.phone} 
              onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} 
              style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1' }} 
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>অপারেটিং সময়:</label>
            <input 
              type="text" 
              value={editForm.hours} 
              onChange={(e) => setEditForm({ ...editForm, hours: e.target.value })} 
              style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1' }} 
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>ইমেইল:</label>
            <input 
              type="email" 
              value={editForm.email} 
              onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} 
              style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1' }} 
            />
          </div>

          <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
            <button type="submit" className="btn-primary-gradient" style={{ padding: '0.65rem 1.5rem', fontSize: '0.85rem' }}>
              সংরক্ষণ করুন
            </button>
            <button type="button" onClick={() => setIsEditing(false)} style={{ background: '#f1f5f9', border: 'none', borderRadius: '10px', padding: '0.65rem 1.25rem', fontWeight: '700', cursor: 'pointer', color: '#64748b' }}>
              বাতিল
            </button>
          </div>
        </form>
      )}

      <style>{`
        @media (max-width: 768px) {
          .profile-card-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
