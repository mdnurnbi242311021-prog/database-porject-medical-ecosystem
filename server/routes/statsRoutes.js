import express from 'express';
import { getDBStatus } from '../config/db.js';
import User from '../models/User.js';
import Appointment from '../models/Appointment.js';
import Prescription from '../models/Prescription.js';
import LabOrder from '../models/LabOrder.js';
import LabReport from '../models/LabReport.js';
import PharmacyOrder from '../models/PharmacyOrder.js';
import DispensedRecord from '../models/DispensedRecord.js';
import PharmacyInventory from '../models/PharmacyInventory.js';
import HospitalAdmission from '../models/HospitalAdmission.js';
import PatientVital from '../models/PatientVital.js';
import BloodRequest from '../models/BloodRequest.js';
import MedicalDocument from '../models/MedicalDocument.js';
import Notification from '../models/Notification.js';
import AuditLog from '../models/AuditLog.js';

const router = express.Router();

// GET /api/health — Live Backend & MongoDB Atlas Connectivity Check
router.get('/health', async (_req, res) => {
  const db = getDBStatus();
  res.json({
    success: true,
    service: 'Medical Ecosystem Node.js + Express Backend',
    database: db,
    timestamp: new Date().toISOString(),
  });
});

// GET /api/db-overview — Live Collection Counts across all 14 MongoDB Atlas Collections
router.get('/db-overview', async (_req, res) => {
  const db = getDBStatus();
  if (!db.connected) {
    return res.json({
      success: false,
      database: db,
      collections: {},
    });
  }

  try {
    const [
      users,
      appointments,
      prescriptions,
      lab_orders,
      lab_reports,
      pharmacy_orders,
      dispensed_records,
      pharmacy_inventory,
      hospital_admissions,
      patient_vitals,
      blood_requests,
      medical_documents,
      notifications,
      audit_logs,
    ] = await Promise.all([
      User.countDocuments(),
      Appointment.countDocuments(),
      Prescription.countDocuments(),
      LabOrder.countDocuments(),
      LabReport.countDocuments(),
      PharmacyOrder.countDocuments(),
      DispensedRecord.countDocuments(),
      PharmacyInventory.countDocuments(),
      HospitalAdmission.countDocuments(),
      PatientVital.countDocuments(),
      BloodRequest.countDocuments(),
      MedicalDocument.countDocuments(),
      Notification.countDocuments(),
      AuditLog.countDocuments(),
    ]);

    res.json({
      success: true,
      database: db,
      collections: {
        users,
        appointments,
        prescriptions,
        lab_orders,
        lab_reports,
        pharmacy_orders,
        dispensed_records,
        pharmacy_inventory,
        hospital_admissions,
        patient_vitals,
        blood_requests,
        medical_documents,
        notifications,
        audit_logs,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message, database: db });
  }
});

// GET /api/audit-logs — Read recent audit trail from MongoDB Atlas
router.get('/audit-logs', async (_req, res) => {
  const db = getDBStatus();
  if (!db.connected) return res.json({ success: true, data: [] });
  try {
    const logs = await AuditLog.find().sort({ created_at: -1 }).limit(100).lean();
    res.json({ success: true, count: logs.length, data: logs });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/audit-logs — Persist portal audit event to MongoDB Atlas
router.post('/audit-logs', async (req, res) => {
  const db = getDBStatus();
  if (!db.connected) return res.status(503).json({ success: false, error: 'DB disconnected' });
  try {
    const b = req.body || {};
    const created = await AuditLog.create({
      action: b.action || 'PORTAL_ACTION',
      target_collection: b.target_collection || b.targetCollection || 'portal',
      target_id: String(b.target_id || b.target || ''),
      actor: b.actor || 'user',
      ip_address: req.ip || '',
      status: b.status || 'VERIFIED',
    });
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

export default router;
