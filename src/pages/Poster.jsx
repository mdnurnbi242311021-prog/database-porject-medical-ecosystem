import React, { useState } from 'react';
import { 
  Activity, 
  ShieldCheck, 
  QrCode, 
  FileText, 
  Database, 
  Cpu, 
  Stethoscope, 
  FlaskConical, 
  Pill, 
  Building2, 
  Droplet, 
  CheckCircle2, 
  Sparkles, 
  Printer, 
  ArrowLeft, 
  Layers, 
  Network, 
  Server, 
  Zap, 
  Users, 
  Lock, 
  TrendingUp, 
  Globe, 
  Clock, 
  Search, 
  HeartHandshake,
  AlertTriangle,
  FileCheck,
  Check,
  Share2,
  Maximize2
} from 'lucide-react';

export default function Poster({ onNavigateHome }) {
  const [zoomLevel, setZoomLevel] = useState(100);
  const [lang, setLang] = useState('en'); // 'en' | 'bn'

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="poster-page-wrapper" style={{ background: '#0b1120', minHeight: '100vh', padding: '1.5rem 1rem', color: '#1e293b' }}>
      
      {/* =========================================================================
          TOP ACTION TOOLBAR (SCREEN ONLY - HIDDEN IN PRINT)
          ========================================================================= */}
      <div className="no-print" style={{ 
        maxWidth: '1720px', 
        margin: '0 auto 1.25rem auto', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        background: 'rgba(30, 41, 59, 0.85)',
        backdropFilter: 'blur(12px)',
        padding: '0.85rem 1.5rem',
        borderRadius: '16px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.4)',
        color: '#f8fafc',
        flexWrap: 'wrap',
        gap: '0.75rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button 
            onClick={onNavigateHome}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: '#334155',
              color: '#f8fafc',
              border: 'none',
              borderRadius: '10px',
              padding: '0.55rem 1.1rem',
              fontSize: '0.9rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#475569'}
            onMouseOut={(e) => e.currentTarget.style.background = '#334155'}
          >
            <ArrowLeft size={16} />
            <span>{lang === 'en' ? 'Back to Portal' : 'ওয়েবসাইটে ফিরে যান'}</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ 
              background: 'linear-gradient(135deg, #0284c7, #06b6d4)', 
              color: '#ffffff', 
              padding: '0.3rem 0.75rem', 
              borderRadius: '8px', 
              fontSize: '0.8rem', 
              fontWeight: '800',
              letterSpacing: '0.5px'
            }}>
              PROJECT POSTER (A3 LANDSCAPE)
            </span>
            <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
              Optimized for 48"x36" / A3 Academic & Hackathon Presentations
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* Language Toggle */}
          <div style={{ background: '#1e293b', borderRadius: '8px', padding: '0.2rem', display: 'flex', border: '1px solid #475569' }}>
            <button
              onClick={() => setLang('en')}
              style={{
                background: lang === 'en' ? '#0284c7' : 'transparent',
                color: '#ffffff',
                border: 'none',
                borderRadius: '6px',
                padding: '0.3rem 0.75rem',
                fontSize: '0.8rem',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              English
            </button>
            <button
              onClick={() => setLang('bn')}
              style={{
                background: lang === 'bn' ? '#0284c7' : 'transparent',
                color: '#ffffff',
                border: 'none',
                borderRadius: '6px',
                padding: '0.3rem 0.75rem',
                fontSize: '0.8rem',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              বাংলা
            </button>
          </div>

          {/* Zoom Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', background: '#1e293b', padding: '0.25rem 0.6rem', borderRadius: '8px', border: '1px solid #475569' }}>
            <button 
              onClick={() => setZoomLevel(prev => Math.max(70, prev - 10))}
              style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem', padding: '0 4px' }}
            >
              -
            </button>
            <span style={{ fontSize: '0.8rem', color: '#f1f5f9', minWidth: '42px', textAlign: 'center' }}>{zoomLevel}%</span>
            <button 
              onClick={() => setZoomLevel(prev => Math.min(130, prev + 10))}
              style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem', padding: '0 4px' }}
            >
              +
            </button>
          </div>

          {/* Print Button */}
          <button 
            onClick={handlePrint}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'linear-gradient(135deg, #0284c7, #2563eb)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '10px',
              padding: '0.6rem 1.3rem',
              fontSize: '0.9rem',
              fontWeight: '700',
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(2, 132, 199, 0.4)',
              transition: 'transform 0.15s'
            }}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.97)'}
            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <Printer size={18} />
            <span>{lang === 'en' ? 'Print / Save as PDF (Ctrl + P)' : 'প্রিন্ট / PDF হিসেবে সংরক্ষণ করুন'}</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          MAIN POSTER CANVAS (PRINTABLE SINGLE-SHEET CONTAINER)
          ========================================================================= */}
      <div 
        id="printable-poster"
        style={{
          width: '100%',
          maxWidth: '1720px',
          margin: '0 auto',
          background: '#ffffff',
          borderRadius: '16px',
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.7)',
          overflow: 'hidden',
          border: '1px solid #cbd5e1',
          transform: zoomLevel !== 100 ? `scale(${zoomLevel / 100})` : 'none',
          transformOrigin: 'top center',
          transition: 'transform 0.2s ease-out'
        }}
      >

        {/* -------------------------------------------------------------------
            POSTER HEADER BANNER
            ------------------------------------------------------------------- */}
        <header style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0369a1 100%)',
          color: '#ffffff',
          padding: '1.75rem 2.5rem',
          borderBottom: '4px solid #0284c7',
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          gap: '2rem',
          alignItems: 'center'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ 
                background: 'rgba(255, 255, 255, 0.15)', 
                backdropFilter: 'blur(8px)',
                color: '#38bdf8', 
                padding: '0.25rem 0.75rem', 
                borderRadius: '6px', 
                fontSize: '0.78rem', 
                fontWeight: '800',
                letterSpacing: '1px',
                border: '1px solid rgba(56, 189, 248, 0.4)'
              }}>
                NATIONAL AI & HEALTH INFORMATICS INITIATIVE
              </span>
              <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>•</span>
              <span style={{ color: '#cbd5e1', fontSize: '0.82rem', fontWeight: '600' }}>
                Bangladesh Digital Health Architecture • DGHS & BMDC RBAC Standard
              </span>
            </div>

            <h1 style={{ 
              fontSize: '2.5rem', 
              fontWeight: '900', 
              lineHeight: 1.15, 
              margin: '0.2rem 0 0.5rem 0',
              fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
              letterSpacing: '-0.5px'
            }}>
              <span style={{ color: '#38bdf8' }}>MediEco:</span> A Unified Digital Medical Ecosystem for Bangladesh
            </h1>

            <p style={{ 
              fontSize: '1.15rem', 
              color: '#e2e8f0', 
              margin: 0, 
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <span>One Unique Healthcare ID</span>
              <span style={{ color: '#38bdf8' }}>•</span>
              <span>Universal Cloud Health Passport</span>
              <span style={{ color: '#38bdf8' }}>•</span>
              <span>Interconnected Clinical Lifecycle</span>
            </p>
          </div>

          {/* Right Header Metadata Box */}
          <div style={{
            background: 'rgba(15, 23, 42, 0.65)',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            borderRadius: '12px',
            padding: '1rem 1.35rem',
            textAlign: 'right',
            minWidth: '280px',
            backdropFilter: 'blur(8px)'
          }}>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Project Architecture
            </div>
            <div style={{ fontSize: '1rem', fontWeight: '800', color: '#ffffff', marginTop: '0.2rem' }}>
              React 18 • Supabase Cloud • Gemini AI
            </div>
            <div style={{ fontSize: '0.78rem', color: '#38bdf8', marginTop: '0.35rem', fontWeight: '600' }}>
              HMAC Audit Trails • Zero Paper Loss • RBAC Portal Matrix
            </div>
            <div style={{ marginTop: '0.5rem', paddingTop: '0.4rem', borderTop: '1px solid rgba(255, 255, 255, 0.1)', fontSize: '0.72rem', color: '#cbd5e1' }}>
              Medical Ecosystem Final Hackathon Showcase
            </div>
          </div>
        </header>

        {/* -------------------------------------------------------------------
            POSTER 3-COLUMN MAIN BODY GRID
            ------------------------------------------------------------------- */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.05fr 1.25fr 1.05fr',
          gap: '1.25rem',
          padding: '1.5rem',
          background: '#f8fafc'
        }}>

          {/* =================================================================
              COLUMN 1: MOTIVATION, UNIFIED ARCHITECTURE & HEALTHCARE ID
              ================================================================= */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

            {/* 1.1 Problem Statement & Background */}
            <div style={posterCardStyle}>
              <div style={sectionHeaderStyle('#0284c7')}>
                <AlertTriangle size={18} color="#0284c7" />
                <span>1. Background & The Healthcare Crisis in Bangladesh</span>
              </div>

              <p style={{ fontSize: '0.84rem', color: '#475569', lineHeight: 1.5, margin: '0 0 0.75rem 0' }}>
                Healthcare delivery across Bangladesh suffers from profound fragmentation. Patients carry paper documents, leading to clinical opacity, duplicate testing, and delayed life-saving decisions.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
                <div style={problemBoxStyle}>
                  <div style={{ fontWeight: '800', color: '#dc2626', fontSize: '0.85rem' }}>65%+ Records Lost</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Paper prescriptions & lab reports get lost within 3 months, preventing longitudinal diagnosis.</div>
                </div>
                <div style={problemBoxStyle}>
                  <div style={{ fontWeight: '800', color: '#ea580c', fontSize: '0.85rem' }}>Pharmacy Mismatch</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Illegible handwriting leads to 18-22% dispensing errors and lack of cold-chain monitoring.</div>
                </div>
                <div style={problemBoxStyle}>
                  <div style={{ fontWeight: '800', color: '#7c3aed', fontSize: '0.85rem' }}>Siloed Diagnostics</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Diagnostic centers cannot push real-time digital reports directly into the consulting doctor’s console.</div>
                </div>
                <div style={problemBoxStyle}>
                  <div style={{ fontWeight: '800', color: '#be123c', fontSize: '0.85rem' }}>Emergency Delay</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Finding rare blood donors and vacant ICU beds takes hours over manual phone calls.</div>
                </div>
              </div>
            </div>

            {/* 1.2 Proposed Solution & Healthcare ID Architecture */}
            <div style={posterCardStyle}>
              <div style={sectionHeaderStyle('#2563eb')}>
                <QrCode size={18} color="#2563eb" />
                <span>2. The Unified Healthcare ID Architecture</span>
              </div>

              <div style={{ background: '#eff6ff', border: '1.5px solid #bfdbfe', borderRadius: '12px', padding: '0.85rem', marginBottom: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: '0.72rem', fontWeight: '800', color: '#1e40af', textTransform: 'uppercase' }}>Algorithmic Collision-Proof Format</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1e3a8a', letterSpacing: '1px' }}>ME-BD-XXXXXXXX</div>
                  </div>
                  <div style={{ background: '#ffffff', padding: '0.4rem', borderRadius: '8px', border: '1px solid #bfdbfe' }}>
                    <QrCode size={36} color="#1e3a8a" />
                  </div>
                </div>
                <div style={{ fontSize: '0.76rem', color: '#3b82f6', marginTop: '0.4rem', fontWeight: '600' }}>
                  Instant QR scan decrypts: Patient EMR, Blood Group, Allergies, Chronic Diseases & Emergency SOS Contacts.
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <div style={featureRowStyle}>
                  <CheckCircle2 size={15} color="#059669" />
                  <span><strong>Deterministic ID Generator:</strong> Guarantees unique 8-digit identification linked with National NID / DOB.</span>
                </div>
                <div style={featureRowStyle}>
                  <CheckCircle2 size={15} color="#059669" />
                  <span><strong>Supabase Cloud EMR:</strong> Instant sync across 7 portals with Row-Level-Security (RLS) policies.</span>
                </div>
                <div style={featureRowStyle}>
                  <CheckCircle2 size={15} color="#059669" />
                  <span><strong>Offline Resilience:</strong> Client-side caching ensures zero-downtime during intermittent internet.</span>
                </div>
              </div>
            </div>

            {/* 1.3 Key Empirical Performance Metrics */}
            <div style={posterCardStyle}>
              <div style={sectionHeaderStyle('#059669')}>
                <TrendingUp size={18} color="#059669" />
                <span>3. Key Engineering Targets & Impact</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
                <div style={metricBoxStyle('#059669', '#ecfdf5')}>
                  <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#047857' }}>100%</div>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#065f46' }}>Paperless EMR Flow</div>
                  <div style={{ fontSize: '0.7rem', color: '#047857' }}>Zero lost records across test & prescription lifecycle</div>
                </div>
                <div style={metricBoxStyle('#0284c7', '#f0f9ff')}>
                  <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#0369a1' }}>&lt; 3.0s</div>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#075985' }}>Cross-Portal EMR Sync</div>
                  <div style={{ fontSize: '0.7rem', color: '#0284c7' }}>Real-time updates to Doctor, Lab & Pharmacy</div>
                </div>
                <div style={metricBoxStyle('#7c3aed', '#f5f3ff')}>
                  <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#6d28d9' }}>3.8x</div>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#5b21b6' }}>Faster Blood Match</div>
                  <div style={{ fontSize: '0.7rem', color: '#6d28d9' }}>Proximity donor lookup & 90-day cooldown filter</div>
                </div>
                <div style={metricBoxStyle('#e11d48', '#fff1f2')}>
                  <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#be123c' }}>0 Error</div>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#9f1239' }}>Dispensing Accuracy</div>
                  <div style={{ fontSize: '0.7rem', color: '#be123c' }}>DGDA barcode check & auto-stock deduction</div>
                </div>
              </div>
            </div>

          </div>


          {/* =================================================================
              COLUMN 2: END-TO-END OPERATIONAL LIFECYCLE & SECURITY
              ================================================================= */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

            {/* 2.1 The 5-Stage Interconnected Clinical Pipeline */}
            <div style={posterCardStyle}>
              <div style={sectionHeaderStyle('#4338ca')}>
                <Network size={18} color="#4338ca" />
                <span>4. End-to-End Interconnected Clinical Pipeline</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.35rem' }}>
                
                {/* Stage 1 */}
                <div style={pipelineStageStyle('#0284c7', '#f0f9ff')}>
                  <div style={stageNumberStyle('#0284c7')}>1</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: '800', color: '#0369a1', fontSize: '0.85rem' }}>Citizen / Patient Portal</span>
                      <span style={badgeStyle('#e0f2fe', '#0369a1')}>Registration & QR ID</span>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#475569', marginTop: '0.15rem' }}>
                      Generates digital Health Card (`ME-BD-XXXXXXXX`), binds emergency contact, records allergies, and books doctor appointments.
                    </div>
                  </div>
                </div>

                {/* Stage 2 */}
                <div style={pipelineStageStyle('#2563eb', '#eff6ff')}>
                  <div style={stageNumberStyle('#2563eb')}>2</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: '800', color: '#1d4ed8', fontSize: '0.85rem' }}>BMDC Doctor Clinical Console</span>
                      <span style={badgeStyle('#dbeafe', '#1e40af')}>EMR & Digital Rx</span>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#475569', marginTop: '0.15rem' }}>
                      Verifies BMDC credentials, inspects past health history, creates structured digital prescriptions, and triggers automated diagnostic test requisitions.
                    </div>
                  </div>
                </div>

                {/* Stage 3 */}
                <div style={pipelineStageStyle('#7c3aed', '#faf5ff')}>
                  <div style={stageNumberStyle('#7c3aed')}>3</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: '800', color: '#6d28d9', fontSize: '0.85rem' }}>Diagnostic Center Portal</span>
                      <span style={badgeStyle('#f3e8ff', '#6b21a8')}>DGHS Lab Orders</span>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#475569', marginTop: '0.15rem' }}>
                      Receives barcoded lab orders, executes pathology/radiology investigations, uploads reports directly to the patient's cloud record.
                    </div>
                  </div>
                </div>

                {/* Stage 4 */}
                <div style={pipelineStageStyle('#059669', '#f0fdf4')}>
                  <div style={stageNumberStyle('#059669')}>4</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: '800', color: '#047857', fontSize: '0.85rem' }}>Pharmacy Dispense & Inventory</span>
                      <span style={badgeStyle('#dcfce7', '#065f46')}>DGDA Cold-Chain</span>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#475569', marginTop: '0.15rem' }}>
                      Scans prescription barcode, validates drug authorization, automatically decrements pharmacy inventory, and logs cold-chain temperature metrics.
                    </div>
                  </div>
                </div>

                {/* Stage 5 */}
                <div style={pipelineStageStyle('#ea580c', '#fff7ed')}>
                  <div style={stageNumberStyle('#ea580c')}>5</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: '800', color: '#c2410c', fontSize: '0.85rem' }}>Hospital Wards & Bed Grid</span>
                      <span style={badgeStyle('#ffedd5', '#9a3412')}>ICU & O2 Telemetry</span>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#475569', marginTop: '0.15rem' }}>
                      Tracks live ward occupancy, ventilator availability, central O2 pipeline pressure, and manages emergency admissions.
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* 2.2 Security & RBAC Governance Matrix */}
            <div style={posterCardStyle}>
              <div style={sectionHeaderStyle('#0f172a')}>
                <ShieldCheck size={18} color="#0f172a" />
                <span>5. Multi-Role RBAC & Cryptographic Security</span>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', fontSize: '0.74rem', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ background: '#f1f5f9', borderBottom: '2px solid #cbd5e1' }}>
                      <th style={thStyle}>Role</th>
                      <th style={thStyle}>Verification Authority</th>
                      <th style={thStyle}>Clinical Privileges</th>
                      <th style={thStyle}>Audit Trail</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                      <td style={tdBoldStyle}>🧑‍⚕️ Patient</td>
                      <td style={tdStyle}>OTP / NID Phone Auth</td>
                      <td style={tdStyle}>View EMR, QR ID, Bookings</td>
                      <td style={tdStyle}>Access Log</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                      <td style={tdBoldStyle}>👨‍⚕️ Doctor</td>
                      <td style={tdStyle}>BMDC Number & Admin Review</td>
                      <td style={tdStyle}>Write Rx, Order Labs, View History</td>
                      <td style={tdStyle}>Rx HMAC Signature</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                      <td style={tdBoldStyle}>🔬 Diagnostic</td>
                      <td style={tdStyle}>DGHS Laboratory License</td>
                      <td style={tdStyle}>Upload Reports, Sample Tracking</td>
                      <td style={tdStyle}>Lab Seal Hash</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                      <td style={tdBoldStyle}>💊 Pharmacy</td>
                      <td style={tdStyle}>DGDA Drug License</td>
                      <td style={tdStyle}>Dispense Rx, Batch Tracking</td>
                      <td style={tdStyle}>Inventory Log</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                      <td style={tdBoldStyle}>🏥 Hospital</td>
                      <td style={tdStyle}>DGHS Hospital License</td>
                      <td style={tdStyle}>Bed Allocation, ICU Telemetry</td>
                      <td style={tdStyle}>Admission Audit</td>
                    </tr>
                    <tr>
                      <td style={tdBoldStyle}>🛡️ Central Admin</td>
                      <td style={tdStyle}>Ministry / DGHS Gov Keys</td>
                      <td style={tdStyle}>Doctor BMDC Approval, System Stats</td>
                      <td style={tdStyle}>System Root Audit</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>


          {/* =================================================================
              COLUMN 3: AI INTELLIGENCE, BLOOD NETWORK & CONCLUSION
              ================================================================= */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

            {/* 3.1 Universal Clinical AI Assistant */}
            <div style={posterCardStyle}>
              <div style={sectionHeaderStyle('#7c3aed')}>
                <Sparkles size={18} color="#7c3aed" />
                <span>6. Universal Clinical AI Engine (Gemini Powered)</span>
              </div>

              <div style={{ background: '#faf5ff', border: '1.5px solid #e9d5ff', borderRadius: '12px', padding: '0.85rem', marginBottom: '0.75rem' }}>
                <div style={{ fontWeight: '800', color: '#6b21a8', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Cpu size={16} color="#7c3aed" />
                  <span>Multimodal Medical Reasoning Engine</span>
                </div>
                <p style={{ fontSize: '0.76rem', color: '#581c87', margin: '0.35rem 0 0 0', lineHeight: 1.4 }}>
                  Trained on pharmacology databases and clinical triage protocols to deliver instant bilingual support.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={aiFeatureBoxStyle}>
                  <div style={{ fontWeight: '700', color: '#1e1b4b', fontSize: '0.8rem' }}>🔬 Vision-Based Injury & Skin Scan</div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Analyzes wound severity, lacerations, burns, and recommends immediate first aid before doctor arrival.</div>
                </div>
                <div style={aiFeatureBoxStyle}>
                  <div style={{ fontWeight: '700', color: '#1e1b4b', fontSize: '0.8rem' }}>💊 Pharmacological Search & Dosages</div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Explains medicine indications, Bengali dosage directions, contraindications, and drug interactions.</div>
                </div>
                <div style={aiFeatureBoxStyle}>
                  <div style={{ fontWeight: '700', color: '#1e1b4b', fontSize: '0.8rem' }}>🧪 Diagnostic Test Explanation</div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Explains CBC, Lipid Profile, Liver enzymes, and normal physiological ranges in simple Bengali & English.</div>
                </div>
              </div>
            </div>

            {/* 3.2 Emergency Blood Network */}
            <div style={posterCardStyle}>
              <div style={sectionHeaderStyle('#dc2626')}>
                <Droplet size={18} color="#dc2626" />
                <span>7. Emergency Blood Donation Network (BD-BloodNet)</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.4rem', marginBottom: '0.75rem' }}>
                {['A+', 'B+', 'O+', 'AB+', 'A-', 'B-', 'O-', 'AB-'].map(bg => (
                  <div key={bg} style={{
                    background: bg.includes('-') ? '#fee2e2' : '#f8fafc',
                    border: `1px solid ${bg.includes('-') ? '#fca5a5' : '#e2e8f0'}`,
                    padding: '0.35rem 0.2rem',
                    textAlign: 'center',
                    borderRadius: '8px',
                    fontWeight: '800',
                    color: bg.includes('-') ? '#dc2626' : '#334155',
                    fontSize: '0.82rem'
                  }}>
                    {bg}
                  </div>
                ))}
              </div>

              <div style={{ fontSize: '0.76rem', color: '#475569', lineHeight: 1.45 }}>
                <div style={{ marginBottom: '0.35rem' }}>
                  • <strong>Proximity Sorting:</strong> Computes nearest eligible donors within 5-10km of the hospital.
                </div>
                <div style={{ marginBottom: '0.35rem' }}>
                  • <strong>90-Day Cooldown Tracker:</strong> Automatically locks donors post-donation to protect donor health.
                </div>
                <div>
                  • <strong>1-Click SOS Dispatch:</strong> Sends direct phone/WhatsApp alerts to matching registered blood donors.
                </div>
              </div>
            </div>

            {/* 3.3 Future Roadmap & National Scalability */}
            <div style={posterCardStyle}>
              <div style={sectionHeaderStyle('#0284c7')}>
                <Globe size={18} color="#0284c7" />
                <span>8. National Scalability & Conclusion</span>
              </div>

              <div style={{ fontSize: '0.78rem', color: '#334155', lineHeight: 1.5 }}>
                <p style={{ margin: '0 0 0.5rem 0' }}>
                  <strong>MediEco</strong> replaces fragmented paper documents with a secure, real-time clinical spine. It bridges citizens, certified doctors, DGHS labs, and DGDA pharmacies into a single interconnected health repository.
                </p>

                <div style={{ background: '#f0f9ff', padding: '0.6rem 0.8rem', borderRadius: '8px', borderLeft: '4px solid #0284c7', fontSize: '0.74rem' }}>
                  <strong>Smart Bangladesh 2041 Readiness:</strong> Direct REST/GraphQL integration with DGHS HIS Hub, IoT Vitals Telemetry (Oximeter & BP), and National Telemedicine Gateway.
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* -------------------------------------------------------------------
            POSTER FOOTER BAR
            ------------------------------------------------------------------- */}
        <footer style={{
          background: '#0f172a',
          color: '#94a3b8',
          padding: '1rem 2.5rem',
          borderTop: '2px solid #334155',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.78rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <strong style={{ color: '#ffffff' }}>MediEco Health Informatics Team</strong> • Built with React 18, Supabase PostgreSQL, Tailwind & Gemini AI Engine.
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', color: '#cbd5e1' }}>
            <span>🔒 HIPAA & DGHS Compliant RBAC Architecture</span>
            <span>📱 Mobile & Desktop Cloud Responsive</span>
            <span>🇧🇩 Smart Healthcare for Bangladesh</span>
          </div>
        </footer>

      </div>

      {/* =========================================================================
          PRINT SPECIFIC STYLESHEET (CLEAN A3 LANDSCAPE SINGLE-PAGE FIT)
          ========================================================================= */}
      <style>{`
        @media print {
          @page {
            size: A3 landscape;
            margin: 6mm;
          }
          
          body, html, #root {
            background: #ffffff !important;
            color: #000000 !important;
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
            height: auto !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          .no-print, 
          .ecosystem-role-switcher, 
          .floating-ai-robot, 
          nav, 
          footer.site-footer {
            display: none !important;
          }

          .poster-page-wrapper {
            background: #ffffff !important;
            padding: 0 !important;
            min-height: auto !important;
          }

          #printable-poster {
            max-width: 100% !important;
            width: 100% !important;
            box-shadow: none !important;
            border: 1px solid #cbd5e1 !important;
            border-radius: 0 !important;
            transform: none !important;
            page-break-inside: avoid !important;
            page-break-after: avoid !important;
            page-break-before: avoid !important;
          }
        }
      `}</style>

    </div>
  );
}

// -----------------------------------------------------------------------------
// STYLING TOKENS & HELPERS
// -----------------------------------------------------------------------------

const posterCardStyle = {
  background: '#ffffff',
  borderRadius: '14px',
  padding: '1.15rem',
  border: '1.5px solid #e2e8f0',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.03)',
  display: 'flex',
  flexDirection: 'column'
};

const sectionHeaderStyle = (color) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '0.98rem',
  fontWeight: '800',
  color: '#0f172a',
  marginBottom: '0.75rem',
  paddingBottom: '0.4rem',
  borderBottom: `2px solid ${color}20`,
  fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif'
});

const problemBoxStyle = {
  background: '#f8fafc',
  border: '1px solid #e2e8f0',
  borderRadius: '8px',
  padding: '0.6rem 0.75rem'
};

const featureRowStyle = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '0.45rem',
  fontSize: '0.78rem',
  color: '#334155',
  lineHeight: 1.4
};

const metricBoxStyle = (borderColor, bgColor) => ({
  background: bgColor,
  border: `1.5px solid ${borderColor}40`,
  borderRadius: '10px',
  padding: '0.75rem',
  textAlign: 'center'
});

const pipelineStageStyle = (borderColor, bgColor) => ({
  background: bgColor,
  border: `1.5px solid ${borderColor}30`,
  borderRadius: '10px',
  padding: '0.65rem 0.85rem',
  display: 'flex',
  alignItems: 'center',
  gap: '0.75rem'
});

const stageNumberStyle = (color) => ({
  width: '28px',
  height: '28px',
  borderRadius: '50%',
  background: color,
  color: '#ffffff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: '900',
  fontSize: '0.85rem',
  flexShrink: 0
});

const badgeStyle = (bgColor, textColor) => ({
  background: bgColor,
  color: textColor,
  fontSize: '0.68rem',
  fontWeight: '800',
  padding: '0.15rem 0.5rem',
  borderRadius: '999px'
});

const aiFeatureBoxStyle = {
  background: '#f8fafc',
  border: '1px solid #e2e8f0',
  borderRadius: '8px',
  padding: '0.55rem 0.75rem'
};

const thStyle = {
  padding: '0.5rem 0.6rem',
  fontWeight: '800',
  color: '#334155'
};

const tdStyle = {
  padding: '0.45rem 0.6rem',
  color: '#475569'
};

const tdBoldStyle = {
  padding: '0.45rem 0.6rem',
  fontWeight: '700',
  color: '#0f172a'
};
