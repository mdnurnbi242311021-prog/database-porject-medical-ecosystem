import React, { useState } from 'react';
import { 
  BedDouble, 
  Bot, 
  CheckCircle2, 
  Activity, 
  Flame, 
  Sparkles, 
  User, 
  ShieldCheck, 
  Filter, 
  AlertTriangle,
  HeartPulse,
  RefreshCw 
} from 'lucide-react';

export default function BedManagement({
  beds = [],
  onUpdateBedStatus,
  onOpenAdmissionWithBed,
  onOpenAI
}) {
  const [selectedWard, setSelectedWard] = useState('ALL');
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [showAIBedSuggester, setShowAIBedSuggester] = useState(false);
  const [aiCondition, setAiCondition] = useState('Critical Cardiac with Ventilator Need');

  const wards = [
    { code: 'ALL', name: 'সকল ওয়ার্ড (All Wards)' },
    { code: 'ICU', name: 'Intensive Care Unit (ICU)' },
    { code: 'CCU', name: 'Coronary Care Unit (CCU)' },
    { code: 'HDU', name: 'High Dependency Unit (HDU)' },
    { code: 'EMG', name: 'Emergency Trauma & Triage' },
    { code: 'CAB', name: 'Executive Cabins' },
    { code: 'WRD', name: 'General Wards' }
  ];

  const filteredBeds = beds.filter(b => {
    const matchWard = selectedWard === 'ALL' || b.wardCode === selectedWard;
    const matchStatus = selectedStatus === 'ALL' || b.status === selectedStatus;
    return matchWard && matchStatus;
  });

  const getWardCounts = (code) => {
    const list = code === 'ALL' ? beds : beds.filter(b => b.wardCode === code);
    return {
      total: list.length,
      occupied: list.filter(b => b.status === 'OCCUPIED').length,
      available: list.filter(b => b.status === 'AVAILABLE').length,
      maintenance: list.filter(b => b.status === 'MAINTENANCE').length
    };
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* 1. Header & AI Bed Assistant Button */}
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
          <span className="demo-tag" style={{ background: '#ecfeff', color: '#0891b2', borderColor: '#a5f3fc' }}>
            রিয়েল-টাইম বেড ট্র্যাকিং
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            লাইভ বেড ও আইসিইউ ক্যাপাসিটি ম্যানেজমেন্ট (Bed Grid)
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            আইসিইউ, সিসিইউ, এইচডিইউ ও ওয়ার্ডের বেড প্রাপ্যতা, সেন্ট্রাল অক্সিজেন ও ভেন্টিলেটর স্ট্যাটাস।
          </p>
        </div>

        <button
          onClick={() => setShowAIBedSuggester(!showAIBedSuggester)}
          style={{
            background: 'linear-gradient(135deg, #7928ca 0%, #0891b2 100%)',
            color: '#ffffff',
            border: 'none',
            borderRadius: '12px',
            padding: '0.65rem 1.25rem',
            fontSize: '0.85rem',
            fontWeight: '800',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            boxShadow: '0 4px 14px rgba(121, 40, 202, 0.3)'
          }}
        >
          <Bot size={16} />
          <span>AI বেড অ্যাসিস্ট্যান্ট (Smart Bed Finder)</span>
        </button>
      </div>

      {/* 2. AI Bed Suggestion Feature */}
      {showAIBedSuggester && (
        <div 
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            padding: '1.5rem',
            border: '2px solid #7928ca',
            boxShadow: '0 8px 24px rgba(121, 40, 202, 0.1)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
            <Bot size={20} color="#7928ca" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
              AI Bed Allocation Recommendation Engine
            </h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1.25rem', alignItems: 'center' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.35rem' }}>
                রোগীর বর্তমান ক্লিনিক্যাল প্রয়োজন ও কন্ডিশন নির্বাচন করুন:
              </label>
              <select 
                value={aiCondition} 
                onChange={(e) => setAiCondition(e.target.value)}
                style={{ width: '100%', padding: '0.6rem 0.85rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem', fontWeight: '700' }}
              >
                <option value="Critical Cardiac with Ventilator Need">তীব্র কার্ডিয়াক ইমার্জেন্সি + ভেন্টিলেটর প্রয়োজন</option>
                <option value="Post-Op High Dependency Monitoring">সার্জারি পরবর্তী এইচডিইউ মনিটরিং (HDU)</option>
                <option value="Stable Inpatient General Care">স্থিতিশীল সাধারণ রোগী (General Ward)</option>
                <option value="Executive Private Isolation">প্রাইভেট ভিআইপি কেবিন কেয়ার</option>
              </select>
            </div>

            <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', padding: '1rem', borderRadius: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#059669', fontWeight: '800', fontSize: '0.88rem' }}>
                <CheckCircle2 size={16} />
                <span>সুপারিশকৃত বেড: <strong>ICU Bed 04 (Available)</strong></span>
              </div>
              <div style={{ fontSize: '0.74rem', color: '#065f46', marginTop: '0.25rem' }}>
                কারণ: ভেন্টিলেটর রেডি + সেন্ট্রাল অক্সিজেন ও আর্টেরিয়াল লাইন মনিটরিং সুবিধা প্রস্তুত।
              </div>
              <div style={{ fontSize: '0.68rem', color: '#64748b', marginTop: '0.35rem' }}>
                * AI recommendation is decision support only. Final bed assignment remains with authorized staff.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. Ward Summary Stats Bar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.75rem' }}>
        {wards.slice(1).map(w => {
          const stats = getWardCounts(w.code);
          const isSelected = selectedWard === w.code;

          return (
            <div
              key={w.code}
              onClick={() => setSelectedWard(isSelected ? 'ALL' : w.code)}
              style={{
                background: isSelected ? '#e0f2fe' : '#ffffff',
                border: isSelected ? '2px solid #0284c7' : '1px solid #e2e8f0',
                borderRadius: '14px',
                padding: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.15s'
              }}
            >
              <div style={{ fontSize: '0.74rem', fontWeight: '800', color: '#1e1b4b' }}>
                {w.name}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.4rem' }}>
                <span style={{ fontSize: '1.2rem', fontWeight: '900', color: '#0284c7' }}>
                  {stats.available} ফ্রি
                </span>
                <span style={{ fontSize: '0.72rem', color: '#64748b' }}>
                  মোট: {stats.total}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.35rem', fontSize: '0.68rem' }}>
                <span style={{ color: '#dc2626', fontWeight: '700' }}>{stats.occupied} ভর্তি</span>
                <span style={{ color: '#d97706', fontWeight: '700' }}>{stats.maintenance} মেইন্টেন্যান্স</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. Filter Tabs & Status Buttons */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ display: 'flex', gap: '0.35rem', overflowX: 'auto' }}>
          {wards.map(w => (
            <button
              key={w.code}
              onClick={() => setSelectedWard(w.code)}
              style={{
                padding: '0.4rem 0.8rem',
                borderRadius: '999px',
                border: selectedWard === w.code ? '1px solid #0284c7' : '1px solid #e2e8f0',
                background: selectedWard === w.code ? '#e0f2fe' : '#ffffff',
                color: selectedWard === w.code ? '#0284c7' : '#475569',
                fontSize: '0.78rem',
                fontWeight: selectedWard === w.code ? '800' : '600',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              {w.name}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '0.35rem' }}>
          {['ALL', 'AVAILABLE', 'OCCUPIED', 'MAINTENANCE'].map(s => (
            <button
              key={s}
              onClick={() => setSelectedStatus(s)}
              style={{
                padding: '0.35rem 0.7rem',
                borderRadius: '6px',
                border: selectedStatus === s ? '1px solid #1e1b4b' : '1px solid #e2e8f0',
                background: selectedStatus === s ? '#1e1b4b' : '#ffffff',
                color: selectedStatus === s ? '#ffffff' : '#475569',
                fontSize: '0.72rem',
                fontWeight: '800',
                cursor: 'pointer'
              }}
            >
              {s === 'ALL' ? 'সব স্ট্যাটাস' : s === 'AVAILABLE' ? '🟢 খালি (Available)' : s === 'OCCUPIED' ? '🔴 ভর্তি (Occupied)' : '🟡 মেইন্টেন্যান্স'}
            </button>
          ))}
        </div>
      </div>

      {/* 5. Visual Bed Cards Grid */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.25rem'
        }}
      >
        {filteredBeds.map(bed => {
          const isAvail = bed.status === 'AVAILABLE';
          const isOcc = bed.status === 'OCCUPIED';
          const isMaint = bed.status === 'MAINTENANCE';

          return (
            <div
              key={bed.id}
              style={{
                background: '#ffffff',
                borderRadius: '18px',
                padding: '1.35rem',
                border: `1.5px solid ${isAvail ? '#a7f3d0' : isOcc ? '#fecdd3' : '#fde68a'}`,
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem'
              }}
            >
              <div>
                {/* Bed Top Bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <div 
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          background: isAvail ? '#ecfdf5' : isOcc ? '#fee2e2' : '#fef3c7',
                          color: isAvail ? '#059669' : isOcc ? '#dc2626' : '#d97706',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <BedDouble size={18} />
                      </div>
                      <h4 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                        {bed.bedNo}
                      </h4>
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '0.15rem' }}>
                      {bed.ward}
                    </div>
                  </div>

                  <span
                    style={{
                      background: isAvail ? '#ecfdf5' : isOcc ? '#fee2e2' : '#fef3c7',
                      color: isAvail ? '#059669' : isOcc ? '#dc2626' : '#d97706',
                      border: `1px solid ${isAvail ? '#a7f3d0' : isOcc ? '#fecaca' : '#fde68a'}`,
                      padding: '0.2rem 0.55rem',
                      borderRadius: '999px',
                      fontSize: '0.68rem',
                      fontWeight: '800'
                    }}
                  >
                    {isAvail ? 'AVAILABLE' : isOcc ? 'OCCUPIED' : 'MAINTENANCE'}
                  </span>
                </div>

                {/* Patient / Equipment Details */}
                {isOcc ? (
                  <div style={{ background: '#fff1f2', padding: '0.75rem', borderRadius: '10px', fontSize: '0.78rem', color: '#1e1b4b' }}>
                    <div><strong>রোগী:</strong> {bed.patientName}</div>
                    <div style={{ color: '#7928ca', fontWeight: '700', fontSize: '0.72rem' }}>ID: {bed.healthcareId}</div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '0.2rem' }}>
                      চিকিৎসক: {bed.doctor} • নার্স: {bed.nurse}
                    </div>
                  </div>
                ) : (
                  <div style={{ background: '#f8fafc', padding: '0.75rem', borderRadius: '10px', fontSize: '0.74rem', color: '#475569' }}>
                    <div style={{ fontWeight: '800', color: '#059669', marginBottom: '0.2rem' }}>
                      ✓ অবিলম্বে রোগী বরাদ্দের জন্য প্রস্তুত
                    </div>
                    <div>দায়িত্বরত নার্স: {bed.nurse || 'অন-ডিউটি নার্স'}</div>
                  </div>
                )}

                {/* Equipment Badges */}
                <div style={{ marginTop: '0.75rem' }}>
                  <div style={{ fontSize: '0.68rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                    সংযুক্ত লাইফ-সাপোর্ট সরঞ্জাম:
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                    {bed.equipment?.map((eq, i) => (
                      <span
                        key={i}
                        style={{
                          background: '#f1f5f9',
                          color: '#334155',
                          padding: '0.15rem 0.45rem',
                          borderRadius: '6px',
                          fontSize: '0.68rem',
                          fontWeight: '700'
                        }}
                      >
                        • {eq}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Action Buttons */}
              <div style={{ display: 'flex', gap: '0.4rem', borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem' }}>
                {isAvail && (
                  <button
                    onClick={() => onOpenAdmissionWithBed(bed.bedNo, bed.ward)}
                    className="btn-primary-gradient"
                    style={{ flex: 1, padding: '0.5rem', fontSize: '0.76rem', fontWeight: '800' }}
                  >
                    রোগী বরাদ্দ করুন
                  </button>
                )}

                {isOcc && (
                  <button
                    onClick={() => onUpdateBedStatus(bed.id, 'MAINTENANCE')}
                    style={{
                      flex: 1,
                      background: '#f8fafc',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      padding: '0.5rem',
                      fontSize: '0.74rem',
                      fontWeight: '700',
                      color: '#475569',
                      cursor: 'pointer'
                    }}
                  >
                    ডিসচার্জ / খালি করুন
                  </button>
                )}

                {isMaint && (
                  <button
                    onClick={() => onUpdateBedStatus(bed.id, 'AVAILABLE')}
                    style={{
                      flex: 1,
                      background: '#ecfdf5',
                      border: '1px solid #a7f3d0',
                      color: '#059669',
                      borderRadius: '8px',
                      padding: '0.5rem',
                      fontSize: '0.76rem',
                      fontWeight: '800',
                      cursor: 'pointer'
                    }}
                  >
                    স্যানিটাইজেশন সম্পন্ন ✓ (Make Available)
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
