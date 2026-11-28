import React, { useState } from 'react';
import { 
  ShieldAlert, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  UserCheck, 
  Lock, 
  Eye,
  ShieldCheck 
} from 'lucide-react';

export default function AdminModeration({
  donors = [],
  bloodRequests = [],
  onVerifyDonor
}) {
  const [verifiedList, setVerifiedList] = useState(donors.map(d => d.id));

  const reportedItems = [
    { id: 'rep-1', type: 'SPAM_CHECK', title: 'বারবার একই রোগীর জন্য জরুরি রিকোয়েস্ট পোস্ট', target: 'ME-BD-90214433 (Rahim Chowdhury)', status: 'REVIEWED_SAFE', reason: 'Hospital Verified Trauma' },
    { id: 'rep-2', type: 'CONTACT_LEAK_PREVENTION', title: 'অননুমোদিত নম্বর সংগ্রহের চেষ্টা প্রতিরোধ', target: 'IP 103.22.10.4', status: 'BLOCKED', reason: 'Rate Limit Triggered' }
  ];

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
          <span className="demo-tag" style={{ background: '#fee2e2', color: '#dc2626', borderColor: '#fecaca' }}>
            নিরাপত্তা ও অপব্যবহার প্রতিরোধ
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            অ্যাডমিন মডারেশন ও ফ্রড প্রিভেনশন (Fraud Prevention)
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            নকল ডোনার প্রোফাইল শনাক্তকরণ, স্প্যাম রিকোয়েস্ট প্রতিরোধ ও প্রাইভেসি প্রটেকশন।
          </p>
        </div>

        <div style={{ background: '#ecfdf5', color: '#059669', padding: '0.4rem 0.9rem', borderRadius: '10px', fontSize: '0.76rem', fontWeight: '800', border: '1px solid #a7f3d0' }}>
          ✓ AI Anti-Fraud Shield Active
        </div>
      </div>

      {/* 2. Security Highlights Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
        <div style={{ background: '#ffffff', padding: '1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <ShieldCheck size={18} color="#059669" />
            <h4 style={{ fontSize: '0.95rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>ফোন নম্বর সুরক্ষা শিল্ড</h4>
          </div>
          <p style={{ fontSize: '0.76rem', color: '#64748b', margin: 0, lineHeight: 1.45 }}>
            ডোনারদের ব্যক্তিগত মোবাইল নম্বর প্রকাশ্যে প্রকাশ করা হয় না। শুধুমাত্র পারস্পরিক সম্মতির ভিত্তিতে হাসপাতাল সংযোগে প্রকাশিত হয়।
          </p>
        </div>

        <div style={{ background: '#ffffff', padding: '1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <Lock size={18} color="#7928ca" />
            <h4 style={{ fontSize: '0.95rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>রেট-লিমিট ও স্প্যাম ব্লক</h4>
          </div>
          <p style={{ fontSize: '0.76rem', color: '#64748b', margin: 0, lineHeight: 1.45 }}>
            অস্বাভাবিক ও ঘনঘন অনুরোধ পাঠানো রোধে স্বয়ংক্রিয় থ্রোটলিং ও আইপি ভেরিফিকেশন ব্যবস্থা সক্রিয়।
          </p>
        </div>
      </div>

      {/* 3. Donor Verification Queue Table */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
          overflow: 'hidden'
        }}
      >
        <div style={{ padding: '1.25rem', borderBottom: '1px solid #f1f5f9' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
            ডোনার প্রোফাইল যাচাইকরণ কিউ (Verification Queue)
          </h3>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', textAlign: 'left', color: '#475569' }}>
                <th style={{ padding: '0.85rem 1rem' }}>ডোনারের নাম ও আইডি</th>
                <th style={{ padding: '0.85rem 1rem' }}>রক্তের গ্রুপ</th>
                <th style={{ padding: '0.85rem 1rem' }}>অবস্থান</th>
                <th style={{ padding: '0.85rem 1rem' }}>স্ট্যাটাস</th>
                <th style={{ padding: '0.85rem 1rem', textAlign: 'right' }}>অ্যাডমিন অ্যাকশন</th>
              </tr>
            </thead>
            <tbody>
              {donors.slice(0, 4).map(d => (
                <tr key={d.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '0.85rem 1rem', fontWeight: '800', color: '#1e1b4b' }}>
                    {d.name} <span style={{ fontSize: '0.7rem', color: '#7928ca' }}>({d.id})</span>
                  </td>
                  <td style={{ padding: '0.85rem 1rem', fontWeight: '900', color: '#dc2626' }}>
                    {d.bloodGroup}
                  </td>
                  <td style={{ padding: '0.85rem 1rem', color: '#64748b' }}>
                    {d.location}
                  </td>
                  <td style={{ padding: '0.85rem 1rem' }}>
                    <span style={{ background: '#ecfdf5', color: '#059669', padding: '0.15rem 0.5rem', borderRadius: '999px', fontSize: '0.68rem', fontWeight: '800' }}>
                      ✓ ভেরিফায়েড
                    </span>
                  </td>
                  <td style={{ padding: '0.85rem 1rem', textAlign: 'right' }}>
                    <button
                      onClick={() => alert(`ডোনার ${d.name}-এর NID ও রক্তদান রেকর্ড সত্যায়িত আছে।`)}
                      style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '0.3rem 0.65rem', fontSize: '0.72rem', fontWeight: '700', cursor: 'pointer' }}
                    >
                      ডকুমেন্ট ভিউ
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
