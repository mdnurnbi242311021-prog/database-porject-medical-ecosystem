import express from 'express';
import HospitalAdmission from '../models/HospitalAdmission.js';
import { isValidObjectId, resolveUserObjectId, ensureDBConnected, recordAudit } from '../utils/helpers.js';

const router = express.Router();

function formatAdmission(doc) {
  const a = doc.toObject ? doc.toObject() : doc;
  return {
    _id: String(a._id),
    id: a.admission_code || String(a._id),
    admissionCode: a.admission_code,
    patientId: a.patient_ref ? String(a.patient_ref) : a.patient_healthcare_id,
    patientHealthcareId: a.patient_healthcare_id,
    healthcareId: a.patient_healthcare_id,
    patientName: a.patient_name,
    patientPhone: a.patient_phone,
    hospitalName: a.hospital_name,
    doctor: a.attending_doctor,
    attendingDoctor: a.attending_doctor,
    ward: a.ward_name,
    wardName: a.ward_name,
    bed: a.bed_no,
    bedNo: a.bed_no,
    diagnosis: a.diagnosis,
    triagePriority: a.triage_priority,
    admissionDate: a.admission_date,
    dischargeDate: a.discharge_date,
    dischargeSummary: a.discharge_summary,
    totalBill: a.total_bill,
    status: a.status,
    createdAt: a.created_at,
  };
}

// READ — GET /api/hospital/admissions
router.get('/admissions', ensureDBConnected, async (req, res) => {
  try {
    const filter = {};
    if (req.query.patientHealthcareId) filter.patient_healthcare_id = req.query.patientHealthcareId;
    if (req.query.status) filter.status = req.query.status;
    const list = await HospitalAdmission.find(filter).sort({ created_at: -1 }).limit(200).lean();
    res.json({ success: true, count: list.length, data: list.map(formatAdmission) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// CREATE — POST /api/hospital/admissions
router.post('/admissions', ensureDBConnected, async (req, res) => {
  try {
    const b = req.body || {};
    const code = b.admission_code || b.id || `ADM-${Date.now().toString().slice(-6)}`;

    const patientRef = await resolveUserObjectId({
      id: b.patient_ref || b.patientId,
      healthcareId: b.patientHealthcareId || b.healthcareId || b.patient_healthcare_id,
      phone: b.patientPhone || b.patient_phone,
    });
    const doctorRef = await resolveUserObjectId({
      name: b.doctor || b.attendingDoctor || b.attending_doctor,
      role: 'doctor',
    });

    const payload = {
      admission_code: code,
      patient_ref: patientRef,
      doctor_ref: doctorRef,
      patient_healthcare_id: b.patientHealthcareId || b.healthcareId || b.patient_healthcare_id || '',
      patient_name: b.patientName || b.patient_name || 'ভর্তিকৃত রোগী',
      patient_phone: b.patientPhone || b.patient_phone || '',
      hospital_name: b.hospitalName || b.hospital_name || 'ঢাকা সেন্ট্রাল স্পেশালাইজড হাসপাতাল',
      attending_doctor: b.doctor || b.attendingDoctor || b.attending_doctor || 'ডিউটি চিকিৎসক',
      ward_name: b.ward || b.wardName || b.ward_name || 'General Ward',
      bed_no: b.bed || b.bedNo || b.bed_no || 'B-101',
      diagnosis: b.diagnosis || b.symptoms || 'ক্লিনিক্যাল পর্যবেক্ষণ',
      triage_priority: ['NORMAL', 'URGENT', 'CRITICAL', 'CODE_RED'].includes(String(b.triagePriority || b.priority || '').toUpperCase())
        ? String(b.triagePriority || b.priority).toUpperCase()
        : 'NORMAL',
      admission_date: b.admissionDate || b.admission_date || new Date().toISOString().slice(0, 10),
      discharge_date: b.dischargeDate || b.discharge_date || '',
      discharge_summary: b.dischargeSummary || b.dischargeNotes || b.notes || '',
      total_bill: Number(b.totalBill || b.total_bill) || 0,
      status: b.status || 'ADMITTED',
    };

    const saved = await HospitalAdmission.findOneAndUpdate(
      { admission_code: code },
      { $set: payload },
      { new: true, upsert: true, runValidators: true }
    );

    await recordAudit({
      action: 'HOSPITAL_ADMISSION_CREATED',
      target_collection: 'hospital_admissions',
      target_id: saved.admission_code,
      actor: saved.hospital_name,
      user_ref: patientRef,
      ip_address: req.ip,
    });

    res.status(201).json({ success: true, data: formatAdmission(saved) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// UPDATE — PUT / PATCH /api/hospital/admissions/:id
async function updateAdmission(req, res) {
  try {
    const key = req.params.id;
    const b = req.body || {};
    const updates = {};
    if (b.status !== undefined) updates.status = b.status;
    if (b.ward !== undefined || b.ward_name !== undefined || b.wardName !== undefined) updates.ward_name = b.ward ?? b.wardName ?? b.ward_name;
    if (b.bed !== undefined || b.bed_no !== undefined || b.bedNo !== undefined) updates.bed_no = b.bed ?? b.bedNo ?? b.bed_no;
    if (b.diagnosis !== undefined) updates.diagnosis = b.diagnosis;
    if (b.dischargeDate !== undefined || b.discharge_date !== undefined) updates.discharge_date = b.dischargeDate ?? b.discharge_date;
    if (b.dischargeSummary !== undefined || b.dischargeNotes !== undefined || b.discharge_summary !== undefined) {
      updates.discharge_summary = b.dischargeSummary ?? b.dischargeNotes ?? b.discharge_summary;
    }
    if (b.totalBill !== undefined || b.total_bill !== undefined) updates.total_bill = Number(b.totalBill ?? b.total_bill);

    const query = isValidObjectId(key) ? { _id: key } : { admission_code: key };
    const updated = await HospitalAdmission.findOneAndUpdate(query, { $set: updates }, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ success: false, error: 'Admission record not found' });

    await recordAudit({
      action: 'HOSPITAL_ADMISSION_UPDATED',
      target_collection: 'hospital_admissions',
      target_id: updated.admission_code,
      actor: 'hospital',
      ip_address: req.ip,
    });

    res.json({ success: true, data: formatAdmission(updated) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
}

router.put('/admissions/:id', ensureDBConnected, updateAdmission);
router.patch('/admissions/:id', ensureDBConnected, updateAdmission);

// DELETE — DELETE /api/hospital/admissions/:id
router.delete('/admissions/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const query = isValidObjectId(key) ? { _id: key } : { admission_code: key };
    const deleted = await HospitalAdmission.findOneAndDelete(query);
    if (!deleted) return res.status(404).json({ success: false, error: 'Admission record not found' });

    await recordAudit({
      action: 'HOSPITAL_ADMISSION_DELETED',
      target_collection: 'hospital_admissions',
      target_id: deleted.admission_code,
      actor: req.query.actor || 'hospital',
      ip_address: req.ip,
    });

    res.json({ success: true, message: 'Hospital admission deleted from MongoDB Atlas', deletedId: deleted.admission_code });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
