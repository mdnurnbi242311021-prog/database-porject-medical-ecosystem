import React, { useState } from 'react';
import { 
  Droplet, 
  Heart, 
  Search, 
  ShieldCheck, 
  Sparkles, 
  Flame, 
  Users, 
  Activity, 
  ArrowRight, 
  User, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  Bot, 
  Camera, 
  Edit3 
} from 'lucide-react';

export default function BloodHero({
  onRequestBlood,
  onBecomeDonor,
  onFindDonor,
  onOpenAI,
  onSelectTab,
  onOpenProfileModal,
  donorProfile,
  setDonorProfile,
  donorsCount = 8,
  activeRequestsCount = 3
}) {
  const [isAvailable, setIsAvailable] = useState(donorProfile?.availability !== 'UNAVAILABLE');

  // Default active logged-in donor profile
  const profile = donorProfile || {
    name: 'তানভীর আহমেদ',
    nameEn: 'Tanvir Ahmed',
    bloodGroup: 'O+',
    phone: '01712-987654',
    location: 'ধানমন্ডি, ঢাকা',
    badge: 'Silver Hero 🥈',
    totalDonations: 4,
    lastDonationDate: '2026-05-19',
    lastDonationDateBn: '১৯ মে, ২০২৬',
    nextDonationDateBn: '১৭ আগস্ট, ২০২৬',
    healthCardId: 'ME-BD-89021443',
    photoUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'
  };

  const photo = profile.photoUrl || profile.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80';

  // Photo upload handler
  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const updated = { ...profile, photoUrl: reader.result, avatar: reader.result };
        if (setDonorProfile) setDonorProfile(updated);
        try {
          localStorage.setItem('me_donor_profile', JSON.stringify(updated));
        } catch {}
      };
      reader.readAsDataURL(file);
    }
  };

  // Safe donation date calculate
  const calculateNextEligible = (lastDateStr) => {
    try {
      const last = new Date(lastDateStr || '2026-05-19');
      if (isNaN(last.getTime())) return { text: '১৭ আগস্ট, ২০২৬', ready: true };
      const next = new Date(last);
      next.setDate(next.getDate() + 90);
      const now = new Date();
      const ready = next.getTime() <= now.getTime();
      return {
        text: next.toLocaleDateString('bn-BD', { year: 'numeric', month: 'short', day: 'numeric' }),
        ready
      };
    } catch {
      return { text: '১৭ আগস্ট, ২০২৬', ready: true };
    }
  };

  const nextEligible = calculateNextEligible(profile.lastDonationDate);

  return (
    <>
      {/* ========================================================
          DESKTOP VIEW (> 768px): 2-COLUMN FULL HERO & PROFILE
          ======================================================== */}
      <div
        className="desktop-blood-hero"
        style={{
          background: 'linear-gradient(135deg, #ffffff 0%, #fff1f2 50%, #faf5ff 100%)',
          borderRadius: '18px',
          padding: '1.25rem 1.5rem',
          border: '1.5px solid #fed7aa',
          boxShadow: '0 6px 22px rgba(239, 68, 68, 0.06)',
          display: 'grid',
          gridTemplateColumns: '1.05fr 1.15fr',
          gap: '1.25rem',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Background Subtle Accent */}
        <div 
          style={{
            position: 'absolute',
            top: '-50px',
            right: '-50px',
            width: '180px',
            height: '180px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(239, 68, 68, 0.1) 0%, transparent 70%)',
            pointerEvents: 'none'
          }}
        />

        {/* LEFT COLUMN: Logged-in Donor Profile Card with Photo */}
        <div 
          style={{
            background: '#ffffff',
            borderRadius: '16px',
            padding: '1rem 1.15rem',
            border: '1.5px solid #fecaca',
            boxShadow: '0 4px 16px rgba(239, 68, 68, 0.08)',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.65rem',
            zIndex: 2
          }}
        >
          {/* Top Profile Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div style={{ position: 'relative', flexShrink: 0 }}>
              <img 
                src={photo} 
                alt={profile.name}
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2.5px solid #ef4444',
                  boxShadow: '0 3px 10px rgba(239, 68, 68, 0.25)'
                }}
              />

              <span 
                style={{
                  position: 'absolute',
                  bottom: '1px',
                  right: '1px',
                  width: '13px',
                  height: '13px',
                  borderRadius: '50%',
                  background: isAvailable ? '#22c55e' : '#94a3b8',
                  border: '2px solid #ffffff',
                  boxShadow: isAvailable ? '0 0 6px #22c55e' : 'none'
                }} 
              />

              <label 
                style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  background: '#dc2626',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                }}
                title="ছবি আপলোড করুন"
              >
                <Camera size={11} />
                <input 
                  type="file" 
                  accept="image/*" 
                  style={{ display: 'none' }}
                  onChange={handlePhotoUpload}
                />
              </label>
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.3rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ fontSize: '1.02rem', fontWeight: '900', color: '#1e1b4b' }}>
                    {profile.name}
                  </span>
                  <span style={{ background: '#fee2e2', color: '#dc2626', fontWeight: '900', fontSize: '0.74rem', padding: '0.1rem 0.45rem', borderRadius: '5px', border: '1px solid #fca5a5' }}>
                    🩸 {profile.bloodGroup}
                  </span>
                </div>

                {(onOpenProfileModal || onSelectTab) && (
                  <button
                    onClick={() => {
                      if (onOpenProfileModal) onOpenProfileModal();
                      else if (onSelectTab) onSelectTab('profile');
                    }}
                    style={{
                      background: 'linear-gradient(135deg, #f3e8ff 0%, #fee2e2 100%)',
                      border: '1.2px solid #d8b4fe',
                      color: '#7928ca',
                      fontSize: '0.72rem',
                      fontWeight: '900',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                      padding: '0.2rem 0.55rem',
                      borderRadius: '7px',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                    }}
                    title="ডোনার প্রোফাইল ও রক্তদান তথ্য আপডেট করুন"
                  >
                    <Edit3 size={12} />
                    <span>তথ্য এডিট</span>
                  </button>
                )}
              </div>

              <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '0.15rem', display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
                <span style={{ color: '#7928ca', fontWeight: '800' }}>{profile.badge || 'Silver Hero 🥈'}</span>
                <span>•</span>
                <span>মোট রক্তদান: <strong style={{ color: '#059669' }}>{profile.totalDonations || 4} বার</strong></span>
                <span>•</span>
                <span>ID: <strong style={{ color: '#0284c7' }}>{profile.healthCardId || 'ME-BD-89021443'}</strong></span>
              </div>
            </div>
          </div>

          {/* Clinical Donation Cycle Line */}
          <div style={{ background: '#f8fafc', padding: '0.45rem 0.75rem', borderRadius: '10px', border: '1px solid #f1f5f9', display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: '0.5rem', fontSize: '0.72rem' }}>
            <div>
              <span style={{ color: '#64748b' }}>📅 গত রক্তদান: </span>
              <strong style={{ color: '#1e1b4b' }}>
                {profile.lastDonationDateBn || new Date(profile.lastDonationDate || '2026-05-19').toLocaleDateString('bn-BD', { month: 'short', day: 'numeric', year: 'numeric' })}
              </strong>
            </div>
            <div>
              <span style={{ color: '#64748b' }}>🎯 পরবর্তী দিতে পারবে: </span>
              <strong style={{ color: nextEligible.ready ? '#059669' : '#d97706' }}>
                {nextEligible.text} {nextEligible.ready ? '(প্রস্তুত ✓)' : ''}
              </strong>
            </div>
          </div>

          {/* Live Availability Toggle Button & Location */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '0.45rem' }}>
            <div style={{ fontSize: '0.7rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <ShieldCheck size={14} color="#059669" />
              <span>ভেরিফায়েড রক্তদাতা • 📍 {profile.location}</span>
            </div>

            <button
              onClick={() => setIsAvailable(!isAvailable)}
              style={{
                background: isAvailable ? '#ecfdf5' : '#f1f5f9',
                color: isAvailable ? '#059669' : '#64748b',
                border: `1.2px solid ${isAvailable ? '#a7f3d0' : '#cbd5e1'}`,
                borderRadius: '999px',
                padding: '0.18rem 0.6rem',
                fontSize: '0.7rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem'
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: isAvailable ? '#059669' : '#94a3b8' }} />
              <span>{isAvailable ? '✓ রক্তদানে প্রস্তুত' : 'অনুপলব্ধ'}</span>
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Hero Title, Subtitle & Action Buttons */}
        <div style={{ zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.35rem', flexWrap: 'wrap' }}>
            <span 
              style={{ 
                background: '#fee2e2', 
                color: '#dc2626', 
                border: '1px solid #fecaca',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem',
                fontSize: '0.7rem',
                padding: '0.15rem 0.55rem',
                borderRadius: '999px',
                fontWeight: '800'
              }}
            >
              <Droplet size={12} />
              <span>ডিজিটাল ব্লাড ব্যাংক ও ডোনার নেটওয়ার্ক</span>
            </span>
            <span style={{ fontSize: '0.72rem', color: '#059669', fontWeight: '800' }}>
              ● {donorsCount} জন ভেরিফায়েড ডোনার সক্রিয়
            </span>
          </div>

          <h1 
            style={{ 
              fontSize: '1.35rem', 
              fontWeight: '900', 
              color: '#1e1b4b', 
              lineHeight: 1.25, 
              margin: '0 0 0.35rem 0',
              letterSpacing: '-0.01em'
            }}
          >
            রক্তের প্রয়োজনে এক ক্লিকেই সঠিক ডোনারের সাথে সংযোগ
          </h1>

          <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '0 0 0.85rem 0', lineHeight: 1.45 }}>
            রোগী, হাসপাতাল ও রক্তদাতাদের দ্রুত ও নিরাপদ সংযোগ নেটওয়ার্ক। প্রতি সেকেন্ডেই জীবন বাঁচানো সম্ভব।
          </p>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
            <button
              onClick={onRequestBlood}
              style={{
                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '10px',
                padding: '0.5rem 1rem',
                fontSize: '0.8rem',
                fontWeight: '900',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                boxShadow: '0 3px 12px rgba(239, 68, 68, 0.3)'
              }}
            >
              <Droplet size={14} />
              <span>রক্তের অনুরোধ (Request)</span>
            </button>

            <button
              onClick={onFindDonor}
              style={{
                background: '#ffffff',
                color: '#1e1b4b',
                border: '1.5px solid #cbd5e1',
                borderRadius: '10px',
                padding: '0.5rem 0.95rem',
                fontSize: '0.8rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                boxShadow: '0 1px 4px rgba(0, 0, 0, 0.04)'
              }}
            >
              <Search size={14} color="#0284c7" />
              <span>ডোনার খুঁজুন</span>
            </button>

            <button
              onClick={onOpenAI}
              style={{
                background: 'linear-gradient(135deg, #f3e8ff 0%, #e0e7ff 100%)',
                color: '#7928ca',
                border: '1.2px solid #d8b4fe',
                borderRadius: '10px',
                padding: '0.5rem 0.95rem',
                fontSize: '0.8rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <Bot size={14} />
              <span>AI রক্ত সহকারী</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================
          MOBILE VIEW (< 768px): PHONE-FITTED COMPACT CARD
          ======================================================== */}
      <div 
        className="mobile-blood-hero"
        style={{
          display: 'none',
          flexDirection: 'column',
          gap: '0.65rem',
          background: 'linear-gradient(135deg, #ffffff 0%, #fff1f2 60%, #faf5ff 100%)',
          borderRadius: '16px',
          padding: '0.75rem 0.85rem',
          border: '1.5px solid #fecaca',
          boxShadow: '0 4px 15px rgba(239, 68, 68, 0.08)'
        }}
      >
        {/* Top Side-by-Side: Avatar + Donor Details + Blood Group Capsule */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.65rem' }}>
          
          {/* Left: Avatar with Camera */}
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <img 
              src={photo} 
              alt={profile.name}
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '2px solid #ef4444',
                boxShadow: '0 3px 8px rgba(239, 68, 68, 0.2)'
              }}
            />
            <span 
              style={{
                position: 'absolute',
                bottom: '0px',
                right: '0px',
                width: '11px',
                height: '11px',
                borderRadius: '50%',
                background: isAvailable ? '#22c55e' : '#94a3b8',
                border: '1.5px solid #ffffff'
              }} 
            />
          </div>

          {/* Center: Donor Name & ID */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <span style={{ fontSize: '0.94rem', fontWeight: '900', color: '#1e1b4b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {profile.name}
              </span>
            </div>
            <div style={{ fontSize: '0.68rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.1rem', flexWrap: 'nowrap' }}>
              <span style={{ color: '#7928ca', fontWeight: '800' }}>{profile.badge?.split(' ')[0] || 'Silver'}</span>
              <span>•</span>
              <span style={{ color: '#059669', fontWeight: '800' }}>{profile.totalDonations || 4} বার দান</span>
              <span>•</span>
              <span>📍 {profile.location?.split(',')[0]}</span>
            </div>
          </div>

          {/* Right: Blood Group Chip & Availability Toggle */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem', flexShrink: 0 }}>
            <span style={{ background: '#fee2e2', color: '#dc2626', fontWeight: '900', fontSize: '0.82rem', padding: '0.15rem 0.5rem', borderRadius: '6px', border: '1.2px solid #fca5a5' }}>
              🩸 {profile.bloodGroup}
            </span>
            <button
              onClick={() => setIsAvailable(!isAvailable)}
              style={{
                background: isAvailable ? '#ecfdf5' : '#f1f5f9',
                color: isAvailable ? '#059669' : '#64748b',
                border: `1px solid ${isAvailable ? '#a7f3d0' : '#cbd5e1'}`,
                borderRadius: '999px',
                padding: '0.1rem 0.45rem',
                fontSize: '0.62rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '2px'
              }}
            >
              <span>{isAvailable ? '✓ প্রস্তুত' : 'অনুপলব্ধ'}</span>
            </button>
          </div>
        </div>

        {/* Middle: Donation Timeline Strip */}
        <div 
          style={{
            background: '#ffffff',
            padding: '0.35rem 0.55rem',
            borderRadius: '8px',
            border: '1px solid #fecaca',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.68rem'
          }}
        >
          <div>
            <span style={{ color: '#64748b' }}>📅 গত: </span>
            <strong style={{ color: '#1e1b4b' }}>{profile.lastDonationDateBn || '১৯ মে'}</strong>
          </div>
          <div>
            <span style={{ color: '#64748b' }}>🎯 পরবর্তী: </span>
            <strong style={{ color: nextEligible.ready ? '#059669' : '#d97706' }}>
              {nextEligible.text} {nextEligible.ready ? '(প্রস্তুত ✓)' : ''}
            </strong>
          </div>
        </div>

        {/* Bottom: Compact Quick Action Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: '0.35rem' }}>
          <button
            onClick={onRequestBlood}
            style={{
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              padding: '0.4rem 0.45rem',
              fontSize: '0.72rem',
              fontWeight: '900',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.2rem',
              boxShadow: '0 2px 8px rgba(239, 68, 68, 0.25)',
              whiteSpace: 'nowrap'
            }}
          >
            <Droplet size={12} />
            <span>রক্তের অনুরোধ</span>
          </button>

          <button
            onClick={onFindDonor}
            style={{
              background: '#ffffff',
              color: '#1e1b4b',
              border: '1.2px solid #cbd5e1',
              borderRadius: '8px',
              padding: '0.4rem 0.45rem',
              fontSize: '0.72rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.2rem',
              whiteSpace: 'nowrap'
            }}
          >
            <Search size={12} color="#0284c7" />
            <span>ডোনার খুঁজুন</span>
          </button>

          <button
            onClick={onOpenAI}
            style={{
              background: 'linear-gradient(135deg, #f3e8ff 0%, #e0e7ff 100%)',
              color: '#7928ca',
              border: '1.2px solid #d8b4fe',
              borderRadius: '8px',
              padding: '0.4rem 0.45rem',
              fontSize: '0.72rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.2rem',
              whiteSpace: 'nowrap'
            }}
          >
            <Bot size={12} />
            <span>AI সহকারী</span>
          </button>
        </div>

      </div>
    </>
  );
}
