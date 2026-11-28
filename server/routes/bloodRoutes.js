import express from 'express';
import BloodRequest from '../models/BloodRequest.js';
import { isValidObjectId, resolveUserObjectId, ensureDBConnected, recordAudit } from '../utils/helpers.js';

const router = express.Router();

function formatBloodRequest(doc) {
  const r = doc.toObject ? doc.toObject() : doc;
  return {
    _id: String(r._id),
    id: r.request_code || String(r._id),
    requestCode: r.request_code,
    patientId: r.patient_ref ? String(r.patient_ref) : r.patient_healthcare_id,
    donorId: r.donor_ref ? String(r.donor_ref) : null,
    patientHealthcareId: r.patient_healthcare_id,
    patientName: r.patient_name,
    bloodGroup: r.blood_group,
    unitsNeeded: r.units_needed,
    urgency: r.urgency,
    hospitalName: r.hospital_name,
    district: r.district,
    contactPhone: r.contact_phone,
    notes: r.notes,
    status: r.status,
    createdAt: r.created_at,
  };
}

router.get('/', ensureDBConnected, async (req, res) => {
  try {
    const filter = {};
    if (req.query.bloodGroup) filter.blood_group = req.query.bloodGroup;
    if (req.query.status) filter.status = req.query.status;
    if (req.query.district) filter.district = new RegExp(req.query.district, 'i');
    const list = await BloodRequest.find(filter).sort({ created_at: -1 }).limit(200).lean();
    res.json({ success: true, count: list.length, data: list.map(formatBloodRequest) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/', ensureDBConnected, async (req, res) => {
  try {
    const b = req.body || {};
    const code = b.request_code || b.id || `bld-${Date.now()}`;
    const patientRef = await resolveUserObjectId({
      id: b.patient_ref || b.patientId,
      healthcareId: b.patientHealthcareId || b.patient_healthcare_id,
      phone: b.contactPhone || b.contact_phone,
    });

    const payload = {
      request_code: code,
      patient_ref: patientRef,
      patient_healthcare_id: b.patientHealthcareId || b.patient_healthcare_id || '',
      patient_name: b.patientName || b.patient_name || 'জরুরি রোগী',
      blood_group: b.bloodGroup || b.blood_group || 'O+',
      units_needed: Number(b.unitsNeeded || b.units_needed || b.bags) || 1,
      urgency: (b.urgency || 'URGENT').toUpperCase(),
      hospital_name: b.hospitalName || b.hospital_name || b.hospital || '',
      district: b.district || 'ঢাকা',
      contact_phone: b.contactPhone || b.contact_phone || b.phone || '',
      notes: b.notes || '',
      status: b.status || 'OPEN',
    };

    const saved = await BloodRequest.findOneAndUpdate(
      { request_code: code },
      { $set: payload },
      { new: true, upsert: true, runValidators: true }
    );

    await recordAudit({
      action: 'BLOOD_REQUEST_CREATED',
      target_collection: 'blood_requests',
      target_id: saved.request_code,
      actor: saved.patient_name,
      user_ref: patientRef,
      ip_address: req.ip,
    });

    res.status(201).json({ success: true, data: formatBloodRequest(saved) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

router.put('/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const b = req.body || {};
    const updates = {};
    if (b.status !== undefined) updates.status = b.status;
    if (b.urgency !== undefined) updates.urgency = b.urgency;
    if (b.unitsNeeded !== undefined || b.units_needed !== undefined) updates.units_needed = Number(b.unitsNeeded ?? b.units_needed);
    if (b.hospitalName !== undefined || b.hospital_name !== undefined) updates.hospital_name = b.hospitalName ?? b.hospital_name;
    if (b.notes !== undefined) updates.notes = b.notes;
    if (b.donorId && isValidObjectId(b.donorId)) updates.donor_ref = b.donorId;

    const query = isValidObjectId(key) ? { _id: key } : { request_code: key };
    const updated = await BloodRequest.findOneAndUpdate(query, { $set: updates }, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ success: false, error: 'Blood request not found' });

    await recordAudit({
      action: 'BLOOD_REQUEST_UPDATED',
      target_collection: 'blood_requests',
      target_id: updated.request_code,
      actor: b.actor || 'blood_network',
      ip_address: req.ip,
    });

    res.json({ success: true, data: formatBloodRequest(updated) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

router.delete('/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const query = isValidObjectId(key) ? { _id: key } : { request_code: key };
    const deleted = await BloodRequest.findOneAndDelete(query);
    if (!deleted) return res.status(404).json({ success: false, error: 'Blood request not found' });

    await recordAudit({
      action: 'BLOOD_REQUEST_DELETED',
      target_collection: 'blood_requests',
      target_id: deleted.request_code,
      actor: req.query.actor || 'blood_network',
      ip_address: req.ip,
    });

    res.json({ success: true, message: 'Blood request deleted from MongoDB Atlas', deletedId: deleted.request_code });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
