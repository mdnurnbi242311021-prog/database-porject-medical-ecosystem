import React, { useState, useRef } from 'react';
import { X, Upload, Camera, Trash2, CheckCircle2, AlertCircle, Image as ImageIcon, Sparkles } from 'lucide-react';
import { useEcosystem } from '../../../context/EcosystemContext';
import { uploadAvatar } from '../../../api/mongoClient';

export default function ProfilePhotoUploadModal({ isOpen, onClose, role }) {
  const { patient, currentUser, updateUserProfile } = useEcosystem();

  const [previewUrl, setPreviewUrl] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const targetRole = role || currentUser?.role || 'patient';
  const currentAvatar = currentUser?.avatar || patient?.avatar;

  const handleFileChange = (e) => {
    setErrorMsg('');
    setSuccessMsg('');
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('দয়া করে সঠিক ইমেজ ফাইল নির্বাচন করুন (JPG, PNG, WEBP)।');
      return;
    }

    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          const size = 400;
          let width = img.width;
          let height = img.height;
          let sx = 0, sy = 0, sDim = Math.min(width, height);
          
          if (width > height) {
            sx = (width - height) / 2;
          } else {
            sy = (height - width) / 2;
          }

          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, sx, sy, sDim, sDim, 0, 0, size, size);
          const compressed = canvas.toDataURL('image/jpeg', 0.85);
          setPreviewUrl(compressed);
        } catch {
          setPreviewUrl(reader.result);
        }
      };
      img.onerror = () => setPreviewUrl(reader.result);
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const handleSavePhoto = async () => {
    if (!previewUrl) {
      setErrorMsg('দয়া করে প্রথমে একটি ছবি নির্বাচন করুন। Please select a photo first.');
      return;
    }

    setIsSaving(true);
    setErrorMsg('');

    try {
      // 1. Immediately update UI with compressed data URL
      updateUserProfile(targetRole, {
        avatar: previewUrl
      });

      // 2. Background sync to Supabase Storage if file is available
      if (selectedFile) {
        uploadAvatar(selectedFile, currentUser?.id).then(res => {
          if (res?.url && !res.isBase64) {
            updateUserProfile(targetRole, { avatar: res.url });
          }
        }).catch(err => {
          console.warn('[Avatar Supabase Upload Warning]:', err);
        });
      }

      setIsSaving(false);
      setSuccessMsg('প্রোফাইল ছবি সফলভাবে আপডেট করা হয়েছে! Photo updated successfully.');
      setTimeout(() => {
        setSuccessMsg('');
        setPreviewUrl(null);
        setSelectedFile(null);
        onClose();
      }, 1200);
    } catch (err) {
      setIsSaving(false);
      setErrorMsg('ছবি আপলোড ব্যর্থ হয়েছে। পুনরায় চেষ্টা করুন। Photo upload failed. Please try again.');
    }
  };

  const handleRemovePhoto = () => {
    const defaultNeutralAvatar = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(currentUser?.name || patient?.name || targetRole)}`;
    updateUserProfile(targetRole, {
      avatar: defaultNeutralAvatar
    });
    setPreviewUrl(null);
    setSelectedFile(null);
    setSuccessMsg('প্রোফাইল ছবি মুছে ডিফল্ট অবতার সেট করা হয়েছে।');
    setTimeout(() => {
      setSuccessMsg('');
      onClose();
    }, 1200);
  };

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 1300 }}>
      <div 
        className="modal-content glass-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '520px',
          width: '95%',
          padding: '2.2rem',
          borderRadius: '24px',
          background: '#ffffff',
          boxShadow: '0 25px 60px -15px rgba(0,0,0,0.25)'
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem' }}>
          <div>
            <span style={{ background: 'rgba(121, 40, 202, 0.1)', color: '#7928ca', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800' }}>
              প্রোফাইল ছবি ব্যবস্থাপনা
            </span>
            <h3 style={{ fontSize: '1.4rem', fontWeight: '900', color: '#1e1b4b', margin: '0.25rem 0 0 0' }}>
              ছবি পরিবর্তন করুন (Change Photo)
            </h3>
          </div>

          <button 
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

        {/* Feedback Messages */}
        {errorMsg && (
          <div style={{ background: '#fee2e2', border: '1px solid #fecaca', color: '#b91c1c', padding: '0.75rem 1rem', borderRadius: '12px', marginBottom: '1rem', fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={16} />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div style={{ background: '#dcfce7', border: '1px solid #bbf7d0', color: '#15803d', padding: '0.75rem 1rem', borderRadius: '12px', marginBottom: '1rem', fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircle2 size={16} />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Center Preview Avatar */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '1rem 0 1.5rem 0' }}>
          <div 
            style={{
              position: 'relative',
              width: '140px',
              height: '140px',
              borderRadius: '50%',
              padding: '4px',
              background: 'linear-gradient(135deg, #7928ca, #ec4899)',
              boxShadow: '0 8px 25px rgba(121, 40, 202, 0.25)'
            }}
          >
            <img 
              src={previewUrl || currentAvatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(currentUser?.name || patient?.name || 'P')}`} 
              alt="Profile Preview"
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                objectFit: 'cover',
                background: '#ffffff'
              }}
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="নতুন ছবি সিলেক্ট করুন"
              style={{
                position: 'absolute',
                bottom: '4px',
                right: '4px',
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: '#7928ca',
                color: '#ffffff',
                border: '3px solid #ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
              }}
            >
              <Camera size={18} />
            </button>
          </div>

          <span style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.75rem', fontWeight: '600' }}>
            {previewUrl ? 'নির্বাচিত ছবির প্রিভিউ (Preview of selected image)' : 'বর্তমান প্রোফাইল ছবি (Current profile photo)'}
          </span>
        </div>

        {/* Hidden File Input */}
        <input 
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/png, image/jpeg, image/jpg, image/webp"
          style={{ display: 'none' }}
        />

        {/* Upload Drop Zone */}
        <div
          onClick={() => fileInputRef.current?.click()}
          style={{
            border: '2px dashed #cbd5e1',
            borderRadius: '16px',
            padding: '1.25rem',
            textAlign: 'center',
            background: '#f8fafc',
            cursor: 'pointer',
            marginBottom: '1.5rem',
            transition: 'border-color 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.borderColor = '#7928ca'}
          onMouseLeave={(e) => e.currentTarget.style.borderColor = '#cbd5e1'}
        >
          <Upload size={24} color="#7928ca" style={{ margin: '0 auto 0.5rem auto' }} />
          <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#1e1b4b' }}>
            কম্পিউটার বা ডিভাইস থেকে ছবি নির্বাচন করুন
          </div>
          <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.2rem' }}>
            সমর্থিত ফরম্যাট: JPG, PNG, WEBP (সর্বোচ্চ 5MB)
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'space-between', alignItems: 'center' }}>
          <button
            type="button"
            onClick={handleRemovePhoto}
            style={{
              padding: '0.65rem 1rem',
              borderRadius: '12px',
              border: '1px solid #fecaca',
              background: '#fef2f2',
              color: '#dc2626',
              fontSize: '0.82rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            <Trash2 size={15} />
            <span>ছবি মুছুন (Remove)</span>
          </button>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '0.65rem 1.1rem',
                borderRadius: '12px',
                border: '1px solid #cbd5e1',
                background: '#ffffff',
                color: '#475569',
                fontSize: '0.85rem',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              বাতিল (Cancel)
            </button>

            <button
              type="button"
              onClick={handleSavePhoto}
              disabled={!previewUrl || isSaving}
              className="btn-primary-gradient"
              style={{
                padding: '0.65rem 1.35rem',
                borderRadius: '12px',
                fontSize: '0.85rem',
                fontWeight: '800',
                opacity: !previewUrl || isSaving ? 0.6 : 1,
                cursor: !previewUrl || isSaving ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              {isSaving ? (
                <span>সংরক্ষণ হচ্ছে...</span>
              ) : (
                <>
                  <CheckCircle2 size={16} />
                  <span>সংরক্ষণ করুন (Save)</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
