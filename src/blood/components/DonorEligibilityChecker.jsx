import React, { useState } from 'react';
import { 
  ShieldCheck, 
  AlertCircle, 
  CheckCircle2, 
  Info, 
  HelpCircle, 
  Heart,
  Scale,
  Calendar,
  Activity 
} from 'lucide-react';

export default function DonorEligibilityChecker({ donorProfile }) {
  const [age, setAge] = useState(27);
  const [weight, setWeight] = useState(65);
  const [daysSinceDonation, setDaysSinceDonation] = useState(95);
  const [hasInfection, setHasInfection] = useState(false);
  const [isPregnant, setIsPregnant] = useState(false);
  const [hasTattoo, setHasTattoo] = useState(false);

  const isEligible = 
    age >= 18 && 
    age <= 60 && 
    weight >= 45 && 
    daysSinceDonation >= 90 && 
    !hasInfection && 
    !isPregnant && 
    !hasTattoo;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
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
        <span className="demo-tag" style={{ background: '#ecfdf5', color: '#059669', borderColor: '#a7f3d0' }}>
          স্বাস্থ্য পরীক্ষা নির্দেশিকা
        </span>
        <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
          রক্তদানের প্রাথমিক যোগ্যতা পরীক্ষক (Donor Eligibility Screener)
        </h2>
        <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
          রক্তদানের পূর্বে আপনার সাধারণ শারীরিক অবস্থা যাচাই করুন।
        </p>
      </div>

      {/* 2. Mandatory Disclaimer Box */}
      <div 
        style={{
          background: '#fffbeb',
          borderRadius: '14px',
          padding: '1rem 1.25rem',
          border: '1px solid #fde68a',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem'
        }}
      >
        <AlertCircle size={20} color="#d97706" flexShrink={0} />
        <div style={{ fontSize: '0.78rem', color: '#92400e', lineHeight: 1.5 }}>
          <strong>ক্লিনিক্যাল সতর্কতা:</strong> "Preliminary system reminder — final eligibility is determined during donor screening by qualified healthcare staff at the blood collection center. রক্তদানের পূর্বে রক্তচাপ, হিমোগ্লোবিন ও স্ক্রিনিং টেস্ট বাধ্যতামূলক।"
        </div>
      </div>

      {/* 3. Interactive Screener Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1.5rem' }}>
        
        {/* Form Controls */}
        <div 
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            padding: '1.75rem',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.1rem'
          }}
        >
          <h3 style={{ fontSize: '1.05rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
            আপনার শারীরিক তথ্য প্রদান করুন
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>
                বয়স (বছর):
              </label>
              <input 
                type="number" 
                value={age} 
                onChange={(e) => setAge(parseInt(e.target.value) || 0)} 
                style={{ width: '100%', padding: '0.55rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} 
              />
              <span style={{ fontSize: '0.68rem', color: '#64748b' }}>অনুমোদিত সীমা: ১৮ – ৬০ বছর</span>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>
                ওজন (কেজি):
              </label>
              <input 
                type="number" 
                value={weight} 
                onChange={(e) => setWeight(parseInt(e.target.value) || 0)} 
                style={{ width: '100%', padding: '0.55rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} 
              />
              <span style={{ fontSize: '0.68rem', color: '#64748b' }}>নূন্যতম ওজন: ৪৫ কেজি</span>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '800', color: '#334155', marginBottom: '0.3rem' }}>
              সর্বশেষ রক্তদানের পর অতিক্রান্ত দিন:
            </label>
            <input 
              type="number" 
              value={daysSinceDonation} 
              onChange={(e) => setDaysSinceDonation(parseInt(e.target.value) || 0)} 
              style={{ width: '100%', padding: '0.55rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} 
            />
            <span style={{ fontSize: '0.68rem', color: '#64748b' }}>নূন্যতম ব্যবধান: ৯০ দিন (৩ মাস)</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.5rem', background: '#f8fafc', padding: '1rem', borderRadius: '12px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: '#334155', cursor: 'pointer' }}>
              <input type="checkbox" checked={hasInfection} onChange={(e) => setHasInfection(e.target.checked)} />
              <span>সাম্প্রতিক জ্বর, ঠান্ডা বা অ্যান্টিবায়োটিক সেবন চলছে</span>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: '#334155', cursor: 'pointer' }}>
              <input type="checkbox" checked={isPregnant} onChange={(e) => setIsPregnant(e.target.checked)} />
              <span>গর্ভবতী অথবা স্তন্যদানকারী মা</span>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: '#334155', cursor: 'pointer' }}>
              <input type="checkbox" checked={hasTattoo} onChange={(e) => setHasTattoo(e.target.checked)} />
              <span>গত ৬ মাসের মধ্যে ট্যাটু বা মেজর সার্জারি হয়েছে</span>
            </label>
          </div>
        </div>

        {/* Screening Result */}
        <div 
          style={{
            background: isEligible ? '#ecfdf5' : '#fff1f2',
            borderRadius: '18px',
            padding: '1.75rem',
            border: `2px solid ${isEligible ? '#a7f3d0' : '#fecaca'}`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1.25rem'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: isEligible ? '#059669' : '#dc2626', fontWeight: '900', fontSize: '1.1rem' }}>
              {isEligible ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
              <span>{isEligible ? 'প্রাথমিকভাবে রক্তদানে যোগ্য ✓' : 'সাময়িক অপেক্ষার পরামর্শ ⏳'}</span>
            </div>

            <p style={{ fontSize: '0.82rem', color: '#334155', lineHeight: 1.5, marginTop: '0.75rem' }}>
              {isEligible 
                ? 'আপনার বয়স, ওজন ও রক্তদানের সময়কাল রক্তদান নির্দেশিকার সাথে সঙ্গতিপূর্ণ। হাসপাতালে উপস্থিত হয়ে রক্তের স্ক্রিনিং টেস্ট সম্পন্ন করুন।' 
                : 'আপনার দেওয়া তথ্যানুযায়ী রক্তদানের পূর্বে পর্যাপ্ত সময় অতিবাহিত হওয়া বা স্বাস্থ্যগত সুস্থতা নিশ্চিত হওয়া প্রয়োজন।'}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '1rem', fontSize: '0.76rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>বয়সের মাপকাঠি:</span>
                <strong>{age >= 18 && age <= 60 ? '✓ সঠিক' : '✗ অনুপযুক্ত'}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>ওজনের মাপকাঠি:</span>
                <strong>{weight >= 45 ? '✓ সঠিক' : '✗ নূন্যতম ৪৫ কেজি প্রয়োজন'}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>সময়ের ব্যবধান:</span>
                <strong>{daysSinceDonation >= 90 ? '✓ ৯৫ দিন অতিক্রান্ত' : `✗ আরও ${90 - daysSinceDonation} দিন অপেক্ষা করুন`}</strong>
              </div>
            </div>
          </div>

          <div style={{ borderTop: `1px solid ${isEligible ? '#a7f3d0' : '#fecaca'}`, paddingTop: '0.85rem', fontSize: '0.72rem', color: '#64748b' }}>
            সরাসরি পরামর্শের জন্য হটলাইনে যোগাযোগ করুন: <strong>10678</strong>
          </div>
        </div>

      </div>

    </div>
  );
}
