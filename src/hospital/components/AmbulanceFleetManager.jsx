import React, { useState } from 'react';
import { 
  Truck, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  Activity, 
  Navigation, 
  CheckCircle2, 
  Clock, 
  Plus 
} from 'lucide-react';

export default function AmbulanceFleetManager({ 
  ambulanceFleet = [], 
  onDispatchAmbulance 
}) {
  const [fleet, setFleet] = useState(ambulanceFleet);
  const [dispatchModal, setDispatchModal] = useState(false);
  const [selectedAmb, setSelectedAmb] = useState(null);
  const [destination, setDestination] = useState('বাড়ি-১৪, রোড-৭, ধানমন্ডি, ঢাকা');

  const handleOpenDispatch = (amb) => {
    setSelectedAmb(amb);
    setDispatchModal(true);
  };

  const handleConfirmDispatch = (e) => {
    e.preventDefault();
    if (selectedAmb) {
      onDispatchAmbulance(selectedAmb.id, destination);
      setFleet(prev => prev.map(a => a.id === selectedAmb.id ? { ...a, status: 'EN_ROUTE', location: destination } : a));
    }
    setDispatchModal(false);
  };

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
            জরুরি পরিবহন ও রেসকিউ
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: '0.3rem 0 0' }}>
            অ্যাম্বুলেন্স বহর ও লাইভ জিপিএস ডিসপ্যাচ (Ambulance Fleet)
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
            আইসিইউ ও এএলএস সজ্জিত অ্যাম্বুলেন্স ট্র্যাকিং, জরুরি কল রিসিভিং ও রিয়েল-টাইম রওয়ানা ট্র্যাকিং।
          </p>
        </div>
      </div>

      {/* Fleet Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
        {fleet.map((amb) => {
          const isAvail = amb.status === 'AVAILABLE';
          const isEnRoute = amb.status === 'EN_ROUTE';

          return (
            <div 
              key={amb.id}
              style={{
                background: '#ffffff',
                borderRadius: '18px',
                padding: '1.5rem',
                border: `1.5px solid ${isAvail ? '#a7f3d0' : isEnRoute ? '#93c5fd' : '#fde68a'}`,
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <div 
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '12px',
                        background: isAvail ? '#ecfdf5' : '#eff6ff',
                        color: isAvail ? '#059669' : '#0284c7',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Truck size={22} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                        {amb.vehicleNo}
                      </h4>
                      <div style={{ fontSize: '0.74rem', color: '#64748b' }}>
                        চালক: <strong>{amb.driver}</strong>
                      </div>
                    </div>
                  </div>

                  <span 
                    style={{
                      background: isAvail ? '#ecfdf5' : isEnRoute ? '#eff6ff' : '#fffbeb',
                      color: isAvail ? '#059669' : isEnRoute ? '#0284c7' : '#d97706',
                      border: `1px solid ${isAvail ? '#a7f3d0' : isEnRoute ? '#bfdbfe' : '#fde68a'}`,
                      padding: '0.2rem 0.6rem',
                      borderRadius: '999px',
                      fontSize: '0.7rem',
                      fontWeight: '800'
                    }}
                  >
                    {amb.status}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '1rem', fontSize: '0.78rem', background: '#f8fafc', padding: '0.75rem', borderRadius: '10px', border: '1px solid #f1f5f9' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <MapPin size={14} color="#dc2626" />
                    <span>বর্তমান অবস্থান: <strong>{amb.location}</strong></span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <ShieldCheck size={14} color="#059669" />
                    <span>সরঞ্জাম: {amb.equipment}</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem' }}>
                <a
                  href={`tel:${amb.phone}`}
                  style={{
                    flex: 1,
                    background: '#f8fafc',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    padding: '0.5rem',
                    fontSize: '0.76rem',
                    fontWeight: '700',
                    color: '#334155',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.3rem'
                  }}
                >
                  <Phone size={13} color="#0284c7" />
                  <span>ফোন করুন</span>
                </a>

                {isAvail && (
                  <button
                    onClick={() => handleOpenDispatch(amb)}
                    className="btn-primary-gradient"
                    style={{ flex: 1.2, padding: '0.5rem', fontSize: '0.76rem', fontWeight: '800', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem' }}
                  >
                    <Navigation size={13} />
                    <span>জরুরি ডিসপ্যাচ</span>
                  </button>
                )}

                {isEnRoute && (
                  <button
                    onClick={() => setFleet(prev => prev.map(a => a.id === amb.id ? { ...a, status: 'AVAILABLE', location: 'হাসপাতাল স্ট্যান্ডবাই' } : a))}
                    style={{ flex: 1.2, background: '#ecfdf5', border: '1px solid #a7f3d0', color: '#059669', borderRadius: '8px', padding: '0.5rem', fontSize: '0.76rem', fontWeight: '800', cursor: 'pointer' }}
                  >
                    হাসপাতালে প্রত্যাবর্তন ✓
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Dispatch Modal */}
      {dispatchModal && (
        <div className="modal-overlay" onClick={() => setDispatchModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '480px', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1e1b4b', marginBottom: '1rem' }}>
              অ্যাম্বুলেন্স জরুরি ডিসপ্যাচ
            </h3>

            <form onSubmit={handleConfirmDispatch} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: '#334155', marginBottom: '0.25rem' }}>গন্তব্য / রোগীর ঠিকানা</label>
                <input 
                  type="text" 
                  value={destination} 
                  onChange={(e) => setDestination(e.target.value)} 
                  required 
                  style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} 
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
                <button type="button" onClick={() => setDispatchModal(false)} style={{ padding: '0.6rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: '700', cursor: 'pointer' }}>
                  বাতিল
                </button>
                <button type="submit" className="btn-primary-gradient" style={{ padding: '0.6rem 1.4rem', borderRadius: '8px', fontWeight: '800' }}>
                  ডিসপ্যাচ নিশ্চিত করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
