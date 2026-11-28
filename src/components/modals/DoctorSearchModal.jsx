import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  Search, 
  X, 
  Star, 
  Calendar, 
  MapPin, 
  Stethoscope, 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  RotateCcw,
  Building2,
  Award,
  DollarSign,
  ChevronDown,
  ChevronRight,
  Filter,
  Check,
  User
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { 
  BANGLADESH_DIVISIONS, 
  getDistrictsByDivision, 
  ALL_64_DISTRICTS 
} from '../../data/bangladeshLocations';
import { 
  SPECIALTIES_LIST, 
  INITIAL_VERIFIED_DOCTORS, 
  queryDoctors 
} from '../../data/doctorsRegistry';

export default function DoctorSearchModal({ isOpen, onClose, onSelectDoctor }) {
  const { registeredUsers } = useEcosystem();

  // Search Filter States
  const [nameQuery, setNameQuery] = useState('');
  const [selectedDivision, setSelectedDivision] = useState('all');
  const [selectedDistrict, setSelectedDistrict] = useState('all');
  const [areaQuery, setAreaQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');

  // Searchable District Dropdown State
  const [isDistrictDropdownOpen, setIsDistrictDropdownOpen] = useState(false);
  const [districtSearchTerm, setDistrictSearchTerm] = useState('');
  const districtDropdownRef = useRef(null);

  // Close district dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (districtDropdownRef.current && !districtDropdownRef.current.contains(e.target)) {
        setIsDistrictDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Consolidate Real-Time Database Doctors (Baseline + Dynamic Registered Doctors)
  const allDoctorSources = useMemo(() => {
    const dynamicDoctors = (registeredUsers || []).filter(u => u.role === 'doctor' || (u.role && u.role.toLowerCase() === 'doctor')).map(doc => {
      const isDemo = Boolean(doc.isDemo || doc.is_demo || (doc.id && String(doc.id).includes('demo')) || doc.phone === '01819000002' || doc.bmdcReg === 'BMDC-88412');
      return {
        ...doc,
        isDemo,
        specialtyKey: doc.specialtyKey || (doc.specialty ? doc.specialty.toLowerCase() : 'medicine'),
        verified: doc.verified !== false,
        verificationStatus: doc.verificationStatus || 'VERIFIED',
        rating: doc.rating || 5.0,
        experience: doc.experience || '১ বছর+',
        fee: doc.fee || '৳৬০০',
        consultationHours: doc.consultationHours || 'প্রতিদিন বিকাল ৫:০০ - রাত ৯:০০',
        slots: doc.slots || ['০৫:৩০ PM', '০৬:০০ PM', '০৬:৩০ PM', '০৭:০০ PM', '০৭:৩০ PM']
      };
    });

    // Merge baseline with dynamic, de-duplicating by BMDC or ID
    const merged = [...INITIAL_VERIFIED_DOCTORS.map(d => ({ ...d, isDemo: true }))];
    dynamicDoctors.forEach(d => {
      const exists = merged.some(m => 
        (d.bmdcReg && m.bmdcReg && m.bmdcReg.trim().toLowerCase() === d.bmdcReg.trim().toLowerCase()) ||
        m.id === d.id
      );
      if (!exists) {
        merged.unshift(d);
      }
    });

    return merged;
  }, [registeredUsers]);

  // Execute Dynamic Search
  const filteredDoctors = useMemo(() => {
    return queryDoctors(allDoctorSources, {
      name: nameQuery,
      division: selectedDivision,
      district: selectedDistrict,
      areaQuery,
      specialty: selectedSpecialty
    });
  }, [allDoctorSources, nameQuery, selectedDivision, selectedDistrict, areaQuery, selectedSpecialty]);

  // Available districts for the current division
  const availableDistricts = useMemo(() => {
    if (!selectedDivision || selectedDivision === 'all') {
      return ALL_64_DISTRICTS;
    }
    return getDistrictsByDivision(selectedDivision);
  }, [selectedDivision]);

  // Filtered districts inside dropdown
  const filteredDistrictOptions = useMemo(() => {
    if (!districtSearchTerm.trim()) return availableDistricts;
    const q = districtSearchTerm.toLowerCase().trim();
    return availableDistricts.filter(d => 
      d.nameEn.toLowerCase().includes(q) || 
      d.nameBn.includes(q) || 
      d.id.toLowerCase().includes(q)
    );
  }, [availableDistricts, districtSearchTerm]);

  // Reset Filters Handler
  const handleResetFilters = () => {
    setNameQuery('');
    setSelectedDivision('all');
    setSelectedDistrict('all');
    setAreaQuery('');
    setSelectedSpecialty('all');
    setDistrictSearchTerm('');
  };

  // Division Change Handler
  const handleDivisionChange = (e) => {
    const newDiv = e.target.value;
    setSelectedDivision(newDiv);
    setSelectedDistrict('all'); // Reset district when division changes
    setDistrictSearchTerm('');
  };

  const isFiltered = nameQuery || selectedDivision !== 'all' || selectedDistrict !== 'all' || areaQuery || selectedSpecialty !== 'all';

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 1200 }}>
      <div 
        className="modal-content glass-card" 
        onClick={(e) => e.stopPropagation()}
        style={{ 
          maxWidth: '920px', 
          width: '95%',
          maxHeight: '92vh',
          padding: '2rem 1.75rem',
          borderRadius: '24px',
          background: '#ffffff',
          overflowY: 'auto',
          boxShadow: '0 25px 60px -15px rgba(0,0,0,0.25)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem'
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <span 
                style={{ 
                  background: 'linear-gradient(135deg, rgba(121, 40, 202, 0.12), rgba(236, 72, 153, 0.12))', 
                  color: '#7928ca', 
                  padding: '0.25rem 0.65rem', 
                  borderRadius: '999px',
                  fontSize: '0.72rem',
                  fontWeight: '800',
                  letterSpacing: '0.04em'
                }}
              >
                জাতীয় বিশেষজ্ঞ ডিরেক্টরি
              </span>
              <span style={{ fontSize: '0.78rem', color: '#059669', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '3px' }}>
                <CheckCircle2 size={13} />
                <span>BMDC ভেরিফায়েড ডাটাবেজ</span>
              </span>
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              বিশেষজ্ঞ চিকিৎসক খুঁজুন ও অ্যাপয়েন্টমেন্ট নিন
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '0.2rem 0 0 0' }}>
              বিভাগ, জেলা এবং স্পেশালিটি নির্বাচন করে নিবন্ধিত চিকিৎসকদের তালিকা দেখুন
            </p>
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
              color: '#64748b',
              transition: 'background 0.2s'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* ========================================================
            ADVANCED SEARCH FILTER BAR (Desktop Grid / Mobile Stack)
            ======================================================== */}
        <div 
          style={{ 
            background: '#f8fafc', 
            borderRadius: '20px', 
            padding: '1.25rem',
            border: '1.5px solid #e2e8f0',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem'
          }}
        >
          {/* Row 1: Doctor Name, Division, District */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '0.75rem' }}>
            
            {/* 1. Doctor Name Search */}
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>
                চিকিৎসকের নাম / BMDC নং
              </label>
              <div 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.45rem', 
                  background: '#ffffff', 
                  border: nameQuery ? '1.5px solid #7928ca' : '1.5px solid #cbd5e1', 
                  borderRadius: '12px', 
                  padding: '0.6rem 0.75rem' 
                }}
              >
                <Search size={15} color={nameQuery ? '#7928ca' : '#94a3b8'} />
                <input 
                  type="text"
                  placeholder="যেমন: Farhana, মিজানুর, BMDC..."
                  value={nameQuery}
                  onChange={(e) => setNameQuery(e.target.value)}
                  style={{
                    width: '100%',
                    border: 'none',
                    outline: 'none',
                    fontSize: '0.84rem',
                    fontWeight: '600',
                    color: '#1e1b4b'
                  }}
                />
              </div>
            </div>

            {/* 2. Division Filter */}
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>
                বিভাগ (Division)
              </label>
              <select
                value={selectedDivision}
                onChange={handleDivisionChange}
                style={{
                  width: '100%',
                  padding: '0.62rem 0.75rem',
                  borderRadius: '12px',
                  border: selectedDivision !== 'all' ? '1.5px solid #7928ca' : '1.5px solid #cbd5e1',
                  background: '#ffffff',
                  fontSize: '0.84rem',
                  fontWeight: '700',
                  color: selectedDivision !== 'all' ? '#7928ca' : '#475569',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="all">সকল বিভাগ (All Divisions)</option>
                {BANGLADESH_DIVISIONS.map(div => (
                  <option key={div.id} value={div.id}>
                    {div.nameBn} ({div.nameEn})
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Searchable District Dropdown */}
            <div style={{ position: 'relative' }} ref={districtDropdownRef}>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>
                জেলা (District - 64 Districts)
              </label>
              
              <button
                type="button"
                onClick={() => setIsDistrictDropdownOpen(!isDistrictDropdownOpen)}
                style={{
                  width: '100%',
                  padding: '0.62rem 0.75rem',
                  borderRadius: '12px',
                  border: selectedDistrict !== 'all' ? '1.5px solid #7928ca' : '1.5px solid #cbd5e1',
                  background: '#ffffff',
                  fontSize: '0.84rem',
                  fontWeight: '700',
                  color: selectedDistrict !== 'all' ? '#7928ca' : '#475569',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  <MapPin size={14} color={selectedDistrict !== 'all' ? '#7928ca' : '#94a3b8'} />
                  <span>
                    {selectedDistrict === 'all' 
                      ? 'সকল জেলা (All Districts)' 
                      : selectedDistrict}
                  </span>
                </div>
                <ChevronDown size={14} color="#64748b" style={{ transform: isDistrictDropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
              </button>

              {/* District Dropdown Panel */}
              {isDistrictDropdownOpen && (
                <div 
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    marginTop: '0.35rem',
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '14px',
                    boxShadow: '0 12px 30px rgba(0, 0, 0, 0.15)',
                    zIndex: 150,
                    maxHeight: '260px',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden'
                  }}
                >
                  {/* Search input */}
                  <div style={{ padding: '0.5rem', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Search size={13} color="#94a3b8" />
                    <input
                      type="text"
                      placeholder="জেলা সার্চ করুন (যেমন: Rajshahi)..."
                      value={districtSearchTerm}
                      onChange={(e) => setDistrictSearchTerm(e.target.value)}
                      autoFocus
                      style={{
                        width: '100%',
                        border: 'none',
                        outline: 'none',
                        fontSize: '0.8rem',
                        fontWeight: '600',
                        color: '#1e1b4b'
                      }}
                    />
                  </div>

                  {/* List Options */}
                  <div style={{ overflowY: 'auto', flex: 1, padding: '0.25rem' }}>
                    {/* Option for All Districts */}
                    <div
                      onClick={() => {
                        setSelectedDistrict('all');
                        setIsDistrictDropdownOpen(false);
                        setDistrictSearchTerm('');
                      }}
                      style={{
                        padding: '0.5rem 0.65rem',
                        borderRadius: '8px',
                        background: selectedDistrict === 'all' ? 'rgba(121, 40, 202, 0.08)' : 'transparent',
                        color: selectedDistrict === 'all' ? '#7928ca' : '#334155',
                        fontSize: '0.82rem',
                        fontWeight: selectedDistrict === 'all' ? '800' : '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                      }}
                    >
                      <span>সকল জেলা (All Districts)</span>
                      {selectedDistrict === 'all' && <Check size={13} color="#7928ca" />}
                    </div>

                    {filteredDistrictOptions.map((d) => {
                      const distLabel = `${d.nameBn} (${d.nameEn})`;
                      const isSelected = selectedDistrict === distLabel || selectedDistrict === d.nameEn || selectedDistrict === d.nameBn;
                      return (
                        <div
                          key={d.id}
                          onClick={() => {
                            setSelectedDistrict(distLabel);
                            setIsDistrictDropdownOpen(false);
                            setDistrictSearchTerm('');
                          }}
                          style={{
                            padding: '0.5rem 0.65rem',
                            borderRadius: '8px',
                            background: isSelected ? 'rgba(121, 40, 202, 0.08)' : 'transparent',
                            color: isSelected ? '#7928ca' : '#334155',
                            fontSize: '0.82rem',
                            fontWeight: isSelected ? '800' : '600',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between'
                          }}
                        >
                          <span>{distLabel}</span>
                          {isSelected && <Check size={13} color="#7928ca" />}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Row 2: Specialty Selector + Area + Reset Button */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem', alignItems: 'flex-end' }}>
            
            {/* Specialty Dropdown */}
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>
                স্পেশালিটি (Specialty)
              </label>
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.62rem 0.75rem',
                  borderRadius: '12px',
                  border: selectedSpecialty !== 'all' ? '1.5px solid #7928ca' : '1.5px solid #cbd5e1',
                  background: '#ffffff',
                  fontSize: '0.84rem',
                  fontWeight: '700',
                  color: selectedSpecialty !== 'all' ? '#7928ca' : '#475569',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                {SPECIALTIES_LIST.map(spec => (
                  <option key={spec.id} value={spec.id}>
                    {spec.labelBn} • {spec.labelEn}
                  </option>
                ))}
              </select>
            </div>

            {/* Area / Upazila / Chamber Search */}
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>
                এলাকা / চেম্বার / হাসপাতাল
              </label>
              <div 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.45rem', 
                  background: '#ffffff', 
                  border: areaQuery ? '1.5px solid #7928ca' : '1.5px solid #cbd5e1', 
                  borderRadius: '12px', 
                  padding: '0.6rem 0.75rem' 
                }}
              >
                <Building2 size={15} color={areaQuery ? '#7928ca' : '#94a3b8'} />
                <input 
                  type="text"
                  placeholder="যেমন: লক্ষ্মীপুর, ধানমন্ডি, RMCH..."
                  value={areaQuery}
                  onChange={(e) => setAreaQuery(e.target.value)}
                  style={{
                    width: '100%',
                    border: 'none',
                    outline: 'none',
                    fontSize: '0.84rem',
                    fontWeight: '600',
                    color: '#1e1b4b'
                  }}
                />
              </div>
            </div>

            {/* Action Buttons: Filter Reset */}
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {isFiltered && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  style={{
                    padding: '0.62rem 0.95rem',
                    borderRadius: '12px',
                    border: '1px solid #cbd5e1',
                    background: '#ffffff',
                    color: '#dc2626',
                    fontSize: '0.82rem',
                    fontWeight: '800',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap'
                  }}
                >
                  <RotateCcw size={14} />
                  <span>রিসেট (Clear)</span>
                </button>
              )}
            </div>

          </div>

          {/* Quick Specialty Filter Pills Bar */}
          <div style={{ display: 'flex', gap: '0.4rem', overflowX: 'auto', paddingBottom: '2px' }}>
            {SPECIALTIES_LIST.slice(0, 8).map(spec => {
              const isSelected = selectedSpecialty === spec.id;
              return (
                <button
                  key={spec.id}
                  onClick={() => setSelectedSpecialty(spec.id)}
                  style={{
                    padding: '0.32rem 0.75rem',
                    borderRadius: '999px',
                    border: isSelected ? '1.5px solid #7928ca' : '1px solid #e2e8f0',
                    background: isSelected ? 'linear-gradient(135deg, #7928ca, #9333ea)' : '#ffffff',
                    color: isSelected ? '#ffffff' : '#475569',
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.15s'
                  }}
                >
                  {spec.labelBn.split(' ')[0]}
                </button>
              );
            })}
          </div>

        </div>

        {/* Results Counter & Active Filter Badge */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 0.25rem' }}>
          <div style={{ fontSize: '0.86rem', fontWeight: '800', color: '#1e1b4b' }}>
            খুঁজে পাওয়া চিকিৎসক: <span style={{ color: '#7928ca', fontSize: '1rem' }}>{filteredDoctors.length}</span> জন
          </div>

          {isFiltered && (
            <div style={{ fontSize: '0.76rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Filter size={13} color="#7928ca" />
              <span>
                ফিল্টার: {selectedDivision !== 'all' ? `বিভাগ (${selectedDivision}) ` : ''}
                {selectedDistrict !== 'all' ? `• জেলা (${selectedDistrict}) ` : ''}
                {selectedSpecialty !== 'all' ? `• ${SPECIALTIES_LIST.find(s => s.id === selectedSpecialty)?.labelBn} ` : ''}
              </span>
            </div>
          )}
        </div>

        {/* ========================================================
            DOCTOR RESULTS LIST / GRID
            ======================================================== */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto' }}>
          
          {/* EMPTY STATE */}
          {filteredDoctors.length === 0 ? (
            <div 
              style={{ 
                textAlign: 'center', 
                padding: '3rem 1.5rem', 
                background: '#f8fafc', 
                borderRadius: '20px', 
                border: '1.5px dashed #cbd5e1' 
              }}
            >
              <div 
                style={{ 
                  width: '60px', 
                  height: '60px', 
                  borderRadius: '50%', 
                  background: '#fee2e2', 
                  color: '#dc2626', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  margin: '0 auto 1rem auto' 
                }}
              >
                <Stethoscope size={28} />
              </div>
              <h4 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', marginBottom: '0.4rem' }}>
                এই লোকেশন ও স্পেশালিটির জন্য কোনো নিবন্ধিত চিকিৎসক পাওয়া যায়নি।
              </h4>
              <p style={{ fontSize: '0.85rem', color: '#64748b', maxWidth: '420px', margin: '0 auto 1.25rem auto', lineHeight: 1.5 }}>
                দয়া করে ফিল্টার রিসেট করুন অথবা অন্য কোনো জেলা / বিভাগ ও স্পেশালিটি নির্বাচন করে পুনরায় অনুসন্ধান করুন।
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="btn-primary-gradient"
                style={{
                  padding: '0.65rem 1.4rem',
                  fontSize: '0.88rem',
                  fontWeight: '800',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}
              >
                <RotateCcw size={15} />
                <span>সকল ফিল্টার রিসেট করুন</span>
              </button>
            </div>
          ) : (
            filteredDoctors.map((doc) => {
              return (
                <div
                  key={doc.id}
                  style={{
                    background: '#ffffff',
                    border: '1.5px solid #e2e8f0',
                    borderRadius: '20px',
                    padding: '1.25rem 1.35rem',
                    display: 'grid',
                    gridTemplateColumns: 'auto 1fr auto',
                    gap: '1.25rem',
                    alignItems: 'center',
                    transition: 'all 0.2s',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.03)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#7928ca';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(121, 40, 202, 0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#e2e8f0';
                    e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.03)';
                  }}
                >
                  {/* Doctor Profile Avatar */}
                  <div style={{ position: 'relative' }}>
                    <img 
                      src={doc?.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(doc?.name || 'Doctor')}`}
                      alt={doc?.name || 'Doctor'}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(doc?.name || 'Doctor')}`;
                      }}
                      style={{
                        width: '76px',
                        height: '76px',
                        borderRadius: '18px',
                        objectFit: 'cover',
                        border: '2px solid #f1f5f9',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                      }}
                    />
                    {doc.isOnline && (
                      <span 
                        title="অনলাইনে পরামর্শের জন্য উপলব্ধ"
                        style={{
                          position: 'absolute',
                          bottom: '-2px',
                          right: '-2px',
                          width: '14px',
                          height: '14px',
                          borderRadius: '50%',
                          background: '#10b981',
                          border: '2px solid #ffffff'
                        }}
                      />
                    )}
                  </div>

                  {/* Doctor Information Details */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    
                    {/* Top Row: Name & Verification */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <h4 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                        {doc.name}
                      </h4>
                      {doc.nameEn && (
                        <span style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: '600' }}>
                          ({doc.nameEn})
                        </span>
                      )}
                      {doc.isDemo ? (
                        <span 
                          style={{ 
                            background: '#fffbeb', 
                            color: '#b45309', 
                            border: '1px solid #fde68a',
                            padding: '0.15rem 0.5rem', 
                            borderRadius: '999px', 
                            fontSize: '0.7rem', 
                            fontWeight: '800'
                          }}
                        >
                          🧪 ডেমো ডাক্তার (Demo Profile)
                        </span>
                      ) : (
                        <span 
                          style={{ 
                            background: '#dcfce7', 
                            color: '#15803d', 
                            border: '1px solid #a7f3d0',
                            padding: '0.15rem 0.5rem', 
                            borderRadius: '999px', 
                            fontSize: '0.7rem', 
                            fontWeight: '800',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '3px'
                          }}
                        >
                          <CheckCircle2 size={12} />
                          <span>নিবন্ধিত চিকিৎসক (BMDC Verified)</span>
                        </span>
                      )}
                    </div>

                    {/* Qualifications & Specialty */}
                    <div style={{ fontSize: '0.84rem', fontWeight: '800', color: '#7928ca' }}>
                      {doc.specialty}
                    </div>

                    <div style={{ fontSize: '0.78rem', color: '#475569', fontWeight: '600' }}>
                      {doc.degree} • {doc.bmdcReg ? `রেজি: ${doc.bmdcReg}` : ''}
                    </div>

                    {/* Hospital & Location Details */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', fontSize: '0.78rem', color: '#64748b', marginTop: '0.15rem' }}>
                      
                      {doc.hospital && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          <Building2 size={13} color="#94a3b8" />
                          <span>{doc.hospital}</span>
                        </div>
                      )}

                      {(doc.district || doc.address || doc.location) && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#1e1b4b', fontWeight: '700' }}>
                          <MapPin size={13} color="#ef4444" />
                          <span>{doc.address || doc.district || doc.location}</span>
                        </div>
                      )}

                      {doc.consultationHours && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          <Clock size={13} color="#94a3b8" />
                          <span>{doc.consultationHours}</span>
                        </div>
                      )}

                    </div>

                    {/* Experience & Fee */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.2rem', fontSize: '0.78rem' }}>
                      {doc.experience && (
                        <span style={{ color: '#475569', fontWeight: '700' }}>
                          অভিজ্ঞতা: <span style={{ color: '#1e1b4b' }}>{doc.experience}</span>
                        </span>
                      )}
                      
                      {doc.rating && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '2px', color: '#d97706', fontWeight: '800' }}>
                          <Star size={13} fill="#d97706" color="#d97706" />
                          <span>{doc.rating}</span>
                          {doc.reviewsCount && <span style={{ color: '#94a3b8', fontWeight: '600' }}>({doc.reviewsCount})</span>}
                        </span>
                      )}

                      {doc.fee && (
                        <span style={{ color: '#059669', fontWeight: '900', background: '#d1fae5', padding: '0.15rem 0.5rem', borderRadius: '6px' }}>
                          ভিজিট ফি: {doc.fee}
                        </span>
                      )}
                    </div>

                  </div>

                  {/* Booking Action Button */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-end', justifyContent: 'center' }}>
                    <button
                      type="button"
                      onClick={() => {
                        if (onSelectDoctor) {
                          onSelectDoctor(doc);
                        }
                      }}
                      className="btn-primary-gradient"
                      style={{
                        padding: '0.65rem 1.15rem',
                        borderRadius: '12px',
                        fontSize: '0.85rem',
                        fontWeight: '800',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      <Calendar size={15} />
                      <span>অ্যাপয়েন্টমেন্ট নিন</span>
                    </button>

                    <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: '600' }}>
                      {doc.isOnline ? '✓ অনলাইন / চেম্বার বুকিং' : '✓ সরাসরি চেম্বার সিরিয়াল'}
                    </div>
                  </div>

                </div>
              );
            })
          )}

        </div>

      </div>
    </div>
  );
}
