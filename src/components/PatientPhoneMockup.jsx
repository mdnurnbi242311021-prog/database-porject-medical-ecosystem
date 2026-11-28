import React, { useState } from 'react';
import { 
  ShieldCheck, 
  QrCode, 
  Calendar, 
  FileText, 
  Pill, 
  Activity, 
  Heart, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  AlertCircle,
  Clock,
  User
} from 'lucide-react';

export default function PatientPhoneMockup({ onOpenHealthcareID }) {
  const [activeTab, setActiveTab] = useState('id'); // 'id', 'reports', 'meds', 'vitals'

  return (
    <section className="section-wrapper" style={{ position: 'relative' }}>
      <div className="app-container">
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.15fr',
            gap: '3.5rem',
            alignItems: 'center'
          }}
          className="phone-showcase-grid"
        >
          
          {/* =========================================================================
              LEFT COLUMN: ULTRA-REALISTIC 3D SMARTPHONE MOCKUP
              ========================================================================= */}
          <div 
            style={{
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              perspective: '1200px'
            }}
          >
            {/* Ambient Purple Backdrop Glow */}
            <div 
              style={{
                position: 'absolute',
                top: '15%',
                left: '20%',
                width: '320px',
                height: '320px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(168,85,247,0.35) 0%, rgba(236,72,153,0.2) 60%, transparent 80%)',
                filter: 'blur(45px)',
                zIndex: 0
              }}
            />

            {/* 3D Phone Body */}
            <div 
              style={{
                width: '320px',
                height: '630px',
                background: '#0f172a',
                borderRadius: '48px',
                padding: '12px',
                boxShadow: '0 30px 70px -15px rgba(109, 40, 217, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.2), inset 0 0 0 2px rgba(255, 255, 255, 0.1)',
                position: 'relative',
                zIndex: 2,
                transform: 'rotateY(-6deg) rotateX(4deg)',
                transition: 'transform 0.4s ease'
              }}
              className="phone-device"
            >
              {/* Phone Speaker & Dynamic Island Notch */}
              <div 
                style={{
                  position: 'absolute',
                  top: '20px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '90px',
                  height: '22px',
                  background: '#000000',
                  borderRadius: '20px',
                  zIndex: 20,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 10px'
                }}
              >
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#0891b2' }} />
                <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#334155' }} />
              </div>

              {/* Phone Inner Screen Display */}
              <div 
                style={{
                  width: '100%',
                  height: '100%',
                  background: '#f8fafc',
                  borderRadius: '38px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative'
                }}
              >
                {/* Status Bar */}
                <div 
                  style={{
                    padding: '12px 20px 8px 20px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.72rem',
                    fontWeight: '700',
                    color: '#0f172a',
                    zIndex: 10
                  }}
                >
                  <span>9:41</span>
                  <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.65rem' }}>5G</span>
                    <div style={{ width: '16px', height: '8px', border: '1px solid #0f172a', borderRadius: '2px', padding: '1px' }}>
                      <div style={{ width: '80%', height: '100%', background: '#10b981', borderRadius: '1px' }} />
                    </div>
                  </div>
                </div>

                {/* App Navigation Tabs on Phone */}
                <div 
                  style={{
                    padding: '0 12px 8px 12px',
                    display: 'flex',
                    gap: '4px',
                    background: '#ffffff',
                    borderBottom: '1px solid #e2e8f0'
                  }}
                >
                  {[
                    { id: 'id', label: 'ID কার্ড' },
                    { id: 'vitals', label: 'ভাইটালস' },
                    { id: 'reports', label: 'রিপোর্ট' },
                    { id: 'meds', label: 'ওষুধ' }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      style={{
                        flex: 1,
                        padding: '6px 2px',
                        border: 'none',
                        background: activeTab === tab.id ? '#f3e8ff' : 'transparent',
                        color: activeTab === tab.id ? '#7928ca' : '#64748b',
                        fontSize: '0.72rem',
                        fontWeight: activeTab === tab.id ? '800' : '600',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Phone Scrollable Screen Body */}
                <div style={{ flex: 1, padding: '14px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  
                  {/* TAB 1: HEALTHCARE ID & QR CODE */}
                  {activeTab === 'id' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {/* Smart Digital Card */}
                      <div 
                        style={{
                          background: 'linear-gradient(135deg, #7928ca 0%, #9333ea 60%, #ec4899 100%)',
                          borderRadius: '18px',
                          padding: '14px',
                          color: '#ffffff',
                          boxShadow: '0 10px 20px -4px rgba(121, 40, 202, 0.4)',
                          position: 'relative'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                          <span style={{ fontSize: '0.65rem', fontWeight: '800', letterSpacing: '0.05em' }}>DIGITAL HEALTHCARE ID</span>
                          <span style={{ fontSize: '0.58rem', background: 'rgba(255,255,255,0.25)', padding: '2px 6px', borderRadius: '4px' }}>BD CERTIFIED</span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                          <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <QrCode size={28} color="#1e1b4b" />
                          </div>
                          <div>
                            <div style={{ fontSize: '0.95rem', fontWeight: '800' }}>স্মার্ট স্বাস্থ্য প্রোফাইল</div>
                            <div style={{ fontSize: '0.68rem', opacity: 0.9, fontFamily: 'monospace' }}>ME-BD-XXXXXX</div>
                          </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '6px' }}>
                          <div>ব্লাড গ্রুপ: <strong>Verified</strong></div>
                          <div>স্ট্যাটাস: <strong>Active</strong></div>
                        </div>
                      </div>

                      {/* Quick Health Summary Tags */}
                      <div style={{ background: '#ffffff', borderRadius: '14px', padding: '10px', border: '1px solid #e2e8f0' }}>
                        <div style={{ fontSize: '0.72rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '6px' }}>জরুরি স্বাস্থ্য তথ্য:</div>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '0.62rem', background: '#fee2e2', color: '#dc2626', padding: '2px 6px', borderRadius: '4px', fontWeight: '700' }}>অ্যালার্জি প্রোফাইল সিঙ্কড</span>
                          <span style={{ fontSize: '0.62rem', background: '#d1fae5', color: '#065f46', padding: '2px 6px', borderRadius: '4px', fontWeight: '700' }}>ভ্যাকসিন রেকর্ড ভেরিফায়েড</span>
                        </div>
                      </div>

                      {/* Next Appointment Card */}
                      <div style={{ background: '#ffffff', borderRadius: '14px', padding: '10px', border: '1px solid #e2e8f0' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                          <Calendar size={13} color="#7928ca" />
                          <span style={{ fontSize: '0.7rem', fontWeight: '800', color: '#1e1b4b' }}>আসন্ন অ্যাপয়েন্টমেন্ট</span>
                        </div>
                        <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#334155' }}>BMDC বিশেষজ্ঞ চিকিৎসক</div>
                        <div style={{ fontSize: '0.65rem', color: '#64748b' }}>ডিজিটাল চেম্বার সিরিয়াল সিঙ্কড</div>
                      </div>
                    </div>
                  )}

                  {/* TAB 2: LIVE VITALS */}
                  {activeTab === 'vitals' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{ background: '#ffffff', borderRadius: '14px', padding: '12px', border: '1px solid #e2e8f0' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.7rem', color: '#64748b' }}>Heart Rate</span>
                          <Heart size={14} color="#ec4899" />
                        </div>
                        <div style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e1b4b' }}>72 <span style={{ fontSize: '0.7rem', color: '#ec4899' }}>bpm</span></div>
                        <span style={{ fontSize: '0.62rem', color: '#10b981', fontWeight: '700' }}>স্বাভাবিক রিদম ✓</span>
                      </div>

                      <div style={{ background: '#ffffff', borderRadius: '14px', padding: '12px', border: '1px solid #e2e8f0' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.7rem', color: '#64748b' }}>Blood Pressure</span>
                          <Activity size={14} color="#7928ca" />
                        </div>
                        <div style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e1b4b' }}>120/80 <span style={{ fontSize: '0.7rem', color: '#7928ca' }}>mmHg</span></div>
                        <span style={{ fontSize: '0.62rem', color: '#10b981', fontWeight: '700' }}>আইডিয়াল বিপি ✓</span>
                      </div>
                    </div>
                  )}

                  {/* TAB 3: REPORTS */}
                  {activeTab === 'reports' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{ background: '#ffffff', borderRadius: '14px', padding: '10px', border: '1px solid #e2e8f0' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#1e1b4b' }}>Complete Blood Count (CBC)</span>
                          <span style={{ fontSize: '0.6rem', color: '#059669', background: '#d1fae5', padding: '1px 5px', borderRadius: '4px' }}>Synced</span>
                        </div>
                        <div style={{ fontSize: '0.65rem', color: '#64748b' }}>১৫ মে, ২০২৫ • পপুলার ডায়াগনস্টিক</div>
                      </div>

                      <div style={{ background: '#ffffff', borderRadius: '14px', padding: '10px', border: '1px solid #e2e8f0' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#1e1b4b' }}>Lipid Profile Test</span>
                          <span style={{ fontSize: '0.6rem', color: '#059669', background: '#d1fae5', padding: '1px 5px', borderRadius: '4px' }}>Synced</span>
                        </div>
                        <div style={{ fontSize: '0.65rem', color: '#64748b' }}>০২ এপ্রিল, ২০২৫ • ল্যাবএইড</div>
                      </div>
                    </div>
                  )}

                  {/* TAB 4: MEDICATIONS */}
                  {activeTab === 'meds' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{ background: '#ffffff', borderRadius: '14px', padding: '10px', border: '1px solid #e2e8f0' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Pill size={14} color="#f59e0b" />
                          <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#1e1b4b' }}>Napa Extra 500mg</span>
                        </div>
                        <div style={{ fontSize: '0.65rem', color: '#64748b' }}>১+০+১ (খাওয়ার পর) • ৫ দিন</div>
                      </div>

                      <div style={{ background: '#ffffff', borderRadius: '14px', padding: '10px', border: '1px solid #e2e8f0' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Pill size={14} color="#7928ca" />
                          <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#1e1b4b' }}>Seclo 20mg</span>
                        </div>
                        <div style={{ fontSize: '0.65rem', color: '#64748b' }}>১+০+১ (খাওয়ার ৩০ মি. আগে)</div>
                      </div>
                    </div>
                  )}

                </div>

                {/* Phone Bottom Home Bar */}
                <div style={{ height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: '90px', height: '4px', background: '#94a3b8', borderRadius: '999px' }} />
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              RIGHT COLUMN: BENEFITS & CONTENT
              ========================================================================= */}
          <div>
            <h2 
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.1rem, 3.5vw, 3.1rem)',
                fontWeight: '900',
                color: '#1e1b4b',
                lineHeight: 1.2,
                marginBottom: '1.25rem'
              }}
            >
              আপনার সম্পূর্ণ স্বাস্থ্যসেবা <br />
              <span className="gradient-text-hero">এক ক্লিকে সুসংগঠিত</span>
            </h2>

            <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: 1.7, marginBottom: '2rem' }}>
              আপনার সম্পূর্ণ মেডিকেল তথ্য, রিপোর্ট, প্রেসক্রিপশন, অ্যাপয়েন্টমেন্ট এবং স্বাস্থ্য ইতিহাস এক জায়গায় নিরাপদভাবে সংরক্ষণ করুন।
            </p>

            {/* 4 Benefit Points */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
              {[
                { title: 'সম্পূর্ণ মেডিকেল রেকর্ড', desc: 'আজীবন স্বাস্থ্য ইতিহাস ক্লাউডে এনক্রিপ্ট' },
                { title: 'ডিজিটাল প্রেসক্রিপশন', desc: 'কিউআর কোড স্ক্যানে ওষুধ যাচাই ও রিফিল' },
                { title: 'স্বাস্থ্য রিপোর্ট ট্র্যাকিং', desc: 'ল্যাব থেকে সরাসরি স্বয়ংক্রিয় সিঙ্ক' },
                { title: 'নিরাপদ Healthcare ID', desc: 'একটি ইউনিক আইডিতে পুরো বাংলাদেশ কানেক্টেড' }
              ].map((b, idx) => (
                <div 
                  key={idx}
                  style={{
                    background: 'rgba(255, 255, 255, 0.85)',
                    padding: '1.1rem 1.25rem',
                    borderRadius: '16px',
                    border: '1px solid rgba(168, 85, 247, 0.15)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
                    <CheckCircle2 size={18} color="#10b981" />
                    <span style={{ fontSize: '0.98rem', fontWeight: '800', color: '#1e1b4b' }}>{b.title}</span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#64748b', paddingLeft: '1.6rem' }}>
                    {b.desc}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={onOpenHealthcareID}
              className="btn-primary-gradient"
            >
              <span>আপনার পোর্টাল দেখুন</span>
              <ArrowRight size={18} />
            </button>
          </div>

        </div>
      </div>

      <style>{`
        .phone-device:hover {
          transform: rotateY(0deg) rotateX(0deg) translateY(-8px) !important;
        }
        @media (max-width: 991px) {
          .phone-showcase-grid {
            grid-template-columns: 1fr !important;
            gap: 4rem !important;
          }
        }
      `}</style>
    </section>
  );
}
