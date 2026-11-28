import React from 'react';
import { 
  LayoutDashboard, 
  FileCheck2, 
  Pill, 
  Boxes, 
  ShoppingBag, 
  Truck, 
  Users, 
  BookOpen, 
  AlertTriangle, 
  RotateCcw, 
  Receipt, 
  Bot, 
  BarChart3, 
  UserCog, 
  History, 
  Settings, 
  LogOut,
  Sparkles,
  ShieldCheck,
  Building2
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function PharmacySidebar({ activeTab, setActiveTab, lang, onOpenAI, onLogout }) {
  const { pharmacyProfile, currentUser } = useEcosystem();
  const chief = pharmacyProfile?.chiefPharmacist || currentUser?.name || 'অন-ডিউটি ফার্মাসিস্ট';
  const reg = pharmacyProfile?.pharmacistReg || currentUser?.drugLicenseNo || 'PCB-A';
  const navItems = [
    { id: 'dashboard', labelBn: 'ড্যাশবোর্ড', labelEn: 'Dashboard', icon: LayoutDashboard },
    { id: 'verification', labelBn: 'প্রেসক্রিপশন যাচাই', labelEn: 'Verify Prescription', icon: FileCheck2, badge: 'Rx' },
    { id: 'dispensing', labelBn: 'ওষুধ বিতরণ (Dispensing)', labelEn: 'Dispensing Workspace', icon: Pill, badge: 'Live' },
    { id: 'inventory', labelBn: 'ওষুধের স্টক (Inventory)', labelEn: 'Medicine Inventory', icon: Boxes },
    { id: 'orders', labelBn: 'অনলাইন অর্ডার', labelEn: 'Online Orders', icon: ShoppingBag, count: 2 },
    { id: 'delivery', labelBn: 'হোম ডেলিভারি ট্র্যাকিং', labelEn: 'Home Delivery', icon: Truck },
    { id: 'patients', labelBn: 'রোগী ও কিউআর লুকআপ', labelEn: 'Patients & QR Lookup', icon: Users },
    { id: 'catalog', labelBn: 'ওষুধের তালিকা (Catalog)', labelEn: 'Medicine Catalog', icon: BookOpen },
    { id: 'expiry', labelBn: 'মেয়াদ উত্তীর্ণ মনিটর', labelEn: 'Expiry Monitor', icon: AlertTriangle, badge: 'Alert', badgeColor: '#ef4444' },
    { id: 'returns', labelBn: 'রিটার্ন ও রিফান্ড', labelEn: 'Returns & Refunds', icon: RotateCcw },
    { id: 'billing', labelBn: 'বিলিং ও ইনভয়েস', labelEn: 'Billing & Invoices', icon: Receipt },
    { id: 'ai-pharmacist', labelBn: 'AI ফার্মেসি সহকারী', labelEn: 'AI Pharmacist', icon: Bot, isAi: true },
    { id: 'analytics', labelBn: 'রিপোর্ট ও অ্যানালিটিক্স', labelEn: 'Reports & Analytics', icon: BarChart3 },
    { id: 'staff', labelBn: 'স্টাফ ও পারমিশন', labelEn: 'Staff & Roles', icon: UserCog },
    { id: 'audit-log', labelBn: 'অডিট লগ (Audit Trail)', labelEn: 'Audit Trail', icon: History },
    { id: 'profile', labelBn: 'ফার্মেসি প্রোফাইল', labelEn: 'Pharmacy Profile', icon: Building2 },
    { id: 'settings', labelBn: 'সেটিংস', labelEn: 'Settings', icon: Settings }
  ];

  return (
    <aside 
      style={{
        width: '260px',
        minWidth: '260px',
        background: '#ffffff',
        borderRight: '1px solid rgba(226, 232, 240, 0.8)',
        display: 'flex',
        flexDirection: 'column',
        height: 'calc(100vh - 36px)',
        position: 'sticky',
        top: '36px',
        boxShadow: '4px 0 20px rgba(0, 0, 0, 0.02)',
        zIndex: 90
      }}
      className="pharmacy-sidebar-container"
    >
      {/* Brand Header */}
      <div 
        style={{ 
          padding: '1.25rem 1.15rem 1rem', 
          borderBottom: '1px solid #f1f5f9',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem'
        }}
      >
        <div 
          style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #059669 0%, #10b981 50%, #06b6d4 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            boxShadow: '0 8px 16px -4px rgba(16, 185, 129, 0.4)'
          }}
        >
          <Pill size={22} strokeWidth={2.4} />
        </div>

        <div>
          <div style={{ fontSize: '0.98rem', fontWeight: '900', color: '#1e1b4b', lineHeight: 1.1 }}>
            MEDICAL ECOSYSTEM
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.2rem' }}>
            <span style={{ fontSize: '0.74rem', fontWeight: '800', color: '#059669' }}>
              {lang === 'bn' ? 'মডেল ফার্মেসি পোর্টাল' : 'Model Pharmacy Portal'}
            </span>
            <span style={{ 
              fontSize: '0.62rem', 
              background: '#ecfdf5', 
              color: '#059669', 
              padding: '0.1rem 0.35rem', 
              borderRadius: '4px',
              fontWeight: '800',
              border: '1px solid #a7f3d0'
            }}>
              LIS/PMS
            </span>
          </div>
        </div>
      </div>

      {/* Navigation List */}
      <div 
        style={{ 
          flex: 1, 
          overflowY: 'auto', 
          padding: '0.75rem 0.65rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.25rem'
        }}
      >
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'ai-pharmacist') {
                  setActiveTab('ai-pharmacist');
                } else {
                  setActiveTab(item.id);
                }
              }}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.6rem 0.85rem',
                borderRadius: '10px',
                border: 'none',
                background: isActive 
                  ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(6, 182, 212, 0.12) 100%)' 
                  : 'transparent',
                color: isActive ? '#065f46' : '#475569',
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: 'inherit',
                fontSize: '0.85rem',
                fontWeight: isActive ? '800' : '600',
                transition: 'all 0.18s ease',
                position: 'relative'
              }}
              className="pharmacy-nav-btn"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <IconComponent 
                  size={17} 
                  color={isActive ? '#059669' : item.isAi ? '#9333ea' : '#64748b'} 
                  strokeWidth={isActive ? 2.4 : 2}
                />
                <span>{lang === 'bn' ? item.labelBn : item.labelEn}</span>
              </div>

              {item.badge && (
                <span 
                  style={{
                    fontSize: '0.65rem',
                    fontWeight: '800',
                    padding: '0.12rem 0.45rem',
                    borderRadius: '999px',
                    background: item.badgeColor ? '#fee2e2' : isActive ? '#10b981' : '#f1f5f9',
                    color: item.badgeColor ? item.badgeColor : isActive ? '#ffffff' : '#475569'
                  }}
                >
                  {item.badge}
                </span>
              )}

              {item.count && (
                <span 
                  style={{
                    fontSize: '0.65rem',
                    fontWeight: '800',
                    padding: '0.1rem 0.45rem',
                    borderRadius: '999px',
                    background: '#dbeafe',
                    color: '#1d4ed8'
                  }}
                >
                  {item.count}
                </span>
              )}

              {item.isAi && (
                <Sparkles size={13} color="#d946ef" />
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Pharmacist Profile Snapshot */}
      <div 
        style={{
          padding: '0.85rem 1rem',
          borderTop: '1px solid #f1f5f9',
          background: '#f8fafc',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div 
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              background: '#10b981',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '800',
              fontSize: '0.82rem'
            }}
          >
            {chief.charAt(0) || 'P'}
          </div>
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: '800', color: '#1e1b4b', lineHeight: 1.1 }}>
              {chief}
            </div>
            <div style={{ fontSize: '0.68rem', color: '#059669', fontWeight: '700' }}>
              {reg} (Chief)
            </div>
          </div>
        </div>

        <button
          onClick={onLogout}
          title="ফার্মেসি পোর্টাল থেকে লগআউট করুন"
          style={{
            background: '#fee2e2',
            border: '1px solid #fecaca',
            color: '#dc2626',
            cursor: 'pointer',
            padding: '0.35rem 0.65rem',
            borderRadius: '999px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            fontSize: '0.72rem',
            fontWeight: '800',
            transition: 'all 0.2s'
          }}
        >
          <LogOut size={13} />
          <span>লগআউট</span>
        </button>
      </div>

      <style>{`
        .pharmacy-nav-btn:hover {
          background: rgba(16, 185, 129, 0.08) !important;
          color: '#065f46' !important;
        }
      `}</style>
    </aside>
  );
}
