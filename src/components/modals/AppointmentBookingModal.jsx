import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, CheckCircle2, Stethoscope, ArrowRight, MapPin, Building2 } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { INITIAL_VERIFIED_DOCTORS } from '../../data/doctorsRegistry';

export default function AppointmentBookingModal({ isOpen, onClose, initialDoctor = null }) {
  const { patient, currentUser, registeredUsers, bookAppointment } = useEcosystem();

  // Consolidate doctor list
  const doctorList = React.useMemo(() => {
    const dynamicDocs = (registeredUsers || []).filter(u => u.role === 'doctor' || (u.role && u.role.toLowerCase() === 'doctor')).map(doc => {
      const isDemo = Boolean(doc.isDemo || doc.is_demo || (doc.id && String(doc.id).includes('demo')) || doc.phone === '01819000002' || doc.bmdcReg === 'BMDC-88412');
      return {
        ...doc,
        isDemo
      };
    });
    const combined = [...INITIAL_VERIFIED_DOCTORS.map(d => ({ ...d, isDemo: true }))];
    dynamicDocs.forEach(d => {
      if (!combined.some(m => m.id === d.id)) {
        combined.unshift(d);
      }
    });
    return combined;
  }, [registeredUsers]);

  const [selectedDoc, setSelectedDoc] = useState(initialDoctor || doctorList[0] || INITIAL_VERIFIED_DOCTORS[0]);
  const [selectedDate, setSelectedDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [selectedSlot, setSelectedSlot] = useState('০৫:৩০ PM');
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookedDetails, setBookedDetails] = useState(null);

  // Sync initialDoctor when opened or prop changes
  useEffect(() => {
    if (initialDoctor) {
      setSelectedDoc(initialDoctor);
      if (initialDoctor.slots && initialDoctor.slots.length > 0) {
        setSelectedSlot(initialDoctor.slots[0]);
      }
    } else if (doctorList.length > 0) {
      setSelectedDoc(doctorList[0]);
    }
  }, [initialDoctor, doctorList, isOpen]);

  if (!isOpen) return null;

  const safeDoc = selectedDoc || doctorList[0] || {
    id: 'doc-registered',
    name: 'নিবন্ধিত বিশেষজ্ঞ চিকিৎসক',
    specialty: 'জেনারেল মেডিসিন ও স্বাস্থ্যসেবা',
    degree: 'MBBS',
    hospital: 'মেডিকেল স্পেশালাইজড চেম্বার',
    address: 'ঢাকা',
    fee: '৳৮০০',
    slots: ['০৫:০০ PM', '০৫:৩০ PM', '০৬:০০ PM', '০৬:৩০ PM', '০৭:০০ PM']
  };

  const currentPatientName = currentUser?.name || patient?.name || 'রোগীর নাম';
  const currentPatientId = currentUser?.healthcareId || patient?.healthcareId || 'ME-BD-PENDING';

  const handleSubmit = (e) => {
    e.preventDefault();

    const appointmentRecord = {
      id: `apt-${Date.now()}`,
      doctorName: safeDoc?.name || 'ডাঃ তানভীর আহমেদ',
      doctorSpecialty: safeDoc?.specialty || 'জেনারেল ফিজিশিয়ান',
      doctorDegree: safeDoc?.degree || safeDoc?.degrees || 'MBBS',
      hospital: safeDoc?.hospital || safeDoc?.chamber || 'মেডিকেল ইকোসিস্টেম কেয়ার',
      location: safeDoc?.address || safeDoc?.district || 'ঢাকা',
      fee: safeDoc?.fee || safeDoc?.visitingFee || '৳৮০০',
      date: selectedDate,
      time: selectedSlot,
      patientName: currentPatientName,
      patientId: currentPatientId,
      status: 'Upcoming',
      isOnline: safeDoc?.isOnline || false,
      bmdcReg: safeDoc?.bmdcReg || ''
    };

    if (bookAppointment) {
      bookAppointment(appointmentRecord);
    }

    setBookedDetails(appointmentRecord);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 2800);
  };

  const slots = safeDoc?.slots && safeDoc.slots.length > 0 
    ? safeDoc.slots 
    : ['০৪:৩০ PM', '০৫:০০ PM', '০৫:৩০ PM', '০৬:০০ PM', '০৬:৩০ PM', '০৭:০০ PM'];

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 1300 }}>
      <div 
        className="modal-content glass-card" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '640px', width: '95%', padding: '2.2rem', borderRadius: '24px', background: '#ffffff' }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem' }}>
          <div>
            <span style={{ background: 'rgba(121, 40, 202, 0.1)', color: '#7928ca', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800' }}>
              তাত্ক্ষণিক শিডিউলিং
            </span>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0 0' }}>
              ডাক্তার অ্যাপয়েন্টমেন্ট বুকিং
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

        {isSuccess ? (
          <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <div 
              style={{
                width: '68px',
                height: '68px',
                borderRadius: '50%',
                background: '#dcfce7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem auto'
              }}
            >
              <CheckCircle2 size={40} color="#16a34a" />
            </div>
            <h4 style={{ fontSize: '1.4rem', fontWeight: '900', color: '#1e1b4b', marginBottom: '0.5rem' }}>
              অ্যাপয়েন্টমেন্ট সফলভাবে নিশ্চিত হয়েছে!
            </h4>
            <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: 1.5 }}>
              <strong>{bookedDetails?.doctorName}</strong> ({bookedDetails?.doctorSpecialty})<br />
              📅 তারিখ: {bookedDetails?.date} • ⏰ সময়: {bookedDetails?.time}
            </p>
            <div style={{ marginTop: '1rem', background: '#f8fafc', padding: '0.75rem', borderRadius: '12px', fontSize: '0.8rem', color: '#334155' }}>
              রোগী: {bookedDetails?.patientName} ({bookedDetails?.patientId}) • ফি: {bookedDetails?.fee}
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            
            {/* Selected Doctor Summary Card */}
            <div 
              style={{ 
                background: '#f8fafc', 
                border: '1.5px solid #e2e8f0', 
                borderRadius: '16px', 
                padding: '1rem',
                display: 'flex',
                gap: '1rem',
                alignItems: 'center'
              }}
            >
              {safeDoc?.avatar ? (
                <img 
                  src={safeDoc.avatar}
                  alt={safeDoc?.name || 'Doctor'}
                  style={{ width: '56px', height: '56px', borderRadius: '14px', objectFit: 'cover' }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(safeDoc?.name || 'D')}`;
                  }}
                />
              ) : (
                <div 
                  style={{ 
                    width: '56px', 
                    height: '56px', 
                    borderRadius: '14px', 
                    background: 'linear-gradient(135deg, #7928ca, #9333ea)', 
                    color: '#ffffff', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    fontWeight: '900', 
                    fontSize: '1.4rem' 
                  }}
                >
                  {(safeDoc?.name || 'D').charAt(0)}
                </div>
              )}

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.15rem' }}>
                  <span style={{ fontSize: '1rem', fontWeight: '900', color: '#1e1b4b' }}>
                    {safeDoc?.name || 'চিকিৎসকের নাম'}
                  </span>
                  {safeDoc?.isDemo ? (
                    <span style={{ fontSize: '0.65rem', background: '#fffbeb', color: '#b45309', border: '1px solid #fde68a', padding: '0.1rem 0.4rem', borderRadius: '6px', fontWeight: '800' }}>
                      🧪 ডেমো ডাক্তার
                    </span>
                  ) : (
                    <span style={{ fontSize: '0.65rem', background: '#ecfdf5', color: '#047857', border: '1px solid #a7f3d0', padding: '0.1rem 0.4rem', borderRadius: '6px', fontWeight: '800' }}>
                      ✓ BMDC Verified
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '0.8rem', fontWeight: '700', color: '#7928ca' }}>
                  {safeDoc?.specialty || 'স্পেশালিটি'}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.6rem', marginTop: '0.2rem' }}>
                  <span>{safeDoc?.hospital || safeDoc?.chamber || 'চেম্বার'}</span>
                  <span>• {safeDoc?.address || safeDoc?.district || 'বাংলাদেশ'}</span>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.95rem', fontWeight: '900', color: '#059669' }}>
                  {safeDoc?.fee || safeDoc?.visitingFee || '৳৮০০'}
                </div>
                <div style={{ fontSize: '0.7rem', color: '#64748b' }}>
                  ভিজিট ফি
                </div>
              </div>
            </div>

            {/* Change Doctor Dropdown */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                চিকিৎসক পরিবর্তন করুন (যদি প্রয়োজন হয়):
              </label>
              <select 
                value={safeDoc?.id || ''}
                onChange={(e) => {
                  const doc = doctorList.find(d => d.id === e.target.value) || doctorList[0];
                  if (doc) {
                    setSelectedDoc(doc);
                    if (doc.slots && doc.slots.length > 0) {
                      setSelectedSlot(doc.slots[0]);
                    }
                  }
                }}
                style={{
                  width: '100%',
                  padding: '0.7rem',
                  borderRadius: '12px',
                  border: '1.5px solid #cbd5e1',
                  fontSize: '0.88rem',
                  fontWeight: '600',
                  background: '#ffffff',
                  outline: 'none'
                }}
              >
                {doctorList.map(doc => (
                  <option key={doc.id} value={doc.id}>
                    {doc.name} — {doc.specialty} {doc.isDemo ? '🧪 [ডেমো ডাক্তার]' : '✓ [BMDC Verified]'} ({doc.district || doc.address || 'ঢাকা'}) • {doc.fee}
                  </option>
                ))}
              </select>
            </div>

            {/* Date & Slot Pickers */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                  অ্যাপয়েন্টমেন্টের তারিখ:
                </label>
                <input 
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  required
                  style={{
                    width: '100%',
                    padding: '0.7rem',
                    borderRadius: '12px',
                    border: '1.5px solid #cbd5e1',
                    fontSize: '0.88rem',
                    fontWeight: '600',
                    outline: 'none'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                  সময় স্লট:
                </label>
                <select
                  value={selectedSlot}
                  onChange={(e) => setSelectedSlot(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.7rem',
                    borderRadius: '12px',
                    border: '1.5px solid #cbd5e1',
                    fontSize: '0.88rem',
                    fontWeight: '700',
                    color: '#7928ca',
                    background: '#ffffff',
                    outline: 'none'
                  }}
                >
                  {slots.map((s, idx) => (
                    <option key={idx} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Patient Name and Healthcare ID */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                রোগীর তথ্য (Healthcare ID সংবলিত):
              </label>
              <div 
                style={{
                  background: '#f1f5f9',
                  padding: '0.75rem 1rem',
                  borderRadius: '12px',
                  fontSize: '0.88rem',
                  fontWeight: '700',
                  color: '#1e1b4b',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <User size={16} color="#7928ca" />
                <span>{currentPatientName} • {currentPatientId}</span>
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary-gradient"
              style={{
                width: '100%',
                padding: '0.85rem',
                fontSize: '0.98rem',
                fontWeight: '900',
                marginTop: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
            >
              <span>অ্যাপয়েন্টমেন্ট বুকিং নিশ্চিত করুন</span>
              <ArrowRight size={18} />
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
