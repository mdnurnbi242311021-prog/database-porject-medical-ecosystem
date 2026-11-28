import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  Search, 
  MapPin, 
  Clock, 
  Star, 
  Calendar, 
  CheckCircle2, 
  Stethoscope, 
  Building2, 
  ShieldCheck, 
  RotateCcw, 
  ChevronDown, 
  Check, 
  Filter 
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

export default function FindDoctorView() {
  const { bookAppointment, patient, registeredUsers } = useEcosystem();

  // Search Filter States
  const [nameQuery, setNameQuery] = useState('');
  const [selectedDivision, setSelectedDivision] = useState('all');
  const [selectedDistrict, setSelectedDistrict] = useState('all');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [bookingSuccess, setBookingSuccess] = useState(null);

  // Searchable District Dropdown
  const [isDistrictDropdownOpen, setIsDistrictDropdownOpen] = useState(false);
  const [districtSearchTerm, setDistrictSearchTerm] = useState('');
  const districtDropdownRef = useRef(null);

  // Close dropdown on click outside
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

  // Query Filtered Doctors
  const filteredDoctors = useMemo(() => {
    return queryDoctors(allDoctorSources, {
      name: nameQuery,
      division: selectedDivision,
      district: selectedDistrict,
      specialty: selectedSpecialty
    });
  }, [allDoctorSources, nameQuery, selectedDivision, selectedDistrict, selectedSpecialty]);

  // District options
  const availableDistricts = useMemo(() => {
    if (!selectedDivision || selectedDivision === 'all') {
      return ALL_64_DISTRICTS;
    }
    return getDistrictsByDivision(selectedDivision);
  }, [selectedDivision]);

  const filteredDistrictOptions = useMemo(() => {
    if (!districtSearchTerm.trim()) return availableDistricts;
    const q = districtSearchTerm.toLowerCase().trim();
    return availableDistricts.filter(d => 
      d.nameEn.toLowerCase().includes(q) || 
      d.nameBn.includes(q) || 
      d.id.toLowerCase().includes(q)
    );
  }, [availableDistricts, districtSearchTerm]);

  const handleResetFilters = () => {
    setNameQuery('');
    setSelectedDivision('all');
    setSelectedDistrict('all');
    setSelectedSpecialty('all');
    setDistrictSearchTerm('');
  };

  const handleBook = (doctor, slot) => {
    const nextDay = new Date();
    nextDay.setDate(nextDay.getDate() + 1);
    const dateFormatted = nextDay.toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' });

    const activePat = patient || {};
    const hid = activePat.healthcareId || 'ME-BD-PENDING';

    bookAppointment({
      doctorId: doctor.id || doctor.bmdcReg || doctor.bmdc || 'doc-01',
      doctorName: doctor.name,
      doctorSpecialty: doctor.specialty,
      doctorDegree: doctor.degree,
      date: dateFormatted,
      time: slot,
      type: doctor.isOnline ? 'ভিডিও কনসালটেশন' : 'চেম্বার কনসালটেশন',
      location: doctor.address || doctor.hospital || doctor.district || 'ঢাকা',
      fee: doctor.fee || 800,
      isOnline: !!doctor.isOnline,
      queueNo: `Q-0${Math.floor(Math.random() * 8) + 1}`,
      patientName: activePat.name || 'নিবন্ধিত রোগী',
      patientId: hid,
      patientHealthcareId: hid,
      patientPhone: activePat.phone || '',
      patientAge: activePat.age || '৩০',
      patientGender: activePat.gender || 'সাধারণ',
      patientBloodGroup: activePat.bloodGroup || 'N/A',
      symptoms: 'সাধারণ স্বাস্থ্য পরামর্শ ও চিকিৎসা'
    });

    setBookingSuccess(`ডাঃ ${doctor.name} এর সাথে ${dateFormatted} (${slot}) সিরিয়াল সফলভাবে নিশ্চিত হয়েছে! ✓`);
    setTimeout(() => setBookingSuccess(null), 4500);
  };

  const isFiltered = nameQuery || selectedDivision !== 'all' || selectedDistrict !== 'all' || selectedSpecialty !== 'all';

  return (
    <div style={{ padding: '0.5rem 0' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: '900', color: '#1e1b4b', marginBottom: '0.3rem' }}>
          ডাক্তার খুঁজুন ও অ্যাপয়েন্টমেন্ট বুক করুন
        </h2>
        <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
          বিএমডিসি ভেরিফায়েড বিশেষজ্ঞ চিকিৎসকদের সাথে সরাসরি চেম্বার ও ডিজিটাল পরামর্শ নিশ্চিত করুন।
        </p>
      </div>

      {bookingSuccess && (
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
          <span>{bookingSuccess}</span>
        </div>
      )}

      {/* Advanced Search & Multi-Criteria Filters Bar */}
      <div 
        style={{ 
          background: '#ffffff', 
          border: '1.5px solid #e2e8f0', 
          borderRadius: '20px', 
          padding: '1.25rem', 
          marginBottom: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.85rem',
          boxShadow: '0 4px 15px rgba(0,0,0,0.03)'
        }}
      >
        {/* Row 1: Doctor Name, Division, District */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
          
          {/* Name Query */}
          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>
              চিকিৎসকের নাম / BMDC নং
            </label>
            <div 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.45rem', 
                background: '#f8fafc', 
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
                style={{ width: '100%', border: 'none', background: 'transparent', outline: 'none', fontSize: '0.84rem', fontWeight: '600' }}
              />
            </div>
          </div>

          {/* Division Filter */}
          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>
              বিভাগ (Division)
            </label>
            <select
              value={selectedDivision}
              onChange={(e) => {
                setSelectedDivision(e.target.value);
                setSelectedDistrict('all');
                setDistrictSearchTerm('');
              }}
              style={{
                width: '100%',
                padding: '0.62rem 0.75rem',
                borderRadius: '12px',
                border: selectedDivision !== 'all' ? '1.5px solid #7928ca' : '1.5px solid #cbd5e1',
                background: '#f8fafc',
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

          {/* Searchable District Dropdown */}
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
                background: '#f8fafc',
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
                <span>{selectedDistrict === 'all' ? 'সকল জেলা (All Districts)' : selectedDistrict}</span>
              </div>
              <ChevronDown size={14} color="#64748b" style={{ transform: isDistrictDropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
            </button>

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
                  maxHeight: '250px',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden'
                }}
              >
                <div style={{ padding: '0.5rem', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Search size={13} color="#94a3b8" />
                  <input
                    type="text"
                    placeholder="জেলা সার্চ করুন..."
                    value={districtSearchTerm}
                    onChange={(e) => setDistrictSearchTerm(e.target.value)}
                    autoFocus
                    style={{ width: '100%', border: 'none', outline: 'none', fontSize: '0.8rem', fontWeight: '600' }}
                  />
                </div>

                <div style={{ overflowY: 'auto', flex: 1, padding: '0.25rem' }}>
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

          {/* Specialty Dropdown & Reset */}
          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>
              স্পেশালিটি (Specialty)
            </label>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                style={{
                  flex: 1,
                  padding: '0.62rem 0.75rem',
                  borderRadius: '12px',
                  border: selectedSpecialty !== 'all' ? '1.5px solid #7928ca' : '1.5px solid #cbd5e1',
                  background: '#f8fafc',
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

              {isFiltered && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  title="ফিল্টার রিসেট"
                  style={{
                    padding: '0.62rem 0.75rem',
                    borderRadius: '12px',
                    border: '1px solid #cbd5e1',
                    background: '#f8fafc',
                    color: '#dc2626',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <RotateCcw size={15} />
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Specialty Quick Filter Pills */}
        <div style={{ display: 'flex', gap: '0.4rem', overflowX: 'auto', paddingBottom: '2px' }}>
          {SPECIALTIES_LIST.slice(0, 8).map(s => {
            const isSelected = selectedSpecialty === s.id;
            return (
              <button
                key={s.id}
                onClick={() => setSelectedSpecialty(s.id)}
                style={{
                  padding: '0.32rem 0.75rem',
                  borderRadius: '999px',
                  border: isSelected ? '1.5px solid #7928ca' : '1px solid #e2e8f0',
                  background: isSelected ? 'linear-gradient(135deg, #7928ca, #9333ea)' : '#ffffff',
                  color: isSelected ? '#ffffff' : '#475569',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {s.labelBn.split(' ')[0]}
              </button>
            );
          })}
        </div>

      </div>

      {/* Results Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', padding: '0 0.25rem' }}>
        <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#1e1b4b' }}>
          উপলব্ধ চিকিৎসক: <span style={{ color: '#7928ca' }}>{filteredDoctors.length}</span> জন
        </div>
      </div>

      {/* Doctors Cards Grid */}
      {filteredDoctors.length === 0 ? (
        <div 
          style={{ 
            textAlign: 'center', 
            padding: '3rem 1.5rem', 
            background: '#ffffff', 
            borderRadius: '20px', 
            border: '1.5px dashed #cbd5e1' 
          }}
        >
          <div 
            style={{ 
              width: '56px', 
              height: '56px', 
              borderRadius: '50%', 
              background: '#fee2e2', 
              color: '#dc2626', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 1rem auto' 
            }}
          >
            <Stethoscope size={26} />
          </div>
          <h4 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', marginBottom: '0.4rem' }}>
            এই লোকেশন ও স্পেশালিটির জন্য কোনো নিবন্ধিত চিকিৎসক পাওয়া যায়নি।
          </h4>
          <p style={{ fontSize: '0.85rem', color: '#64748b', maxWidth: '420px', margin: '0 auto 1.25rem auto', lineHeight: 1.5 }}>
            দয়া করে অন্য কোনো জেলা বা স্পেশালিটি নির্বাচন করে পুনরায় অনুসন্ধান করুন।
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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
          {filteredDoctors.map(doc => (
            <div
              key={doc.id}
              style={{
                background: '#ffffff',
                borderRadius: '20px',
                border: '1px solid #e2e8f0',
                padding: '1.4rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.02)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem',
                transition: 'all 0.2s'
              }}
              className="doc-card"
            >
              <div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <img 
                    src={doc?.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(doc?.name || 'Doctor')}`} 
                    alt={doc?.name || 'Doctor'} 
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(doc?.name || 'Doctor')}`;
                    }}
                    style={{ width: '64px', height: '64px', borderRadius: '16px', objectFit: 'cover' }} 
                  />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.2rem' }}>
                      <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>{doc?.name || 'চিকিৎসক'}</h4>
                      {doc.isDemo ? (
                        <span style={{ fontSize: '0.66rem', background: '#fffbeb', color: '#b45309', border: '1px solid #fde68a', padding: '0.1rem 0.45rem', borderRadius: '6px', fontWeight: '800' }}>
                          🧪 ডেমো ডাক্তার (Demo Profile)
                        </span>
                      ) : (
                        <span style={{ fontSize: '0.66rem', background: '#ecfdf5', color: '#047857', border: '1px solid #a7f3d0', padding: '0.1rem 0.45rem', borderRadius: '6px', fontWeight: '800', display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                          <CheckCircle2 size={11} /> নিবন্ধিত চিকিৎসক (BMDC Verified)
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#7928ca', fontWeight: '700' }}>{doc?.specialty || 'স্পেশালিটি'}</div>
                    {doc.bmdcReg && (
                      <span style={{ fontSize: '0.68rem', background: '#f3e8ff', color: '#7928ca', padding: '0.1rem 0.4rem', borderRadius: '4px', fontWeight: '700', display: 'inline-block', marginTop: '0.2rem' }}>
                        BMDC: {doc.bmdcReg}
                      </span>
                    )}
                  </div>
                </div>

                <div style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: 1.5, marginBottom: '0.6rem' }}>
                  {doc.degree} • {doc.hospital || doc.chamber}
                </div>

                <div style={{ display: 'flex', gap: '0.85rem', fontSize: '0.75rem', color: '#475569', flexWrap: 'wrap' }}>
                  {(doc.address || doc.district || doc.location) && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#1e1b4b', fontWeight: '700' }}>
                      <MapPin size={13} color="#ef4444" />
                      <span>{doc.address || doc.district || doc.location}</span>
                    </div>
                  )}
                  {doc.consultationHours && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Clock size={13} color="#64748b" />
                      <span>{doc.consultationHours}</span>
                    </div>
                  )}
                </div>
              </div>

              <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ fontSize: '1.15rem', fontWeight: '800', color: '#1e1b4b' }}>{doc.fee}</span>
                  <span style={{ fontSize: '0.72rem', color: '#64748b' }}> / ভিজিট ফি</span>
                </div>

                {/* Slot Pickers */}
                <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                  {(doc.slots || ['০৫:৩০ PM', '০৬:০০ PM', '০৬:৩০ PM']).slice(0, 3).map((slot, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleBook(doc, slot)}
                      style={{
                        background: '#f8fafc',
                        border: '1px solid #cbd5e1',
                        borderRadius: '8px',
                        padding: '0.3rem 0.55rem',
                        fontSize: '0.72rem',
                        fontWeight: '700',
                        color: '#334155',
                        cursor: 'pointer'
                      }}
                      className="doc-slot-btn"
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <style>{`
        .doc-slot-btn:hover {
          background: #7928ca !important;
          color: #ffffff !important;
          border-color: #7928ca !important;
        }
        .doc-card:hover {
          border-color: #c084fc;
          box-shadow: 0 10px 25px rgba(109, 40, 217, 0.08);
        }
      `}</style>
    </div>
  );
}
