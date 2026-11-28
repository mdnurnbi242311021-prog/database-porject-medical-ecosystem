import React, { useState } from 'react';
import { 
  X, 
  Heart, 
  Droplet, 
  User, 
  Phone, 
  MapPin, 
  Calendar, 
  ShieldCheck, 
  AlertCircle 
} from 'lucide-react';
import BangladeshLocationSelector from '../../../components/common/BangladeshLocationSelector';

export default function DonorRegistrationModal({
  isOpen,
  onClose,
  onRegisterDonor
}) {
  const [name, setName] = useState('');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [age, setAge] = useState(25);
  const [gender, setGender] = useState('Male');
  const [phone, setPhone] = useState('+880 1711-000000');
  const [division, setDivision] = useState('');
  const [district, setDistrict] = useState('');
  const [upazila, setUpazila] = useState('');
  const [address, setAddress] = useState('');
  const [lastDonationDate, setLastDonationDate] = useState('');
  const [preferredContact, setPreferredContact] = useState('In-App');
  const [consent, setConsent] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!division || !district) {
      setErrorMsg('দয়া করে আপনার বিভাগ ও জেলা নির্বাচন করুন।');
      return;
    }
    if (!consent) {
      setErrorMsg('রক্তদাতা হিসেবে নিবন্ধনের জন্য সম্মতি প্রদান আবশ্যক।');
      return;
    }
    const fullLoc = [address, upazila, district].filter(Boolean).join(', ');
    if (onRegisterDonor) {
      onRegisterDonor({
        name,
        bloodGroup,
        age,
        gender,
        phone,
        division,
        district,
        upazila,
        address: fullLoc || district,
        location: fullLoc || district,
        lastDonationDate: lastDonationDate || 'কখনও দেননি',
        preferredContact
      });
    }
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()} 
        style={{ maxWidth: '580px', padding: '2rem', maxHeight: '90vh', overflowY: 'auto' }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Heart size={22} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                রক্তদাতা হিসেবে নিবন্ধন করুন (Become a Donor)
              </h3>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                জরুরি প্রয়োজনে মানুষের জীবন বাঁচাতে আপনার নাম যুক্ত করুন
              </div>
            </div>
          </div>

          <button onClick={onClose} style={{ background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <X size={16} color="#64748b" />
          </button>
        </div>

        {errorMsg && (
          <div style={{ background: '#fef2f2', border: '1px solid #f87171', borderRadius: '10px', padding: '0.6rem 0.85rem', marginBottom: '1rem', color: '#b91c1c', fontSize: '0.82rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <AlertCircle size={15} />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>আপনার পূর্ণ নাম *</label>
            <input type="text" value={name} placeholder="যেমন: করিম হাসান" onChange={(e) => setName(e.target.value)} required style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>রক্তের গ্রুপ *</label>
              <select value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem', fontWeight: '800' }}>
                <option value="O+">O+ (Positive)</option>
                <option value="O-">O- (Negative)</option>
                <option value="A+">A+ (Positive)</option>
                <option value="A-">A- (Negative)</option>
                <option value="B+">B+ (Positive)</option>
                <option value="B-">B- (Negative)</option>
                <option value="AB+">AB+ (Positive)</option>
                <option value="AB-">AB- (Negative)</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>বয়স *</label>
              <input type="number" min="18" max="60" value={age} onChange={(e) => setAge(e.target.value)} required style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>লিঙ্গ</label>
              <select value={gender} onChange={(e) => setGender(e.target.value)} style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}>
                <option value="Male">পুরুষ (Male)</option>
                <option value="Female">নারী (Female)</option>
                <option value="Other">অন্যান্য</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>মোবাইল নম্বর *</label>
            <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} required style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }} />
          </div>

          {/* Administrative Location Selector (64 Districts) */}
          <div style={{ background: '#f8fafc', padding: '0.85rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <BangladeshLocationSelector 
              division={division}
              district={district}
              upazila={upazila}
              address={address}
              required={true}
              themeColor="#ef4444"
              onChange={({ division: divVal, district: distVal, upazila: upVal, address: addrVal }) => {
                setDivision(divVal);
                setDistrict(distVal);
                setUpazila(upVal);
                setAddress(addrVal);
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>সর্বশেষ রক্তদানের তারিখ (যদি দিয়ে থাকেন)</label>
            <input type="date" value={lastDonationDate} onChange={(e) => setLastDonationDate(e.target.value)} style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }} />
          </div>

          {/* Clinical Disclaimer Notice */}
          <div style={{ background: '#f8fafc', padding: '0.75rem 1rem', borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '0.74rem', color: '#64748b', lineHeight: 1.45 }}>
            <AlertCircle size={14} color="#d97706" style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
            <strong>নীতিমালা:</strong> "Eligibility is subject to applicable blood donation screening and healthcare professional assessment at the blood collection center."
          </div>

          {/* Consent Checkbox */}
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: '#334155', cursor: 'pointer' }}>
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <span>জরুরি প্রয়োজনে যোগাযোগ ও আনুমানিক প্রোক্সিমিটি শেয়ারিংয়ে সম্মতি প্রদান করছি।</span>
          </label>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '0.5rem' }}>
            <button type="button" onClick={onClose} style={{ padding: '0.6rem 1.1rem', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: '700', cursor: 'pointer' }}>
              বাতিল
            </button>
            <button 
              type="submit" 
              className="btn-primary-gradient" 
              style={{ padding: '0.6rem 1.5rem', borderRadius: '10px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' }}
            >
              <Heart size={15} />
              <span>নিবন্ধন সম্পন্ন করুন</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
