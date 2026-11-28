import React, { useState } from 'react';
import { 
  Boxes, 
  Search, 
  Plus, 
  Filter, 
  AlertTriangle, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  ThermometerSnowflake, 
  Edit3, 
  ArrowUpDown, 
  RotateCcw,
  Sparkles,
  ShieldCheck,
  Tag
} from 'lucide-react';

export default function InventoryManagement({ 
  inventory = [], 
  onOpenAddMed, 
  onOpenStockAdjust, 
  onOpenAI 
}) {
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');

  // Filtering
  const filtered = (inventory || []).filter(item => {
    const name = (item.name || '').toLowerCase();
    const generic = (item.generic || '').toLowerCase();
    const manufacturer = (item.manufacturer || '').toLowerCase();
    const batchNo = (item.batchNo || '').toLowerCase();
    const shelf = (item.shelfLocation || '').toLowerCase();
    const s = searchQuery.toLowerCase();

    const matchesSearch = 
      name.includes(s) ||
      generic.includes(s) ||
      manufacturer.includes(s) ||
      batchNo.includes(s) ||
      shelf.includes(s);

    const matchesStatus = filterStatus === 'ALL' || item.status === filterStatus;
    const matchesCategory = categoryFilter === 'ALL' || (item.category || '').includes(categoryFilter);

    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'IN_STOCK':
        return <span style={{ background: '#ecfdf5', color: '#059669', padding: '0.2rem 0.55rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800', border: '1px solid #a7f3d0' }}>🟢 স্টকে আছে</span>;
      case 'LOW_STOCK':
        return <span style={{ background: '#fef3c7', color: '#d97706', padding: '0.2rem 0.55rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800', border: '1px solid #fde68a' }}>🟡 কম স্টক</span>;
      case 'NEAR_EXPIRY':
        return <span style={{ background: '#fee2e2', color: '#dc2626', padding: '0.2rem 0.55rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800', border: '1px solid #fca5a5' }}>🟠 মেয়াদ সন্নিকটে</span>;
      case 'EXPIRED':
        return <span style={{ background: '#450a0a', color: '#fecaca', padding: '0.2rem 0.55rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800', border: '1px solid #991b1b' }}>🔴 মেয়াদোত্তীর্ণ (Quarantined)</span>;
      case 'OUT_OF_STOCK':
        return <span style={{ background: '#f1f5f9', color: '#475569', padding: '0.2rem 0.55rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800', border: '1px solid #cbd5e1' }}>⚫ স্টক নেই</span>;
      default:
        return <span style={{ background: '#f1f5f9', color: '#475569', padding: '0.2rem 0.55rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800' }}>{status}</span>;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* 1. Header & Quick Actions */}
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
            ডিজিটাল ইনভেন্টরি
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            ওষুধের স্টক ও ইনভেন্টরি ম্যানেজমেন্ট
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            রিয়েল-টাইম স্টক ট্র্যাকিং, ব্যাচ নম্বর, কোল্ড-চেইন মনিটরিং এবং স্বয়ংক্রিয় রি-অর্ডার লেভেল।
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem' }}>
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
            <span>নতুন ওষুধ যুক্ত করুন</span>
          </button>
        </div>
      </div>

      {/* 2. Filters & Search Control Bar */}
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
        {/* Status Filter Buttons */}
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {[
            { id: 'ALL', label: 'সব ওষুধ' },
            { id: 'IN_STOCK', label: '🟢 স্টকে আছে' },
            { id: 'LOW_STOCK', label: '🟡 কম স্টক' },
            { id: 'NEAR_EXPIRY', label: '🟠 মেয়াদ সন্নিকটে' },
            { id: 'EXPIRED', label: '🔴 মেয়াদোত্তীর্ণ' },
            { id: 'OUT_OF_STOCK', label: '⚫ স্টক নেই' }
          ].map((f) => {
            const isSel = filterStatus === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setFilterStatus(f.id)}
                style={{
                  padding: '0.4rem 0.8rem',
                  borderRadius: '999px',
                  border: isSel ? '1px solid #059669' : '1px solid #e2e8f0',
                  background: isSel ? '#ecfdf5' : '#ffffff',
                  color: isSel ? '#059669' : '#475569',
                  fontSize: '0.78rem',
                  fontWeight: isSel ? '800' : '600',
                  cursor: 'pointer',
                  transition: 'all 0.15s'
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Search Bar */}
        <div style={{ position: 'relative', width: '260px' }}>
          <input 
            type="text"
            placeholder="ব্র্যান্ড, জেনেরিক বা ব্যাচ নং..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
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

      {/* 3. Medicines Inventory Table */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
          overflow: 'hidden'
        }}
      >
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', textAlign: 'left', color: '#475569' }}>
                <th style={{ padding: '0.85rem 1rem' }}>ওষুধ ও জেনেরিক নাম</th>
                <th style={{ padding: '0.85rem 1rem' }}>প্রস্তুতকারক ও ক্যাটাগরি</th>
                <th style={{ padding: '0.85rem 1rem' }}>ব্যাচ ও লোকেশন</th>
                <th style={{ padding: '0.85rem 1rem' }}>বর্তমান স্টক</th>
                <th style={{ padding: '0.85rem 1rem' }}>একক মূল্য</th>
                <th style={{ padding: '0.85rem 1rem' }}>মেয়াদ</th>
                <th style={{ padding: '0.85rem 1rem' }}>স্ট্যাটাস</th>
                <th style={{ padding: '0.85rem 1rem', textAlign: 'center' }}>অ্যাকশন</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ textAlign: 'center', padding: '2.5rem', color: '#94a3b8' }}>
                    কোনো ওষুধ খুঁজে পাওয়া যায়নি।
                  </td>
                </tr>
              ) : (
                filtered.map((item) => {
                  const isColdChain = item.shelfLocation.toLowerCase().includes('cold') || item.shelfLocation.toLowerCase().includes('ref');
                  const isExpired = item.status === 'EXPIRED';

                  return (
                    <tr key={item.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '0.85rem 1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <span style={{ fontWeight: '900', color: '#1e1b4b', fontSize: '0.88rem' }}>{item.name}</span>
                          {item.rxRequired ? (
                            <span style={{ fontSize: '0.62rem', background: '#fee2e2', color: '#dc2626', padding: '0.05rem 0.35rem', borderRadius: '4px', fontWeight: '800' }}>Rx</span>
                          ) : (
                            <span style={{ fontSize: '0.62rem', background: '#f0fdf4', color: '#16a34a', padding: '0.05rem 0.35rem', borderRadius: '4px', fontWeight: '800' }}>OTC</span>
                          )}
                        </div>
                        <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.15rem' }}>
                          {item.generic} ({item.dosageForm})
                        </div>
                      </td>

                      <td style={{ padding: '0.85rem 1rem' }}>
                        <div style={{ fontWeight: '700', color: '#334155' }}>{item.manufacturer}</div>
                        <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{item.category}</div>
                      </td>

                      <td style={{ padding: '0.85rem 1rem' }}>
                        <div style={{ fontWeight: '700', color: '#1e1b4b', fontFamily: 'monospace' }}>#{item.batchNo}</div>
                        <div style={{ fontSize: '0.72rem', color: isColdChain ? '#0284c7' : '#64748b', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.1rem' }}>
                          {isColdChain && <ThermometerSnowflake size={11} />}
                          <span>{item.shelfLocation}</span>
                        </div>
                      </td>

                      <td style={{ padding: '0.85rem 1rem' }}>
                        <div style={{ fontSize: '0.95rem', fontWeight: '900', color: item.quantity <= item.minStock ? '#dc2626' : '#1e1b4b' }}>
                          {item.quantity} টি
                        </div>
                        <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>
                          মিনিমাম: {item.minStock} টি
                        </div>
                      </td>

                      <td style={{ padding: '0.85rem 1rem', fontWeight: '800', color: '#059669' }}>
                        ৳{item.unitPrice.toFixed(2)}
                      </td>

                      <td style={{ padding: '0.85rem 1rem', color: isExpired ? '#dc2626' : '#475569', fontWeight: isExpired ? '800' : '500' }}>
                        {item.expiryDate}
                      </td>

                      <td style={{ padding: '0.85rem 1rem' }}>
                        {getStatusBadge(item.status)}
                      </td>

                      <td style={{ padding: '0.85rem 1rem', textAlign: 'center' }}>
                        <button
                          onClick={() => onOpenStockAdjust(item)}
                          style={{
                            background: '#f8fafc',
                            border: '1px solid #cbd5e1',
                            borderRadius: '8px',
                            padding: '0.35rem 0.65rem',
                            fontSize: '0.75rem',
                            fontWeight: '700',
                            color: '#334155',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem'
                          }}
                        >
                          <Edit3 size={13} />
                          <span>স্টক সমন্বয়</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
