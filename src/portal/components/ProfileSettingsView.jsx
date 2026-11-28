import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2, 
  Lock, 
  KeyRound, 
  Camera, 
  Laptop, 
  Smartphone, 
  LogOut, 
  AlertCircle, 
  Save, 
  Trash2,
  Calendar,
  Heart,
  Scale,
  Upload,
  Edit2,
  Check
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { 
  getDivisionList,
  getDistrictsByDivisionCanonical,
  getUpazilasByDistrictCanonical,
  resolveDivisionCanonical
} from '../../data/bangladeshLocations';
import ProfilePhotoUploadModal from './modals/ProfilePhotoUploadModal';

const normalizeGender = (g) => {
  if (!g) return 'পুরুষ (Male)';
  const s = String(g).trim().toLowerCase();
  if (s.includes('female') || s.includes('মহিলা') || s.includes('নারী') || s === 'f') {
    return 'মহিলা (Female)';
  }
  if (s.includes('male') || s.includes('পুরুষ') || s === 'm') {
    return 'পুরুষ (Male)';
  }
  if (s.includes('other') || s.includes('অন্যান্য')) {
    return 'অন্যান্য (Other)';
  }
  return g;
};

export default function ProfileSettingsView() {
  const { patient, currentUser, updateUserProfile, addTimelineEvent } = useEcosystem();

  const activePatient = useMemo(() => {
    return currentUser?.role === 'patient' ? { ...patient, ...currentUser } : (patient || currentUser);
  }, [
    patient?.id,
    patient?.healthcareId,
    patient?.name,
    patient?.gender,
    patient?.phone,
    patient?.email,
    patient?.division,
    patient?.district,
    patient?.upazila,
    patient?.address,
    patient?.signature,
    currentUser?.id,
    currentUser?.role
  ]);

  // Profile Form States
  const [name, setName] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('পুরুষ (Male)');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [division, setDivision] = useState('dhaka');
  const [district, setDistrict] = useState('');
  const [upazila, setUpazila] = useState('');
  const [address, setAddress] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyRelation, setEmergencyRelation] = useState('পিতা (Father)');
  const [signature, setSignature] = useState('');

  // Signature drawing & upload states
  const [sigMode, setSigMode] = useState('upload'); // 'upload' | 'draw'
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const sigFileInputRef = useRef(null);
  const sigCanvasRef = useRef(null);

  // Security Form States
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passError, setPassError] = useState('');
  const [passSuccess, setPassSuccess] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [activeSessions, setActiveSessions] = useState([
    { id: 'sess-1', device: 'Windows PC • Chrome 124', location: 'Dhaka, Bangladesh', ip: '103.145.74.12', current: true, time: 'সক্রিয় (Active Now)' },
    { id: 'sess-2', device: 'Android 14 • Chrome Mobile', location: 'Dhaka, Bangladesh', ip: '103.145.74.88', current: false, time: '২ ঘণ্টা আগে' }
  ]);
  const [sessionSuccess, setSessionSuccess] = useState('');

  useEffect(() => {
    if (activePatient) {
      setName(activePatient.name || '');
      setNameEn(activePatient.nameEn || '');
      setDob(activePatient.dob || '1998-05-15');
      setGender(normalizeGender(activePatient.gender));
      setPhone(activePatient.phone || '');
      setEmail(activePatient.email || '');
      const divVal = activePatient.division || 'dhaka';
      setDivision(divVal);
      setDistrict(activePatient.district || 'ঢাকা (Dhaka)');
      setUpazila(activePatient.upazila || 'ধানমন্ডি (Dhanmondi)');
      setAddress(activePatient.address || '');
      setEmergencyPhone(activePatient.emergencyContact?.phone || activePatient.emergencyPhone || '');
      setEmergencyName(activePatient.emergencyContact?.name || activePatient.emergencyName || '');
      setEmergencyRelation(activePatient.emergencyContact?.relation || activePatient.emergencyRelation || 'পিতা (Father)');
      setSignature(activePatient.signature || '');
    }
  }, [activePatient?.id, activePatient?.healthcareId]);

  const divisions = useMemo(() => getDivisionList(), []);

  const availableDistricts = useMemo(() => {
    return getDistrictsByDivisionCanonical(division);
  }, [division]);

  const availableUpazilas = useMemo(() => {
    return getUpazilasByDistrictCanonical(division, district);
  }, [division, district]);

  const handleDivisionChange = (e) => {
    const newDiv = e.target.value;
    const nextDistList = getDistrictsByDivisionCanonical(newDiv);
    const firstDistrict = nextDistList[0] || '';
    const nextUpazilaList = getUpazilasByDistrictCanonical(newDiv, firstDistrict);
    const firstUpazila = nextUpazilaList[0] || '';

    setDivision(newDiv);
    setDistrict(firstDistrict);
    setUpazila(firstUpazila);
  };

  const handleDistrictChange = (e) => {
    const newDist = e.target.value;
    const nextUpazilaList = getUpazilasByDistrictCanonical(division, newDist);
    const firstUpazila = nextUpazilaList[0] || '';

    setDistrict(newDist);
    setUpazila(firstUpazila);
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();

    const updates = {
      name: name.trim(),
      nameEn: nameEn.trim(),
      dob,
      gender: normalizeGender(gender),
      phone: phone.trim(),
      email: email.trim(),
      division,
      district,
      upazila,
      address: address.trim() || `${upazila}, ${district}`,
      signature: signature || '',
      emergencyContact: {
        name: emergencyName.trim(),
        relation: emergencyRelation,
        phone: emergencyPhone.trim()
      },
      emergencyName: emergencyName.trim(),
      emergencyRelation,
      emergencyPhone: emergencyPhone.trim()
    };

    updateUserProfile('patient', updates);
    setSaveSuccess(true);
    addTimelineEvent('প্রোফাইল সেটিংস আপডেট', 'Patient Update', 'ব্যক্তিগত তথ্য ও ডিজিটাল স্বাক্ষর হালনাগাদ করা হয়েছে।');
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleSignatureUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (uploadEvt) => {
      const dataUrl = uploadEvt.target?.result;
      if (!dataUrl) return;

      // 1. Instantly set signature state for live preview
      setSignature(dataUrl);

      // 2. Instantly sync to global state and Health Card
      try {
        updateUserProfile('patient', { signature: dataUrl });
      } catch (err) {
        console.error('Failed to sync signature to card:', err);
      }

      // 3. Background crisp compression
      try {
        const img = new Image();
        img.onload = () => {
          const maxWidth = 450;
          const maxHeight = 160;
          let width = img.width;
          let height = img.height;

          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const compressedDataUrl = canvas.toDataURL('image/png', 0.92);
          setSignature(compressedDataUrl);
          updateUserProfile('patient', { signature: compressedDataUrl });
        };
        img.src = dataUrl;
      } catch {}
    };
    reader.readAsDataURL(file);

    // Reset input so re-selecting same file works
    if (e.target) {
      e.target.value = '';
    }
  };

  // Canvas Drawing Handlers
  const startSigDrawing = (e) => {
    const canvas = sigCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = '#1e1b4b';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
    setHasDrawn(true);
  };

  const drawSig = (e) => {
    if (!isDrawing) return;
    const canvas = sigCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const ctx = canvas.getContext('2d');
    ctx.lineTo(x, y);
    ctx.stroke();
    e.preventDefault();
  };

  const stopSigDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const canvas = sigCanvasRef.current;
    if (canvas) {
      const dataUrl = canvas.toDataURL('image/png');
      setSignature(dataUrl);
      try {
        updateUserProfile('patient', { signature: dataUrl });
      } catch {}
    }
  };

  const clearSigCanvas = () => {
    const canvas = sigCanvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      setHasDrawn(false);
      setSignature('');
      try {
        updateUserProfile('patient', { signature: '' });
      } catch {}
    }
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    setPassError('');
    setPassSuccess('');

    if (!currentPassword) {
      setPassError('বর্তমান পাসওয়ার্ড প্রদান করুন।');
      return;
    }
    if (newPassword.length < 6) {
      setPassError('নতুন পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPassError('নতুন পাসওয়ার্ড ও কনফার্ম পাসওয়ার্ড মিলছে না।');
      return;
    }

    updateUserProfile('patient', { password: newPassword });
    setPassSuccess('পাসওয়ার্ড সফলভাবে পরিবর্তন করা হয়েছে! Password updated successfully.');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setPassSuccess(''), 3500);
  };

  const handleLogoutOtherSessions = () => {
    setActiveSessions(prev => prev.filter(s => s.current));
    setSessionSuccess('অন্যান্য সকল সেশন থেকে সফলভাবে লগআউট করা হয়েছে।');
    setTimeout(() => setSessionSuccess(''), 3000);
  };

  const avatarUrl = activePatient?.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(activePatient?.name || 'Patient')}`;

  return (
    <div style={{ padding: '0.5rem 0' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: '900', color: '#1e1b4b', marginBottom: '0.3rem' }}>
          প্রোফাইল ও অ্যাকাউন্ট নিরাপত্তা সেটিংস (Profile & Security)
        </h2>
        <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
          আপনার ব্যক্তিগত প্রোফাইল, অবস্থান এবং অ্যাকাউন্ট নিরাপত্তা সেটিংস পরিচালনা করুন।
        </p>
      </div>

      {saveSuccess && (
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
            fontWeight: '800'
          }}
        >
          <CheckCircle2 size={22} color="#059669" />
          <span>প্রোফাইল তথ্য সফলভাবে সংরক্ষিত ও ডাটাবেজে সিঙ্ক হয়েছে! ✓</span>
        </div>
      )}

      {/* 1. Main Profile Information Card */}
      <form onSubmit={handleProfileSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', marginBottom: '2rem' }}>
        <div 
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '2rem',
            border: '1.5px solid #e2e8f0',
            boxShadow: '0 4px 15px rgba(0,0,0,0.03)'
          }}
        >
          {/* Avatar & Basic Identity */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.75rem', paddingBottom: '1.25rem', borderBottom: '1px solid #f1f5f9', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative' }}>
              <img 
                src={avatarUrl} 
                alt={activePatient?.name} 
                style={{ width: '88px', height: '88px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #7928ca', boxShadow: '0 6px 16px rgba(121, 40, 202, 0.25)' }} 
              />
              <button
                type="button"
                onClick={() => setIsPhotoModalOpen(true)}
                title="ছবি পরিবর্তন করুন"
                style={{
                  position: 'absolute',
                  bottom: '0px',
                  right: '0px',
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  background: '#7928ca',
                  color: '#ffffff',
                  border: '2px solid #ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <Camera size={14} />
              </button>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b' }}>{activePatient?.name}</span>
                <span style={{ background: '#dcfce7', color: '#15803d', padding: '0.15rem 0.5rem', borderRadius: '999px', fontSize: '0.7rem', fontWeight: '800' }}>✓ Verified</span>
              </div>
              <div style={{ fontSize: '0.85rem', color: '#7928ca', fontWeight: '800', fontFamily: 'monospace', marginTop: '0.15rem' }}>
                {activePatient?.healthcareId}
              </div>
              <button
                type="button"
                onClick={() => setIsPhotoModalOpen(true)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#7928ca',
                  fontSize: '0.78rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  padding: 0,
                  marginTop: '0.35rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '3px'
                }}
              >
                <span>📷 ছবি পরিবর্তন করুন (Change Photo)</span>
              </button>
            </div>
          </div>

          {/* Form Fields Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                বাংলায় পূর্ণ নাম: *
              </label>
              <input 
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '600' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                Full Name (in English):
              </label>
              <input 
                type="text"
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '600' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                জন্ম তারিখ (Date of Birth):
              </label>
              <input 
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '600' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                লিঙ্গ (Gender):
              </label>
              <select
                value={normalizeGender(gender)}
                onChange={(e) => setGender(e.target.value)}
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '700', background: '#ffffff', cursor: 'pointer' }}
              >
                <option value="পুরুষ (Male)">পুরুষ (Male)</option>
                <option value="মহিলা (Female)">মহিলা (Female)</option>
                <option value="অন্যান্য (Other)">অন্যান্য (Other)</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                মোবাইল নম্বর (Phone):
              </label>
              <input 
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '600' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                ইমেইল (Email):
              </label>
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '600' }}
              />
            </div>

            {/* Dependent Bangladesh Locations */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                বিভাগ (Division):
              </label>
              <select
                value={division}
                onChange={handleDivisionChange}
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '700', background: '#ffffff' }}
              >
                {divisions.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                জেলা (District):
              </label>
              <select
                value={district}
                onChange={handleDistrictChange}
                style={{ 
                  width: '100%', 
                  padding: '0.65rem 0.85rem', 
                  borderRadius: '12px', 
                  border: '1.5px solid #cbd5e1', 
                  fontSize: '0.88rem', 
                  fontWeight: '700', 
                  background: '#ffffff',
                  color: '#1e1b4b'
                }}
              >
                {availableDistricts.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                থানা / উপজেলা (Upazila):
              </label>
              <select
                value={upazila}
                onChange={(e) => setUpazila(e.target.value)}
                style={{ 
                  width: '100%', 
                  padding: '0.65rem 0.85rem', 
                  borderRadius: '12px', 
                  border: '1.5px solid #cbd5e1', 
                  fontSize: '0.88rem', 
                  fontWeight: '700', 
                  background: '#ffffff',
                  color: '#1e1b4b'
                }}
              >
                {availableUpazilas.map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                বিস্তারিত ঠিকানা:
              </label>
              <textarea 
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="রোড, বাড়ি বা ফ্ল্যাট..."
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '600' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                জরুরি যোগাযোগের নাম:
              </label>
              <input 
                type="text"
                value={emergencyName}
                onChange={(e) => setEmergencyName(e.target.value)}
                placeholder="যেমন: মোঃ কামরুল ইসলাম"
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '600' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                সম্পর্ক:
              </label>
              <select
                value={emergencyRelation}
                onChange={(e) => setEmergencyRelation(e.target.value)}
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '700', background: '#ffffff' }}
              >
                <option value="পিতা (Father)">পিতা (Father)</option>
                <option value="মাতা (Mother)">মাতা (Mother)</option>
                <option value="স্বামী (Husband)">স্বামী (Husband)</option>
                <option value="স্ত্রী (Wife)">স্ত্রী (Wife)</option>
                <option value="সন্তান (Child)">সন্তান (Child)</option>
                <option value="ভাই (Brother)">ভাই (Brother)</option>
                <option value="বোন (Sister)">বোন (Sister)</option>
                <option value="অভিভাবক (Guardian)">অভিভাবক (Guardian)</option>
                <option value="অন্যান্য (Other)">অন্যান্য (Other)</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                জরুরি মোবাইল নম্বর:
              </label>
              <input 
                type="tel"
                value={emergencyPhone}
                onChange={(e) => setEmergencyPhone(e.target.value)}
                placeholder="018XXXXXXXX"
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '600' }}
              />
            </div>

          </div>

          {/* Digital Signature Upload Section */}
          <div style={{ background: '#f5f3ff', border: '1.5px dashed #c4b5fd', borderRadius: '16px', padding: '1.25rem', marginTop: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.55rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.86rem', fontWeight: '900', color: '#5b21b6', margin: 0 }}>
                ✍️ ডিজিটাল স্মার্ট কার্ড স্বাক্ষর (Smart Health ID Card Signature)
              </label>

              {/* Mode Selector */}
              <div style={{ display: 'flex', background: '#ede9fe', padding: '2px', borderRadius: '8px', gap: '2px' }}>
                <button
                  type="button"
                  onClick={() => setSigMode('upload')}
                  style={{
                    background: sigMode === 'upload' ? '#ffffff' : 'transparent',
                    color: sigMode === 'upload' ? '#7928ca' : '#6b21a8',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '0.25rem 0.65rem',
                    fontSize: '0.74rem',
                    fontWeight: '800',
                    cursor: 'pointer'
                  }}
                >
                  <Upload size={12} style={{ display: 'inline', marginRight: '3px' }} /> ফাইল আপলোড
                </button>
                <button
                  type="button"
                  onClick={() => setSigMode('draw')}
                  style={{
                    background: sigMode === 'draw' ? '#ffffff' : 'transparent',
                    color: sigMode === 'draw' ? '#7928ca' : '#6b21a8',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '0.25rem 0.65rem',
                    fontSize: '0.74rem',
                    fontWeight: '800',
                    cursor: 'pointer'
                  }}
                >
                  <Edit2 size={12} style={{ display: 'inline', marginRight: '3px' }} /> স্ক্রিনে আঁকুন
                </button>
              </div>

              {signature && (
                <button
                  type="button"
                  onClick={() => {
                    setSignature('');
                    clearSigCanvas();
                  }}
                  style={{ fontSize: '0.72rem', color: '#ef4444', background: '#fee2e2', border: '1px solid #fecaca', padding: '0.2rem 0.6rem', borderRadius: '6px', cursor: 'pointer', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '3px' }}
                >
                  <Trash2 size={11} />
                  <span>স্বাক্ষর মুছুন</span>
                </button>
              )}
            </div>

            <p style={{ fontSize: '0.76rem', color: '#6b21a8', margin: '0 0 0.85rem 0', lineHeight: 1.35 }}>
              এখানে আপনার নিজস্ব স্বাক্ষর (PNG/JPG ছবি) আপলোড করুন অথবা স্ক্রিনে ড্র করুন। এটি স্বয়ংক্রিয়ভাবে ডানপাশের প্রিভিউ ও জাতীয় স্মার্ট হেলথ কার্ডের স্বাক্ষর হিসেবে লাইভ আপডেট হবে।
            </p>

            {/* Side-by-Side Control and Live Card Preview */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', alignItems: 'start' }}>
              
              {/* Left Column: Input Controller */}
              <div>
                {sigMode === 'upload' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    <input 
                      type="file" 
                      ref={sigFileInputRef}
                      accept="image/*" 
                      onChange={handleSignatureUpload}
                      style={{ display: 'none' }}
                    />

                    <button 
                      type="button"
                      onClick={() => sigFileInputRef.current?.click()}
                      style={{
                        background: 'linear-gradient(135deg, #7928ca, #9333ea)',
                        color: '#ffffff',
                        padding: '0.65rem 1.1rem',
                        borderRadius: '12px',
                        fontSize: '0.84rem',
                        fontWeight: '800',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.45rem',
                        boxShadow: '0 4px 12px rgba(121, 40, 202, 0.25)',
                        width: '100%'
                      }}
                    >
                      <Upload size={15} />
                      <span>{signature ? 'স্বাক্ষর পরিবর্তন করুন' : '📷 স্বাক্ষর ছবি নির্বাচন (PNG/JPG)'}</span>
                    </button>
                    <div style={{ fontSize: '0.72rem', color: '#64748b', textAlign: 'center' }}>
                      সাদা কাগজে করা স্বাক্ষরের ছবি বা স্ক্যান কপি
                    </div>
                  </div>
                )}

                {sigMode === 'draw' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ position: 'relative', width: '100%', height: '110px', background: '#ffffff', border: '1.5px dashed #7928ca', borderRadius: '12px', overflow: 'hidden', touchAction: 'none' }}>
                      <canvas
                        ref={sigCanvasRef}
                        width={340}
                        height={110}
                        onMouseDown={startSigDrawing}
                        onMouseMove={drawSig}
                        onMouseUp={stopSigDrawing}
                        onMouseLeave={stopSigDrawing}
                        onTouchStart={startSigDrawing}
                        onTouchMove={drawSig}
                        onTouchEnd={stopSigDrawing}
                        style={{ width: '100%', height: '100%', cursor: 'crosshair', display: 'block' }}
                      />
                      {!hasDrawn && !signature && (
                        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', color: '#a855f7', fontSize: '0.78rem', fontWeight: '700', opacity: 0.6 }}>
                          ✍️ মাউস বা আঙুল দিয়ে এখানে স্বাক্ষর আঁকুন
                        </div>
                      )}
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <button
                        type="button"
                        onClick={clearSigCanvas}
                        style={{
                          fontSize: '0.74rem',
                          color: '#64748b',
                          background: '#ffffff',
                          border: '1px solid #cbd5e1',
                          padding: '0.3rem 0.75rem',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: '700'
                        }}
                      >
                        মুছে নতুন করে আঁকুন
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Live Smart Card Preview Stamp */}
              <div 
                style={{
                  background: 'linear-gradient(135deg, #064e3b 0%, #047857 100%)',
                  border: '1.5px solid #fef08a',
                  borderRadius: '14px',
                  padding: '0.85rem 1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  boxShadow: '0 4px 15px rgba(4, 78, 57, 0.25)',
                  position: 'relative'
                }}
              >
                <div style={{ fontSize: '0.66rem', color: '#fef08a', fontWeight: '800', letterSpacing: '0.05em', marginBottom: '0.4rem', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <CheckCircle2 size={12} color="#a7f3d0" />
                  <span>লাইভ কার্ড স্বাক্ষর প্রিভিউ</span>
                </div>

                <div 
                  style={{
                    background: 'rgba(255, 255, 255, 0.98)',
                    borderRadius: '8px',
                    padding: '0.35rem 0.75rem',
                    minHeight: '44px',
                    minWidth: '130px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                    border: '1px solid #e2e8f0',
                    margin: '0.2rem 0'
                  }}
                >
                  {signature ? (
                    <img 
                      src={signature} 
                      alt="Live Signature" 
                      style={{ maxHeight: '36px', maxWidth: '125px', objectFit: 'contain', display: 'block' }} 
                    />
                  ) : (
                    <div style={{ fontFamily: "'Brush Script MT', 'Dancing Script', 'Segoe Script', cursive", fontSize: '1.15rem', color: '#064e3b', fontWeight: 'bold' }}>
                      {nameEn || name || 'Digital Signature'}
                    </div>
                  )}
                </div>

                <div style={{ width: '80px', height: '1px', background: '#fef08a', margin: '4px auto 2px' }} />
                <div style={{ fontSize: '0.58rem', color: '#a7f3d0', fontWeight: '700' }}>
                  স্বাক্ষর / Digital Signature
                </div>
              </div>

            </div>
          </div>

          <div style={{ marginTop: '1.5rem', borderTop: '1px solid #f1f5f9', paddingTop: '1rem' }}>
            <button
              type="submit"
              className="btn-primary-gradient"
              style={{ padding: '0.7rem 1.85rem', borderRadius: '12px', fontSize: '0.88rem', fontWeight: '800', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <Save size={16} />
              <span>প্রোফাইল পরিবর্তন সংরক্ষণ করুন</span>
            </button>
          </div>
        </div>
      </form>

      {/* 2. Account Security & Change Password Card */}
      <div 
        className="glass-card"
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          padding: '2rem',
          border: '1.5px solid #e2e8f0',
          boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
          marginBottom: '2rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.75rem' }}>
          <Lock size={20} color="#7928ca" />
          <h3 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
            পাসওয়ার্ড পরিবর্তন ও অ্যাকাউন্ট নিরাপত্তা (Change Password)
          </h3>
        </div>

        {passError && (
          <div style={{ background: '#fee2e2', border: '1px solid #fecaca', color: '#b91c1c', padding: '0.65rem 1rem', borderRadius: '12px', marginBottom: '1rem', fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={16} />
            <span>{passError}</span>
          </div>
        )}

        {passSuccess && (
          <div style={{ background: '#dcfce7', border: '1px solid #bbf7d0', color: '#15803d', padding: '0.65rem 1rem', borderRadius: '12px', marginBottom: '1rem', fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircle2 size={16} />
            <span>{passSuccess}</span>
          </div>
        )}

        <form onSubmit={handlePasswordChange} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', alignItems: 'flex-end' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>
              বর্তমান পাসওয়ার্ড:
            </label>
            <input 
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="••••••••"
              style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>
              নতুন পাসওয়ার্ড:
            </label>
            <input 
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="ন্যূনতম ৬ অক্ষর"
              style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>
              নতুন পাসওয়ার্ড নিশ্চিত করুন:
            </label>
            <input 
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem' }}
            />
          </div>

          <div>
            <button
              type="submit"
              style={{
                width: '100%',
                background: '#1e1b4b',
                color: '#ffffff',
                border: 'none',
                padding: '0.7rem 1.25rem',
                borderRadius: '12px',
                fontSize: '0.85rem',
                fontWeight: '800',
                cursor: 'pointer'
              }}
            >
              পাসওয়ার্ড আপডেট করুন
            </button>
          </div>
        </form>
      </div>

      {/* 3. Active Sessions & Security Audit Card */}
      <div 
        className="glass-card"
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          padding: '2rem',
          border: '1.5px solid #e2e8f0',
          boxShadow: '0 4px 15px rgba(0,0,0,0.03)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              সক্রিয় লগইন সেশন (Active Sessions)
            </h3>
            <p style={{ fontSize: '0.78rem', color: '#64748b', margin: '0.2rem 0 0 0' }}>
              কোন কোন ডিভাইসে বর্তমানে আপনার অ্যাকাউন্ট লগইন করা আছে তা দেখুন।
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogoutOtherSessions}
            style={{
              padding: '0.45rem 0.95rem',
              borderRadius: '10px',
              border: '1px solid #fecaca',
              background: '#fef2f2',
              color: '#dc2626',
              fontSize: '0.78rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            <LogOut size={13} />
            <span>অন্যান্য সেশন থেকে লগআউট</span>
          </button>
        </div>

        {sessionSuccess && (
          <div style={{ background: '#dcfce7', border: '1px solid #bbf7d0', color: '#15803d', padding: '0.65rem 1rem', borderRadius: '12px', marginBottom: '1rem', fontSize: '0.84rem' }}>
            {sessionSuccess}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {activeSessions.map((s) => (
            <div 
              key={s.id}
              style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '14px',
                padding: '0.85rem 1.15rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#ffffff', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {s.device.includes('Android') ? <Smartphone size={18} color="#7928ca" /> : <Laptop size={18} color="#7928ca" />}
                </div>
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#1e1b4b', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span>{s.device}</span>
                    {s.current && <span style={{ background: '#dcfce7', color: '#15803d', fontSize: '0.65rem', padding: '0.1rem 0.4rem', borderRadius: '999px', fontWeight: '800' }}>বর্তমান সেশন</span>}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#64748b' }}>
                    {s.location} • IP: {s.ip}
                  </div>
                </div>
              </div>

              <div style={{ fontSize: '0.78rem', color: s.current ? '#059669' : '#64748b', fontWeight: '700' }}>
                {s.time}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProfilePhotoUploadModal 
        isOpen={isPhotoModalOpen} 
        onClose={() => setIsPhotoModalOpen(false)} 
      />
    </div>
  );
}
