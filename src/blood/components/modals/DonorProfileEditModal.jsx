import React, { useState } from 'react';
import { 
  X, 
  User, 
  Droplet, 
  Camera, 
  Calendar, 
  MapPin, 
  Phone, 
  ShieldCheck, 
  Save, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export default function DonorProfileEditModal({
  isOpen,
  onClose,
  donorProfile,
  onSaveProfile
}) {
  if (!isOpen) return null;

  const profile = donorProfile || {};

  const [name, setName] = useState(profile.name || 'তানভীর আহমেদ');
  const [bloodGroup, setBloodGroup] = useState(profile.bloodGroup || 'O+');
  const [totalDonations, setTotalDonations] = useState(profile.totalDonations || 4);
  const [lastDonationDate, setLastDonationDate] = useState(profile.lastDonationDate || '2026-05-19');
  const [phone, setPhone] = useState(profile.phone || '01712-987654');
  const [location, setLocation] = useState(profile.location || 'ধানমন্ডি, ঢাকা');
  const [emergencyContact, setEmergencyContact] = useState(profile.emergencyContact || '01819-998877 (ভাই)');
  const [photoUrl, setPhotoUrl] = useState(profile.photoUrl || profile.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80');
  const [showPresets, setShowPresets] = useState(false);

  const presetAvatars = [
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
  ];

  // Clinical calculation for next date
  const calculateNext = (lastStr) => {
    try {
      const last = new Date(lastStr || '2026-05-19');
      if (isNaN(last.getTime())) return { dateStr: '১৭ আগস্ট, ২০২৬', eligible: true };
      const next = new Date(last);
      next.setDate(next.getDate() + 90);
      const now = new Date();
      return {
        dateStr: next.toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric' }),
        eligible: next.getTime() <= now.getTime()
      };
    } catch {
      return { dateStr: '১৭ আগস্ট, ২০২৬', eligible: true };
    }
  };

  const nextInfo = calculateNext(lastDonationDate);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPhotoUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const getBadgeName = (cnt) => {
    if (cnt >= 10) return 'Platinum Legend 💎';
    if (cnt >= 6) return 'Gold Lifesaver 🥇';
    if (cnt >= 3) return 'Silver Hero 🥈';
    return 'Bronze Donor 🥉';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const badge = getBadgeName(Number(totalDonations) || 0);

    const updated = {
      ...profile,
      name,
      bloodGroup,
      totalDonations: Number(totalDonations) || 0,
      lastDonationDate,
      lastDonationDateBn: new Date(lastDonationDate).toLocaleDateString('bn-BD', { month: 'long', day: 'numeric', year: 'numeric' }),
      nextDonationDateBn: nextInfo.dateStr,
      isEligibleNow: nextInfo.eligible,
      phone,
      location,
      emergencyContact,
      photoUrl,
      avatar: photoUrl,
      badge
    };

    if (onSaveProfile) {
      onSaveProfile(updated);
    }

    try {
      localStorage.setItem('me_donor_profile', JSON.stringify(updated));
    } catch {}

    onClose();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(6px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem'
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: '#ffffff',
          borderRadius: '20px',
          width: '100%',
          maxWidth: '560px',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)',
          border: '1.5px solid #fed7aa',
          display: 'flex',
          flexDirection: 'column'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: '1.1rem 1.4rem',
            background: 'linear-gradient(135deg, #fff1f2 0%, #ffffff 100%)',
            borderBottom: '1.5px solid #fecaca',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#fee2e2', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User size={20} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                ডোনার প্রোফাইল ও রক্তদান তথ্য সেটআপ
              </h2>
              <p style={{ margin: '0.1rem 0 0', fontSize: '0.72rem', color: '#64748b' }}>
                ছবি, নাম, রক্তের গ্রুপ, রক্তদানের সংখ্যা ও তারিখ আপডেট করুন
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: '#f8fafc',
              border: '1px solid #cbd5e1',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#64748b'
            }}
          >
            <X size={17} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} style={{ padding: '1.25rem 1.4rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          {/* Photo Upload Section */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: '#f8fafc', padding: '0.85rem 1rem', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
            <div style={{ position: 'relative' }}>
              <img 
                src={photoUrl} 
                alt="Donor" 
                style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover', border: '2.5px solid #ef4444' }}
              />
              <span style={{ position: 'absolute', bottom: '0', right: '0', width: '12px', height: '12px', borderRadius: '50%', background: '#22c55e', border: '2px solid #ffffff' }} />
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.84rem', fontWeight: '900', color: '#1e1b4b' }}>
                প্রোফাইল ছবি (Profile Photo)
              </div>
              <div style={{ display: 'flex', gap: '0.45rem', marginTop: '0.35rem', flexWrap: 'wrap' }}>
                <label
                  style={{
                    background: '#dc2626',
                    color: '#ffffff',
                    padding: '0.3rem 0.75rem',
                    borderRadius: '7px',
                    fontSize: '0.74rem',
                    fontWeight: '800',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem'
                  }}
                >
                  <Camera size={13} />
                  <span>📷 ছবি আপলোড করুন</span>
                  <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFileUpload} />
                </label>

                <button
                  type="button"
                  onClick={() => setShowPresets(!showPresets)}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '7px',
                    padding: '0.3rem 0.65rem',
                    fontSize: '0.74rem',
                    fontWeight: '800',
                    color: '#475569',
                    cursor: 'pointer'
                  }}
                >
                  প্রিসেট অবতার
                </button>
              </div>

              {showPresets && (
                <div style={{ display: 'flex', gap: '0.35rem', marginTop: '0.45rem', alignItems: 'center' }}>
                  {presetAvatars.map((url, i) => (
                    <img
                      key={i}
                      src={url}
                      alt="Preset"
                      onClick={() => { setPhotoUrl(url); setShowPresets(false); }}
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        cursor: 'pointer',
                        border: photoUrl === url ? '2px solid #dc2626' : '1px solid #cbd5e1'
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Name & Blood Group Row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>
                ডোনারের নাম (Full Name) *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.84rem', fontWeight: '800', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>
                রক্তের গ্রুপ (Blood Group) *
              </label>
              <select
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.84rem', fontWeight: '900', color: '#dc2626', boxSizing: 'border-box' }}
              >
                <option value="O+">🩸 O+ (Positive)</option>
                <option value="O-">🩸 O- (Negative)</option>
                <option value="A+">🩸 A+ (Positive)</option>
                <option value="A-">🩸 A- (Negative)</option>
                <option value="B+">🩸 B+ (Positive)</option>
                <option value="B-">🩸 B- (Negative)</option>
                <option value="AB+">🩸 AB+ (Positive)</option>
                <option value="AB-">🩸 AB- (Negative)</option>
              </select>
            </div>
          </div>

          {/* Donations Count & Last Donation Date */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>
                মোট কতবার রক্ত দিয়েছেন? *
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={totalDonations}
                onChange={(e) => setTotalDonations(Number(e.target.value))}
                required
                style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.84rem', fontWeight: '800', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>
                সর্বশেষ রক্তদানের তারিখ *
              </label>
              <input
                type="date"
                value={lastDonationDate}
                onChange={(e) => setLastDonationDate(e.target.value)}
                required
                style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.84rem', fontWeight: '800', boxSizing: 'border-box' }}
              />
            </div>
          </div>

          {/* Live Next Eligible Date Calculation Box */}
          <div style={{ background: nextInfo.eligible ? '#f0fdf4' : '#fffbeb', border: `1.5px solid ${nextInfo.eligible ? '#a7f3d0' : '#fde68a'}`, padding: '0.65rem 0.85rem', borderRadius: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: '700' }}>🎯 পরবর্তী রক্তদানের সম্ভাব্য নিরাপদ তারিখ:</div>
              <div style={{ fontSize: '0.92rem', fontWeight: '900', color: nextInfo.eligible ? '#059669' : '#d97706' }}>
                {nextInfo.dateStr}
              </div>
            </div>
            <span style={{ background: nextInfo.eligible ? '#059669' : '#d97706', color: '#ffffff', fontSize: '0.68rem', fontWeight: '900', padding: '0.15rem 0.5rem', borderRadius: '999px' }}>
              {nextInfo.eligible ? '🟢 প্রস্তুত ও যোগ্য' : '⏳ রিকভারি চলমান'}
            </span>
          </div>

          {/* Location & Phone */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>
                বর্তমান এলাকা / ঠিকানা *
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
                placeholder="যেমন: ধানমন্ডি, ঢাকা"
                style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.84rem', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: '800', color: '#334155', marginBottom: '0.2rem' }}>
                মোবাইল নম্বর *
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.84rem', boxSizing: 'border-box' }}
              />
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem', marginTop: '0.5rem', borderTop: '1px solid #f1f5f9', paddingTop: '0.85rem' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                borderRadius: '8px',
                padding: '0.55rem 1.15rem',
                fontSize: '0.8rem',
                fontWeight: '800',
                cursor: 'pointer'
              }}
            >
              বাতিল
            </button>

            <button
              type="submit"
              style={{
                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                padding: '0.55rem 1.4rem',
                fontSize: '0.84rem',
                fontWeight: '900',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                boxShadow: '0 3px 10px rgba(239, 68, 68, 0.3)'
              }}
            >
              <Save size={15} />
              <span>তথ্য সংরক্ষণ করুন ✓</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
