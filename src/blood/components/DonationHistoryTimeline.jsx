import React from 'react';
import { 
  History, 
  Award, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Printer, 
  FileText, 
  ShieldCheck 
} from 'lucide-react';

export default function DonationHistoryTimeline({ donorHistory = [], donorProfile }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* 1. Header */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '1.5rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div>
          <span className="demo-tag" style={{ background: '#ecfdf5', color: '#059669', borderColor: '#a7f3d0' }}>
            যাচাইকৃত রক্তদান লগ
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            রক্তদানের সম্পূর্ণ ইতিহাস ও ডিজিটাল সার্টিফিকেট
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            হাসপাতাল ও ব্লাড ব্যাংক কর্তৃক সত্যায়িত প্রতিটি রক্তদানের কালানুক্রমিক টাইমলাইন।
          </p>
        </div>

        <button
          onClick={() => window.print()}
          style={{
            background: '#f8fafc',
            border: '1px solid #cbd5e1',
            borderRadius: '10px',
            padding: '0.55rem 1rem',
            fontSize: '0.8rem',
            fontWeight: '800',
            color: '#334155',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem'
          }}
        >
          <Printer size={15} />
          <span>সম্পূর্ণ ইতিহাস প্রিন্ট করুন</span>
        </button>
      </div>

      {/* 2. Timeline List */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '2rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative' }}>
          
          {/* Vertical Line */}
          <div 
            style={{
              position: 'absolute',
              left: '19px',
              top: '15px',
              bottom: '15px',
              width: '2px',
              background: '#e2e8f0'
            }}
          />

          {donorHistory.map((item, idx) => (
            <div key={item.id} style={{ display: 'flex', gap: '1.25rem', position: 'relative', zIndex: 2 }}>
              {/* Bullet */}
              <div 
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: '#ef4444',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '900',
                  boxShadow: '0 0 0 4px #ffffff, 0 2px 8px rgba(239, 68, 68, 0.3)',
                  flexShrink: 0
                }}
              >
                <CheckCircle2 size={20} />
              </div>

              {/* Content Card */}
              <div 
                style={{
                  flex: 1,
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '14px',
                  padding: '1.25rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '1rem'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.74rem', fontWeight: '800', color: '#dc2626' }}>{item.date}</span>
                    <span style={{ background: '#ecfdf5', color: '#059669', padding: '0.1rem 0.4rem', borderRadius: '4px', fontSize: '0.65rem', fontWeight: '800' }}>
                      {item.status}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.05rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0.15rem 0' }}>
                    {item.location}
                  </h3>

                  <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                    গ্রহীতা / উদ্দেশ্য: <strong>{item.patientName}</strong> • রক্তের পরিমাণ: {item.units}
                  </div>

                  <div style={{ fontSize: '0.72rem', color: '#7928ca', fontWeight: '700', marginTop: '0.35rem' }}>
                    সত্যায়ন করেছেন: {item.verifiedBy} • সনদ: {item.certificateNo}
                  </div>
                </div>

                <button
                  onClick={() => alert(`সনদ নং: ${item.certificateNo}\nসত্যায়িত রক্তদান সম্পন্ন হয়েছে।`)}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    padding: '0.4rem 0.8rem',
                    fontSize: '0.74rem',
                    fontWeight: '800',
                    color: '#334155',
                    cursor: 'pointer'
                  }}
                >
                  সার্টিফিকেট ভিউ
                </button>
              </div>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
}
