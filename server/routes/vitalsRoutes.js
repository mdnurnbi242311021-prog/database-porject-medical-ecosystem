import express from 'express';
import PatientVital from '../models/PatientVital.js';
import { isValidObjectId, resolveUserObjectId, ensureDBConnected, recordAudit } from '../utils/helpers.js';

const router = express.Router();

function formatVital(doc) {
  const v = doc.toObject ? doc.toObject() : doc;
  return {
    _id: String(v._id),
    id: v.vital_code || String(v._id),
    vitalCode: v.vital_code,
    patientHealthcareId: v.patient_healthcare_id,
    patientName: v.patient_name,
    bp: v.bp,
    heartRate: v.heart_rate,
    hr: v.heart_rate,
    sugar: v.blood_sugar,
    bloodSugar: v.blood_sugar,
    spo2: v.spo2,
    temp: v.temperature,
    temperature: v.temperature,
    weight: v.weight,
    recordedBy: v.recorded_by,
    notes: v.notes,
    createdAt: v.created_at,
  };
}

router.get('/', ensureDBConnected, async (req, res) => {
  try {
    const filter = {};
    if (req.query.patientHealthcareId) filter.patient_healthcare_id = req.query.patientHealthcareId;
    const list = await PatientVital.find(filter).sort({ created_at: -1 }).limit(150).lean();
    res.json({ success: true, count: list.length, data: list.map(formatVital) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/', ensureDBConnected, async (req, res) => {
  try {
    const b = req.body || {};
    const code = b.vital_code || b.id || `vit-${Date.now()}`;
    const patientRef = await resolveUserObjectId({
      id: b.patient_ref || b.patientId,
      healthcareId: b.patientHealthcareId || b.patient_healthcare_id,
    });

    const payload = {
      vital_code: code,
      patient_ref: patientRef,
      patient_healthcare_id: b.patientHealthcareId || b.patient_healthcare_id || '',
      patient_name: b.patientName || b.patient_name || 'রোগী',
      bp: String(b.bp || '120/80'),
      heart_rate: String(b.heartRate || b.hr || b.heart_rate || '72 bpm'),
      blood_sugar: String(b.bloodSugar || b.sugar || b.blood_sugar || '5.6 mmol/L'),
      spo2: String(b.spo2 || '98%'),
      temperature: String(b.temperature || b.temp || '98.6°F'),
      weight: String(b.weight || ''),
      recorded_by: b.recordedBy || b.recorded_by || 'Patient Self-Log',
      notes: b.notes || '',
    };

    const saved = await PatientVital.findOneAndUpdate(
      { vital_code: code },
      { $set: payload },
      { new: true, upsert: true, runValidators: true }
    );

    await recordAudit({
      action: 'PATIENT_VITALS_RECORDED',
      target_collection: 'patient_vitals',
      target_id: saved.vital_code,
      actor: saved.recorded_by,
      user_ref: patientRef,
      ip_address: req.ip,
    });

    res.status(201).json({ success: true, data: formatVital(saved) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

router.put('/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const b = req.body || {};
    const updates = {};
    if (b.bp !== undefined) updates.bp = String(b.bp);
    if (b.heartRate !== undefined || b.hr !== undefined || b.heart_rate !== undefined) updates.heart_rate = String(b.heartRate ?? b.hr ?? b.heart_rate);
    if (b.bloodSugar !== undefined || b.sugar !== undefined || b.blood_sugar !== undefined) updates.blood_sugar = String(b.bloodSugar ?? b.sugar ?? b.blood_sugar);
    if (b.spo2 !== undefined) updates.spo2 = String(b.spo2);
    if (b.temperature !== undefined || b.temp !== undefined) updates.temperature = String(b.temperature ?? b.temp);
    if (b.weight !== undefined) updates.weight = String(b.weight);
    if (b.notes !== undefined) updates.notes = b.notes;

    const query = isValidObjectId(key) ? { _id: key } : { vital_code: key };
    const updated = await PatientVital.findOneAndUpdate(query, { $set: updates }, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ success: false, error: 'Vital record not found' });

    res.json({ success: true, data: formatVital(updated) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

router.delete('/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const query = isValidObjectId(key) ? { _id: key } : { vital_code: key };
    const deleted = await PatientVital.findOneAndDelete(query);
    if (!deleted) return res.status(404).json({ success: false, error: 'Vital record not found' });

    await recordAudit({
      action: 'PATIENT_VITALS_DELETED',
      target_collection: 'patient_vitals',
      target_id: deleted.vital_code,
      actor: req.query.actor || 'patient',
      ip_address: req.ip,
    });

    res.json({ success: true, deletedId: deleted.vital_code });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
