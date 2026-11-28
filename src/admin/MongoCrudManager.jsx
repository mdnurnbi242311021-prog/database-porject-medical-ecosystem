import React, { useState, useEffect, useCallback } from 'react';
import {
  Database,
  RefreshCw,
  Plus,
  Edit3,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Search,
  Save,
  X,
  Server,
} from 'lucide-react';
import {
  fetchDatabaseOverview,
  fetchAllUsersFromDB,
  upsertUserProfile,
  updateUserInDB,
  deleteUserInDB,
  fetchAppointmentsFromDB,
  saveAppointmentToDB,
  updateAppointmentInDB,
  deleteAppointmentInDB,
  fetchPrescriptionsFromDB,
  savePrescriptionToDB,
  updatePrescriptionInDB,
  deletePrescriptionInDB,
  fetchLabOrdersFromDB,
  saveLabOrderToDB,
  updateLabOrderInDB,
  deleteLabOrderInDB,
  fetchBloodRequestsFromDB,
  saveBloodRequestToDB,
  updateBloodRequestInDB,
  deleteBloodRequestInDB,
  fetchHospitalAdmissionsFromDB,
  saveHospitalAdmissionToDB,
  updateHospitalAdmissionInDB,
  deleteHospitalAdmissionInDB,
  fetchInventoryFromDB,
  saveInventoryItemToDB,
  updateInventoryItemInDB,
  deleteInventoryItemInDB,
  fetchVitalsFromDB,
  saveVitalToDB,
  updateVitalInDB,
  deleteVitalInDB,
  fetchNotificationsFromDB,
  saveNotificationToDB,
  updateNotificationInDB,
  deleteNotificationInDB,
  fetchAuditLogsFromDB,
} from '../api/mongoClient';

const COLLECTION_TABS = [
  { id: 'users', label: 'Users' },
  { id: 'appointments', label: 'Appointments' },
  { id: 'prescriptions', label: 'Prescriptions' },
  { id: 'lab_orders', label: 'Lab Orders' },
  { id: 'hospital_admissions', label: 'Hospital Admissions' },
  { id: 'pharmacy_inventory', label: 'Pharmacy Inventory' },
  { id: 'patient_vitals', label: 'Patient Vitals' },
  { id: 'blood_requests', label: 'Blood Requests' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'audit_logs', label: 'Audit Logs' },
];

export default function MongoCrudManager() {
  const [overview, setOverview] = useState(null);
  const [activeCollection, setActiveCollection] = useState('users');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState(null);

  // Create & Edit modal state
  const [showCreate, setShowCreate] = useState(false);
  const [editingRow, setEditingRow] = useState(null);
  const [formState, setFormState] = useState({});

  const notify = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  const loadData = useCallback(async (col = activeCollection) => {
    setLoading(true);
    try {
      const ov = await fetchDatabaseOverview();
      setOverview(ov);

      let list = [];
      if (col === 'users') list = await fetchAllUsersFromDB();
      else if (col === 'appointments') list = await fetchAppointmentsFromDB();
      else if (col === 'prescriptions') list = await fetchPrescriptionsFromDB();
      else if (col === 'lab_orders') list = await fetchLabOrdersFromDB();
      else if (col === 'hospital_admissions') list = await fetchHospitalAdmissionsFromDB();
      else if (col === 'pharmacy_inventory') list = await fetchInventoryFromDB();
      else if (col === 'patient_vitals') list = await fetchVitalsFromDB();
      else if (col === 'blood_requests') list = await fetchBloodRequestsFromDB();
      else if (col === 'notifications') list = await fetchNotificationsFromDB();
      else if (col === 'audit_logs') list = await fetchAuditLogsFromDB();
      setRows(list || []);
    } catch (err) {
      notify('error', err.message || 'Failed to fetch from MongoDB Atlas');
    } finally {
      setLoading(false);
    }
  }, [activeCollection]);

  useEffect(() => {
    loadData(activeCollection);
  }, [activeCollection, loadData]);

  const openCreateForm = () => {
    setEditingRow(null);
    if (activeCollection === 'users') {
      setFormState({ name: '', email: '', phone: '017', role: 'patient', blood_group: 'O+', district: 'ঢাকা' });
    } else if (activeCollection === 'appointments') {
      setFormState({ patientName: '', patientHealthcareId: 'ME-BD-17112233', doctorName: 'ডাঃ কামরুল ইসলাম', date: new Date().toISOString().slice(0, 10), time: '05:00 PM', status: 'Upcoming', fee: 800, symptoms: '' });
    } else if (activeCollection === 'prescriptions') {
      setFormState({ patientName: '', patientHealthcareId: 'ME-BD-17112233', doctorName: 'ডাঃ কামরুল ইসলাম', diagnosis: '', advice: '' });
    } else if (activeCollection === 'lab_orders') {
      setFormState({ patientName: '', patientHealthcareId: 'ME-BD-17112233', testName: 'CBC & Lipid Profile', centerName: 'পপুলার ডায়াগনস্টিক', status: 'PENDING', cost: 1200 });
    } else if (activeCollection === 'blood_requests') {
      setFormState({ patientName: '', bloodGroup: 'O+', unitsNeeded: 1, urgency: 'URGENT', hospitalName: 'ঢাকা মেডিকেল কলেজ', district: 'ঢাকা', contactPhone: '017', status: 'OPEN' });
    } else if (activeCollection === 'hospital_admissions') {
      setFormState({ patientName: '', patientHealthcareId: 'ME-BD-17112233', ward: 'Cardiology Ward', bed: 'C-205', doctor: 'ডাঃ কামরুল ইসলাম', diagnosis: '', totalBill: 3500, status: 'ADMITTED' });
    } else if (activeCollection === 'pharmacy_inventory') {
      setFormState({ brand: '', genericName: '', category: 'Tablet', batchNo: 'B-2026', unitPrice: 15, quantity: 100, minStock: 20 });
    } else if (activeCollection === 'patient_vitals') {
      setFormState({ patientName: 'মোঃ রহিম আহমেদ', patientHealthcareId: 'ME-BD-17112233', bp: '120/80', heartRate: '72 bpm', bloodSugar: '5.5 mmol/L', spo2: '98%', temperature: '98.6°F', notes: '' });
    } else if (activeCollection === 'notifications') {
      setFormState({ recipient_user_id: 'all', notification_type: 'BROADCAST', title: '', message: '' });
    }
    setShowCreate(true);
  };

  const openEditForm = (row) => {
    setShowCreate(false);
    setEditingRow(row);
    if (activeCollection === 'users') {
      setFormState({ name: row.name || '', phone: row.phone || '', role: row.role || 'patient', blood_group: row.bloodGroup || row.blood_group || 'O+', district: row.district || '', verification_status: row.verificationStatus || 'VERIFIED' });
    } else if (activeCollection === 'appointments') {
      setFormState({ date: row.date || '', time: row.time || '', status: row.status || 'Upcoming', symptoms: row.symptoms || '', notes: row.notes || '' });
    } else if (activeCollection === 'prescriptions') {
      setFormState({ diagnosis: row.diagnosis || '', advice: row.advice || '', followUp: row.followUp || '' });
    } else if (activeCollection === 'lab_orders') {
      setFormState({ status: row.status || 'PENDING', priority: row.priority || 'Routine', cost: row.cost || 650, clinicalNotes: row.clinicalNotes || '' });
    } else if (activeCollection === 'blood_requests') {
      setFormState({ status: row.status || 'OPEN', urgency: row.urgency || 'URGENT', unitsNeeded: row.unitsNeeded || 1, hospitalName: row.hospitalName || '' });
    } else if (activeCollection === 'hospital_admissions') {
      setFormState({ ward: row.ward || '', bed: row.bed || '', status: row.status || 'ADMITTED', diagnosis: row.diagnosis || '', totalBill: row.totalBill || 0 });
    } else if (activeCollection === 'pharmacy_inventory') {
      setFormState({ brand: row.brand || '', unitPrice: row.unitPrice || 0, quantity: row.quantity || 0 });
    } else if (activeCollection === 'patient_vitals') {
      setFormState({ bp: row.bp || '', heartRate: row.heartRate || '', bloodSugar: row.bloodSugar || '', spo2: row.spo2 || '', notes: row.notes || '' });
    } else if (activeCollection === 'notifications') {
      setFormState({ title: row.title || '', message: row.message || '', is_read: row.is_read ? 'true' : 'false' });
    }
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    try {
      let res;
      if (activeCollection === 'users') {
        res = await upsertUserProfile(formState);
      } else if (activeCollection === 'appointments') {
        res = await saveAppointmentToDB(formState);
      } else if (activeCollection === 'prescriptions') {
        res = await savePrescriptionToDB(formState);
      } else if (activeCollection === 'lab_orders') {
        res = await saveLabOrderToDB(formState);
      } else if (activeCollection === 'hospital_admissions') {
        res = await saveHospitalAdmissionToDB(formState);
      } else if (activeCollection === 'pharmacy_inventory') {
        res = await saveInventoryItemToDB(formState);
      } else if (activeCollection === 'patient_vitals') {
        res = await saveVitalToDB(formState);
      } else if (activeCollection === 'blood_requests') {
        res = await saveBloodRequestToDB(formState);
      } else if (activeCollection === 'notifications') {
        res = await saveNotificationToDB(formState);
      }
      if (res && res.success === false) {
        notify('error', res.error || 'Insert failed');
      } else {
        notify('success', `CREATE (INSERT) সফল: ${activeCollection} কালেকশনে নতুন ডকুমেন্ট যোগ হয়েছে!`);
        setShowCreate(false);
        loadData(activeCollection);
      }
    } catch (err) {
      notify('error', err.message);
    }
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    if (!editingRow) return;
    const id = editingRow._id || editingRow.id;
    try {
      let res;
      if (activeCollection === 'users') res = await updateUserInDB(id, formState);
      else if (activeCollection === 'appointments') res = await updateAppointmentInDB(id, formState);
      else if (activeCollection === 'prescriptions') res = await updatePrescriptionInDB(id, formState);
      else if (activeCollection === 'lab_orders') res = await updateLabOrderInDB(id, formState);
      else if (activeCollection === 'hospital_admissions') res = await updateHospitalAdmissionInDB(id, formState);
      else if (activeCollection === 'pharmacy_inventory') res = await updateInventoryItemInDB(id, formState);
      else if (activeCollection === 'patient_vitals') res = await updateVitalInDB(id, formState);
      else if (activeCollection === 'blood_requests') res = await updateBloodRequestInDB(id, formState);
      else if (activeCollection === 'notifications') res = await updateNotificationInDB(id, { ...formState, is_read: formState.is_read === 'true' || formState.is_read === true });

      if (res && res.success === false) {
        notify('error', res.error || 'Update failed');
      } else {
        notify('success', `UPDATE সফল: রেকর্ডটি MongoDB Atlas-এ আপডেট হয়েছে!`);
        setEditingRow(null);
        loadData(activeCollection);
      }
    } catch (err) {
      notify('error', err.message);
    }
  };

  const handleDeleteRow = async (row) => {
    const id = row._id || row.id;
    if (!window.confirm(`আপনি কি নিশ্চিতভাবে "${row.name || row.patientName || row.brand || row.title || row.id}" রেকর্ডটি MongoDB Atlas থেকে স্থায়ীভাবে ডিলিট করতে চান?`)) {
      return;
    }
    try {
      let res;
      if (activeCollection === 'users') res = await deleteUserInDB(id);
      else if (activeCollection === 'appointments') res = await deleteAppointmentInDB(id);
      else if (activeCollection === 'prescriptions') res = await deletePrescriptionInDB(id);
      else if (activeCollection === 'lab_orders') res = await deleteLabOrderInDB(id);
      else if (activeCollection === 'hospital_admissions') res = await deleteHospitalAdmissionInDB(id);
      else if (activeCollection === 'pharmacy_inventory') res = await deleteInventoryItemInDB(id);
      else if (activeCollection === 'patient_vitals') res = await deleteVitalInDB(id);
      else if (activeCollection === 'blood_requests') res = await deleteBloodRequestInDB(id);
      else if (activeCollection === 'notifications') res = await deleteNotificationInDB(id);

      if (res && res.success === false) {
        notify('error', res.error || 'Delete failed');
      } else {
        notify('success', `DELETE সফল: রেকর্ডটি MongoDB Atlas থেকে স্থায়ীভাবে মুছে ফেলা হয়েছে!`);
        loadData(activeCollection);
      }
    } catch (err) {
      notify('error', err.message);
    }
  };

  const filteredRows = rows.filter((r) => {
    if (!search.trim()) return true;
    return JSON.stringify(r).toLowerCase().includes(search.toLowerCase());
  });

  const dbConnected = overview?.database?.connected;
  const counts = overview?.collections || {};

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Live MongoDB Atlas Connection Header */}
      <div
        style={{
          background: dbConnected
            ? 'linear-gradient(135deg, rgba(6, 78, 59, 0.7), rgba(15, 23, 42, 0.95))'
            : 'linear-gradient(135deg, rgba(127, 29, 29, 0.7), rgba(15, 23, 42, 0.95))',
          border: `1px solid ${dbConnected ? 'rgba(16, 185, 129, 0.45)' : 'rgba(239, 68, 68, 0.45)'}`,
          borderRadius: '18px',
          padding: '1.25rem 1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '14px',
              background: dbConnected ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Database size={26} color={dbConnected ? '#34d399' : '#f87171'} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: '800', color: '#ffffff' }}>
                MongoDB Atlas Live DBMS CRUD Console
              </h3>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: '800',
                  padding: '0.2rem 0.65rem',
                  borderRadius: '999px',
                  background: dbConnected ? 'rgba(16, 185, 129, 0.25)' : 'rgba(239, 68, 68, 0.25)',
                  color: dbConnected ? '#6ee7b7' : '#fca5a5',
                }}
              >
                {dbConnected ? '● CONNECTED (MongoDB Atlas)' : '● DISCONNECTED (Check .env MONGODB_URI)'}
              </span>
            </div>
            <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.82rem', color: '#cbd5e1' }}>
              {dbConnected
                ? `Database: ${overview?.database?.dbName} | Host: ${overview?.database?.host} | Backend: Node.js + Express (Port 5000)`
                : overview?.database?.error || 'Backend Express server (npm run server) এবং .env ফাইলে MONGODB_URI সেট করুন।'}
            </p>
          </div>
        </div>

        <button
          onClick={() => loadData(activeCollection)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            background: '#0284c7',
            color: '#ffffff',
            border: 'none',
            borderRadius: '10px',
            padding: '0.55rem 1rem',
            fontWeight: '700',
            fontSize: '0.82rem',
            cursor: 'pointer',
          }}
        >
          <RefreshCw size={15} />
          <span>Refresh Live DB</span>
        </button>
      </div>

      {/* Live Collection Counts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))', gap: '0.75rem' }}>
        {Object.entries({
          users: 'Users',
          appointments: 'Appointments',
          prescriptions: 'Prescriptions',
          lab_orders: 'Lab Orders',
          lab_reports: 'Lab Reports',
          pharmacy_orders: 'Pharmacy Orders',
          dispensed_records: 'Dispensed',
          pharmacy_inventory: 'Inventory',
          hospital_admissions: 'Admissions',
          patient_vitals: 'Vitals',
          blood_requests: 'Blood Requests',
          medical_documents: 'Documents',
          notifications: 'Notifications',
          audit_logs: 'Audit Logs',
        }).map(([key, label]) => (
          <div
            key={key}
            style={{
              background: '#0f172a',
              border: '1px solid #1e293b',
              borderRadius: '12px',
              padding: '0.75rem 0.9rem',
            }}
          >
            <div style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: '700', textTransform: 'uppercase' }}>
              {label}
            </div>
            <div style={{ fontSize: '1.35rem', fontWeight: '900', color: '#38bdf8', marginTop: '0.15rem' }}>
              {counts[key] ?? 0}
            </div>
          </div>
        ))}
      </div>

      {/* Toast Message */}
      {toast && (
        <div
          style={{
            padding: '0.85rem 1.2rem',
            borderRadius: '12px',
            background: toast.type === 'success' ? 'rgba(16, 185, 129, 0.18)' : 'rgba(239, 68, 68, 0.18)',
            border: `1px solid ${toast.type === 'success' ? '#10b981' : '#ef4444'}`,
            color: toast.type === 'success' ? '#6ee7b7' : '#fca5a5',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            fontWeight: '700',
            fontSize: '0.88rem',
          }}
        >
          {toast.type === 'success' ? <CheckCircle2 size={18} /> : <AlertTriangle size={18} />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Collection Selector & Search + Create Button */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {COLLECTION_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveCollection(tab.id);
                setShowCreate(false);
                setEditingRow(null);
              }}
              style={{
                padding: '0.5rem 0.95rem',
                borderRadius: '10px',
                border: activeCollection === tab.id ? '1px solid #38bdf8' : '1px solid #334155',
                background: activeCollection === tab.id ? 'linear-gradient(135deg, #0284c7, #2563eb)' : '#0f172a',
                color: '#ffffff',
                fontWeight: '700',
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search size={14} color="#94a3b8" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search records..."
              style={{
                background: '#0f172a',
                border: '1px solid #334155',
                color: '#ffffff',
                borderRadius: '10px',
                padding: '0.5rem 0.75rem 0.5rem 2rem',
                fontSize: '0.82rem',
                width: '210px',
              }}
            />
          </div>
          {activeCollection !== 'audit_logs' && (
            <button
              onClick={openCreateForm}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                background: 'linear-gradient(135deg, #10b981, #059669)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '10px',
                padding: '0.52rem 1rem',
                fontWeight: '800',
                fontSize: '0.82rem',
                cursor: 'pointer',
              }}
            >
              <Plus size={16} />
              <span>+ Create (Insert)</span>
            </button>
          )}
        </div>
      </div>

      {/* CREATE / UPDATE INLINE FORM */}
      {(showCreate || editingRow) && (
        <form
          onSubmit={showCreate ? handleCreateSubmit : handleUpdateSubmit}
          style={{
            background: '#0f172a',
            border: `1.5px solid ${showCreate ? '#10b981' : '#f59e0b'}`,
            borderRadius: '16px',
            padding: '1.25rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h4 style={{ margin: 0, color: '#ffffff', fontSize: '1rem', fontWeight: '800' }}>
              {showCreate
                ? `➕ INSERT New Record into "${activeCollection}"`
                : `✏️ UPDATE Record (${editingRow.id || editingRow._id}) in "${activeCollection}"`}
            </h4>
            <button
              type="button"
              onClick={() => {
                setShowCreate(false);
                setEditingRow(null);
              }}
              style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
            >
              <X size={18} />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.8rem' }}>
            {Object.entries(formState).map(([field, val]) => (
              <div key={field} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <label style={{ fontSize: '0.74rem', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase' }}>
                  {field}
                </label>
                <input
                  type={typeof val === 'number' ? 'number' : 'text'}
                  value={val ?? ''}
                  onChange={(e) => setFormState((prev) => ({ ...prev, [field]: e.target.value }))}
                  required={['name', 'patientName', 'doctorName', 'testName', 'bloodGroup'].includes(field)}
                  style={{
                    background: '#1e293b',
                    border: '1px solid #334155',
                    color: '#ffffff',
                    borderRadius: '8px',
                    padding: '0.5rem 0.7rem',
                    fontSize: '0.85rem',
                  }}
                />
              </div>
            ))}
          </div>

          <div style={{ marginTop: '1rem', display: 'flex', gap: '0.6rem', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => {
                setShowCreate(false);
                setEditingRow(null);
              }}
              style={{
                background: '#334155',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                padding: '0.5rem 1rem',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                background: showCreate ? '#10b981' : '#f59e0b',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                padding: '0.5rem 1.2rem',
                fontWeight: '800',
                cursor: 'pointer',
              }}
            >
              <Save size={15} />
              <span>{showCreate ? 'Save to MongoDB Atlas' : 'Update in MongoDB Atlas'}</span>
            </button>
          </div>
        </form>
      )}

      {/* LIVE RECORDS TABLE (READ + UPDATE + DELETE) */}
      <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', color: '#e2e8f0' }}>
          <thead>
            <tr style={{ background: '#1e293b', textAlign: 'left', color: '#94a3b8' }}>
              <th style={{ padding: '0.85rem 1rem' }}>ID / Key</th>
              <th style={{ padding: '0.85rem 1rem' }}>Primary Info</th>
              <th style={{ padding: '0.85rem 1rem' }}>Details / Relations (FK)</th>
              <th style={{ padding: '0.85rem 1rem' }}>Status</th>
              {activeCollection !== 'audit_logs' && (
                <th style={{ padding: '0.85rem 1rem', textAlign: 'right' }}>CRUD Actions</th>
              )}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>
                  Loading records from MongoDB Atlas...
                </td>
              </tr>
            ) : filteredRows.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ padding: '2.5rem', textAlign: 'center', color: '#94a3b8' }}>
                  <Server size={28} style={{ margin: '0 auto 0.5rem auto', opacity: 0.6 }} />
                  <div>এই কালেকশনে এখনো কোনো রেকর্ড নেই। উপরের "+ Create (Insert)" বাটনে ক্লিক করে প্রথম রেকর্ড যোগ করুন।</div>
                </td>
              </tr>
            ) : (
              filteredRows.map((row) => (
                <tr key={row._id || row.id} style={{ borderTop: '1px solid #1e293b' }}>
                  <td style={{ padding: '0.8rem 1rem', fontFamily: 'monospace', color: '#38bdf8', fontWeight: '700' }}>
                    {row.healthcareId || row.appointmentCode || row.prescriptionCode || row.orderCode || row.admissionCode || row.skuCode || row.vitalCode || row.requestCode || String(row._id || row.id).slice(-8)}
                  </td>
                  <td style={{ padding: '0.8rem 1rem', fontWeight: '700', color: '#ffffff' }}>
                    {row.name || row.patientName || row.brand || row.title || row.action}
                    <div style={{ fontSize: '0.73rem', color: '#94a3b8', fontWeight: '500' }}>
                      {row.email || row.doctorName || row.testName || row.genericName || row.ward || row.target_collection || ''}
                    </div>
                  </td>
                  <td style={{ padding: '0.8rem 1rem', color: '#cbd5e1' }}>
                    {activeCollection === 'users' && `Role: ${row.role} | Phone: ${row.phone || '-'} | Blood: ${row.bloodGroup || '-'}`}
                    {activeCollection === 'appointments' && `Date: ${row.date} (${row.time}) | HID: ${row.patientHealthcareId || '-'} | Fee: ৳${row.fee || 0}`}
                    {activeCollection === 'prescriptions' && `Diagnosis: ${row.diagnosis || '-'} | HID: ${row.patientHealthcareId || '-'}`}
                    {activeCollection === 'lab_orders' && `Center: ${row.centerName || '-'} | Cost: ৳${row.cost || 0}`}
                    {activeCollection === 'hospital_admissions' && `Ward: ${row.ward} | Bed: ${row.bed} | Bill: ৳${row.totalBill || 0}`}
                    {activeCollection === 'pharmacy_inventory' && `Qty: ${row.quantity} | Price: ৳${row.unitPrice || 0} | Batch: ${row.batchNo || '-'}`}
                    {activeCollection === 'patient_vitals' && `BP: ${row.bp} | HR: ${row.heartRate} | SpO2: ${row.spo2} | Sugar: ${row.bloodSugar}`}
                    {activeCollection === 'blood_requests' && `Group: ${row.bloodGroup} (${row.unitsNeeded} bag) | ${row.hospitalName || row.district}`}
                    {activeCollection === 'notifications' && `To: ${row.recipient_user_id} | ${row.message || '-'}`}
                    {activeCollection === 'audit_logs' && `Actor: ${row.actor} | Target ID: ${row.target_id}`}
                  </td>
                  <td style={{ padding: '0.8rem 1rem' }}>
                    <span
                      style={{
                        padding: '0.2rem 0.6rem',
                        borderRadius: '999px',
                        fontSize: '0.72rem',
                        fontWeight: '800',
                        background: 'rgba(56, 189, 248, 0.15)',
                        color: '#7dd3fc',
                      }}
                    >
                      {row.status || row.verificationStatus || row.role || 'OK'}
                    </span>
                  </td>
                  {activeCollection !== 'audit_logs' && (
                    <td style={{ padding: '0.8rem 1rem', textAlign: 'right', whiteSpace: 'nowrap' }}>
                      <button
                        onClick={() => openEditForm(row)}
                        style={{
                          background: 'rgba(245, 158, 11, 0.15)',
                          border: '1px solid rgba(245, 158, 11, 0.4)',
                          color: '#fbbf24',
                          borderRadius: '8px',
                          padding: '0.35rem 0.65rem',
                          marginRight: '0.4rem',
                          fontWeight: '700',
                          fontSize: '0.75rem',
                          cursor: 'pointer',
                        }}
                      >
                        <Edit3 size={13} style={{ verticalAlign: 'middle', marginRight: '3px' }} />
                        Update
                      </button>
                      <button
                        onClick={() => handleDeleteRow(row)}
                        style={{
                          background: 'rgba(239, 68, 68, 0.15)',
                          border: '1px solid rgba(239, 68, 68, 0.4)',
                          color: '#f87171',
                          borderRadius: '8px',
                          padding: '0.35rem 0.65rem',
                          fontWeight: '700',
                          fontSize: '0.75rem',
                          cursor: 'pointer',
                        }}
                      >
                        <Trash2 size={13} style={{ verticalAlign: 'middle', marginRight: '3px' }} />
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
