import express from 'express';
import MedicalDocument from '../models/MedicalDocument.js';
import { isValidObjectId, resolveUserObjectId, ensureDBConnected, recordAudit } from '../utils/helpers.js';

const router = express.Router();

function formatDocument(doc) {
  const d = doc.toObject ? doc.toObject() : doc;
  return {
    _id: String(d._id),
    id: d.doc_code || String(d._id),
    docCode: d.doc_code,
    patientId: d.patient_healthcare_id || (d.patient_ref ? String(d.patient_ref) : ''),
    patientHealthcareId: d.patient_healthcare_id,
    name: d.name,
    docType: d.doc_type,
    category: d.category,
    size: d.file_size,
    type: d.mime_type,
    url: d.file_url,
    fileUrl: d.file_url,
    uploadedBy: d.uploaded_by,
    notes: d.notes,
    uploadedAt: d.created_at,
    createdAt: d.created_at,
  };
}

router.get('/', ensureDBConnected, async (req, res) => {
  try {
    const filter = {};
    if (req.query.patientHealthcareId) filter.patient_healthcare_id = req.query.patientHealthcareId;
    const list = await MedicalDocument.find(filter).sort({ created_at: -1 }).limit(200).lean();
    res.json({ success: true, count: list.length, data: list.map(formatDocument) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/', ensureDBConnected, async (req, res) => {
  try {
    const b = req.body || {};
    const code = b.doc_code || b.id || `doc-${Date.now()}`;
    const patientRef = await resolveUserObjectId({
      id: b.patient_ref,
      healthcareId: b.patientHealthcareId || b.patient_healthcare_id || b.patientId,
    });

    const payload = {
      doc_code: code,
      patient_ref: patientRef,
      patient_healthcare_id: b.patientHealthcareId || b.patient_healthcare_id || b.patientId || '',
      name: b.name || 'মেডিকেল ডকুমেন্ট',
      doc_type: b.docType || b.doc_type || 'general',
      category: b.category || 'ডকুমেন্ট',
      file_size: b.size || b.file_size || '',
      mime_type: b.type || b.mime_type || '',
      file_url: b.url || b.fileUrl || b.file_url || '',
      uploaded_by: b.uploadedBy || b.uploaded_by || 'Patient',
      notes: b.notes || '',
    };

    const saved = await MedicalDocument.findOneAndUpdate(
      { doc_code: code },
      { $set: payload },
      { new: true, upsert: true, runValidators: true }
    );

    await recordAudit({
      action: 'DOCUMENT_UPLOADED',
      target_collection: 'medical_documents',
      target_id: saved.doc_code,
      actor: saved.uploaded_by,
      user_ref: patientRef,
      ip_address: req.ip,
    });

    res.status(201).json({ success: true, data: formatDocument(saved) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

router.put('/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const b = req.body || {};
    const updates = {};
    if (b.name !== undefined) updates.name = b.name;
    if (b.category !== undefined) updates.category = b.category;
    if (b.notes !== undefined) updates.notes = b.notes;

    const query = isValidObjectId(key) ? { _id: key } : { doc_code: key };
    const updated = await MedicalDocument.findOneAndUpdate(query, { $set: updates }, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ success: false, error: 'Document not found' });

    res.json({ success: true, data: formatDocument(updated) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

router.delete('/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const query = isValidObjectId(key) ? { _id: key } : { doc_code: key };
    const deleted = await MedicalDocument.findOneAndDelete(query);
    if (!deleted) return res.status(404).json({ success: false, error: 'Document not found' });

    await recordAudit({
      action: 'DOCUMENT_DELETED',
      target_collection: 'medical_documents',
      target_id: deleted.doc_code,
      actor: req.query.actor || 'patient',
      ip_address: req.ip,
    });

    res.json({ success: true, message: 'Document permanently deleted from MongoDB Atlas', deletedId: deleted.doc_code });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
