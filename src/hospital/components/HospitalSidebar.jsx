import React from 'react';
import { 
  LayoutDashboard, 
  Flame, 
  Users, 
  UserPlus, 
  BedDouble, 
  HeartPulse, 
  ClipboardList, 
  Activity, 
  Pill, 
  Scissors, 
  FlaskConical, 
  FileText, 
  Droplet, 
  Truck, 
  FileCheck, 
  Receipt, 
  UserCheck, 
  Building2, 
  Bot, 
  BarChart3, 
  UserCog, 
  ShieldCheck, 
  Award, 
  Settings, 
  LogOut,
  Sparkles 
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function HospitalSidebar({
  activeTab,
  setActiveTab,
  lang = 'bn',
  emergencyCount = 3,
  icuAvailableCount = 4,
  onOpenAI,
  onLogout
}) {
  const { hospitalWards = [] } = useEcosystem();
  const activeWardAlertsCount = hospitalWards.filter(w => w.activeAlert).length;

  const navItems = [
    { id: 'dashboard', labelBn: 'ড্যাশবোর্ড', labelEn: 'Dashboard', icon: LayoutDashboard },
    { id: 'emergency', labelBn: 'ইমার্জেন্সি ও ট্রায়াজ', labelEn: 'Emergency & Triage', icon: Flame, badge: `${emergencyCount} জন`, badgeColor: '#ef4444' },
    { 
      id: 'wards', 
      labelBn: 'ওয়ার্ডস ও রেসপন্স', 
      labelEn: 'Wards & Rapid Response', 
      icon: Building2, 
      badge: activeWardAlertsCount > 0 ? `${activeWardAlertsCount} CODE RED` : null, 
      badgeColor: '#dc2626' 
    },
    { id: 'patients', labelBn: 'রোগী ও কিউআর লুকআপ', labelEn: 'Patient Lookup', icon: Users },
    { id: 'admissions', labelBn: 'ভর্তি ও রেজিস্ট্রেশন', labelEn: 'Admissions', icon: UserPlus },
    { id: 'beds', labelBn: 'বেড ও ICU ম্যানেজমেন্ট', labelEn: 'Bed & ICU Management', icon: BedDouble, badge: `ICU: ${icuAvailableCount} ফ্রি`, badgeColor: '#059669' },
    { id: 'inpatient', labelBn: 'ইন-পেশেন্ট কেয়ার', labelEn: 'In-Patient Care', icon: HeartPulse },
    { id: 'rounds', labelBn: 'ডেলি রাউন্ড নোটস', labelEn: 'Daily Rounds & Notes', icon: ClipboardList },
    { id: 'nursing', labelBn: 'নার্সিং ও ভাইটালস', labelEn: 'Nursing Station', icon: Activity },
    { id: 'mar', labelBn: 'ওষুধ প্রয়োগ চার্ট (MAR)', labelEn: 'Medication Admin (MAR)', icon: Pill },
    { id: 'ot', labelBn: 'অপারেশন থিয়েটার (OT)', labelEn: 'OT & Surgery', icon: Scissors },
    { id: 'diagnostics', labelBn: 'হাসপাতাল ল্যাব', labelEn: 'Hospital Diagnostics', icon: FlaskConical },
    { id: 'reports', labelBn: 'মেডিকেল রিপোর্টস', labelEn: 'Clinical Reports Vault', icon: FileText },
    { id: 'blood', labelBn: 'জরুরি রক্ত রিকোয়েস্ট', labelEn: 'Blood Network', icon: Droplet, badge: 'STAT', badgeColor: '#dc2626' },
    { id: 'ambulance', labelBn: 'অ্যাম্বুলেন্স ডিসপ্যাচ', labelEn: 'Ambulance Fleet', icon: Truck },
    { id: 'discharge', labelBn: 'ডিসচার্জ সামারি', labelEn: 'Discharge Summary', icon: FileCheck },
    { id: 'billing', labelBn: 'সেন্ট্রালাইজড বিলিং', labelEn: 'Billing & Invoices', icon: Receipt },
    { id: 'doctors', labelBn: 'ডাক্তার ও ডিউটি রোস্টার', labelEn: 'Doctors & Roster', icon: UserCheck },
    { id: 'departments', labelBn: 'হাসপাতাল বিভাগ', labelEn: 'Departments', icon: Building2 },
    { id: 'ai-assistant', labelBn: 'AI হাসপাতাল সহকারী', labelEn: 'AI Hospital Assistant', icon: Bot, isSpecial: true },
    { id: 'analytics', labelBn: 'রিপোর্ট ও অ্যানালিটিক্স', labelEn: 'Analytics & KPIs', icon: BarChart3 },
    { id: 'staff', labelBn: 'স্টাফ ও পারমিশন', labelEn: 'Staff & Roles', icon: UserCog },
    { id: 'audit-log', labelBn: 'ডিজিটাল অডিট লগ', labelEn: '256-Bit Audit Trail', icon: ShieldCheck },
    { id: 'profile', labelBn: 'হাসপাতাল প্রোফাইল', labelEn: 'Hospital Profile', icon: Award },
    { id: 'settings', labelBn: 'সেটিংস', labelEn: 'Settings', icon: Settings }
  ];

  return (
    <aside
      style={{
        width: '265px',
        background: '#ffffff',
        borderRight: '1px solid #e2e8f0',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        flexShrink: 0,
        height: '100vh',
        position: 'sticky',
        top: 0,
        overflowY: 'auto'
      }}
      className="hospital-sidebar"
    >
      {/* 1. Top Hospital Branding */}
      <div>
        <div style={{ padding: '1.25rem 1.25rem 0.85rem 1.25rem', borderBottom: '1px solid #f1f5f9' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div 
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #0284c7 0%, #0891b2 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                boxShadow: '0 4px 12px rgba(2, 132, 199, 0.3)'
              }}
            >
              <Building2 size={22} />
            </div>
            <div>
              <div style={{ fontSize: '0.98rem', fontWeight: '900', color: '#1e1b4b', lineHeight: 1.2 }}>
                জেনারেল হাসপাতাল
              </div>
              <div style={{ fontSize: '0.68rem', color: '#0284c7', fontWeight: '800', marginTop: '0.15rem' }}>
                HOSPITAL INFORMATION SYSTEM
              </div>
            </div>
          </div>
        </div>

        {/* 2. Navigation Menu */}
        <nav style={{ padding: '0.85rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isSelected = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'ai-assistant') {
                    onOpenAI();
                  } else {
                    setActiveTab(item.id);
                  }
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  padding: '0.55rem 0.75rem',
                  borderRadius: '10px',
                  border: isSelected ? '1px solid rgba(2, 132, 199, 0.3)' : '1px solid transparent',
                  background: isSelected 
                    ? 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)' 
                    : item.isSpecial 
                    ? '#f3e8ff' 
                    : 'transparent',
                  color: isSelected 
                    ? '#0369a1' 
                    : item.isSpecial 
                    ? '#7928ca' 
                    : '#475569',
                  fontSize: '0.81rem',
                  fontWeight: isSelected || item.isSpecial ? '800' : '600',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.15s ease-in-out'
                }}
                className="hospital-nav-btn"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <Icon size={16} color={isSelected ? '#0284c7' : item.isSpecial ? '#7928ca' : '#64748b'} />
                  <span>{lang === 'bn' ? item.labelBn : item.labelEn}</span>
                </div>

                {item.badge && (
                  <span
                    style={{
                      background: item.badgeColor || '#7928ca',
                      color: '#ffffff',
                      fontSize: '0.62rem',
                      fontWeight: '900',
                      padding: '0.12rem 0.45rem',
                      borderRadius: '999px'
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* 3. Bottom Hospital Director Profile & Logout */}
      <div style={{ padding: '0.85rem 1rem', borderTop: '1px solid #f1f5f9', background: '#f8fafc' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: '0.76rem', fontWeight: '800', color: '#1e1b4b' }}>
              প্রফেসর ডাঃ এম. এ. জলিল
            </div>
            <div style={{ fontSize: '0.68rem', color: '#059669', fontWeight: '700' }}>
              হাসপাতাল পরিচালক (Director)
            </div>
          </div>

          <button
            onClick={onLogout}
            title="লগআউট"
            style={{
              background: '#fee2e2',
              border: 'none',
              borderRadius: '8px',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#dc2626'
            }}
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </aside>
  );
}
