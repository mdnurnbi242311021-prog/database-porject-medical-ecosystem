import express from 'express';
import Appointment from '../models/Appointment.js';
import { isValidObjectId, resolveUserObjectId, ensureDBConnected, recordAudit } from '../utils/helpers.js';

const router = express.Router();

function formatAppointment(doc) {
  const a = doc.toObject ? doc.toObject() : doc;
  return {
    _id: String(a._id),
    id: a.appointment_code || String(a._id),
    appointmentCode: a.appointment_code,
    patientRef: a.patient_ref,
    doctorRef: a.doctor_ref,
    doctorName: a.doctor_name,
    doctorSpecialty: a.doctor_specialty,
    doctorId: a.doctor_ref ? String(a.doctor_ref) : null,
    patientId: a.patient_ref ? String(a.patient_ref) : a.patient_healthcare_id,
    patientName: a.patient_name,
    patientHealthcareId: a.patient_healthcare_id,
    patientPhone: a.patient_phone,
    date: a.date,
    time: a.time,
    type: a.type,
    location: a.location,
    fee: a.fee,
    isOnline: a.is_online,
    queueNo: a.queue_no,
    token: a.queue_no,
    status: a.status,
    symptoms: a.symptoms,
    complaint: a.symptoms || 'সাধারণ স্বাস্থ্য পরীক্ষা',
    notes: a.notes,
    rejectionReason: a.rejection_reason,
    createdAt: a.created_at,
  };
}

// READ — GET /api/appointments
router.get('/', ensureDBConnected, async (req, res) => {
  try {
    const filter = {};
    if (req.query.patientHealthcareId) filter.patient_healthcare_id = req.query.patientHealthcareId;
    if (req.query.status) filter.status = req.query.status;
    if (req.query.doctorId && isValidObjectId(req.query.doctorId)) filter.doctor_ref = req.query.doctorId;

    const list = await Appointment.find(filter)
      .populate('patient_ref', 'name healthcare_id phone blood_group')
      .populate('doctor_ref', 'name specialty bmdc_reg')
      .sort({ created_at: -1 })
      .limit(200)
      .lean();

    res.json({ success: true, count: list.length, data: list.map(formatAppointment) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// CREATE — POST /api/appointments
router.post('/', ensureDBConnected, async (req, res) => {
  try {
    const b = req.body || {};
    const code = b.appointment_code || b.id || `apt-${Date.now()}`;

    const patientRef = await resolveUserObjectId({
      id: b.patient_ref || b.patientId,
      healthcareId: b.patientHealthcareId || b.patient_healthcare_id,
      phone: b.patientPhone || b.patient_phone,
    });
    const doctorRef = await resolveUserObjectId({
      id: b.doctor_ref || b.doctorId,
      name: b.doctorName || b.doctor_name,
      role: 'doctor',
    });

    const payload = {
      appointment_code: code,
      patient_ref: patientRef,
      doctor_ref: doctorRef,
      patient_healthcare_id: b.patientHealthcareId || b.patient_healthcare_id || '',
      patient_name: b.patientName || b.patient_name || 'নিবন্ধিত রোগী',
      patient_phone: b.patientPhone || b.patient_phone || '',
      doctor_name: b.doctorName || b.doctor_name || 'ডাক্তার',
      doctor_specialty: b.doctorSpecialty || b.doctor_specialty || '',
      date: b.date || new Date().toISOString().slice(0, 10),
      time: b.time || '10:00 AM',
      type: b.type || 'চেম্বার কনসালটেশন',
      location: b.location || 'ঢাকা',
      fee: Number(b.fee) || 800,
      is_online: Boolean(b.isOnline ?? b.is_online),
      queue_no: b.queueNo || b.queue_no || `Q-${Math.floor(Math.random() * 20) + 1}`,
      status: b.status || 'Upcoming',
      symptoms: b.symptoms || b.complaint || '',
      notes: b.notes || '',
    };

    const saved = await Appointment.findOneAndUpdate(
      { appointment_code: code },
      { $set: payload },
      { new: true, upsert: true, runValidators: true }
    );

    await recordAudit({
      action: 'APPOINTMENT_CREATED',
      target_collection: 'appointments',
      target_id: saved.appointment_code,
      actor: saved.patient_name,
      user_ref: patientRef,
      ip_address: req.ip,
    });

    res.status(201).json({ success: true, data: formatAppointment(saved) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// UPDATE — PUT / PATCH /api/appointments/:id
async function handleUpdateAppointment(req, res) {
  try {
    const key = req.params.id;
    const b = req.body || {};
    const updates = {};

    if (b.status !== undefined) updates.status = b.status;
    if (b.date !== undefined) updates.date = b.date;
    if (b.time !== undefined) updates.time = b.time;
    if (b.type !== undefined) updates.type = b.type;
    if (b.location !== undefined) updates.location = b.location;
    if (b.fee !== undefined) updates.fee = Number(b.fee);
    if (b.symptoms !== undefined) updates.symptoms = b.symptoms;
    if (b.notes !== undefined) updates.notes = b.notes;
    if (b.queueNo !== undefined || b.queue_no !== undefined) updates.queue_no = b.queueNo ?? b.queue_no;
    if (b.rejectionReason !== undefined || b.rejection_reason !== undefined) {
      updates.rejection_reason = b.rejectionReason ?? b.rejection_reason;
    }

    const query = isValidObjectId(key) ? { _id: key } : { appointment_code: key };
    const updated = await Appointment.findOneAndUpdate(query, { $set: updates }, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ success: false, error: 'Appointment not found' });

    await recordAudit({
      action: 'APPOINTMENT_UPDATED',
      target_collection: 'appointments',
      target_id: updated.appointment_code,
      actor: b.actor || 'user',
      ip_address: req.ip,
    });

    res.json({ success: true, data: formatAppointment(updated) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
}

router.put('/:id', ensureDBConnected, handleUpdateAppointment);
router.patch('/:id', ensureDBConnected, handleUpdateAppointment);

// DELETE — DELETE /api/appointments/:id
router.delete('/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const query = isValidObjectId(key) ? { _id: key } : { appointment_code: key };
    const deleted = await Appointment.findOneAndDelete(query);
    if (!deleted) return res.status(404).json({ success: false, error: 'Appointment not found' });

    await recordAudit({
      action: 'APPOINTMENT_DELETED',
      target_collection: 'appointments',
      target_id: deleted.appointment_code,
      actor: req.query.actor || 'user',
      ip_address: req.ip,
    });

    res.json({ success: true, message: 'Appointment permanently deleted from MongoDB Atlas', deletedId: deleted.appointment_code });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
