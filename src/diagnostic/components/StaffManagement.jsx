import React, { useState } from 'react';
import { 
  Users, 
  ShieldCheck, 
  Plus, 
  CheckCircle2, 
  Lock, 
  UserCheck, 
  Mail, 
  Phone,
  Key
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function StaffManagement() {
  const { diagnosticStaff, setDiagnosticStaff } = useEcosystem();

  const [showAddStaffModal, setShowAddStaffModal] = useState(false);
  const [selectedRoleFilter, setSelectedRoleFilter] = useState('All');

  const [newStaff, setNewStaff] = useState({
    name: '',
    role: 'Lab Technician',
    roleBn: 'মেডিকেল টেকনোলজিস্ট',
    regNo: 'SMT-NEW-01',
    email: '',
    phone: '',
    permissions: ['Sample Collection', 'Result Entry']
  });

  const roles = ['All', 'Pathologist', 'Lab Technician', 'Biochemist', 'Receptionist', 'Administrator'];

  const permissionList = [
    'Patient Registration',
    'Walk-in Booking',
    'Billing & Invoicing',
    'Sample Collection',
    'Lab Processing',
    'Result Entry',
    'Result Verification',
    'Report Approval',
    'Digital Signature',
    'Audit Trail Review',
    'Full Access'
  ];

  const handleTogglePermission = (perm) => {
    if (newStaff.permissions.includes(perm)) {
      setNewStaff({ ...newStaff, permissions: newStaff.permissions.filter(p => p !== perm) });
    } else {
      setNewStaff({ ...newStaff, permissions: [...newStaff.permissions, perm] });
    }
  };

  const handleAddStaff = (e) => {
    e.preventDefault();
    setDiagnosticStaff([
      ...diagnosticStaff,
      {
        id: `st-${Date.now()}`,
        status: 'Active',
        ...newStaff
      }
    ]);
    setShowAddStaffModal(false);
    setNewStaff({
      name: '',
      role: 'Lab Technician',
      roleBn: 'মেডিকেল টেকনোলজিস্ট',
      regNo: 'SMT-NEW-01',
      email: '',
      phone: '',
      permissions: ['Sample Collection', 'Result Entry']
    });
  };

  const filteredStaff = diagnosticStaff.filter(s => {
    if (selectedRoleFilter === 'All') return true;
    return s.role === selectedRoleFilter;
  });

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
          <div style={{ fontSize: '0.78rem', fontWeight: '800', color: '#7928ca', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            ACCESS CONTROL & CLINICAL PERSONNEL
          </div>
          <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#1e1b4b' }}>
            Staff & Role-Based Permissions (স্টাফ ম্যানেজমেন্ট)
          </h3>
        </div>

        <button
          onClick={() => setShowAddStaffModal(true)}
          className="btn-primary-gradient"
          style={{ padding: '0.65rem 1.4rem', fontSize: '0.85rem' }}
        >
          <Plus size={16} />
          <span>+ নতুন স্টাফ যুক্ত করুন</span>
        </button>
      </div>

      {/* Role Filter Tabs */}
      <div style={{ display: 'flex', gap: '0.35rem', marginBottom: '1.25rem', overflowX: 'auto', paddingBottom: '4px' }}>
        {roles.map(r => (
          <button
            key={r}
            onClick={() => setSelectedRoleFilter(r)}
            style={{
              padding: '0.35rem 0.8rem',
              borderRadius: '8px',
              border: selectedRoleFilter === r ? '1.5px solid #7928ca' : '1px solid #e2e8f0',
              background: selectedRoleFilter === r ? '#f3e8ff' : '#ffffff',
              color: selectedRoleFilter === r ? '#7928ca' : '#475569',
              fontSize: '0.78rem',
              fontWeight: selectedRoleFilter === r ? '800' : '600',
              cursor: 'pointer'
            }}
          >
            {r}
          </button>
        ))}
      </div>

      {/* Staff Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
        {filteredStaff.map((staff) => (
          <div
            key={staff.id}
            style={{
              background: '#f8fafc',
              borderRadius: '18px',
              border: '1px solid #e2e8f0',
              padding: '1.4rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1rem'
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <div>
                  <span style={{ fontSize: '0.68rem', fontWeight: '800', background: '#e0f2fe', color: '#0369a1', padding: '0.15rem 0.45rem', borderRadius: '4px' }}>
                    {staff.role}
                  </span>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1e1b4b', marginTop: '0.25rem' }}>
                    {staff.name}
                  </h4>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                    {staff.roleBn} • {staff.regNo}
                  </div>
                </div>

                <span style={{ fontSize: '0.7rem', fontWeight: '800', background: '#d1fae5', color: '#065f46', padding: '0.15rem 0.45rem', borderRadius: '999px' }}>
                  ACTIVE
                </span>
              </div>

              <div style={{ fontSize: '0.78rem', color: '#475569', display: 'flex', flexDirection: 'column', gap: '0.2rem', marginBottom: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Mail size={13} color="#0891b2" />
                  <span>{staff.email}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Phone size={13} color="#059669" />
                  <span>{staff.phone}</span>
                </div>
              </div>

              {/* Permissions list */}
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: '800', color: '#64748b', marginBottom: '0.35rem' }}>
                  অনুমোদিত পারমিশন (Permissions):
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                  {staff.permissions.map((p, idx) => (
                    <span key={idx} style={{ fontSize: '0.68rem', background: '#ffffff', border: '1px solid #cbd5e1', padding: '0.1rem 0.4rem', borderRadius: '4px', color: '#334155', fontWeight: '600' }}>
                      ✓ {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Staff Modal */}
      {showAddStaffModal && (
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
              নতুন স্টাফ ও পারমিশন রেজিস্ট্রেশন
            </h3>

            <form onSubmit={handleAddStaff} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>নাম:</label>
                <input type="text" value={newStaff.name} onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })} required style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1' }} />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>ভূমিকা (Role):</label>
                <select value={newStaff.role} onChange={(e) => setNewStaff({ ...newStaff, role: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#ffffff' }}>
                  {roles.filter(r => r !== 'All').map(r => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>রেজিস্ট্রেশন নম্বর:</label>
                <input type="text" value={newStaff.regNo} onChange={(e) => setNewStaff({ ...newStaff, regNo: e.target.value })} required style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1' }} />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>অনুমোদিত পারমিশনসমূহ:</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.35rem' }}>
                  {permissionList.map(p => (
                    <label key={p} style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#334155' }}>
                      <input type="checkbox" checked={newStaff.permissions.includes(p)} onChange={() => handleTogglePermission(p)} />
                      <span>{p}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '0.5rem' }}>
                <button type="button" onClick={() => setShowAddStaffModal(false)} style={{ background: '#f1f5f9', border: 'none', borderRadius: '10px', padding: '0.65rem 1.25rem', fontWeight: '700', cursor: 'pointer', color: '#64748b' }}>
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

    </div>
  );
}
