import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  X, 
  User, 
  MapPin, 
  Phone, 
  Heart, 
  CheckCircle2, 
  AlertCircle, 
  Plus, 
  Trash2, 
  Save,
  Scale,
  Camera,
  Droplet,
  Sparkles,
  ClipboardList,
  Upload,
  Edit2,
  Check
} from 'lucide-react';
import { useEcosystem } from '../../../context/EcosystemContext';
import { 
  getDivisionList,
  getDistrictsByDivisionCanonical,
  getUpazilasByDistrictCanonical,
  resolveDivisionCanonical
} from '../../../data/bangladeshLocations';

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

export default function EditPatientProfileModal({ isOpen, onClose }) {
  const { patient, currentUser, updateUserProfile } = useEcosystem();

  const activePatient = useMemo(() => {
    return currentUser?.role === 'patient' ? { ...patient, ...currentUser } : (patient || currentUser);
  }, [patient?.id, patient?.healthcareId, patient?.name, patient?.division, patient?.district, patient?.upazila, currentUser?.id, currentUser?.name]);

  // Active Tab: 'personal' (📋 ব্যক্তিগত তথ্য), 'address' (📍 ঠিকানা ও লোকেশন), 'emergency' (📞 জরুরি যোগাযোগ), 'health' (❤️ স্বাস্থ্য তথ্য ও BMI)
  const [activeTab, setActiveTab] = useState('personal');

  // Consolidated Form State
  const [formData, setFormData] = useState({
    name: '',
    nameEn: '',
    avatar: '',
    dob: '',
    gender: 'পুরুষ (Male)',
    phone: '',
    email: '',
    division: 'ঢাকা',
    district: 'ঢাকা',
    upazila: 'ধানমন্ডি',
    address: '',
    emergencyName: '',
    emergencyRelation: 'পিতা (Father)',
    emergencyPhone: '',
    bloodGroup: 'O+',
    isDonor: false,
    heightCm: '165',
    weightKg: '62',
    signature: '',
    allergies: [],
    chronicConditions: [],
    medications: '',
    pastSurgeries: '',
    medicalNotes: ''
  });

  // Tag inputs
  const [newAllergy, setNewAllergy] = useState('');
  const [newChronic, setNewChronic] = useState('');

  // Signature States & Refs
  const [sigMode, setSigMode] = useState('upload'); // 'upload' | 'draw'
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const sigFileInputRef = useRef(null);
  const sigCanvasRef = useRef(null);

  // Status feedback
  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Populate form state ONLY when modal is opened
  useEffect(() => {
    if (isOpen) {
      const p = activePatient || {};
      const rawDiv = p.division || 'ঢাকা';
      const resolvedDiv = resolveDivisionCanonical(rawDiv);
      
      const defaultDistList = getDistrictsByDivisionCanonical(resolvedDiv);
      let rawDist = typeof p.district === 'object' ? (p.district?.nameBn || p.district?.nameEn || '') : (p.district || '');
      // If rawDist is in format "ঢাকা (Dhaka)", extract base name
      if (rawDist.includes('(')) rawDist = rawDist.split('(')[0].trim();
      const matchedDist = defaultDistList.find(d => d === rawDist || rawDist.includes(d) || d.includes(rawDist)) || defaultDistList[0] || 'ঢাকা';

      const defaultUpazilaList = getUpazilasByDistrictCanonical(resolvedDiv, matchedDist);
      let rawUpz = typeof p.upazila === 'object' ? (p.upazila?.name || '') : (p.upazila || '');
      if (rawUpz.includes('(')) rawUpz = rawUpz.split('(')[0].trim();
      const matchedUpz = defaultUpazilaList.find(u => u === rawUpz || rawUpz.includes(u) || u.includes(rawUpz)) || defaultUpazilaList[0] || 'ধানমন্ডি';

      setFormData({
        name: p.name || '',
        nameEn: p.nameEn || '',
        avatar: p.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(p.name || 'P')}`,
        dob: p.dob || '1998-05-15',
        gender: normalizeGender(p.gender),
        phone: p.phone || '',
        email: p.email || '',
        division: resolvedDiv,
        district: matchedDist,
        upazila: matchedUpz,
        address: typeof p.address === 'object' ? '' : (p.address || ''),
        emergencyName: p.emergencyContact?.name || p.emergencyName || '',
        emergencyRelation: p.emergencyContact?.relation || p.emergencyRelation || 'পিতা (Father)',
        emergencyPhone: p.emergencyContact?.phone || p.emergencyPhone || '',
        bloodGroup: p.bloodGroup || 'O+',
        isDonor: !!(p.isDonor || p.bloodDonationOptIn),
        heightCm: p.heightCm || p.height || '165',
        weightKg: p.weightKg || p.weight || '62',
        signature: p.signature || '',
        allergies: Array.isArray(p.allergies) ? p.allergies : [],
        chronicConditions: Array.isArray(p.chronicConditions) ? p.chronicConditions : [],
        medications: p.medications || p.currentMedications || '',
        pastSurgeries: Array.isArray(p.surgeries) ? p.surgeries.join(', ') : (p.pastSurgeries || ''),
        medicalNotes: p.medicalNotes || p.notes || ''
      });

      setErrorMsg('');
      setSuccessMsg('');
    }
  }, [isOpen]);

  // Reactive Divisions List
  const divisions = useMemo(() => getDivisionList(), []);

  // Reactive Districts for currently selected Division
  const availableDistricts = useMemo(() => {
    return getDistrictsByDivisionCanonical(formData.division);
  }, [formData.division]);

  // Reactive Upazilas for currently selected District
  const availableUpazilas = useMemo(() => {
    return getUpazilasByDistrictCanonical(formData.division, formData.district);
  }, [formData.division, formData.district]);

  // Division Change Handler: Auto-cascades District and Upazila
  const handleDivisionChange = (e) => {
    const newDiv = e.target.value;
    const nextDistList = getDistrictsByDivisionCanonical(newDiv);
    const firstDistrict = nextDistList[0] || '';
    const nextUpazilaList = getUpazilasByDistrictCanonical(newDiv, firstDistrict);
    const firstUpazila = nextUpazilaList[0] || '';

    setFormData(prev => ({
      ...prev,
      division: newDiv,
      district: firstDistrict,
      upazila: firstUpazila
    }));
  };

  // District Change Handler: Auto-cascades Upazila
  const handleDistrictChange = (e) => {
    const newDist = e.target.value;
    const nextUpazilaList = getUpazilasByDistrictCanonical(formData.division, newDist);
    const firstUpazila = nextUpazilaList[0] || '';

    setFormData(prev => ({
      ...prev,
      district: newDist,
      upazila: firstUpazila
    }));
  };

  // Upazila Change Handler
  const handleUpazilaChange = (e) => {
    const newUpz = e.target.value;
    setFormData(prev => ({
      ...prev,
      upazila: newUpz
    }));
  };

  // Auto-Calculate BMI
  const calculatedBMI = useMemo(() => {
    const h = parseFloat(formData.heightCm);
    const w = parseFloat(formData.weightKg);
    if (!h || !w || h <= 0 || w <= 0) return null;
    const heightInMeters = h / 100;
    const bmiVal = (w / (heightInMeters * heightInMeters)).toFixed(1);
    let category = 'স্বাভাবিক ওজন (Normal)';
    let color = '#059669';
    let bg = '#dcfce7';

    if (bmiVal < 18.5) {
      category = 'কম ওজন (Underweight)';
      color = '#d97706';
      bg = '#fef3c7';
    } else if (bmiVal >= 18.5 && bmiVal <= 24.9) {
      category = 'স্বাভাবিক ওজন (Normal)';
      color = '#059669';
      bg = '#dcfce7';
    } else if (bmiVal >= 25 && bmiVal <= 29.9) {
      category = 'অতিরিক্ত ওজন (Overweight)';
      color = '#ea580c';
      bg = '#ffedd5';
    } else {
      category = 'স্থূলতা (Obese)';
      color = '#dc2626';
      bg = '#fee2e2';
    }

    return { value: bmiVal, category, color, bg };
  }, [formData.heightCm, formData.weightKg]);

  // Tag Handlers
  const handleAddAllergy = (e) => {
    e.preventDefault();
    if (newAllergy.trim() && !formData.allergies.includes(newAllergy.trim())) {
      setFormData(prev => ({ ...prev, allergies: [...prev.allergies, newAllergy.trim()] }));
      setNewAllergy('');
    }
  };

  const handleRemoveAllergy = (index) => {
    setFormData(prev => ({ ...prev, allergies: prev.allergies.filter((_, i) => i !== index) }));
  };

  const handleAddChronic = (e) => {
    e.preventDefault();
    if (newChronic.trim() && !formData.chronicConditions.includes(newChronic.trim())) {
      setFormData(prev => ({ ...prev, chronicConditions: [...prev.chronicConditions, newChronic.trim()] }));
      setNewChronic('');
    }
  };

  const handleRemoveChronic = (index) => {
    setFormData(prev => ({ ...prev, chronicConditions: prev.chronicConditions.filter((_, i) => i !== index) }));
  };

  // Signature File Upload Handler with Instant Sync & Auto-Scale Compression
  const handleSignatureUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg('');

    const reader = new FileReader();
    reader.onload = (uploadEvt) => {
      const dataUrl = uploadEvt.target?.result;
      if (!dataUrl) return;

      // 1. Instantly update form data for immediate preview
      setFormData(prev => ({ ...prev, signature: dataUrl }));

      // 2. Instantly sync to global state and Health Card
      try {
        updateUserProfile('patient', { signature: dataUrl });
      } catch (err) {
        console.error('Failed to sync signature:', err);
      }

      // 3. Background compression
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
          setFormData(prev => ({ ...prev, signature: compressedDataUrl }));
          updateUserProfile('patient', { signature: compressedDataUrl });
        };
        img.src = dataUrl;
      } catch {}
    };
    reader.onerror = () => {
      setErrorMsg('স্বাক্ষর ফাইল পড়তে ব্যর্থ হয়েছে।');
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
      setFormData(prev => ({ ...prev, signature: dataUrl }));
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
      setFormData(prev => ({ ...prev, signature: '' }));
      try {
        updateUserProfile('patient', { signature: '' });
      } catch {}
    }
  };

  // Submit Handler: Saves directly to LocalStorage and Parent State
  const handleSaveAll = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setErrorMsg('দয়া করে রোগীর পূর্ণ নাম প্রদান করুন।');
      setActiveTab('personal');
      return;
    }

    setIsSaving(true);
    setErrorMsg('');

    try {
      const fullAddress = formData.address.trim() || `${formData.upazila ? formData.upazila + ', ' : ''}${formData.district}`;

      const payload = {
        name: formData.name.trim(),
        nameEn: formData.nameEn.trim(),
        avatar: formData.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(formData.name.trim())}`,
        dob: formData.dob,
        gender: normalizeGender(formData.gender),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        division: formData.division,
        district: formData.district,
        upazila: formData.upazila,
        address: fullAddress,
        location: formData.district,
        emergencyContact: {
          name: formData.emergencyName.trim(),
          relation: formData.emergencyRelation,
          phone: formData.emergencyPhone.trim()
        },
        emergencyName: formData.emergencyName.trim(),
        emergencyRelation: formData.emergencyRelation,
        emergencyPhone: formData.emergencyPhone.trim(),
        bloodGroup: formData.bloodGroup,
        isDonor: formData.isDonor,
        bloodDonationOptIn: formData.isDonor,
        heightCm: formData.heightCm,
        weightKg: formData.weightKg,
        signature: formData.signature || '',
        bmi: calculatedBMI?.value || '22.8',
        bmiCategory: calculatedBMI?.category || 'Normal',
        allergies: formData.allergies,
        chronicConditions: formData.chronicConditions,
        currentMedications: formData.medications.trim(),
        pastSurgeries: formData.pastSurgeries.trim(),
        medicalNotes: formData.medicalNotes.trim()
      };

      updateUserProfile('patient', payload);

      setIsSaving(false);
      setSuccessMsg('প্রোফাইল তথ্য সফলভাবে সংরক্ষিত হয়েছে!');
      setTimeout(() => {
        setSuccessMsg('');
        onClose();
      }, 700);
    } catch (err) {
      setIsSaving(false);
      setErrorMsg('প্রোফাইল আপডেট করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 1300 }}>
      <div 
        className="modal-content glass-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '780px',
          width: '95%',
          maxHeight: '90vh',
          padding: '2rem',
          borderRadius: '24px',
          background: '#ffffff',
          boxShadow: '0 25px 60px -15px rgba(0,0,0,0.25)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ background: 'rgba(121, 40, 202, 0.1)', color: '#7928ca', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800' }}>
                জাতীয় ডিজিটাল স্বাস্থ্য প্রোফাইল
              </span>
              <span style={{ fontSize: '0.78rem', color: '#059669', fontWeight: '800' }}>
                ID: {activePatient?.healthcareId || 'ME-BD-XXXXXXXX'}
              </span>
            </div>
            <h3 style={{ fontSize: '1.45rem', fontWeight: '900', color: '#1e1b4b', margin: '0.25rem 0 0 0' }}>
              প্রোফাইল সম্পাদনা (Edit Patient Profile)
            </h3>
          </div>

          <button 
            type="button"
            onClick={onClose}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: '#f1f5f9',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#64748b'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Feedback Alerts */}
        {errorMsg && (
          <div style={{ background: '#fee2e2', border: '1px solid #fecaca', color: '#b91c1c', padding: '0.65rem 1rem', borderRadius: '12px', marginBottom: '0.85rem', fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={16} />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div style={{ background: '#dcfce7', border: '1px solid #bbf7d0', color: '#15803d', padding: '0.65rem 1rem', borderRadius: '12px', marginBottom: '0.85rem', fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircle2 size={16} />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Clean Pill Tab Navigation */}
        <div className="scrollable-tabs-container" style={{ display: 'flex', gap: '0.4rem', borderBottom: '1.5px solid #e2e8f0', paddingBottom: '0.6rem', marginBottom: '1.25rem' }}>
          {[
            { id: 'personal', label: '📋 ব্যক্তিগত তথ্য' },
            { id: 'address', label: '📍 ঠিকানা ও লোকেশন' },
            { id: 'emergency', label: '📞 জরুরি যোগাযোগ' },
            { id: 'health', label: '❤️ স্বাস্থ্য তথ্য ও BMI' }
          ].map(tab => {
            const isSel = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '999px',
                  border: isSel ? 'none' : '1px solid #e2e8f0',
                  background: isSel ? 'linear-gradient(135deg, #7928ca, #9333ea)' : '#f8fafc',
                  color: isSel ? '#ffffff' : '#475569',
                  fontSize: '0.84rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.15s',
                  boxShadow: isSel ? '0 4px 12px rgba(121, 40, 202, 0.25)' : 'none'
                }}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Form Body */}
        <form onSubmit={handleSaveAll} style={{ overflowY: 'auto', flex: 1, paddingRight: '0.35rem', display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          
          {/* ========================================================
              TAB 1: 📋 ব্যক্তিগত তথ্য (PERSONAL INFORMATION)
              ======================================================== */}
          {activeTab === 'personal' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              
              {/* Photo & Avatar Controls */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: '#f8fafc', padding: '1rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                <img 
                  src={formData.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(formData.name || 'P')}`} 
                  alt="Profile"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(formData.name || 'P')}`;
                  }}
                  style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #7928ca' }}
                />
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>
                    📸 প্রোফাইল ছবির লিংক (Photo / Avatar URL):
                  </label>
                  <input 
                    type="url"
                    value={formData.avatar}
                    onChange={(e) => setFormData(prev => ({ ...prev, avatar: e.target.value }))}
                    placeholder="https://example.com/photo.jpg"
                    style={{ width: '100%', padding: '0.55rem 0.8rem', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.84rem' }}
                  />
                  <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.4rem' }}>
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(formData.name || 'AI')}` }))}
                      style={{ fontSize: '0.72rem', background: '#ffffff', border: '1px solid #cbd5e1', padding: '0.2rem 0.5rem', borderRadius: '6px', cursor: 'pointer' }}
                    >
                      🤖 AI Robot
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(formData.name || 'User')}` }))}
                      style={{ fontSize: '0.72rem', background: '#ffffff', border: '1px solid #cbd5e1', padding: '0.2rem 0.5rem', borderRadius: '6px', cursor: 'pointer' }}
                    >
                      👤 Avatar
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(formData.name || 'P')}` }))}
                      style={{ fontSize: '0.72rem', background: '#ffffff', border: '1px solid #cbd5e1', padding: '0.2rem 0.5rem', borderRadius: '6px', cursor: 'pointer' }}
                    >
                      🔤 Initials
                    </button>
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                    পূর্ণ নাম (বাংলায়): *
                  </label>
                  <input 
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="আপনার পূর্ণ নাম লিখুন"
                    required
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '600' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                    Full Name (in English):
                  </label>
                  <input 
                    type="text"
                    value={formData.nameEn}
                    onChange={(e) => setFormData(prev => ({ ...prev, nameEn: e.target.value }))}
                    placeholder="Enter your full name"
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '600' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                    জন্ম তারিখ (Date of Birth):
                  </label>
                  <input 
                    type="date"
                    value={formData.dob}
                    onChange={(e) => setFormData(prev => ({ ...prev, dob: e.target.value }))}
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '600' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                    লিঙ্গ (Gender):
                  </label>
                  <select
                    value={normalizeGender(formData.gender)}
                    onChange={(e) => setFormData(prev => ({ ...prev, gender: e.target.value }))}
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '700', background: '#ffffff', cursor: 'pointer' }}
                  >
                    <option value="পুরুষ (Male)">পুরুষ (Male)</option>
                    <option value="মহিলা (Female)">মহিলা (Female)</option>
                    <option value="অন্যান্য (Other)">অন্যান্য (Other)</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                    মোবাইল নম্বর (Phone Number):
                  </label>
                  <input 
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="017XXXXXXXX"
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '600' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                    ইমেইল ঠিকানা (Email Address):
                  </label>
                  <input 
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="example@mail.com"
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '600' }}
                  />
                </div>
              </div>

              {/* Digital Signature Upload & Live Card Sync Section */}
              <div style={{ background: '#f5f3ff', border: '1.5px dashed #c4b5fd', borderRadius: '16px', padding: '1.1rem', marginTop: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.55rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.84rem', fontWeight: '900', color: '#5b21b6', margin: 0 }}>
                    ✍️ ডিজিটাল স্বাক্ষর (Smart Health ID Card Signature)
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

                  {formData.signature && (
                    <button
                      type="button"
                      onClick={() => {
                        setFormData(prev => ({ ...prev, signature: '' }));
                        clearSigCanvas();
                      }}
                      style={{ fontSize: '0.72rem', color: '#ef4444', background: '#fee2e2', border: '1px solid #fecaca', padding: '0.2rem 0.6rem', borderRadius: '6px', cursor: 'pointer', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '3px' }}
                    >
                      <Trash2 size={11} />
                      <span>স্বাক্ষর মুছুন</span>
                    </button>
                  )}
                </div>

                <p style={{ fontSize: '0.74rem', color: '#6b21a8', margin: '0 0 0.75rem 0', lineHeight: 1.35 }}>
                  স্বাক্ষর ছবি আপলোড করুন অথবা সরাসরি স্ক্রিনে ড্র করুন। এটি স্বয়ংক্রিয়ভাবে ডানপাশের প্রিভিউ ও আপনার জাতীয় হেলথ কার্ডে সাথে সাথে আপডেট হবে।
                </p>

                {/* Side-by-Side Live Card Preview and Upload/Draw Control */}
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
                          <span>{formData.signature ? 'স্বাক্ষর পরিবর্তন করুন' : '📷 স্বাক্ষর ছবি নির্বাচন (PNG/JPG)'}</span>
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
                          {!hasDrawn && !formData.signature && (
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
                      {formData.signature ? (
                        <img 
                          src={formData.signature} 
                          alt="Live Signature" 
                          style={{ maxHeight: '36px', maxWidth: '125px', objectFit: 'contain', display: 'block' }} 
                        />
                      ) : (
                        <div style={{ fontFamily: "'Brush Script MT', 'Dancing Script', 'Segoe Script', cursive", fontSize: '1.15rem', color: '#064e3b', fontWeight: 'bold' }}>
                          {formData.nameEn || formData.name || 'Digital Signature'}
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
            </div>
          )}

          {/* ========================================================
              TAB 2: 📍 ঠিকানা ও লোকেশন (REACTIVE CASCADING GEO-SYSTEM)
              ======================================================== */}
          {activeTab === 'address' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                
                {/* 1. Division Dropdown */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                    বিভাগ (Division): *
                  </label>
                  <select
                    value={formData.division}
                    onChange={handleDivisionChange}
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #7928ca', fontSize: '0.88rem', fontWeight: '800', background: '#ffffff', color: '#1e1b4b' }}
                  >
                    {divisions.map(divName => (
                      <option key={divName} value={divName}>{divName}</option>
                    ))}
                  </select>
                </div>

                {/* 2. District Dropdown (Cascaded to Division) */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                    জেলা (District): *
                  </label>
                  <select
                    value={formData.district}
                    onChange={handleDistrictChange}
                    style={{ 
                      width: '100%', 
                      padding: '0.65rem 0.85rem', 
                      borderRadius: '12px', 
                      border: '1.5px solid #cbd5e1', 
                      fontSize: '0.88rem', 
                      fontWeight: '800', 
                      background: '#ffffff',
                      color: '#1e1b4b'
                    }}
                  >
                    {availableDistricts.map((distName) => (
                      <option key={distName} value={distName}>{distName}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 3. Upazila Dropdown (Cascaded to District) */}
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                  উপজেলা / থানা (Upazila / Thana): *
                </label>
                <select
                  value={formData.upazila}
                  onChange={handleUpazilaChange}
                  style={{ 
                    width: '100%', 
                    padding: '0.65rem 0.85rem', 
                    borderRadius: '12px', 
                    border: '1.5px solid #cbd5e1', 
                    fontSize: '0.88rem', 
                    fontWeight: '800', 
                    background: '#ffffff',
                    color: '#1e1b4b'
                  }}
                >
                  {availableUpazilas.map((upaName) => (
                    <option key={upaName} value={upaName}>{upaName}</option>
                  ))}
                </select>
              </div>

              {/* 4. Detailed Address Textarea (Controlled) */}
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                  বিস্তারিত ঠিকানা / সড়ক / বাড়ি নম্বর (Detailed Address):
                </label>
                <textarea 
                  rows={3}
                  value={formData.address || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                  placeholder="বাড়ি নং, রোড নং, এলাকা/গ্রাম..."
                  style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '600' }}
                />
              </div>
            </div>
          )}

          {/* ========================================================
              TAB 3: 📞 জরুরি যোগাযোগ (EMERGENCY CONTACT)
              ======================================================== */}
          {activeTab === 'emergency' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', padding: '0.75rem 1rem', borderRadius: '12px', fontSize: '0.8rem', color: '#991b1b' }}>
                জরুরি প্রয়োজনে অথবা হাসপাতালে দ্রুত যোগাযোগের জন্য নিকটাত্মীয়ের তথ্য যুক্ত রাখুন।
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                  জরুরি ব্যক্তির নাম (Contact Name):
                </label>
                <input 
                  type="text"
                  value={formData.emergencyName}
                  onChange={(e) => setFormData(prev => ({ ...prev, emergencyName: e.target.value }))}
                  placeholder="যেমন: মোঃ কামরুল ইসলাম"
                  style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '600' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                    সম্পর্ক (Relationship):
                  </label>
                  <select
                    value={formData.emergencyRelation}
                    onChange={(e) => setFormData(prev => ({ ...prev, emergencyRelation: e.target.value }))}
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
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                    জরুরি মোবাইল নম্বর:
                  </label>
                  <input 
                    type="tel"
                    value={formData.emergencyPhone}
                    onChange={(e) => setFormData(prev => ({ ...prev, emergencyPhone: e.target.value }))}
                    placeholder="018XXXXXXXX"
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '600' }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* ========================================================
              TAB 4: ❤️ স্বাস্থ্য তথ্য ও BMI (HEALTH & MEDICAL)
              ======================================================== */}
          {activeTab === 'health' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              
              {/* Blood Group & Donor Toggle */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                    রক্তের গ্রুপ (Blood Group):
                  </label>
                  <select
                    value={formData.bloodGroup}
                    onChange={(e) => setFormData(prev => ({ ...prev, bloodGroup: e.target.value }))}
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #dc2626', fontSize: '0.88rem', fontWeight: '800', color: '#dc2626', background: '#ffffff' }}
                  >
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                      <option key={bg} value={bg}>{bg} Blood Group</option>
                    ))}
                  </select>
                </div>

                <div 
                  onClick={() => setFormData(prev => ({ ...prev, isDonor: !prev.isDonor }))}
                  style={{ 
                    background: formData.isDonor ? '#fef2f2' : '#f8fafc', 
                    border: formData.isDonor ? '1.5px solid #fecaca' : '1.5px solid #e2e8f0', 
                    borderRadius: '12px', 
                    padding: '0.65rem 0.85rem', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.6rem', 
                    cursor: 'pointer' 
                  }}
                >
                  <input 
                    type="checkbox"
                    checked={formData.isDonor}
                    onChange={(e) => setFormData(prev => ({ ...prev, isDonor: e.target.checked }))}
                    style={{ width: '18px', height: '18px', accentColor: '#dc2626', cursor: 'pointer' }}
                  />
                  <div>
                    <div style={{ fontSize: '0.82rem', fontWeight: '800', color: formData.isDonor ? '#991b1b' : '#334155' }}>
                      🩸 রক্তদানে ইচ্ছুক
                    </div>
                    <div style={{ fontSize: '0.68rem', color: formData.isDonor ? '#b91c1c' : '#64748b' }}>
                      হোমপেজ ও ব্লাড ডিরেক্টরিতে লাইভ যুক্ত হবে
                    </div>
                  </div>
                </div>
              </div>

              {/* Row: Height, Weight */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                    উচ্চতা (Height in cm):
                  </label>
                  <input 
                    type="number"
                    value={formData.heightCm}
                    onChange={(e) => setFormData(prev => ({ ...prev, heightCm: e.target.value }))}
                    placeholder="165"
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '600' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                    ওজন (Weight in kg):
                  </label>
                  <input 
                    type="number"
                    value={formData.weightKg}
                    onChange={(e) => setFormData(prev => ({ ...prev, weightKg: e.target.value }))}
                    placeholder="62"
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '600' }}
                  />
                </div>
              </div>

              {/* BMI Output Card */}
              {calculatedBMI && (
                <div style={{ background: calculatedBMI.bg, border: `1px solid ${calculatedBMI.color}`, padding: '0.85rem 1rem', borderRadius: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <Scale size={20} color={calculatedBMI.color} />
                    <div>
                      <div style={{ fontSize: '0.78rem', fontWeight: '800', color: '#334155' }}>
                        বডি মাস ইনডেক্স (BMI):
                      </div>
                      <div style={{ fontSize: '1.25rem', fontWeight: '900', color: calculatedBMI.color }}>
                        {calculatedBMI.value} kg/m²
                      </div>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.78rem', fontWeight: '800', background: '#ffffff', color: calculatedBMI.color, padding: '0.25rem 0.6rem', borderRadius: '999px', border: `1px solid ${calculatedBMI.color}` }}>
                    {calculatedBMI.category}
                  </span>
                </div>
              )}

              {/* Allergies Tag List */}
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                  পরিচিত অ্যালার্জি (Known Allergies):
                </label>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <input 
                    type="text"
                    value={newAllergy}
                    onChange={(e) => setNewAllergy(e.target.value)}
                    placeholder="যেমন: Penicillin, Dust, Prawn..."
                    style={{ flex: 1, padding: '0.55rem 0.85rem', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.84rem' }}
                  />
                  <button
                    type="button"
                    onClick={handleAddAllergy}
                    style={{ background: '#7928ca', color: '#ffffff', border: 'none', borderRadius: '10px', padding: '0.55rem 0.85rem', fontSize: '0.8rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                  >
                    <Plus size={14} />
                    <span>যোগ করুন</span>
                  </button>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {formData.allergies.map((alg, idx) => (
                    <span key={idx} style={{ background: '#fee2e2', color: '#991b1b', border: '1px solid #fecaca', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                      {alg}
                      <Trash2 size={12} color="#dc2626" style={{ cursor: 'pointer' }} onClick={() => handleRemoveAllergy(idx)} />
                    </span>
                  ))}
                </div>
              </div>

              {/* Chronic Conditions Tag List */}
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                  দীর্ঘমেয়াদী রোগ (Chronic Conditions):
                </label>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <input 
                    type="text"
                    value={newChronic}
                    onChange={(e) => setNewChronic(e.target.value)}
                    placeholder="যেমন: Hypertension, Diabetes, Asthma..."
                    style={{ flex: 1, padding: '0.55rem 0.85rem', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.84rem' }}
                  />
                  <button
                    type="button"
                    onClick={handleAddChronic}
                    style={{ background: '#0284c7', color: '#ffffff', border: 'none', borderRadius: '10px', padding: '0.55rem 0.85rem', fontSize: '0.8rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                  >
                    <Plus size={14} />
                    <span>যোগ করুন</span>
                  </button>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {formData.chronicConditions.map((chr, idx) => (
                    <span key={idx} style={{ background: '#e0f2fe', color: '#0369a1', border: '1px solid #bae6fd', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                      {chr}
                      <Trash2 size={12} color="#0284c7" style={{ cursor: 'pointer' }} onClick={() => handleRemoveChronic(idx)} />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Footer Save Actions */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem', borderTop: '1px solid #f1f5f9', paddingTop: '1rem' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '0.65rem 1.25rem',
                borderRadius: '12px',
                border: '1.5px solid #cbd5e1',
                background: '#ffffff',
                color: '#64748b',
                fontWeight: '700',
                fontSize: '0.85rem',
                cursor: 'pointer'
              }}
            >
              বাতিল (Cancel)
            </button>

            <button
              type="submit"
              disabled={isSaving}
              style={{
                padding: '0.65rem 1.5rem',
                borderRadius: '12px',
                border: 'none',
                background: 'linear-gradient(135deg, #7928ca 0%, #9333ea 100%)',
                color: '#ffffff',
                fontWeight: '800',
                fontSize: '0.85rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                boxShadow: '0 4px 14px rgba(121, 40, 202, 0.3)'
              }}
            >
              <Save size={15} />
              <span>{isSaving ? 'সংরক্ষণ হচ্ছে...' : '💾 পরিবর্তন সংরক্ষণ করুন'}</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
