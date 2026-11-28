import React, { useState } from 'react';
import { 
  BookOpen, 
  Plus, 
  Search, 
  Edit3, 
  CheckCircle2, 
  XCircle, 
  DollarSign, 
  Clock, 
  Droplet,
  Tag
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function TestCatalogManager() {
  const { testCatalog, addCatalogTest, updateCatalogTest, toggleCatalogTest } = useEcosystem();

  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTest, setEditingTest] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    category: 'Biochemistry',
    sampleType: 'Serum',
    price: '',
    tat: '৪ ঘণ্টা',
    instructions: '১২ ঘণ্টা ফাস্টিং আবশ্যক।',
    code: 'BIO-NEW'
  });

  const categories = ['All', 'Hematology', 'Biochemistry', 'Cardiology', 'Clinical Pathology', 'Radiology', 'Endocrinology', 'Serology'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredTests = testCatalog.filter(t => {
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) || (t.code && t.code.toLowerCase().includes(search.toLowerCase()));
    const matchCat = selectedCategory === 'All' || t.category === selectedCategory;
    return matchSearch && matchCat;
  });

  const handleSave = (e) => {
    e.preventDefault();
    if (editingTest) {
      updateCatalogTest(editingTest.id, {
        ...formData,
        price: parseFloat(formData.price) || 0
      });
      setEditingTest(null);
    } else {
      addCatalogTest({
        ...formData,
        price: parseFloat(formData.price) || 0
      });
      setShowAddModal(false);
    }
    setFormData({
      name: '',
      category: 'Biochemistry',
      sampleType: 'Serum',
      price: '',
      tat: '৪ ঘণ্টা',
      instructions: 'সাধারণ নির্দেশনা।',
      code: 'BIO-NEW'
    });
  };

  const handleOpenEdit = (test) => {
    setEditingTest(test);
    setFormData({
      name: test.name,
      category: test.category,
      sampleType: test.sampleType,
      price: test.price.toString(),
      tat: test.tat,
      instructions: test.instructions,
      code: test.code || 'TEST-01'
    });
  };

  return (
    <div 
      className="glass-card"
      style={{
        background: '#ffffff',
        borderRadius: '24px',
        padding: '2rem',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 15px rgba(0,0,0,0.02)',
        marginBottom: '1.75rem'
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ fontSize: '0.78rem', fontWeight: '800', color: '#0891b2', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            LABORATORY SERVICES DIRECTORY
          </div>
          <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#1e1b4b' }}>
            Test Catalog Management (টেস্ট ক্যাটালগ ও মূল্যতালিকা)
          </h3>
        </div>

        <button
          onClick={() => {
            setEditingTest(null);
            setShowAddModal(true);
          }}
          className="btn-primary-gradient"
          style={{ padding: '0.65rem 1.4rem', fontSize: '0.85rem' }}
        >
          <Plus size={16} />
          <span>+ নতুন টেস্ট যুক্ত করুন</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {/* Category Pills */}
        <div style={{ display: 'flex', gap: '0.35rem', overflowX: 'auto', paddingBottom: '4px' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '0.35rem 0.75rem',
                borderRadius: '8px',
                border: selectedCategory === cat ? '1.5px solid #0891b2' : '1px solid #e2e8f0',
                background: selectedCategory === cat ? '#e0f2fe' : '#ffffff',
                color: selectedCategory === cat ? '#0369a1' : '#475569',
                fontSize: '0.78rem',
                fontWeight: selectedCategory === cat ? '800' : '600',
                cursor: 'pointer'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search */}
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: '#f8fafc',
            border: '1px solid #cbd5e1',
            borderRadius: '10px',
            padding: '0.4rem 0.8rem',
            width: '220px'
          }}
        >
          <Search size={14} color="#94a3b8" />
          <input 
            type="text"
            placeholder="টেস্ট নাম বা কোড..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent', fontSize: '0.82rem' }}
          />
        </div>
      </div>

      {/* Catalog Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
        {filteredTests.map((test) => (
          <div
            key={test.id}
            style={{
              background: '#ffffff',
              borderRadius: '18px',
              border: test.available ? '1px solid #e2e8f0' : '1px dashed #cbd5e1',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              opacity: test.available ? 1 : 0.6,
              transition: 'all 0.2s'
            }}
            className="catalog-card-hover"
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.35rem' }}>
                <span style={{ fontSize: '0.68rem', fontWeight: '800', color: '#0891b2', background: '#e0f2fe', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>
                  {test.category}
                </span>
                <button
                  onClick={() => toggleCatalogTest(test.id)}
                  style={{
                    background: test.available ? '#d1fae5' : '#fee2e2',
                    color: test.available ? '#065f46' : '#dc2626',
                    border: 'none',
                    borderRadius: '999px',
                    padding: '0.15rem 0.5rem',
                    fontSize: '0.68rem',
                    fontWeight: '800',
                    cursor: 'pointer'
                  }}
                >
                  {test.available ? 'সক্রিয় (Active)' : 'নিষ্ক্রিয় (Inactive)'}
                </button>
              </div>

              <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.25rem' }}>
                {test.name}
              </h4>

              <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.6rem' }}>
                নমুনা: <strong>{test.sampleType}</strong>
              </div>

              <div style={{ fontSize: '0.75rem', color: '#475569', background: '#f8fafc', padding: '0.5rem', borderRadius: '8px', marginBottom: '0.75rem' }}>
                প্রস্তুতি: {test.instructions}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '0.6rem' }}>
              <div>
                <div style={{ fontSize: '0.68rem', color: '#64748b' }}>TAT: {test.tat}</div>
                <div style={{ fontSize: '1.15rem', fontWeight: '900', color: '#0891b2' }}>{test.price} ৳</div>
              </div>

              <button
                onClick={() => handleOpenEdit(test)}
                style={{
                  background: '#f8fafc',
                  border: '1px solid #cbd5e1',
                  borderRadius: '8px',
                  padding: '0.35rem 0.75rem',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  color: '#334155',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}
              >
                <Edit3 size={13} />
                <span>সম্পাদনা</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Test Modal */}
      {(showAddModal || editingTest) && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.6)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1rem'
          }}
        >
          <div 
            style={{
              background: '#ffffff',
              borderRadius: '24px',
              padding: '2rem',
              maxWidth: '520px',
              width: '100%',
              boxShadow: '0 20px 45px rgba(0,0,0,0.2)'
            }}
          >
            <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '1.25rem' }}>
              {editingTest ? 'টেস্টের বিবরণ ও মূল্য পরিবর্তন' : 'নতুন টেস্ট ক্যাটালগে যুক্ত করুন'}
            </h3>

            <form onSubmit={handleSave} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>টেস্টের নাম:</label>
                <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1' }} />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>ক্যাটাগরি:</label>
                <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#ffffff' }}>
                  {categories.filter(c => c !== 'All').map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>নমুনার ধরন:</label>
                <input type="text" value={formData.sampleType} onChange={(e) => setFormData({ ...formData, sampleType: e.target.value })} required style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1' }} />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>মূল্য (৳):</label>
                <input type="number" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} required style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1' }} />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>টার্নঅ্যারাউন্ড টাইম (TAT):</label>
                <input type="text" value={formData.tat} onChange={(e) => setFormData({ ...formData, tat: e.target.value })} required style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1' }} />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>প্রস্তুতি নির্দেশনা:</label>
                <input type="text" value={formData.instructions} onChange={(e) => setFormData({ ...formData, instructions: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1' }} />
              </div>

              <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '0.5rem' }}>
                <button type="button" onClick={() => { setShowAddModal(false); setEditingTest(null); }} style={{ background: '#f1f5f9', border: 'none', borderRadius: '10px', padding: '0.65rem 1.25rem', fontWeight: '700', cursor: 'pointer', color: '#64748b' }}>
                  বাতিল
                </button>
                <button type="submit" className="btn-primary-gradient" style={{ padding: '0.65rem 1.5rem', fontSize: '0.85rem' }}>
                  সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .catalog-card-hover:hover {
          border-color: #38bdf8 !important;
          box-shadow: 0 8px 20px rgba(8, 145, 178, 0.1);
        }
      `}</style>
    </div>
  );
}
