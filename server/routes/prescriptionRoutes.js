import express from 'express';
import Prescription from '../models/Prescription.js';
import Appointment from '../models/Appointment.js';
import { isValidObjectId, resolveUserObjectId, ensureDBConnected, recordAudit } from '../utils/helpers.js';

const router = express.Router();

function formatPrescription(doc) {
  const r = doc.toObject ? doc.toObject() : doc;
  return {
    _id: String(r._id),
    id: r.prescription_code || String(r._id),
    prescriptionCode: r.prescription_code,
    patientRef: r.patient_ref,
    doctorRef: r.doctor_ref,
    appointmentRef: r.appointment_ref,
    patientId: r.patient_ref ? String(r.patient_ref) : r.patient_healthcare_id,
    patientName: r.patient_name,
    patientHealthcareId: r.patient_healthcare_id,
    patientPhone: r.patient_phone,
    patientAge: r.patient_age,
    patientGender: r.patient_gender,
    doctorName: r.doctor_name,
    doctorSpecialty: r.doctor_specialty,
    doctorBmdc: r.doctor_bmdc,
    hospital: r.hospital_name,
    diagnosis: r.diagnosis,
    advice: r.advice,
    followUp: r.follow_up,
    medicines: r.medicines || [],
    tests: r.tests || [],
    signature: r.signature,
    signatureImage: r.signature_image,
    sealImage: r.seal_image,
    digitalVerificationCode: r.digital_verification_code,
    date: r.date,
    createdAt: r.created_at,
  };
}

// READ — GET /api/prescriptions
router.get('/', ensureDBConnected, async (req, res) => {
  try {
    const filter = {};
    if (req.query.patientHealthcareId) filter.patient_healthcare_id = req.query.patientHealthcareId;
    if (req.query.doctorBmdc) filter.doctor_bmdc = req.query.doctorBmdc;

    const list = await Prescription.find(filter)
      .populate('patient_ref', 'name healthcare_id phone')
      .populate('doctor_ref', 'name bmdc_reg specialty')
      .sort({ created_at: -1 })
      .limit(200)
      .lean();

    res.json({ success: true, count: list.length, data: list.map(formatPrescription) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// CREATE — POST /api/prescriptions
router.post('/', ensureDBConnected, async (req, res) => {
  try {
    const b = req.body || {};
    const code = b.prescription_code || b.id || `rx-${Date.now()}`;

    const patientRef = await resolveUserObjectId({
      id: b.patient_ref || b.patientId,
      healthcareId: b.patientHealthcareId || b.patient_healthcare_id,
      phone: b.patientPhone || b.patient_phone,
    });
    const doctorRef = await resolveUserObjectId({
      id: b.doctor_ref || b.doctorId,
      bmdc: b.doctorBmdc || b.doctor_bmdc,
      name: b.doctorName || b.doctor_name,
      role: 'doctor',
    });

    let appointmentRef = null;
    if (isValidObjectId(b.appointment_ref)) {
      appointmentRef = b.appointment_ref;
    } else if (b.appointmentId || b.appointmentCode) {
      const apt = await Appointment.findOne({ appointment_code: b.appointmentId || b.appointmentCode }).select('_id').lean();
      if (apt) appointmentRef = apt._id;
    }

    const payload = {
      prescription_code: code,
      patient_ref: patientRef,
      doctor_ref: doctorRef,
      appointment_ref: appointmentRef,
      patient_healthcare_id: b.patientHealthcareId || b.patient_healthcare_id || '',
      patient_name: b.patientName || b.patient_name || 'নিবন্ধিত রোগী',
      patient_phone: b.patientPhone || b.patient_phone || '',
      patient_age: String(b.patientAge || b.patient_age || ''),
      patient_gender: b.patientGender || b.patient_gender || '',
      doctor_name: b.doctorName || b.doctor_name || 'ডাক্তার',
      doctor_specialty: b.doctorSpecialty || b.doctor_specialty || '',
      doctor_bmdc: b.doctorBmdc || b.doctor_bmdc || '',
      hospital_name: b.hospital || b.hospital_name || '',
      diagnosis: b.diagnosis || 'ক্লিনিক্যাল স্বাস্থ্য পরামর্শ',
      advice: b.advice || '',
      follow_up: b.followUp || b.follow_up || '',
      medicines: Array.isArray(b.medicines) ? b.medicines : [],
      tests: Array.isArray(b.tests || b.testAdvices) ? (b.tests || b.testAdvices) : [],
      signature: b.signature || '',
      signature_image: b.signatureImage || b.signature_image || '',
      seal_image: b.sealImage || b.seal_image || '',
      digital_verification_code: b.digitalVerificationCode || b.digital_verification_code || `DGHS-SIG-${Math.floor(100000 + Math.random() * 900000)}`,
      date: b.date || new Date().toISOString().slice(0, 10),
    };

    const saved = await Prescription.findOneAndUpdate(
      { prescription_code: code },
      { $set: payload },
      { new: true, upsert: true, runValidators: true }
    );

    await recordAudit({
      action: 'PRESCRIPTION_CREATED',
      target_collection: 'prescriptions',
      target_id: saved.prescription_code,
      actor: saved.doctor_name,
      user_ref: doctorRef,
      ip_address: req.ip,
    });

    res.status(201).json({ success: true, data: formatPrescription(saved) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// UPDATE — PUT /api/prescriptions/:id
router.put('/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const b = req.body || {};
    const updates = {};

    if (b.diagnosis !== undefined) updates.diagnosis = b.diagnosis;
    if (b.advice !== undefined) updates.advice = b.advice;
    if (b.followUp !== undefined || b.follow_up !== undefined) updates.follow_up = b.followUp ?? b.follow_up;
    if (b.medicines !== undefined) updates.medicines = b.medicines;
    if (b.tests !== undefined) updates.tests = b.tests;
    if (b.hospital !== undefined || b.hospital_name !== undefined) updates.hospital_name = b.hospital ?? b.hospital_name;

    const query = isValidObjectId(key) ? { _id: key } : { prescription_code: key };
    const updated = await Prescription.findOneAndUpdate(query, { $set: updates }, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ success: false, error: 'Prescription not found' });

    await recordAudit({
      action: 'PRESCRIPTION_UPDATED',
      target_collection: 'prescriptions',
      target_id: updated.prescription_code,
      actor: b.actor || updated.doctor_name,
      ip_address: req.ip,
    });

    res.json({ success: true, data: formatPrescription(updated) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// DELETE — DELETE /api/prescriptions/:id
router.delete('/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const query = isValidObjectId(key) ? { _id: key } : { prescription_code: key };
    const deleted = await Prescription.findOneAndDelete(query);
    if (!deleted) return res.status(404).json({ success: false, error: 'Prescription not found' });

    await recordAudit({
      action: 'PRESCRIPTION_DELETED',
      target_collection: 'prescriptions',
      target_id: deleted.prescription_code,
      actor: req.query.actor || 'doctor',
      ip_address: req.ip,
    });

    res.json({ success: true, message: 'Prescription deleted from MongoDB Atlas', deletedId: deleted.prescription_code });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
