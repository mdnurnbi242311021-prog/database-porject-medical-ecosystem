import React, { useState } from 'react';
import { 
  Settings, 
  ShieldCheck, 
  Bell, 
  Lock, 
  Smartphone, 
  Moon, 
  Save 
} from 'lucide-react';

export default function BloodSettings() {
  const [maskPhone, setMaskPhone] = useState(true);
  const [allowGps, setAllowGps] = useState(true);
  const [urgentAlerts, setUrgentAlerts] = useState(true);
  const [nightDnd, setNightDnd] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '720px', margin: '0 auto', width: '100%' }}>
      
      {/* 1. Header */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '1.5rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)'
        }}
      >
        <span className="demo-tag" style={{ background: '#f3e8ff', color: '#7928ca', borderColor: '#d8b4fe' }}>
          গোপনীয়তা ও প্রোটোকল সেটিংস
        </span>
        <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
          ডোনার সেটিংস ও নোটিফিকেশন প্রেফারেন্স
        </h2>
        <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
          আপনার যোগাযোগের গোপনীয়তা, জরুরি অ্যালার্টের ব্যাসার্ধ ও নোটিফিকেশন কন্ট্রোল।
        </p>
      </div>

      {/* 2. Settings Form */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '1.75rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem'
        }}
      >
        {/* Mask Phone */}
        <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: '#f8fafc', borderRadius: '12px', cursor: 'pointer' }}>
          <div>
            <div style={{ fontSize: '0.86rem', fontWeight: '800', color: '#1e1b4b' }}>
              ফোন নম্বর সুরক্ষা শিল্ড (Privacy Shield)
            </div>
            <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.15rem' }}>
              অনুরোধ গ্রহণের পূর্ব পর্যন্ত মোবাইল নম্বর মাস্কড (01712-***877) রাখুন
            </div>
          </div>
          <input type="checkbox" checked={maskPhone} onChange={(e) => setMaskPhone(e.target.checked)} style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
        </label>

        {/* GPS Consent */}
        <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: '#f8fafc', borderRadius: '12px', cursor: 'pointer' }}>
          <div>
            <div style={{ fontSize: '0.86rem', fontWeight: '800', color: '#1e1b4b' }}>
              কাছাকাছি হাসপাতালের জরুরি ম্যাচিংয়ে অবস্থান শেয়ার
            </div>
            <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.15rem' }}>
              সঠিক দূরত্ব গণনার জন্য আনুমানিক এলাকার জিপিএস শেয়ারিং সম্মতি
            </div>
          </div>
          <input type="checkbox" checked={allowGps} onChange={(e) => setAllowGps(e.target.checked)} style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
        </label>

        {/* Urgent Alerts */}
        <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: '#f8fafc', borderRadius: '12px', cursor: 'pointer' }}>
          <div>
            <div style={{ fontSize: '0.86rem', fontWeight: '800', color: '#1e1b4b' }}>
              STAT রেড অ্যালার্ট জরুরি নোটিফিকেশন
            </div>
            <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.15rem' }}>
              তাত্ক্ষণিক ট্রমা ও কার্ডিয়াক সার্জারি রোগীদের জন্য পুশ অ্যালার্ট প্রাপ্তি
            </div>
          </div>
          <input type="checkbox" checked={urgentAlerts} onChange={(e) => setUrgentAlerts(e.target.checked)} style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
        </label>

        {/* Night DND */}
        <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: '#f8fafc', borderRadius: '12px', cursor: 'pointer' }}>
          <div>
            <div style={{ fontSize: '0.86rem', fontWeight: '800', color: '#1e1b4b' }}>
              রাত্রিকালীন ডু নট ডিস্টার্ব (Night DND)
            </div>
            <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.15rem' }}>
              রাত ১১:০০ থেকে সকাল ০৬:০০ পর্যন্ত শুধুমাত্র STAT ইমার্জেন্সি ব্যতিত সাধারণ অ্যালার্ট সাইলেন্ট রাখুন
            </div>
          </div>
          <input type="checkbox" checked={nightDnd} onChange={(e) => setNightDnd(e.target.checked)} style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
        </label>

        <button
          onClick={handleSave}
          className="btn-primary-gradient"
          style={{ padding: '0.75rem', fontWeight: '800', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', marginTop: '0.5rem' }}
        >
          <Save size={16} />
          <span>সেটিংস পরিবর্তন সংরক্ষণ করুন</span>
        </button>

        {isSaved && (
          <div style={{ color: '#059669', fontSize: '0.8rem', fontWeight: '800', textAlign: 'center' }}>
            ✓ সেটিংস সফলভাবে সংরক্ষিত হয়েছে!
          </div>
        )}
      </div>

    </div>
  );
}
