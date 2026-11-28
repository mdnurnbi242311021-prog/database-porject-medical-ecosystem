import React from 'react';
import { 
  Truck, 
  MapPin, 
  Phone, 
  User, 
  CheckCircle2, 
  Clock, 
  Navigation, 
  AlertCircle,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

export default function DeliveryManagement({ 
  orders = [], 
  onUpdateOrderStatus 
}) {
  const activeDeliveries = orders.filter(o => o.status !== 'CANCELLED');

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
            ডেলিভারি নেটওয়ার্ক
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            হোম ডেলিভারি ও রাইডার ট্র্যাকিং (Delivery Hub)
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            ধানমন্ডি, কলাবাগান, শুক্রাবাদ ও আশপাশের এলাকায় কোল্ড-চেইন ও দ্রুততম সময়ে ওষুধ পৌঁছে দিন।
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#f0fdf4', padding: '0.45rem 0.95rem', borderRadius: '12px', border: '1px solid #bbf7d0' }}>
          <ShieldCheck size={16} color="#16a34a" />
          <span style={{ fontSize: '0.78rem', fontWeight: '800', color: '#15803d' }}>
            ২৪/৭ কুইক এক্সপ্রেস ডেলিভারি সক্রিয়
          </span>
        </div>
      </div>

      {/* 2. Active Delivery Tracking Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.25rem' }}>
        {activeDeliveries.map(ord => {
          const isDelivered = ord.status === 'DELIVERED';
          const isOut = ord.status === 'OUT_FOR_DELIVERY';

          return (
            <div 
              key={ord.id}
              style={{
                background: '#ffffff',
                borderRadius: '18px',
                padding: '1.35rem',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem'
              }}
            >
              <div>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div>
                    <div style={{ fontSize: '1.05rem', fontWeight: '900', color: '#1e1b4b' }}>
                      #{ord.id}
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.1rem' }}>
                      অর্ডার সময়: {ord.orderDate}
                    </div>
                  </div>

                  <span 
                    style={{
                      background: isDelivered ? '#ecfdf5' : isOut ? '#dbeafe' : '#fef3c7',
                      color: isDelivered ? '#059669' : isOut ? '#1d4ed8' : '#d97706',
                      padding: '0.25rem 0.65rem',
                      borderRadius: '999px',
                      fontSize: '0.74rem',
                      fontWeight: '800'
                    }}
                  >
                    {isDelivered ? 'ডেলিভার্ড ✓' : isOut ? 'রাইডার অন দ্য ওয়ে 🚴' : 'প্রস্তুত হচ্ছে'}
                  </span>
                </div>

                {/* Patient & Address */}
                <div style={{ background: '#f8fafc', padding: '0.85rem', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#1e1b4b' }}>
                    {ord.patientName} ({ord.healthcareId})
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#475569', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.3rem' }}>
                    <MapPin size={13} color="#dc2626" />
                    <span>{ord.deliveryAddress}</span>
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.2rem' }}>
                    <Phone size={13} />
                    <span>রোগীর ফোন: {ord.phone}</span>
                  </div>
                </div>

                {/* Rider Info Card */}
                <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', background: '#f0fdf4', borderRadius: '12px', border: '1px solid #dcfce7' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: '#10b981', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <User size={16} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.82rem', fontWeight: '800', color: '#065f46' }}>
                        {ord.rider?.name || 'রাইডার মোঃ শামীম'}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#047857' }}>
                        {ord.rider?.phone || '01811-223344'}
                      </div>
                    </div>
                  </div>

                  <a 
                    href={`tel:${ord.rider?.phone || '01811223344'}`}
                    style={{
                      background: '#ffffff',
                      border: '1px solid #a7f3d0',
                      color: '#059669',
                      padding: '0.35rem 0.65rem',
                      borderRadius: '8px',
                      fontSize: '0.74rem',
                      fontWeight: '800',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem'
                    }}
                  >
                    <Phone size={12} />
                    <span>কল দিন</span>
                  </a>
                </div>
              </div>

              {/* Bottom Action */}
              <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '0.85rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: '900', color: '#059669' }}>
                  ৳{ord.total.toFixed(2)} ({ord.paymentStatus === 'PAID_ONLINE' ? 'পেইড' : 'ক্যাশ'})
                </div>

                {!isDelivered ? (
                  <button
                    onClick={() => onUpdateOrderStatus(ord.id, 'DELIVERED')}
                    style={{
                      background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '0.45rem 0.85rem',
                      fontSize: '0.76rem',
                      fontWeight: '800',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem'
                    }}
                  >
                    <CheckCircle2 size={14} />
                    <span>ডেলিভারি সম্পন্ন মার্ক করুন</span>
                  </button>
                ) : (
                  <span style={{ fontSize: '0.76rem', color: '#059669', fontWeight: '800' }}>
                    ✓ সফলভাবে হস্তান্তরিত
                  </span>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
