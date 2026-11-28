import React, { useState } from 'react';
import { 
  Clock, 
  ShieldCheck, 
  MapPin, 
  DollarSign, 
  Calendar, 
  CheckCircle2, 
  User, 
  FileSignature, 
  Award, 
  Trash2,
  Camera,
  Upload,
  Building2,
  Phone,
  Mail,
  Stethoscope,
  Info,
  Check,
  AlertTriangle,
  Globe
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { uploadAvatar, uploadDocument } from '../../api/mongoClient';

export default function DoctorProfileAvailability() {
  const { doctor, setDoctor, currentUser, setCurrentUser, updateUserProfile } = useEcosystem();

  const [formData, setFormData] = useState({
    name: doctor?.name || '',
    bmdcReg: doctor?.bmdcReg || '',
    bmdcType: doctor?.bmdcType || 'Full (স্থায়ী)',
    specialty: doctor?.specialty || '',
    degree: doctor?.degree || '',
    experience: doctor?.experience || '',
    hospital: doctor?.hospital || '',
    fee: doctor?.fee || '',
    consultationHours: doctor?.consultationHours || 'প্রতিদিন বিকাল ৫:০০ - রাত ৯:০০',
    phone: doctor?.phone || '',
    email: doctor?.email || '',
    address: doctor?.address || '',
    division: doctor?.division || '',
    district: doctor?.district || '',
    upazila: doctor?.upazila || '',
    // About Me & Bio
    bio: doctor?.bio || 'আমি একজন পেশাদার নিবন্ধিত চিকিৎসক। রোগীকেন্দ্রিক আধুনিক স্বাস্থ্যসেবা, সঠিক ডায়াগনস্টিক মূল্যায়ন ও ডিজিটাল EMR ব্যবস্থাপনায় দায়বদ্ধ।',
    // Chamber 1 Details
    chamber1Name: doctor?.chamber1Name || doctor?.hospital || 'মেডিকেল ইকোসিস্টেম স্পেশালাইজড কেয়ার',
    chamber1Room: doctor?.chamber1Room || 'রুম #৪০২, ৪র্থ তলা',
    chamber1Days: doctor?.chamber1Days || ['শনিবার', 'রবিবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার'],
    chamber1Hours: doctor?.chamber1Hours || 'বিকাল ০৫:০০ - রাত ০৯:০০',
    // Chamber 2 Details
    hasChamber2: doctor?.hasChamber2 !== undefined ? doctor?.hasChamber2 : true,
    chamber2Name: doctor?.chamber2Name || 'ধানমন্ডি স্পেশালাইজড ক্লিনিক ও চেম্বার',
    chamber2Room: doctor?.chamber2Room || 'চেম্বার #১০৫, নিচতলা',
    chamber2Days: doctor?.chamber2Days || ['সোমবার', 'শুক্রবার'],
    chamber2Hours: doctor?.chamber2Hours || 'সন্ধ্যা ০৬:৩০ - রাত ০৯:৩০',
    // Emergency On-Call
    emergencyAvailable: doctor?.emergencyAvailable !== undefined ? doctor?.emergencyAvailable : true,
    emergencyPhone: doctor?.emergencyPhone || doctor?.phone || '০১৮১৯XXXXXX',
    emergencyNotes: doctor?.emergencyNotes || 'জরুরি প্রয়োজনে ২৪/৭ অন-কল পরামর্শ ও টেলিমেডিসিন সহায়তা'
  });

  const [avatarPreview, setAvatarPreview] = useState(doctor?.avatar || '');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const daysOfWeek = ['শনিবার', 'রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার'];

  const handleToggleDay = (day, chamberKey) => {
    setFormData(prev => {
      const currentDays = prev[chamberKey] || [];
      const updated = currentDays.includes(day)
        ? currentDays.filter(d => d !== day)
        : [...currentDays, day];
      return { ...prev, [chamberKey]: updated };
    });
  };

  const handleImageUpload = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setAvatarPreview(dataUrl);
      
      // 1. Instantly update Doctor Profile in UI
      if (updateUserProfile) {
        updateUserProfile('doctor', { avatar: dataUrl });
      }

      // 2. Background sync to Supabase Storage
      uploadAvatar(file, currentUser?.id || doctor?.id).then(res => {
        if (res?.url && !res.isBase64 && updateUserProfile) {
          updateUserProfile('doctor', { avatar: res.url });
        }
      }).catch(err => console.warn('[Doctor Avatar Supabase Error]:', err));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const updatedDoc = {
      ...doctor,
      ...formData,
      avatar: avatarPreview || doctor?.avatar
    };

    setDoctor(updatedDoc);
    try {
      localStorage.setItem('me_doctor', JSON.stringify(updatedDoc));
    } catch {}

    if (currentUser && currentUser.role === 'doctor') {
      setCurrentUser(prev => ({
        ...prev,
        ...formData,
        avatar: avatarPreview || prev?.avatar
      }));
      try {
        localStorage.setItem('me_auth_session', JSON.stringify({
          ...currentUser,
          ...formData,
          avatar: avatarPreview || currentUser?.avatar
        }));
      } catch {}
    }

    if (updateUserProfile) {
      updateUserProfile('doctor', updatedDoc);
    }

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3500);
  };

  const handleSignatureUpload = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      if (updateUserProfile) {
        updateUserProfile('doctor', { signatureImage: dataUrl });
      }

      uploadDocument(file, currentUser?.id || doctor?.id, 'doctor_signature').then(res => {
        if (res?.url && !res.isBase64 && updateUserProfile) {
          updateUserProfile('doctor', { signatureImage: res.url });
        }
      }).catch(err => console.warn('[Signature Supabase Upload Error]:', err));
    };
    reader.readAsDataURL(file);
  };

  const handleSealUpload = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      if (updateUserProfile) {
        updateUserProfile('doctor', { sealImage: dataUrl });
      }

      uploadDocument(file, currentUser?.id || doctor?.id, 'doctor_seal').then(res => {
        if (res?.url && !res.isBase64 && updateUserProfile) {
          updateUserProfile('doctor', { sealImage: res.url });
        }
      }).catch(err => console.warn('[Seal Supabase Upload Error]:', err));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div style={{ padding: '0.5rem 0' }}>
      
      {/* Title Header */}
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.3rem' }}>
            চিকিৎসক প্রোফাইল, পরিচিতি ও চেম্বার সময়সূচি (Doctor Profile & Schedule)
          </h2>
          <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
            আপনার ছবি, পেশাদারি তথ্য, বায়ো/পরিচিতি এবং চেম্বারে বসার স্থান ও সাপ্তাহিক দিনক্ষণ নির্ধারণ করুন।
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span style={{ fontSize: '0.78rem', background: (doctor?.verification_status === 'APPROVED' || doctor?.is_verified) ? '#ecfdf5' : '#fffbeb', color: (doctor?.verification_status === 'APPROVED' || doctor?.is_verified) ? '#065f46' : '#92400e', border: (doctor?.verification_status === 'APPROVED' || doctor?.is_verified) ? '1px solid #a7f3d0' : '1px solid #fde68a', padding: '0.35rem 0.85rem', borderRadius: '999px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <ShieldCheck size={16} />
            <span>{(doctor?.verification_status === 'APPROVED' || doctor?.is_verified) ? `BMDC VERIFIED (${doctor?.bmdcReg})` : 'BMDC ভেরিফিকেশন অপেক্ষমাণ'}</span>
          </span>
        </div>
      </div>

      {savedSuccess && (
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
            fontWeight: '800',
            boxShadow: '0 4px 15px rgba(16, 185, 129, 0.15)'
          }}
        >
          <CheckCircle2 size={22} color="#059669" />
          <span>প্রোফাইল ছবি, বায়ো ও চেম্বারের সময়সূচি সফলভাবে সংরক্ষিত হয়েছে! ✓</span>
        </div>
      )}

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
        
        {/* =========================================================================
            SECTION 1: PHOTO & BASIC PROFESSIONAL IDENTITY
            ========================================================================= */}
        <div 
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '2rem',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 20px rgba(0,0,0,0.02)'
          }}
        >
          {/* Avatar Upload Banner */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.75rem', marginBottom: '1.75rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '1.5rem', flexWrap: 'wrap' }}>
            
            <div style={{ position: 'relative' }}>
              <img 
                src={avatarPreview || doctor?.avatar || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=250'} 
                alt={doctor?.name || 'Doctor'} 
                style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', border: '4px solid #0284c7', boxShadow: '0 8px 20px rgba(2, 132, 199, 0.25)' }} 
              />
              <label 
                style={{
                  position: 'absolute',
                  bottom: '2px',
                  right: '2px',
                  background: '#0284c7',
                  color: '#ffffff',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  border: '2px solid #ffffff',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                }}
                title="নিজের ছবি পরিবর্তন করুন"
              >
                <Camera size={16} />
                <input 
                  type="file" 
                  accept="image/*" 
                  style={{ display: 'none' }}
                  onChange={(e) => handleImageUpload(e.target.files?.[0])}
                />
              </label>
            </div>

            <div style={{ flex: 1, minWidth: '260px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                <h3 style={{ fontSize: '1.45rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                  {formData.name?.startsWith('ডাঃ') ? formData.name : `ডাঃ ${formData.name || 'চিকিৎসক'}`}
                </h3>
                <span style={{ fontSize: '0.74rem', background: '#e0f2fe', color: '#0369a1', padding: '0.2rem 0.6rem', borderRadius: '6px', fontWeight: '800' }}>
                  {formData.degree || 'MBBS'}
                </span>
              </div>
              <div style={{ fontSize: '0.9rem', color: '#0284c7', fontWeight: '800', marginTop: '0.25rem' }}>
                BMDC Reg: {formData.bmdcReg} • {formData.specialty || 'জেনারেল ফিজিশিয়ান'}
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.6rem', flexWrap: 'wrap' }}>
                <label 
                  style={{
                    background: 'linear-gradient(135deg, #0284c7, #0369a1)',
                    color: '#ffffff',
                    padding: '0.45rem 1rem',
                    borderRadius: '10px',
                    fontSize: '0.8rem',
                    fontWeight: '800',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    boxShadow: '0 4px 12px rgba(2, 132, 199, 0.25)'
                  }}
                >
                  <Upload size={14} />
                  <span>📷 নতুন ছবি আপলোড করুন</span>
                  <input 
                    type="file" 
                    accept="image/*" 
                    style={{ display: 'none' }}
                    onChange={(e) => handleImageUpload(e.target.files?.[0])}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => {
                    const preset = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(formData.name || 'Doctor')}`;
                    setAvatarPreview(preset);
                  }}
                  style={{
                    background: '#f1f5f9',
                    border: '1px solid #cbd5e1',
                    color: '#475569',
                    padding: '0.45rem 0.85rem',
                    borderRadius: '10px',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  ডিফল্ট অ্যাভাটার
                </button>
              </div>
            </div>
          </div>

          {/* Form Fields Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                পূর্ণ নাম (Title সহ) *
              </label>
              <input 
                type="text" 
                value={formData.name} 
                onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                required
                style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }} 
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                BMDC Reg No. *
              </label>
              <input 
                type="text" 
                value={formData.bmdcReg} 
                onChange={(e) => setFormData({ ...formData, bmdcReg: e.target.value })} 
                required
                style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }} 
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                ডিগ্রি ও শিক্ষাগত যোগ্যতা *
              </label>
              <input 
                type="text" 
                value={formData.degree} 
                onChange={(e) => setFormData({ ...formData, degree: e.target.value })} 
                required
                style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }} 
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                বিশেষজ্ঞ বিভাগ (Specialty) *
              </label>
              <input 
                type="text" 
                value={formData.specialty} 
                onChange={(e) => setFormData({ ...formData, specialty: e.target.value })} 
                required
                style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }} 
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                অভিজ্ঞতা (Experience)
              </label>
              <input 
                type="text" 
                value={formData.experience} 
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })} 
                style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }} 
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                ভিজিট ফি (৳)
              </label>
              <input 
                type="text" 
                value={formData.fee} 
                onChange={(e) => setFormData({ ...formData, fee: e.target.value })} 
                style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }} 
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                মোবাইল নম্বর
              </label>
              <input 
                type="text" 
                value={formData.phone} 
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })} 
                style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }} 
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                ইমেইল ঠিকানা
              </label>
              <input 
                type="email" 
                value={formData.email} 
                onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
                style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }} 
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                জেলা / বিভাগ
              </label>
              <input 
                type="text" 
                value={formData.district || 'ঢাকা'} 
                onChange={(e) => setFormData({ ...formData, district: e.target.value })} 
                style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }} 
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                মূল হাসপাতাল / মেডিকেল কলেজ
              </label>
              <input 
                type="text" 
                value={formData.hospital} 
                onChange={(e) => setFormData({ ...formData, hospital: e.target.value })} 
                style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem' }} 
              />
            </div>
          </div>
        </div>

        {/* =========================================================================
            SECTION 2: ABOUT DOCTOR (পরিচিতি ও বায়ো)
            ========================================================================= */}
        <div 
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '2rem',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 20px rgba(0,0,0,0.02)'
          }}
        >
          <div style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#f3e8ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Info size={20} color="#7928ca" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
                আমার পরিচিতি (About Me / Professional Biography)
              </h3>
              <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0 }}>
                আপনার পেশাদারি অভিজ্ঞতা, বিশেষ দক্ষতা ও চিকিৎসার দর্শন লিখুন (যা রোগীরা প্রোফাইলে দেখতে পাবেন)
              </p>
            </div>
          </div>

          <div>
            <textarea
              rows={4}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              placeholder="আপনার অভিজ্ঞতা, ডিগ্রি ও চিকিৎসার ক্ষেত্র সম্পর্কে বিস্তারিত লিখুন..."
              style={{
                width: '100%',
                padding: '0.85rem 1rem',
                borderRadius: '14px',
                border: '1.5px solid #cbd5e1',
                fontSize: '0.92rem',
                lineHeight: 1.5,
                resize: 'vertical'
              }}
            />
          </div>
        </div>

        {/* =========================================================================
            SECTION 3: CRITICAL REQUIREMENT — WHERE, WHEN & WHAT DAYS (চেম্বার ও সময়সূচি)
            ========================================================================= */}
        <div 
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '2rem',
            border: '1.5px solid #bae6fd',
            boxShadow: '0 8px 25px -5px rgba(2, 132, 199, 0.08)'
          }}
        >
          <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'linear-gradient(135deg, #0284c7, #38bdf8)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Calendar size={22} color="#ffffff" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                চেম্বার সময়সূচি ও বসার স্থান (Visiting Schedule: Where, When & Which Days)
              </h3>
              <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0 }}>
                আপনি কোথায়, কোন কোন বারে এবং কোন সময়ে রোগী দেখেন তা নির্দিষ্ট করুন
              </p>
            </div>
          </div>

          {/* CHAMBER 1 (PRIMARY) */}
          <div style={{ background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: '18px', padding: '1.5rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#0284c7', fontWeight: '800', fontSize: '1rem' }}>
              <Building2 size={20} />
              <span>চেম্বার ১: প্রধান হাসপাতাল / চেম্বার (Primary Chamber)</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                  হাসপাতাল / সেন্টারের নাম:
                </label>
                <input 
                  type="text" 
                  value={formData.chamber1Name} 
                  onChange={(e) => setFormData({ ...formData, chamber1Name: e.target.value })} 
                  placeholder="যেমন: ঢাকা মেডিকেল কলেজ / স্কয়ার হাসপাতাল"
                  style={{ width: '100%', padding: '0.7rem 0.9rem', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.88rem' }} 
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                  রুম / ফ্লোর নম্বর:
                </label>
                <input 
                  type="text" 
                  value={formData.chamber1Room} 
                  onChange={(e) => setFormData({ ...formData, chamber1Room: e.target.value })} 
                  placeholder="যেমন: রুম #৪০২, ৪র্থ তলা"
                  style={{ width: '100%', padding: '0.7rem 0.9rem', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.88rem' }} 
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                  পরামর্শের সময় (Visiting Hours):
                </label>
                <input 
                  type="text" 
                  value={formData.chamber1Hours} 
                  onChange={(e) => setFormData({ ...formData, chamber1Hours: e.target.value })} 
                  placeholder="যেমন: বিকাল ০৫:০০ - রাত ০৯:০০"
                  style={{ width: '100%', padding: '0.7rem 0.9rem', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.88rem' }} 
                />
              </div>
            </div>

            {/* Chamber 1 Day Selector Chips */}
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '800', color: '#1e3a8a', marginBottom: '0.5rem' }}>
                বসার দিনসমূহ নির্বাচন করুন (Select Visiting Days):
              </label>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {daysOfWeek.map((day) => {
                  const isSelected = (formData.chamber1Days || []).includes(day);
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => handleToggleDay(day, 'chamber1Days')}
                      style={{
                        padding: '0.45rem 0.9rem',
                        borderRadius: '999px',
                        border: isSelected ? '1.5px solid #0284c7' : '1px solid #cbd5e1',
                        background: isSelected ? '#0284c7' : '#ffffff',
                        color: isSelected ? '#ffffff' : '#475569',
                        fontWeight: '800',
                        fontSize: '0.8rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        transition: 'all 0.15s'
                      }}
                    >
                      {isSelected && <Check size={14} />}
                      <span>{day}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* CHAMBER 2 (SECONDARY / EVENING CHAMBER) */}
          <div style={{ background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: '18px', padding: '1.5rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#7928ca', fontWeight: '800', fontSize: '1rem' }}>
                <Building2 size={20} />
                <span>চেম্বার ২: সান্ধ্যকালীন / বিকল্প চেম্বার (Secondary Chamber)</span>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: '700', color: '#475569', cursor: 'pointer' }}>
                <input 
                  type="checkbox" 
                  checked={formData.hasChamber2} 
                  onChange={(e) => setFormData({ ...formData, hasChamber2: e.target.checked })} 
                />
                <span>এই চেম্বারটি সক্রিয় রাখুন</span>
              </label>
            </div>

            {formData.hasChamber2 && (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                      ক্লিনিক / চেম্বারের নাম:
                    </label>
                    <input 
                      type="text" 
                      value={formData.chamber2Name} 
                      onChange={(e) => setFormData({ ...formData, chamber2Name: e.target.value })} 
                      placeholder="যেমন: ধানমন্ডি স্পেশালাইজড ক্লিনিক"
                      style={{ width: '100%', padding: '0.7rem 0.9rem', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.88rem' }} 
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                      রুম / ফ্লোর নম্বর:
                    </label>
                    <input 
                      type="text" 
                      value={formData.chamber2Room} 
                      onChange={(e) => setFormData({ ...formData, chamber2Room: e.target.value })} 
                      placeholder="যেমন: চেম্বার #১০৫, নিচতলা"
                      style={{ width: '100%', padding: '0.7rem 0.9rem', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.88rem' }} 
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.35rem' }}>
                      পরামর্শের সময় (Visiting Hours):
                    </label>
                    <input 
                      type="text" 
                      value={formData.chamber2Hours} 
                      onChange={(e) => setFormData({ ...formData, chamber2Hours: e.target.value })} 
                      placeholder="যেমন: সন্ধ্যা ০৬:৩০ - রাত ০৯:৩০"
                      style={{ width: '100%', padding: '0.7rem 0.9rem', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.88rem' }} 
                    />
                  </div>
                </div>

                {/* Chamber 2 Day Selector Chips */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '800', color: '#581c87', marginBottom: '0.5rem' }}>
                    বসার দিনসমূহ নির্বাচন করুন (Select Visiting Days):
                  </label>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {daysOfWeek.map((day) => {
                      const isSelected = (formData.chamber2Days || []).includes(day);
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => handleToggleDay(day, 'chamber2Days')}
                          style={{
                            padding: '0.45rem 0.9rem',
                            borderRadius: '999px',
                            border: isSelected ? '1.5px solid #7928ca' : '1px solid #cbd5e1',
                            background: isSelected ? '#7928ca' : '#ffffff',
                            color: isSelected ? '#ffffff' : '#475569',
                            fontWeight: '800',
                            fontSize: '0.8rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            transition: 'all 0.15s'
                          }}
                        >
                          {isSelected && <Check size={14} />}
                          <span>{day}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* EMERGENCY ON-CALL SCHEDULE */}
          <div style={{ background: '#fef2f2', border: '1.5px solid #fecaca', borderRadius: '18px', padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Phone size={22} color="#dc2626" />
              <div>
                <div style={{ fontWeight: '800', color: '#991b1b', fontSize: '0.95rem' }}>
                  জরুরি অন-কল সহায়তা ও টেলিমেডিসিন
                </div>
                <div style={{ fontSize: '0.82rem', color: '#b91c1c' }}>
                  জরুরি রোগীদের জন্য হটলাইন: <strong>{formData.emergencyPhone}</strong> ({formData.emergencyNotes})
                </div>
              </div>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: '800', color: '#991b1b', cursor: 'pointer' }}>
              <input 
                type="checkbox" 
                checked={formData.emergencyAvailable} 
                onChange={(e) => setFormData({ ...formData, emergencyAvailable: e.target.checked })} 
              />
              <span>জরুরি অন-কল সক্রিয়</span>
            </label>
          </div>

        </div>

        {/* =========================================================================
            SECTION 4: DIGITAL SIGNATURE & OFFICIAL SEAL
            ========================================================================= */}
        <div 
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '2rem',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 20px rgba(0,0,0,0.02)'
          }}
        >
          <div style={{ marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e1b4b', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileSignature size={22} color="#0284c7" />
              ডিজিটাল সিগনেচার ও অফিসিয়াল সিল (Digital Signature & Seal)
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
              ই-প্রেসক্রিপশনে স্বয়ংক্রিয়ভাবে আপনার অনুমোদিত ডিজিটাল স্বাক্ষর ও সিল সংযুক্ত হবে।
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            
            {/* Signature Upload Box */}
            <div style={{ border: '1.5px dashed #cbd5e1', borderRadius: '16px', padding: '1.25rem', textAlign: 'center', background: '#f8fafc' }}>
              <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#334155', marginBottom: '0.5rem' }}>
                ডিজিটাল স্বাক্ষর (Signature)
              </div>

              {doctor?.signatureImage ? (
                <div>
                  <img 
                    src={doctor.signatureImage} 
                    alt="Digital Signature" 
                    style={{ maxHeight: '80px', margin: '0 auto 0.75rem auto', display: 'block', background: '#ffffff', padding: '6px', borderRadius: '8px', border: '1px solid #e2e8f0' }} 
                  />
                  <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                    <label style={{ background: '#e0f2fe', color: '#0284c7', padding: '0.35rem 0.75rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700', cursor: 'pointer' }}>
                      পরিবর্তন
                      <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => handleSignatureUpload(e.target.files?.[0])} />
                    </label>
                    <button 
                      type="button" 
                      onClick={() => {
                        setDoctor(prev => {
                          const updated = { ...prev, signatureImage: null };
                          try { localStorage.setItem('me_doctor', JSON.stringify(updated)); } catch {}
                          return updated;
                        });
                        if (currentUser && currentUser.role === 'doctor') {
                          setCurrentUser(prev => {
                            const updated = { ...prev, signatureImage: null };
                            try { localStorage.setItem('me_auth_session', JSON.stringify(updated)); } catch {}
                            return updated;
                          });
                        }
                      }} 
                      style={{ background: '#fee2e2', color: '#dc2626', border: 'none', padding: '0.35rem 0.75rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700', cursor: 'pointer' }}
                    >
                      মুছুন
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.75rem' }}>
                    স্বাক্ষর আপলোড করা নেই। স্বচ্ছ ব্যাকগ্রাউন্ডযুক্ত পিএনজি বা জেপিজি দিন।
                  </div>
                  <label style={{ background: '#0284c7', color: '#ffffff', padding: '0.45rem 1rem', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '800', cursor: 'pointer', display: 'inline-block' }}>
                    + স্বাক্ষর আপলোড করুন
                    <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => handleSignatureUpload(e.target.files?.[0])} />
                  </label>
                </div>
              )}
            </div>

            {/* Official Seal Upload Box */}
            <div style={{ border: '1.5px dashed #cbd5e1', borderRadius: '16px', padding: '1.25rem', textAlign: 'center', background: '#f8fafc' }}>
              <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#334155', marginBottom: '0.5rem' }}>
                অফিসিয়াল সিল (Official Seal)
              </div>

              {doctor?.sealImage ? (
                <div>
                  <img 
                    src={doctor.sealImage} 
                    alt="Official Seal" 
                    style={{ maxHeight: '80px', margin: '0 auto 0.75rem auto', display: 'block', background: '#ffffff', padding: '6px', borderRadius: '8px', border: '1px solid #e2e8f0' }} 
                  />
                  <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                    <label style={{ background: '#e0f2fe', color: '#0284c7', padding: '0.35rem 0.75rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700', cursor: 'pointer' }}>
                      পরিবর্তন
                      <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => handleSealUpload(e.target.files?.[0])} />
                    </label>
                    <button 
                      type="button" 
                      onClick={() => {
                        setDoctor(prev => {
                          const updated = { ...prev, sealImage: null };
                          try { localStorage.setItem('me_doctor', JSON.stringify(updated)); } catch {}
                          return updated;
                        });
                        if (currentUser && currentUser.role === 'doctor') {
                          setCurrentUser(prev => {
                            const updated = { ...prev, sealImage: null };
                            try { localStorage.setItem('me_auth_session', JSON.stringify(updated)); } catch {}
                            return updated;
                          });
                        }
                      }} 
                      style={{ background: '#fee2e2', color: '#dc2626', border: 'none', padding: '0.35rem 0.75rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700', cursor: 'pointer' }}
                    >
                      মুছুন
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.75rem' }}>
                    অফিসিয়াল সিল আপলোড করা নেই।
                  </div>
                  <label style={{ background: '#0284c7', color: '#ffffff', padding: '0.45rem 1rem', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '800', cursor: 'pointer', display: 'inline-block' }}>
                    + অফিসিয়াল সিল আপলোড
                    <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => handleSealUpload(e.target.files?.[0])} />
                  </label>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Submit Button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
          <button
            type="submit"
            style={{
              padding: '0.85rem 2.5rem',
              background: 'linear-gradient(135deg, #0284c7, #0369a1)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '14px',
              fontWeight: '800',
              fontSize: '1rem',
              cursor: 'pointer',
              boxShadow: '0 6px 20px rgba(2, 132, 199, 0.3)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.2s'
            }}
          >
            <Check size={18} />
            <span>প্রোফাইল ও চেম্বার সময়সূচি সংরক্ষণ করুন</span>
          </button>
        </div>
      </form>
    </div>
  );
}
