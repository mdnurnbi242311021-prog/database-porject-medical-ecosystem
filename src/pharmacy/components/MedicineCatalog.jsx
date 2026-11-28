import React, { useState } from 'react';
import { BookOpen, Search, Filter, Plus, Pill, ShieldCheck, Sparkles, ThermometerSnowflake } from 'lucide-react';

export default function MedicineCatalog({ inventory = [], onOpenAddMed, onOpenStockAdjust }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('ALL');

  const categories = ['ALL', 'Cardiovascular', 'Gastrointestinal', 'Analgesic', 'Respiratory', 'Antibiotic', 'Supplements', 'Insulin'];

  const filtered = (inventory || []).filter(med => {
    const name = (med.name || '').toLowerCase();
    const generic = (med.generic || '').toLowerCase();
    const manufacturer = (med.manufacturer || '').toLowerCase();
    const s = search.toLowerCase();

    const matchesSearch = name.includes(s) || generic.includes(s) || manufacturer.includes(s);
    const matchesCat = category === 'ALL' || (med.category || '').toLowerCase().includes(category.toLowerCase());
    return matchesSearch && matchesCat;
  });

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
          <span className="demo-tag" style={{ background: '#fdf4ff', color: '#c026d3', borderColor: '#f0abfc' }}>
            DGDA অনুমোদিত তালিকা
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            ওষুধের ক্যাটালগ ও প্রাইজ লিস্ট (Medicine Catalog)
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            বাংলাদেশে নিবন্ধিত ব্র্যান্ড, জেনেরিক নাম, থেরাপিউটিক ক্যাটাগরি ও নির্ধারিত সর্বোচ্চ খুচরা মূল্য (MRP)।
          </p>
        </div>

        <button
          onClick={onOpenAddMed}
          className="btn-primary-gradient"
          style={{
            padding: '0.6rem 1.25rem',
            fontSize: '0.84rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem'
          }}
        >
          <Plus size={16} />
          <span>ক্যাটালগে ওষুধ যুক্ত করুন</span>
        </button>
      </div>

      {/* Categories & Search */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '16px',
          padding: '1rem 1.25rem',
          border: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          {categories.map(cat => {
            const isSel = category === cat;
            return (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                style={{
                  padding: '0.35rem 0.75rem',
                  borderRadius: '999px',
                  border: isSel ? '1px solid #7928ca' : '1px solid #e2e8f0',
                  background: isSel ? '#f3e8ff' : '#ffffff',
                  color: isSel ? '#7928ca' : '#475569',
                  fontSize: '0.76rem',
                  fontWeight: isSel ? '800' : '600',
                  cursor: 'pointer'
                }}
              >
                {cat === 'ALL' ? 'সকল বিভাগ' : cat}
              </button>
            );
          })}
        </div>

        <div style={{ position: 'relative', width: '250px' }}>
          <input 
            type="text"
            placeholder="ব্র্যান্ড বা জেনেরিক খুঁজুন..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '0.45rem 0.85rem 0.45rem 2.2rem',
              borderRadius: '999px',
              border: '1px solid #cbd5e1',
              fontSize: '0.82rem',
              outline: 'none'
            }}
          />
          <Search size={14} color="#94a3b8" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
        </div>
      </div>

      {/* Grid of Medicines */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.2rem' }}>
        {filtered.map(med => (
          <div 
            key={med.id}
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              padding: '1.25rem',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1rem'
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <span 
                  style={{
                    background: '#f8fafc',
                    color: '#64748b',
                    padding: '0.15rem 0.5rem',
                    borderRadius: '6px',
                    fontSize: '0.68rem',
                    fontWeight: '800',
                    border: '1px solid #e2e8f0'
                  }}
                >
                  {med.dosageForm}
                </span>

                <span 
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: '800',
                    color: med.quantity > 0 ? '#059669' : '#dc2626',
                    background: med.quantity > 0 ? '#ecfdf5' : '#fee2e2',
                    padding: '0.15rem 0.5rem',
                    borderRadius: '999px'
                  }}
                >
                  {med.quantity > 0 ? `স্টক: ${med.quantity} টি` : 'আউট অব স্টক'}
                </span>
              </div>

              <h4 style={{ fontSize: '1.05rem', fontWeight: '900', color: '#1e1b4b', margin: '0 0 0.2rem' }}>
                {med.name}
              </h4>
              <div style={{ fontSize: '0.78rem', color: '#7928ca', fontWeight: '700' }}>
                {med.generic}
              </div>
              <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.2rem' }}>
                প্রস্তুতকারক: <strong>{med.manufacturer}</strong>
              </div>
              <div style={{ fontSize: '0.72rem', color: '#475569', marginTop: '0.15rem' }}>
                ক্যাটাগরি: {med.category}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem' }}>
              <div>
                <span style={{ fontSize: '0.68rem', color: '#64748b' }}>একক MRP মূল্য:</span>
                <div style={{ fontSize: '1.1rem', fontWeight: '900', color: '#059669' }}>
                  ৳{med.unitPrice.toFixed(2)}
                </div>
              </div>

              <button
                onClick={() => onOpenStockAdjust(med)}
                style={{
                  background: '#f8fafc',
                  border: '1px solid #cbd5e1',
                  borderRadius: '8px',
                  padding: '0.35rem 0.65rem',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  color: '#334155',
                  cursor: 'pointer'
                }}
              >
                স্টক আপডেট
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
