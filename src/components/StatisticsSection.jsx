import React from 'react';
import { Users, UserCheck, Building2, FlaskConical, Droplet, FileCheck2, ShieldCheck, Pill } from 'lucide-react';
import { useEcosystem } from '../context/EcosystemContext';

export default function StatisticsSection() {
  const { 
    registeredUsers = [], 
    hospitalBeds = [], 
    testRequests = [], 
    prescriptions = [], 
    uploadedDocuments = [] 
  } = useEcosystem();

  const realPatientCount = (registeredUsers || []).filter(u => u.role === 'patient').length;
  const realDoctorCount = (registeredUsers || []).filter(u => u.role === 'doctor').length;
  const realHospitalCount = (registeredUsers || []).filter(u => u.role === 'hospital').length;
  const realDiagnosticCount = (registeredUsers || []).filter(u => u.role === 'diagnostic').length;
  const realPharmacyCount = (registeredUsers || []).filter(u => u.role === 'pharmacy').length;
  const realDonorCount = (registeredUsers || []).filter(u => u.role === 'blood').length;
  const realRecordsCount = (prescriptions?.length || 0) + (testRequests?.length || 0) + (uploadedDocuments?.length || 0);
  const liveBedCount = hospitalBeds?.length || 0;

  const stats = [
    {
      value: `${realPatientCount}`,
      label: 'নিবন্ধিত রোগী',
      subtext: 'Registered Patients',
      icon: Users,
      color: '#7928ca',
      bg: '#f3e8ff'
    },
    {
      value: `${realDoctorCount}`,
      label: 'নিবন্ধিত ডাক্তার',
      subtext: 'Registered Doctors',
      icon: UserCheck,
      color: '#ec4899',
      bg: '#fce7f3'
    },
    {
      value: `${realHospitalCount}`,
      label: 'সংযুক্ত হাসপাতাল',
      subtext: 'Registered Hospitals',
      icon: Building2,
      color: '#10b981',
      bg: '#d1fae5'
    },
    {
      value: `${realDiagnosticCount}`,
      label: 'ডায়াগনস্টিক ল্যাব',
      subtext: 'Diagnostic Labs',
      icon: FlaskConical,
      color: '#06b6d4',
      bg: '#cffafe'
    },
    {
      value: `${realDonorCount}`,
      label: 'নিবন্ধিত রক্তদাতা',
      subtext: 'Registered Donors',
      icon: Droplet,
      color: '#ef4444',
      bg: '#fee2e2'
    },
    {
      value: `${realRecordsCount}`,
      label: 'মোট স্বাস্থ্য রেকর্ড',
      subtext: 'Total Clinical Records',
      icon: FileCheck2,
      color: '#6366f1',
      bg: '#e0e7ff'
    }
  ];

  return (
    <section className="section-wrapper">
      <div className="app-container">
        
        <div 
          className="glass-card"
          style={{
            padding: '3.5rem 2.5rem',
            background: 'rgba(255, 255, 255, 0.94)',
            border: '1px solid rgba(255, 255, 255, 0.95)',
            boxShadow: '0 20px 45px -10px rgba(109, 40, 217, 0.12)'
          }}
        >
          {/* Header */}
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem auto' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
              <span className="demo-tag" style={{ background: '#ecfdf5', color: '#059669' }}>
                <ShieldCheck size={13} />
                লাইভ ডাটাবেজ মেট্রিক্স (Live Database Statistics)
              </span>
            </div>
            <h2 style={{ fontSize: '2.2rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.75rem' }}>
              ইকোসিস্টেমের <span className="gradient-text-hero">প্রকৃত লাইভ পরিসংখ্যান</span>
            </h2>
            <p style={{ fontSize: '1rem', color: '#64748b' }}>
              আমাদের নেটওয়ার্কে নিবন্ধিত প্রকৃত রোগী, ডাক্তার, হাসপাতাল ও রক্তদাতার লাইভ হিসাব।
            </p>
          </div>

          {/* 6 Real Database Stats Grid */}
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '1.5rem'
            }}
          >
            {stats.map((s, idx) => {
              const IconC = s.icon;
              return (
                <div 
                  key={idx}
                  style={{
                    background: '#f8fafc',
                    borderRadius: '20px',
                    padding: '1.75rem 1.25rem',
                    textAlign: 'center',
                    border: '1px solid #e2e8f0',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = `0 12px 25px -5px ${s.color}25`;
                    e.currentTarget.style.borderColor = s.color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.borderColor = '#e2e8f0';
                  }}
                >
                  <div 
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '16px',
                      background: s.bg,
                      color: s.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '0.5rem'
                    }}
                  >
                    <IconC size={26} />
                  </div>

                  <div 
                    style={{
                      fontSize: '2.2rem',
                      fontWeight: '900',
                      color: '#1e1b4b',
                      lineHeight: 1,
                      fontFamily: 'var(--font-display)'
                    }}
                  >
                    {s.value}
                  </div>

                  <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#1e1b4b' }}>
                    {s.label}
                  </div>

                  <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: '600' }}>
                    {s.subtext}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
