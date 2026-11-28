import express from 'express';
import User from '../models/User.js';
import {
  standardizePhone,
  hashPassword,
  isValidObjectId,
  ensureDBConnected,
  recordAudit,
} from '../utils/helpers.js';

const router = express.Router();

function formatUser(doc) {
  if (!doc) return null;
  const obj = doc.toObject ? doc.toObject() : { ...doc };
  delete obj.password_hash;
  return {
    ...obj,
    id: String(obj._id),
    healthcareId: obj.healthcare_id || '',
    healthCardId: obj.healthcare_id || '',
    nameEn: obj.name_en || obj.name || '',
    bloodGroup: obj.blood_group || 'O+',
    bmdcReg: obj.bmdc_reg || '',
    hospital: obj.hospital_name || '',
    consultationFee: obj.consultation_fee || '800',
    consultationHours: obj.consultation_hours || '',
    labLicenseNo: obj.lab_license_no || '',
    drugLicenseNo: obj.drug_license_no || '',
    hospitalLicenseNo: obj.hospital_license_no || '',
    verificationStatus: obj.verification_status || 'VERIFIED',
  };
}

// READ — GET /api/users (with optional ?role= & ?q= filters)
router.get('/', ensureDBConnected, async (req, res) => {
  try {
    const filter = {};
    if (req.query.role) filter.role = String(req.query.role).toLowerCase();
    if (req.query.blood_group) filter.blood_group = req.query.blood_group;
    if (req.query.district) filter.district = new RegExp(req.query.district, 'i');

    const users = await User.find(filter).select('-password_hash').sort({ created_at: -1 }).limit(200).lean();
    res.json({ success: true, count: users.length, data: users.map(formatUser) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// READ — GET /api/users/search?q=... (Universal Patient/Doctor Lookup)
router.get('/search', ensureDBConnected, async (req, res) => {
  try {
    const q = String(req.query.q || '').trim();
    if (!q) return res.json({ success: true, data: null, results: [] });

    const safe = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(safe, 'i');
    const cleanPhone = standardizePhone(q);

    const orConditions = [
      { healthcare_id: regex },
      { name: regex },
      { name_en: regex },
      { email: regex },
      { bmdc_reg: regex },
      { nid: regex },
    ];
    if (cleanPhone.length >= 6) {
      orConditions.push({ phone: new RegExp(cleanPhone.slice(-8)) });
    }
    if (isValidObjectId(q)) {
      orConditions.push({ _id: q });
    }

    const matches = await User.find({ $or: orConditions }).sort({ created_at: -1 }).limit(25);
    const formatted = matches.map(formatUser);
    res.json({ success: true, data: formatted[0] || null, results: formatted });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// READ — GET /api/users/:id
router.get('/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const user = isValidObjectId(key)
      ? await User.findById(key)
      : await User.findOne({ $or: [{ healthcare_id: key }, { email: key.toLowerCase() }, { phone: standardizePhone(key) }] });

    if (!user) return res.status(404).json({ success: false, error: 'User not found' });
    res.json({ success: true, data: formatUser(user) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// CREATE / UPSERT — POST /api/users
router.post('/', ensureDBConnected, async (req, res) => {
  try {
    const body = req.body || {};
    const cleanPhone = standardizePhone(body.phone || '');
    const hid =
      body.healthcare_id ||
      body.healthcareId ||
      body.healthCardId ||
      (body.role === 'patient' || !body.role
        ? `ME-BD-${cleanPhone.slice(-8) || Math.floor(10000000 + Math.random() * 90000000)}`
        : undefined);

    const lookupOr = [];
    if (isValidObjectId(body._id || body.id)) lookupOr.push({ _id: body._id || body.id });
    if (hid) lookupOr.push({ healthcare_id: hid });
    if (body.email) lookupOr.push({ email: String(body.email).trim().toLowerCase() });

    const payload = {
      name: body.name || body.full_name || body.patientName || 'নিবন্ধিত নাগরিক',
      name_en: body.name_en || body.nameEn || body.name || '',
      role: (body.role || 'patient').toLowerCase(),
      phone: cleanPhone || body.phone || '',
      ...(body.email ? { email: String(body.email).trim().toLowerCase() } : {}),
      ...(hid ? { healthcare_id: hid } : {}),
      ...(body.password ? { password_hash: hashPassword(body.password) } : {}),
      age: body.age ? parseInt(String(body.age).replace(/[^0-9]/g, ''), 10) || null : null,
      gender: body.gender || '',
      blood_group: body.blood_group || body.bloodGroup || 'O+',
      nid: body.nid || '',
      address: typeof body.address === 'string' ? body.address : '',
      district: typeof body.district === 'string' ? body.district : 'ঢাকা',
      division: body.division || '',
      upazila: body.upazila || '',
      emergency_contact: typeof body.emergency_contact === 'string' ? body.emergency_contact : '',
      avatar: body.avatar || '',
      allergies: Array.isArray(body.allergies) ? body.allergies : [],
      chronic_diseases: Array.isArray(body.chronic_diseases) ? body.chronic_diseases : [],
      bmdc_reg: body.bmdc_reg || body.bmdcReg || '',
      specialty: body.specialty || '',
      degrees: body.degrees || '',
      hospital_name: body.hospital_name || body.hospital || '',
      chamber: body.chamber || '',
      consultation_fee: String(body.consultation_fee || body.consultationFee || '800'),
      lab_license_no: body.lab_license_no || body.labLicenseNo || '',
      drug_license_no: body.drug_license_no || body.drugLicenseNo || '',
      hospital_license_no: body.hospital_license_no || body.hospitalLicenseNo || '',
      verification_status: body.verification_status || body.verificationStatus || 'VERIFIED',
    };

    let saved;
    if (lookupOr.length > 0) {
      saved = await User.findOneAndUpdate({ $or: lookupOr }, { $set: payload }, { new: true, upsert: true, runValidators: true });
    } else {
      saved = await User.create(payload);
    }

    await recordAudit({
      action: 'USER_UPSERTED',
      target_collection: 'users',
      target_id: saved._id,
      actor: saved.name,
      user_ref: saved._id,
      ip_address: req.ip,
    });

    res.status(201).json({ success: true, data: formatUser(saved) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// UPDATE — PUT /api/users/:id
router.put('/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const body = req.body || {};
    const updatePayload = {};

    const allowedFields = [
      'name', 'name_en', 'email', 'phone', 'role', 'age', 'gender', 'blood_group',
      'nid', 'address', 'district', 'division', 'upazila', 'emergency_contact',
      'avatar', 'allergies', 'chronic_diseases', 'surgeries', 'bmdc_reg', 'specialty',
      'degrees', 'hospital_name', 'chamber', 'consultation_fee', 'consultation_hours',
      'lab_license_no', 'center_name', 'drug_license_no', 'pharmacy_name',
      'chief_pharmacist', 'hospital_license_no', 'total_beds', 'icu_beds',
      'last_donation_date', 'total_donations', 'donor_status', 'verification_status',
    ];

    for (const f of allowedFields) {
      if (body[f] !== undefined) updatePayload[f] = body[f];
    }
    // Map camelCase aliases from frontend
    if (body.nameEn !== undefined) updatePayload.name_en = body.nameEn;
    if (body.bloodGroup !== undefined) updatePayload.blood_group = body.bloodGroup;
    if (body.bmdcReg !== undefined) updatePayload.bmdc_reg = body.bmdcReg;
    if (body.hospital !== undefined) updatePayload.hospital_name = body.hospital;
    if (body.verificationStatus !== undefined) updatePayload.verification_status = body.verificationStatus;
    if (body.phone !== undefined) updatePayload.phone = standardizePhone(body.phone) || body.phone;

    const query = isValidObjectId(key) ? { _id: key } : { healthcare_id: key };
    const updated = await User.findOneAndUpdate(query, { $set: updatePayload }, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ success: false, error: 'User not found' });

    await recordAudit({
      action: 'USER_UPDATED',
      target_collection: 'users',
      target_id: updated._id,
      actor: body.actor || updated.name,
      user_ref: updated._id,
      ip_address: req.ip,
    });

    res.json({ success: true, data: formatUser(updated) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// DELETE — DELETE /api/users/:id
router.delete('/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const query = isValidObjectId(key) ? { _id: key } : { healthcare_id: key };
    const deleted = await User.findOneAndDelete(query);
    if (!deleted) return res.status(404).json({ success: false, error: 'User not found' });

    await recordAudit({
      action: 'USER_DELETED',
      target_collection: 'users',
      target_id: deleted._id,
      actor: req.query.actor || 'admin',
      ip_address: req.ip,
    });

    res.json({ success: true, message: 'User deleted from MongoDB Atlas', deletedId: String(deleted._id) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
