import React, { useState, useEffect } from 'react';
import { 
  X, 
  Phone, 
  ShieldAlert, 
  MapPin, 
  Navigation, 
  Ambulance, 
  Activity, 
  HeartHandshake, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  Sparkles,
  RefreshCw,
  Building2,
  Stethoscope
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function EmergencyDispatchModal({ isOpen, onClose }) {
  const { addTimelineEvent, setNotifications } = useEcosystem();

  const [dispatchStatus, setDispatchStatus] = useState('IDLE'); // 'IDLE' | 'DISPATCHING' | 'EN_ROUTE' | 'ARRIVED'
  const [etaMinutes, setEtaMinutes] = useState(8);
  const [selectedEmergencyType, setSelectedEmergencyType] = useState('তীব্র শ্বাসকষ্ট / হার্ট অ্যাটাক');
  const [gpsLocation, setGpsLocation] = useState({
    address: 'বাড়ি #৩৪, রোড #৯/এ, ধানমন্ডি, ঢাকা-১২০৯',
    lat: '23.7465° N',
    lng: '90.3760° E',
    accuracy: '± ৩ মিটার (GPS একুরেসি)'
  });

  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');

  const emergencyContacts = [
    { name: 'জাতীয় জরুরি সেবা (Ambulance / Police)', number: '999', icon: Ambulance, color: '#dc2626', bg: '#fef2f2' },
    { name: 'স্বাস্থ্য বাতায়ন (DGHS Helpline)', number: '16263', icon: Phone, color: '#059669', bg: '#ecfdf5' },
    { name: 'ঢাকা মেডিকেল কলেজ ইমার্জেন্সি', number: '01711-223344', icon: Building2, color: '#2563eb', bg: '#eff6ff' },
    { name: 'আইসিডিডিআর,বি জরুরি বিভাগ', number: '02-9840523', icon: Stethoscope, color: '#7c3aed', bg: '#f5f3ff' }
  ];

  // Dispatch Countdown Simulator
  useEffect(() => {
    let timer;
    if (dispatchStatus === 'EN_ROUTE' && etaMinutes > 1) {
      timer = setInterval(() => {
        setEtaMinutes(prev => Math.max(1, prev - 1));
      }, 45000);
    }
    return () => clearInterval(timer);
  }, [dispatchStatus, etaMinutes]);

  if (!isOpen) return null;

  const handleStartDispatch = () => {
    setDispatchStatus('DISPATCHING');
    setTimeout(() => {
      setDispatchStatus('EN_ROUTE');
      setEtaMinutes(7);
      
      // Log to ecosystem
      if (typeof setNotifications === 'function') {
        setNotifications(prev => [
          {
            id: `sos-${Date.now()}`,
            title: '🚨 জরুরি অ্যাম্বুলেন্স ডিসপ্যাচ নিশ্চিত!',
            desc: `ধানমন্ডি লোকেশনে সেন্ট্রাল ইমার্জেন্সি অ্যাম্বুলেন্স পাঠানো হয়েছে। আনুমানিক পৌঁছানোর সময় ৭ মিনিট।`,
            time: 'এখনই',
            unread: true,
            type: 'emergency'
          },
          ...(prev || [])
        ]);
      }
      if (typeof addTimelineEvent === 'function') {
        addTimelineEvent('জরুরি অ্যাম্বুলেন্স তলব', 'জাতীয় ইমার্জেন্সি সার্ভিস', 'ধানমন্ডি ট্র্যাকিং পয়েন্টে আইসিইউ অ্যাম্বুলেন্স ডিসপ্যাচ করা হয়েছে।');
      }
    }, 1200);
  };

  const handleReset = () => {
    setDispatchStatus('IDLE');
  };

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 1250 }}>
      <div 
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '700px',
          width: '95%',
          background: '#ffffff',
          borderRadius: '26px',
          padding: '2.25rem',
          border: '1.5px solid rgba(220, 38, 38, 0.25)',
          boxShadow: '0 25px 50px -12px rgba(220, 38, 38, 0.25)',
          color: '#0f172a',
          maxHeight: '92vh',
          overflowY: 'auto'
        }}
      >
        {/* Top SOS Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #fee2e2', paddingBottom: '1.25rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div 
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 6px 18px rgba(220, 38, 38, 0.35)'
              }}
            >
              <ShieldAlert size={28} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span 
                  style={{
                    background: '#fef2f2',
                    color: '#dc2626',
                    fontSize: '0.72rem',
                    fontWeight: '900',
                    padding: '0.15rem 0.6rem',
                    borderRadius: '999px',
                    border: '1px solid #fecaca',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}
                >
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#dc2626', display: 'inline-block' }} className="animate-radar" />
                  ২৪/৭ জাতীয় জরুরি রেসপন্স
                </span>
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '900', color: '#7f1d1d', margin: '0.2rem 0 0' }}>
                জরুরি স্বাস্থ্যসেবা ও অ্যাম্বুলেন্স ডিসপ্যাচ
              </h3>
            </div>
          </div>

          <button 
            onClick={onClose}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#64748b'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Live GPS Dispatch Box */}
        <div 
          style={{
            background: dispatchStatus === 'EN_ROUTE' ? '#f0fdf4' : 'linear-gradient(135deg, #fff1f2 0%, #fff7ed 100%)',
            border: dispatchStatus === 'EN_ROUTE' ? '1.5px solid #86efac' : '1.5px solid #fecdd3',
            borderRadius: '20px',
            padding: '1.35rem',
            marginBottom: '1.5rem',
            transition: 'all 0.3s ease'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#991b1b', fontWeight: '800', fontSize: '0.88rem' }}>
              <Navigation size={17} color="#dc2626" />
              <span>লাইভ GPS লোকেশন ট্র্যাকার</span>
            </div>
            <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#059669', background: '#ecfdf5', padding: '0.15rem 0.5rem', borderRadius: '6px' }}>
              ● লাইভ ট্র্যাকিং সক্রিয় ({gpsLocation.accuracy})
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', marginBottom: '1rem' }}>
            <MapPin size={20} color="#dc2626" style={{ marginTop: '2px', flexShrink: 0 }} />
            <div>
              <div style={{ fontWeight: '800', fontSize: '0.95rem', color: '#0f172a' }}>
                {gpsLocation.address}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '0.1rem' }}>
                কোঅর্ডিনেটস: {gpsLocation.lat}, {gpsLocation.lng} • নিকটতম ল্যান্ডমার্ক: ধানমন্ডি গভঃ বয়েজ স্কুল সংলগ্ন
              </div>
            </div>
          </div>

          {/* DISPATCH ACTION STATUS */}
          {dispatchStatus === 'IDLE' && (
            <button
              onClick={handleStartDispatch}
              style={{
                width: '100%',
                background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '14px',
                padding: '0.95rem 1.5rem',
                fontSize: '1rem',
                fontWeight: '900',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                boxShadow: '0 6px 20px rgba(220, 38, 38, 0.4)',
                transition: 'all 0.2s'
              }}
            >
              <Ambulance size={22} />
              <span>🚨 নিকটস্থ আইসিইউ অ্যাম্বুলেন্স প্রেরণ করুন (Request Dispatch)</span>
            </button>
          )}

          {dispatchStatus === 'DISPATCHING' && (
            <div style={{ textAlign: 'center', padding: '0.85rem', color: '#dc2626', fontWeight: '800', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <RefreshCw size={20} className="animate-spin" />
              <span>নিকটতম অ্যাম্বুলেন্স নেটওয়ার্কে সিগন্যাল প্রেরণ করা হচ্ছে...</span>
            </div>
          )}

          {dispatchStatus === 'EN_ROUTE' && (
            <div style={{ background: '#ffffff', borderRadius: '14px', padding: '1rem', border: '1px solid #bbf7d0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#15803d', fontWeight: '900', fontSize: '0.92rem' }}>
                  <CheckCircle2 size={18} />
                  <span>আইসিইউ অ্যাম্বুলেন্স (DHAKA-METRO-AMB-408) রওনা হয়েছে!</span>
                </div>
                <div style={{ fontSize: '0.85rem', fontWeight: '900', color: '#dc2626', background: '#fee2e2', padding: '0.2rem 0.6rem', borderRadius: '8px' }}>
                  পৌঁছানোর সময়: ~{etaMinutes} মিনিট
                </div>
              </div>
              <div style={{ fontSize: '0.82rem', color: '#475569' }}>
                ড্রাইভার: মোঃ রফিক উল্লাহ (📞 ০১৭৯৯-৮৮৭৭৬৬) • প্যারামেডিক অন-বোর্ড: ১ জন
              </div>
              <button 
                onClick={handleReset}
                style={{ marginTop: '0.65rem', background: '#f1f5f9', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '8px', fontSize: '0.78rem', fontWeight: '700', color: '#64748b', cursor: 'pointer' }}
              >
                কল বাতিল / নতুন রিকোয়েস্ট
              </button>
            </div>
          )}
        </div>

        {/* 1-Click Direct Emergency Dial Grid */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#1e293b', marginBottom: '0.75rem' }}>
            📞 তাৎক্ষণিক জরুরি ডায়াল (1-Tap Direct Call):
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.85rem' }}>
            {emergencyContacts.map((contact, i) => {
              const IconComp = contact.icon;
              return (
                <a
                  key={i}
                  href={`tel:${contact.number}`}
                  style={{
                    background: contact.bg,
                    border: `1.5px solid ${contact.color}35`,
                    borderRadius: '16px',
                    padding: '0.85rem 1.15rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    textDecoration: 'none',
                    transition: 'all 0.2s',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div 
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        background: contact.color,
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <IconComp size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.82rem', fontWeight: '800', color: '#0f172a' }}>
                        {contact.name}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                        ২৪/৭ ফ্রি টোল-ফ্রি ও জরুরি হটলাইন
                      </div>
                    </div>
                  </div>

                  <div 
                    style={{
                      background: contact.color,
                      color: '#ffffff',
                      fontWeight: '900',
                      fontSize: '0.88rem',
                      padding: '0.35rem 0.75rem',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem'
                    }}
                  >
                    <Phone size={13} />
                    <span>{contact.number}</span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Emergency Triage Checklist */}
        <div style={{ background: '#f8fafc', borderRadius: '16px', padding: '1.15rem', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#334155', marginBottom: '0.5rem' }}>
            ⚠️ জরুরি ট্রায়াজ নির্দেশিকা (অ্যাম্বুলেন্স আসার পূর্ব পর্যন্ত করণীয়):
          </div>
          <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.8rem', color: '#64748b', lineHeight: 1.6 }}>
            <li>রোগীকে খোলামেলা বাতাসে শুইয়ে রাখুন এবং টাইট পোশাক ঢিলে করে দিন।</li>
            <li>হার্ট অ্যাটাকের লক্ষণ থাকলে রোগীকে কোনো ভারী কায়িক পরিশ্রম করতে দেবেন না।</li>
            <li>সড়ক দুর্ঘটনায় ঘাড় বা মেরুদণ্ডে আঘাত থাকলে রোগীকে নাড়িয়ে তুলবেন না।</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
