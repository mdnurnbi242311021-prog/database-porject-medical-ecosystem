import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, QrCode, Download, Share2, Sparkles, CheckCircle2, User, Phone, Droplet, Search, RotateCcw, AlertCircle, Loader2 } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { findPatientByHealthcareIdOrPhone, sanitizePublicPatientProfile } from '../../lib/authStore';
import { searchPatientInDB, isUniversalPatientMatch } from '../../api/mongoClient';

export default function HealthcareIDModal({ isOpen, onClose }) {
  const { patient, currentUser, registeredUsers = [] } = useEcosystem();

  const [userName, setUserName] = useState('');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [phone, setPhone] = useState('');
  const [healthcareId, setHealthcareId] = useState('');
  const [district, setDistrict] = useState('ঢাকা');
  const [copied, setCopied] = useState(false);
  const [isViewingOther, setIsViewingOther] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // Search state
  const [searchInput, setSearchInput] = useState('');
  const [searchError, setSearchError] = useState('');

  const loadMyProfile = () => {
    setIsViewingOther(false);
    setSearchError('');
    setSearchInput('');
    const active = (currentUser && (currentUser.role === 'patient' || currentUser.healthcareId)) ? currentUser : (patient || currentUser);
    if (active) {
      setUserName(active.name || '');
      setBloodGroup(active.bloodGroup || 'O+');
      setPhone(active.phone || '');
      setHealthcareId(active.healthcareId || 'ME-BD-PENDING');
      setDistrict(typeof active.district === 'object' ? (active.district?.nameBn || active.district?.nameEn || 'ঢাকা') : (active.district || 'ঢাকা'));
    } else {
      setUserName('');
      setBloodGroup('O+');
      setPhone('');
      setHealthcareId('ME-BD-XXXXXXXX');
      setDistrict('ঢাকা');
    }
  };

  useEffect(() => {
    loadMyProfile();
  }, [patient, currentUser, isOpen]);

  const handleSearchOther = async (e) => {
    if (e) e.preventDefault();
    const query = searchInput.trim();
    if (!query) {
      setSearchError('দয়া করে সঠিক Healthcare ID বা মোবাইল নম্বর লিখুন।');
      return;
    }

    setIsSearching(true);
    setSearchError('');

    try {
      // 1. Live query to Supabase profiles/patients
      let matched = await searchPatientInDB(query);

      // 2. Local registered users fallback
      if (!matched) {
        matched = findPatientByHealthcareIdOrPhone(query);
      }

      if (!matched && registeredUsers.length > 0) {
        matched = registeredUsers.find(u => isUniversalPatientMatch(u, query));
      }

      if (matched) {
        setUserName(matched.name || matched.full_name || matched.patientName || matched.nameEn || 'তথ্য দেওয়া হয়নি');
        setBloodGroup(matched.bloodGroup || matched.blood_group || matched.blood || 'তথ্য দেওয়া হয়নি');
        setPhone(matched.phone || 'তথ্য দেওয়া হয়নি');
        setHealthcareId(matched.healthcareId || matched.healthcare_id || matched.healthCardId || 'তথ্য দেওয়া হয়নি');
        setDistrict(typeof matched.district === 'object' && matched.district !== null ? (matched.district.nameBn || matched.district.nameEn || '') : (matched.district || ''));
        setIsViewingOther(true);
        setSearchError('');
      } else {
        setSearchError('এই আইডি দিয়ে কোনো ডাটা পাওয়া যায়নি।');
      }
    } catch (err) {
      console.error('[Healthcare ID Search Error]:', err);
      setSearchError('এই আইডি দিয়ে কোনো ডাটা পাওয়া যায়নি।');
    } finally {
      setIsSearching(false);
    }
  };

  if (!isOpen) return null;

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '800px', padding: '2.5rem' }}
      >
        {/* Modal Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.2rem' }}>
              <span className="demo-tag">স্মার্ট কার্ড প্রিভিউ</span>
              <span style={{ fontSize: '0.78rem', color: '#7928ca', fontWeight: '700' }}>✓ সেন্ট্রাল ক্লাউড এনক্রিপ্টেড</span>
            </div>
            <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#1e1b4b' }}>
              ডিজিটাল Healthcare ID কার্ড
            </h3>
          </div>

          <button 
            onClick={onClose}
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: '#f1f5f9',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={20} color="#64748b" />
          </button>
        </div>

        {/* Healthcare ID Search & Quick Lookup Bar */}
        <div style={{ background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: '16px', padding: '0.85rem 1rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: '800', color: '#1e1b4b', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Search size={14} color="#7928ca" />
              <span>অন্য যেকোনো রোগীর Healthcare ID যাচাই ও সার্চ করুন:</span>
            </span>
            {isViewingOther && (
              <button
                type="button"
                onClick={loadMyProfile}
                style={{
                  background: '#f3e8ff',
                  border: '1px solid #d8b4fe',
                  color: '#7928ca',
                  padding: '0.25rem 0.65rem',
                  borderRadius: '8px',
                  fontSize: '0.76rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}
              >
                <RotateCcw size={12} />
                <span>আমার প্রোফাইলে ফিরে যান</span>
              </button>
            )}
          </div>

          <form onSubmit={handleSearchOther} style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="text"
              placeholder="Healthcare ID লিখুন (যেমন: ME-BD-99482110 বা ফোন নম্বর)..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              style={{
                flex: 1,
                padding: '0.55rem 0.85rem',
                border: '1px solid #cbd5e1',
                borderRadius: '10px',
                fontSize: '0.88rem',
                background: '#ffffff'
              }}
            />
            <button
              type="submit"
              style={{
                background: 'linear-gradient(135deg, #7928ca 0%, #9333ea 100%)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '10px',
                padding: '0.55rem 1.15rem',
                fontSize: '0.84rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <Search size={14} />
              <span>সার্চ করুন</span>
            </button>
          </form>

          {searchError && (
            <div style={{ marginTop: '0.5rem', fontSize: '0.78rem', color: '#dc2626', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <AlertCircle size={14} />
              <span>{searchError}</span>
            </div>
          )}

          {isViewingOther && (
            <div style={{ marginTop: '0.5rem', background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '8px', padding: '0.4rem 0.75rem', fontSize: '0.78rem', color: '#047857', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <CheckCircle2 size={14} />
              <span>যাচাইকৃত পাবলিক রেকর্ড প্রদর্শিত হচ্ছে (ক্লিনিক্যাল তথ্য সম্পূর্ণ গোপন ও সুরক্ষিত)।</span>
            </div>
          )}
        </div>

        {/* Two-Column: Form Customizer vs Live Card Preview */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.1fr',
            gap: '2rem',
            alignItems: 'center'
          }}
          className="id-modal-grid"
        >
          {/* LEFT: Customizer Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                পূর্ণ নাম (Full Name)
              </label>
              <input 
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="আপনার নাম লিখুন..."
                style={{
                  width: '100%',
                  padding: '0.65rem 0.9rem',
                  border: '1px solid #cbd5e1',
                  borderRadius: '12px',
                  fontSize: '0.92rem'
                }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                  রক্তের গ্রুপ
                </label>
                <select 
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.9rem',
                    border: '1px solid #cbd5e1',
                    borderRadius: '12px',
                    fontSize: '0.92rem',
                    background: '#ffffff'
                  }}
                >
                  <option value="A+">A+ (Positive)</option>
                  <option value="A-">A- (Negative)</option>
                  <option value="B+">B+ (Positive)</option>
                  <option value="B-">B- (Negative)</option>
                  <option value="O+">O+ (Positive)</option>
                  <option value="O-">O- (Negative)</option>
                  <option value="AB+">AB+ (Positive)</option>
                  <option value="AB-">AB- (Negative)</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                  মোবাইল নম্বর
                </label>
                <input 
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="০১৭xxxxxxxx"
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.9rem',
                    border: '1px solid #cbd5e1',
                    borderRadius: '12px',
                    fontSize: '0.92rem'
                  }}
                />
              </div>
            </div>

            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '14px', border: '1px solid #e2e8f0', fontSize: '0.82rem', color: '#475569' }}>
              <div style={{ fontWeight: '700', color: '#1e1b4b', marginBottom: '0.25rem' }}>🔒 এনক্রিপ্টেড ডাটা লিংক:</div>
              এই আইডির মাধ্যমে বাংলাদেশের যেকোনো হাসপাতাল, ডায়াগনস্টিক সেন্টার বা ফার্মেসিতে এক ক্লিকেই রিপোর্ট ভেরিফাই করা যাবে।
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button 
                onClick={handleCopy}
                className="btn-primary-gradient"
                style={{ flex: 1, padding: '0.75rem', fontSize: '0.92rem' }}
              >
                <Download size={16} />
                <span>{copied ? 'সংরক্ষিত হয়েছে ✓' : 'ID কার্ড ডাউনলোড'}</span>
              </button>
            </div>
          </div>

          {/* RIGHT: 3D DIGITAL ID CARD PREVIEW */}
          <div 
            style={{
              background: 'linear-gradient(135deg, #7928ca 0%, #9333ea 50%, #ec4899 100%)',
              borderRadius: '26px',
              padding: '1.75rem',
              color: '#ffffff',
              boxShadow: '0 20px 45px -10px rgba(121, 40, 202, 0.45)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Background Hologram Mesh */}
            <div 
              style={{
                position: 'absolute',
                top: '-20%',
                right: '-20%',
                width: '200px',
                height: '200px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255,255,255,0.25) 0%, transparent 70%)'
              }} 
            />

            {/* Top Row: Logo & National Flag */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldCheck size={20} color="#ffffff" />
                <span style={{ fontSize: '0.82rem', fontWeight: '800', letterSpacing: '0.05em' }}>MEDICAL ECOSYSTEM</span>
              </div>
              <span style={{ fontSize: '0.72rem', background: 'rgba(255,255,255,0.2)', padding: '0.2rem 0.6rem', borderRadius: '999px', fontWeight: '700' }}>
                🇧🇩 BD HEALTH
              </span>
            </div>

            {/* Main Info */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.25rem' }}>
              <div 
                style={{
                  width: '72px',
                  height: '72px',
                  borderRadius: '16px',
                  background: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 8px 16px rgba(0,0,0,0.15)'
                }}
              >
                <QrCode size={52} color="#1e1b4b" />
              </div>

              <div>
                <div style={{ fontSize: '1.25rem', fontWeight: '800', lineHeight: 1.2 }}>{userName || 'রোগীর নাম'}</div>
                <div style={{ fontSize: '0.82rem', color: '#fed7aa', fontWeight: '700', fontFamily: 'monospace' }}>{healthcareId}</div>
                <div style={{ fontSize: '0.75rem', opacity: 0.9 }}>ফোন: {phone || 'যোগ করা হয়নি'}</div>
              </div>
            </div>

            {/* Bottom Row */}
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0.5rem',
                background: 'rgba(0,0,0,0.15)',
                padding: '0.75rem 1rem',
                borderRadius: '14px',
                fontSize: '0.78rem'
              }}
            >
              <div>
                <span style={{ opacity: 0.8 }}>রক্তের গ্রুপ:</span><br />
                <strong style={{ fontSize: '0.92rem', color: '#fed7aa' }}>{bloodGroup}</strong>
              </div>
              <div>
                <span style={{ opacity: 0.8 }}>ইস্যু ভ্যালিডিটি:</span><br />
                <strong style={{ fontSize: '0.92rem' }}>আজীবন (Lifetime)</strong>
              </div>
            </div>

          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .id-modal-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
