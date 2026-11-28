import React, { useState } from 'react';
import { 
  Building2, 
  Users, 
  BedDouble, 
  Activity, 
  ShieldCheck, 
  Plus, 
  ChevronRight,
  Heart 
} from 'lucide-react';

export default function HospitalDepartments({ onSelectTab }) {
  const departments = [
    { name: 'কার্ডিওলজি ও সিসিইউ (Cardiology & CCU)', hod: 'বিভাগীয় প্রধান (কার্ডিওলজি)', beds: 24, doctors: 6, nurses: 14, status: 'Active 24/7' },
    { name: 'ইনটেনসিভ কেয়ার ইউনিট (ICU Complex)', hod: 'বিভাগীয় প্রধান (ক্রিটিক্যাল কেয়ার)', beds: 16, doctors: 8, nurses: 22, status: 'Active 24/7' },
    { name: 'ইমার্জেন্সি ও ট্রমা সেন্টার (Emergency)', hod: 'বিভাগীয় প্রধান (ইমার্জেন্সি মেডিসিন)', beds: 18, doctors: 10, nurses: 18, status: 'Active 24/7' },
    { name: 'জেনারেল ও ল্যাপারোস্কোপিক সার্জারি', hod: 'বিভাগীয় প্রধান (সার্জারি)', beds: 30, doctors: 5, nurses: 12, status: 'Active' },
    { name: 'ইন্টারনাল মেডিসিন (Internal Medicine)', hod: 'বিভাগীয় প্রধান (মেডিসিন)', beds: 40, doctors: 7, nurses: 16, status: 'Active' },
    { name: 'অর্থোপেডিকস ও জয়েন্ট রিপ্লেসমেন্ট', hod: 'বিভাগীয় প্রধান (অর্থোপেডিকস)', beds: 20, doctors: 4, nurses: 10, status: 'Active' },
    { name: 'রেডিওলজি ও ডিজিটাল ইমেজিং', hod: 'বিভাগীয় প্রধান (রেডিওলজি)', beds: 0, doctors: 4, nurses: 6, status: 'Active' },
    { name: 'সেন্ট্রাল প্যাথলজি ল্যাবরেটরি', hod: 'বিভাগীয় প্রধান (প্যাথলজি)', beds: 0, doctors: 5, nurses: 12, status: 'Active' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header */}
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
          <span className="demo-tag" style={{ background: '#e0f2fe', color: '#0284c7', borderColor: '#bae6fd' }}>
            ক্লিনিক্যাল সার্ভিসেস
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            হাসপাতালের ক্লিনিক্যাল ও স্পেশালিটি বিভাগসমূহ
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            বিভাগীয় প্রধান, বেড সক্ষমতা, কনসালটেন্ট দল ও নার্সিং স্টাফ অনুপাত ব্যবস্থাপনা।
          </p>
        </div>

        <button
          className="btn-primary-gradient"
          style={{ padding: '0.6rem 1.25rem', fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
        >
          <Plus size={16} />
          <span>নতুন বিভাগ যোগ করুন</span>
        </button>
      </div>

      {/* Departments Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
        {departments.map((dept, idx) => (
          <div 
            key={idx}
            style={{
              background: '#ffffff',
              borderRadius: '18px',
              padding: '1.5rem',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1rem'
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                  {dept.name}
                </h4>
                <span style={{ background: '#ecfdf5', color: '#059669', padding: '0.15rem 0.5rem', borderRadius: '999px', fontSize: '0.68rem', fontWeight: '800' }}>
                  {dept.status}
                </span>
              </div>

              <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '0.35rem' }}>
                বিভাগীয় প্রধান (HOD): <strong style={{ color: '#1e1b4b' }}>{dept.hod}</strong>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem', marginTop: '1rem', background: '#f8fafc', padding: '0.75rem', borderRadius: '10px', textAlign: 'center', border: '1px solid #f1f5f9' }}>
                <div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b' }}>মোট বেড</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '900', color: '#0284c7' }}>{dept.beds > 0 ? `${dept.beds} টি` : 'N/A'}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b' }}>চিকিৎসক</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '900', color: '#7928ca' }}>{dept.doctors} জন</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b' }}>নার্স</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '900', color: '#059669' }}>{dept.nurses} জন</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem' }}>
              <button
                onClick={() => onSelectTab('beds')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#0284c7',
                  fontSize: '0.78rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}
              >
                <span>বেড ও ডিউটি রোস্টার দেখুন</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
