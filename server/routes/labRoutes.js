import express from 'express';
import LabOrder from '../models/LabOrder.js';
import LabReport from '../models/LabReport.js';
import Prescription from '../models/Prescription.js';
import { isValidObjectId, resolveUserObjectId, ensureDBConnected, recordAudit } from '../utils/helpers.js';

const router = express.Router();

function formatLabOrder(doc) {
  const o = doc.toObject ? doc.toObject() : doc;
  return {
    _id: String(o._id),
    id: o.order_code || String(o._id),
    orderCode: o.order_code,
    patientId: o.patient_ref ? String(o.patient_ref) : o.patient_healthcare_id,
    patientName: o.patient_name,
    patientHealthcareId: o.patient_healthcare_id,
    patientPhone: o.patient_phone,
    centerName: o.center_name,
    tests: o.tests || [],
    testName: o.test_name,
    name: o.test_name,
    category: o.category,
    priority: o.priority,
    status: o.status,
    cost: o.cost,
    fee: o.cost,
    doctorName: o.doctor_name,
    sampleType: o.sample_type,
    clinicalNotes: o.clinical_notes,
    results: o.results,
    reportUrl: o.report_url,
    verifiedBy: o.verified_by,
    createdAt: o.created_at,
  };
}

function formatLabReport(doc) {
  const r = doc.toObject ? doc.toObject() : doc;
  return {
    _id: String(r._id),
    id: r.report_code || String(r._id),
    reportCode: r.report_code,
    orderId: r.order_code || (r.lab_order_ref ? String(r.lab_order_ref) : ''),
    patientId: r.patient_ref ? String(r.patient_ref) : r.patient_healthcare_id,
    patientName: r.patient_name,
    patientHealthcareId: r.patient_healthcare_id,
    testName: r.test_name,
    name: r.test_name,
    category: r.category,
    findings: r.findings,
    verifiedBy: r.verified_by,
    fileUrl: r.file_url,
    createdAt: r.created_at,
  };
}

// ==================== LAB ORDERS CRUD ====================

router.get('/orders', ensureDBConnected, async (req, res) => {
  try {
    const filter = {};
    if (req.query.patientHealthcareId) filter.patient_healthcare_id = req.query.patientHealthcareId;
    if (req.query.status) filter.status = req.query.status;

    const list = await LabOrder.find(filter).sort({ created_at: -1 }).limit(200).lean();
    res.json({ success: true, count: list.length, data: list.map(formatLabOrder) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/orders', ensureDBConnected, async (req, res) => {
  try {
    const b = req.body || {};
    const code = b.order_code || b.id || `lab-${Date.now()}`;

    const patientRef = await resolveUserObjectId({
      id: b.patient_ref || b.patientId,
      healthcareId: b.patientHealthcareId || b.patient_healthcare_id,
      phone: b.patientPhone || b.patient_phone,
    });
    const doctorRef = await resolveUserObjectId({ name: b.doctorName || b.prescribedBy, role: 'doctor' });

    let prescriptionRef = null;
    if (b.prescriptionId || b.prescriptionCode) {
      const rx = await Prescription.findOne({ prescription_code: b.prescriptionId || b.prescriptionCode }).select('_id').lean();
      if (rx) prescriptionRef = rx._id;
    }

    const payload = {
      order_code: code,
      patient_ref: patientRef,
      doctor_ref: doctorRef,
      prescription_ref: prescriptionRef,
      patient_healthcare_id: b.patientHealthcareId || b.patient_healthcare_id || '',
      patient_name: b.patientName || b.patient_name || 'নিবন্ধিত রোগী',
      patient_phone: b.patientPhone || b.patient_phone || '',
      center_name: b.centerName || b.center_name || 'সেন্ট্রাল ল্যাব',
      tests: Array.isArray(b.tests || b.testNames) ? (b.tests || b.testNames) : [],
      test_name: b.testName || b.test_name || b.name || (Array.isArray(b.tests) ? b.tests.join(', ') : 'ল্যাব টেস্ট'),
      category: b.category || 'প্যাথলজি ও হেমাটোলজি',
      priority: b.priority || 'Routine',
      status: b.status || 'PENDING',
      cost: Number(b.cost || b.fee) || 650,
      doctor_name: b.doctorName || b.prescribedBy || 'রেফার্ড চিকিৎসক',
      sample_type: b.sampleType || b.sample_type || 'Blood',
      clinical_notes: b.clinicalNotes || b.clinical_notes || b.instructions || '',
    };

    const saved = await LabOrder.findOneAndUpdate(
      { order_code: code },
      { $set: payload },
      { new: true, upsert: true, runValidators: true }
    );

    await recordAudit({
      action: 'LAB_ORDER_CREATED',
      target_collection: 'lab_orders',
      target_id: saved.order_code,
      actor: saved.patient_name,
      user_ref: patientRef,
      ip_address: req.ip,
    });

    res.status(201).json({ success: true, data: formatLabOrder(saved) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

async function updateLabOrder(req, res) {
  try {
    const key = req.params.id;
    const b = req.body || {};
    const updates = {};
    if (b.status !== undefined) updates.status = b.status;
    if (b.results !== undefined) updates.results = b.results;
    if (b.reportUrl !== undefined || b.report_url !== undefined) updates.report_url = b.reportUrl ?? b.report_url;
    if (b.verifiedBy !== undefined || b.verified_by !== undefined) updates.verified_by = b.verifiedBy ?? b.verified_by;
    if (b.priority !== undefined) updates.priority = b.priority;
    if (b.cost !== undefined) updates.cost = Number(b.cost);
    if (b.clinicalNotes !== undefined || b.clinical_notes !== undefined) updates.clinical_notes = b.clinicalNotes ?? b.clinical_notes;

    const query = isValidObjectId(key) ? { _id: key } : { order_code: key };
    const updated = await LabOrder.findOneAndUpdate(query, { $set: updates }, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ success: false, error: 'Lab order not found' });

    await recordAudit({
      action: 'LAB_ORDER_UPDATED',
      target_collection: 'lab_orders',
      target_id: updated.order_code,
      actor: b.verifiedBy || 'diagnostic',
      ip_address: req.ip,
    });

    res.json({ success: true, data: formatLabOrder(updated) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
}

router.put('/orders/:id', ensureDBConnected, updateLabOrder);
router.patch('/orders/:id', ensureDBConnected, updateLabOrder);

router.delete('/orders/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const query = isValidObjectId(key) ? { _id: key } : { order_code: key };
    const deleted = await LabOrder.findOneAndDelete(query);
    if (!deleted) return res.status(404).json({ success: false, error: 'Lab order not found' });

    await recordAudit({
      action: 'LAB_ORDER_DELETED',
      target_collection: 'lab_orders',
      target_id: deleted.order_code,
      actor: req.query.actor || 'diagnostic',
      ip_address: req.ip,
    });

    res.json({ success: true, message: 'Lab order deleted from MongoDB Atlas', deletedId: deleted.order_code });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ==================== LAB REPORTS CRUD ====================

router.get('/reports', ensureDBConnected, async (req, res) => {
  try {
    const filter = {};
    if (req.query.patientHealthcareId) filter.patient_healthcare_id = req.query.patientHealthcareId;
    const list = await LabReport.find(filter).sort({ created_at: -1 }).limit(200).lean();
    res.json({ success: true, count: list.length, data: list.map(formatLabReport) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/reports', ensureDBConnected, async (req, res) => {
  try {
    const b = req.body || {};
    const code = b.report_code || b.id || `rep-${Date.now()}`;
    const orderCode = b.orderId || b.order_id || b.order_code || '';

    let labOrderRef = null;
    if (isValidObjectId(b.lab_order_ref)) {
      labOrderRef = b.lab_order_ref;
    } else if (orderCode) {
      const ord = await LabOrder.findOne({ order_code: orderCode }).select('_id').lean();
      if (ord) labOrderRef = ord._id;
    }

    const patientRef = await resolveUserObjectId({
      id: b.patient_ref || b.patientId,
      healthcareId: b.patientHealthcareId || b.patient_healthcare_id,
    });

    const payload = {
      report_code: code,
      lab_order_ref: labOrderRef,
      patient_ref: patientRef,
      order_code: orderCode,
      patient_healthcare_id: b.patientHealthcareId || b.patient_healthcare_id || '',
      patient_name: b.patientName || b.patient_name || 'নিবন্ধিত রোগী',
      test_name: b.testName || b.test_name || b.name || 'প্যাথলজি রিপোর্ট',
      category: b.category || 'প্যাথলজি',
      findings: b.findings || b.summary || '',
      verified_by: b.verifiedBy || b.verified_by || b.pathologist || 'অনুমোদিত প্যাথলজিস্ট',
      file_url: b.fileUrl || b.file_url || '',
    };

    const saved = await LabReport.findOneAndUpdate(
      { report_code: code },
      { $set: payload },
      { new: true, upsert: true, runValidators: true }
    );

    if (labOrderRef) {
      await LabOrder.findByIdAndUpdate(labOrderRef, { $set: { status: 'COMPLETED', report_url: payload.file_url } });
    }

    await recordAudit({
      action: 'LAB_REPORT_UPLOADED',
      target_collection: 'lab_reports',
      target_id: saved.report_code,
      actor: saved.verified_by,
      user_ref: patientRef,
      ip_address: req.ip,
    });

    res.status(201).json({ success: true, data: formatLabReport(saved) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

router.put('/reports/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const b = req.body || {};
    const updates = {};
    if (b.findings !== undefined) updates.findings = b.findings;
    if (b.verifiedBy !== undefined || b.verified_by !== undefined) updates.verified_by = b.verifiedBy ?? b.verified_by;
    if (b.testName !== undefined || b.test_name !== undefined) updates.test_name = b.testName ?? b.test_name;
    if (b.fileUrl !== undefined || b.file_url !== undefined) updates.file_url = b.fileUrl ?? b.file_url;

    const query = isValidObjectId(key) ? { _id: key } : { report_code: key };
    const updated = await LabReport.findOneAndUpdate(query, { $set: updates }, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ success: false, error: 'Lab report not found' });

    res.json({ success: true, data: formatLabReport(updated) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

router.delete('/reports/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const query = isValidObjectId(key) ? { _id: key } : { report_code: key };
    const deleted = await LabReport.findOneAndDelete(query);
    if (!deleted) return res.status(404).json({ success: false, error: 'Lab report not found' });

    await recordAudit({
      action: 'LAB_REPORT_DELETED',
      target_collection: 'lab_reports',
      target_id: deleted.report_code,
      actor: req.query.actor || 'diagnostic',
      ip_address: req.ip,
    });

    res.json({ success: true, message: 'Lab report deleted from MongoDB Atlas', deletedId: deleted.report_code });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
