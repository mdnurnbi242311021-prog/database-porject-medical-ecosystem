import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Truck, 
  CheckCircle2, 
  Clock, 
  User, 
  Phone, 
  MapPin, 
  FileText, 
  ArrowRight, 
  XCircle, 
  CreditCard,
  Banknote,
  PackageCheck,
  Search,
  Filter
} from 'lucide-react';

export default function OnlineOrdersManager({ 
  orders = [], 
  onUpdateOrderStatus, 
  onSelectTab 
}) {
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');

  const filteredOrders = (orders || []).filter(o => {
    const pName = (o.patientName || o.customerName || '').toLowerCase();
    const oId = (o.id || '').toLowerCase();
    const oPhone = (o.phone || '');
    const s = search.toLowerCase();

    const matchesSearch = pName.includes(s) || oId.includes(s) || oPhone.includes(s);
    const matchesFilter = filter === 'ALL' || o.status === filter;
    return matchesSearch && matchesFilter;
  });

  const getStatusStep = (status) => {
    const steps = ['ORDER_PLACED', 'PRESCRIPTION_REVIEW', 'CONFIRMED', 'PACKED', 'OUT_FOR_DELIVERY', 'DELIVERED'];
    return steps.indexOf(status);
  };

  const getNextStatus = (current) => {
    switch (current) {
      case 'ORDER_PLACED': return 'PRESCRIPTION_REVIEW';
      case 'PRESCRIPTION_REVIEW': return 'CONFIRMED';
      case 'CONFIRMED': return 'PACKED';
      case 'PACKED': return 'OUT_FOR_DELIVERY';
      case 'OUT_FOR_DELIVERY': return 'DELIVERED';
      default: return 'DELIVERED';
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'ORDER_PLACED':
        return <span style={{ background: '#fef3c7', color: '#d97706', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800' }}>অর্ডার গৃহীত (Placed)</span>;
      case 'PRESCRIPTION_REVIEW':
        return <span style={{ background: '#f3e8ff', color: '#7928ca', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800' }}>প্রেসক্রিপশন রিভিউ</span>;
      case 'CONFIRMED':
        return <span style={{ background: '#e0f2fe', color: '#0284c7', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800' }}>নিশ্চিতকৃত (Confirmed)</span>;
      case 'PACKED':
        return <span style={{ background: '#ecfdf5', color: '#059669', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800' }}>প্যাকিং সম্পন্ন (Packed)</span>;
      case 'OUT_FOR_DELIVERY':
        return <span style={{ background: '#dbeafe', color: '#1d4ed8', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800' }}>ডেলিভারিতে চলমান 🚴</span>;
      case 'DELIVERED':
        return <span style={{ background: '#dcfce7', color: '#15803d', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800' }}>ডেলিভারি সম্পন্ন ✓</span>;
      case 'CANCELLED':
        return <span style={{ background: '#fee2e2', color: '#dc2626', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800' }}>বাতিলকৃত (Cancelled)</span>;
      default:
        return <span>{status}</span>;
    }
  };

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
          <span className="demo-tag" style={{ background: '#e0f2fe', color: '#0284c7', borderColor: '#bae6fd' }}>
            ই-ফার্মেসি অর্ডার হাব
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            অনলাইন ওষুধ অর্ডার ও প্রেসক্রিপশন ডেলিভারি
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            রোগীর ডিজিটাল প্রেসক্রিপশন যাচাই, প্যাকেজিং এবং রাইডারের মাধ্যমে দ্রুত হোম ডেলিভারি ট্র্যাক করুন।
          </p>
        </div>

        <button
          onClick={() => onSelectTab('delivery')}
          style={{
            background: 'linear-gradient(135deg, #0284c7 0%, #059669 100%)',
            color: '#ffffff',
            border: 'none',
            borderRadius: '12px',
            padding: '0.6rem 1.25rem',
            fontSize: '0.84rem',
            fontWeight: '800',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem'
          }}
        >
          <Truck size={16} />
          <span>লাইভ ডেলিভারি ট্র্যাকিং</span>
        </button>
      </div>

      {/* 2. Filter & Search Bar */}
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
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {[
            { id: 'ALL', label: 'সব অর্ডার' },
            { id: 'ORDER_PLACED', label: 'নতুন অর্ডার' },
            { id: 'PACKED', label: 'প্যাকড' },
            { id: 'OUT_FOR_DELIVERY', label: 'অন দ্য ওয়ে 🚴' },
            { id: 'DELIVERED', label: 'সম্পন্ন ✓' }
          ].map(f => {
            const isSel = filter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                style={{
                  padding: '0.4rem 0.8rem',
                  borderRadius: '999px',
                  border: isSel ? '1px solid #0284c7' : '1px solid #e2e8f0',
                  background: isSel ? '#e0f2fe' : '#ffffff',
                  color: isSel ? '#0284c7' : '#475569',
                  fontSize: '0.78rem',
                  fontWeight: isSel ? '800' : '600',
                  cursor: 'pointer'
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div style={{ position: 'relative', width: '250px' }}>
          <input 
            type="text"
            placeholder="অর্ডার আইডি, রোগী বা মোবাইল..."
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

      {/* 3. Orders List Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filteredOrders.length === 0 ? (
          <div style={{ background: '#ffffff', borderRadius: '16px', padding: '3rem', textAlign: 'center', border: '1px solid #e2e8f0', color: '#94a3b8' }}>
            কোনো অনলাইন অর্ডার পাওয়া যায়নি।
          </div>
        ) : (
          filteredOrders.map(order => {
            const stepIdx = getStatusStep(order.status);
            const isCompleted = order.status === 'DELIVERED';

            return (
              <div 
                key={order.id}
                style={{
                  background: '#ffffff',
                  borderRadius: '18px',
                  padding: '1.35rem',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem'
                }}
              >
                {/* Top Row: Order ID, Status, Date */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.85rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ fontWeight: '900', fontSize: '1.05rem', color: '#1e1b4b' }}>
                      #{order.id}
                    </div>
                    {getStatusBadge(order.status)}
                    <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                      তারিখ: {order.orderDate}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <span 
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: '800',
                        color: order.paymentStatus === 'PAID_ONLINE' ? '#059669' : '#d97706',
                        background: order.paymentStatus === 'PAID_ONLINE' ? '#ecfdf5' : '#fef3c7',
                        padding: '0.2rem 0.55rem',
                        borderRadius: '6px'
                      }}
                    >
                      {order.paymentStatus === 'PAID_ONLINE' ? 'অনলাইন পেইড ✓' : 'ক্যাশ অন ডেলিভারি (COD)'}
                    </span>

                    {!isCompleted && (
                      <button
                        onClick={() => onUpdateOrderStatus(order.id, getNextStatus(order.status))}
                        style={{
                          background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '8px',
                          padding: '0.45rem 0.95rem',
                          fontSize: '0.78rem',
                          fontWeight: '800',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.35rem'
                        }}
                      >
                        <span>পরবর্তী ধাপ: {getNextStatus(order.status)}</span>
                        <ArrowRight size={14} />
                      </button>
                    )}
                  </div>
                </div>

                {/* Middle Row: Patient & Delivery Details */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                  <div>
                    <div style={{ fontSize: '0.74rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase' }}>
                      রোগীর বিবরণ ও ঠিকানা:
                    </div>
                    <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#1e1b4b', marginTop: '0.2rem' }}>
                      {order.patientName} <span style={{ fontSize: '0.75rem', color: '#7928ca', fontWeight: '700' }}>({order.healthcareId})</span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#475569', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.25rem' }}>
                      <MapPin size={13} color="#dc2626" />
                      <span>{order.deliveryAddress}</span>
                    </div>
                    <div style={{ fontSize: '0.76rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.15rem' }}>
                      <Phone size={13} />
                      <span>{order.phone}</span>
                    </div>
                  </div>

                  {/* Medicines List */}
                  <div>
                    <div style={{ fontSize: '0.74rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase' }}>
                      অর্ডারকৃত ওষুধ ({order.items.length} টি):
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginTop: '0.3rem' }}>
                      {order.items.map((it, i) => (
                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#334155' }}>
                          <span>• {it.name} ({it.quantity} টি)</span>
                          <span style={{ fontWeight: '700' }}>৳{it.total.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '900', color: '#059669', marginTop: '0.45rem', paddingTop: '0.35rem', borderTop: '1px dashed #e2e8f0' }}>
                      <span>ডেলিভারি ফি সহ মোট:</span>
                      <span>৳{order.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Row: Workflow Progress Bar */}
                <div style={{ background: '#f8fafc', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', fontWeight: '700', color: '#64748b', marginBottom: '0.4rem' }}>
                    <span style={{ color: stepIdx >= 0 ? '#059669' : '#94a3b8' }}>১. অর্ডার গৃহীত</span>
                    <span style={{ color: stepIdx >= 1 ? '#059669' : '#94a3b8' }}>২. প্রেসক্রিপশন রিভিউ</span>
                    <span style={{ color: stepIdx >= 2 ? '#059669' : '#94a3b8' }}>৩. নিশ্চিতকৃত</span>
                    <span style={{ color: stepIdx >= 3 ? '#059669' : '#94a3b8' }}>৪. প্যাকড</span>
                    <span style={{ color: stepIdx >= 4 ? '#059669' : '#94a3b8' }}>৫. ডেলিভারিতে 🚴</span>
                    <span style={{ color: stepIdx >= 5 ? '#059669' : '#94a3b8' }}>৬. ডেলিভারি সম্পন্ন</span>
                  </div>
                  <div style={{ width: '100%', height: '6px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
                    <div 
                      style={{
                        width: `${((stepIdx + 1) / 6) * 100}%`,
                        height: '100%',
                        background: 'linear-gradient(90deg, #10b981, #06b6d4)',
                        transition: 'width 0.3s ease'
                      }}
                    />
                  </div>
                </div>

              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
