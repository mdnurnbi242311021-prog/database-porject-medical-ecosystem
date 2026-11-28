import express from 'express';
import User from '../models/User.js';
import {
  standardizePhone,
  hashPassword,
  verifyPassword,
  ensureDBConnected,
  recordAudit,
} from '../utils/helpers.js';

const router = express.Router();

function sanitizeUser(doc) {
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

// POST /api/auth/register — CREATE new user account in MongoDB Atlas
router.post('/register', ensureDBConnected, async (req, res) => {
  try {
    const body = req.body || {};
    const cleanPhone = standardizePhone(body.phone || '');
    const rawEmail = (body.email || '').trim().toLowerCase();
    const role = (body.role || 'patient').toLowerCase().trim();

    const cleanEmail =
      rawEmail && rawEmail.includes('@')
        ? rawEmail
        : cleanPhone.length >= 8
          ? `${cleanPhone}@medical.local`
          : `user_${Date.now()}@medical.local`;

    const healthcareId =
      body.healthcare_id ||
      body.healthcareId ||
      (role === 'patient'
        ? `ME-BD-${cleanPhone.slice(-8) || Math.floor(10000000 + Math.random() * 90000000)}`
        : undefined);

    const passwordHash = hashPassword(body.password || '123456');

    const orLookups = [{ email: cleanEmail }];
    if (cleanPhone.length >= 8) orLookups.push({ phone: cleanPhone });
    if (healthcareId) orLookups.push({ healthcare_id: healthcareId });

    let existing = await User.findOne({ $or: orLookups });

    if (existing) {
      // Update existing profile rather than failing hard on demo re-registration
      existing.name = body.name || existing.name;
      existing.name_en = body.name_en || body.nameEn || existing.name_en;
      if (cleanPhone) existing.phone = cleanPhone;
      if (body.password) existing.password_hash = passwordHash;
      if (body.blood_group || body.bloodGroup) existing.blood_group = body.blood_group || body.bloodGroup;
      if (body.district) existing.district = body.district;
      if (body.address) existing.address = body.address;
      if (body.age !== undefined && body.age !== null && body.age !== '') existing.age = Number(body.age) || existing.age;
      if (body.gender) existing.gender = body.gender;
      await existing.save();

      await recordAudit({
        action: 'USER_UPDATED_ON_REGISTER',
        target_collection: 'users',
        target_id: existing._id,
        actor: existing.name,
        user_ref: existing._id,
        ip_address: req.ip,
      });

      return res.status(200).json({ success: true, user: sanitizeUser(existing) });
    }

    const created = await User.create({
      email: cleanEmail,
      phone: cleanPhone || body.phone || '',
      password_hash: passwordHash,
      role,
      healthcare_id: healthcareId,
      name: body.name || body.nameEn || 'নিবন্ধিত নাগরিক',
      name_en: body.name_en || body.nameEn || body.name || '',
      age: body.age ? parseInt(String(body.age), 10) || null : null,
      gender: body.gender || '',
      blood_group: body.blood_group || body.bloodGroup || 'O+',
      nid: body.nid || '',
      address: body.address || '',
      district: body.district || 'ঢাকা',
      division: body.division || '',
      upazila: body.upazila || '',
      emergency_contact: body.emergency_contact || body.emergencyContact || '',
      avatar: body.avatar || '',
      bmdc_reg: body.bmdc_reg || body.bmdcReg || '',
      specialty: body.specialty || '',
      degrees: body.degrees || '',
      hospital_name: body.hospital_name || body.hospital || '',
      chamber: body.chamber || '',
      consultation_fee: String(body.consultation_fee || body.consultationFee || '800'),
      consultation_hours: body.consultation_hours || body.consultationHours || '',
      lab_license_no: body.lab_license_no || body.labLicenseNo || body.licenseNo || '',
      center_name: body.center_name || body.centerName || '',
      drug_license_no: body.drug_license_no || body.drugLicenseNo || '',
      pharmacy_name: body.pharmacy_name || body.pharmacyName || '',
      chief_pharmacist: body.chief_pharmacist || '',
      hospital_license_no: body.hospital_license_no || body.hospitalLicenseNo || '',
      verification_status: body.verification_status || body.verificationStatus || 'VERIFIED',
    });

    await recordAudit({
      action: 'USER_REGISTERED',
      target_collection: 'users',
      target_id: created._id,
      actor: created.name,
      user_ref: created._id,
      ip_address: req.ip,
    });

    res.status(201).json({ success: true, user: sanitizeUser(created) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// POST /api/auth/login — Authenticate user against MongoDB Atlas
router.post('/login', ensureDBConnected, async (req, res) => {
  try {
    const rawIdentifier = String(req.body?.identifier || req.body?.email || req.body?.phone || '').trim();
    const rawPassword = String(req.body?.password || '').trim();

    if (!rawIdentifier || !rawPassword) {
      return res.status(400).json({
        success: false,
        error: 'দয়া করে মোবাইল নম্বর, ইমেইল বা Healthcare ID এবং পাসওয়ার্ড দিন।',
      });
    }

    const lower = rawIdentifier.toLowerCase();
    const cleanPhone = standardizePhone(rawIdentifier);

    const orConditions = [
      { email: lower },
      { healthcare_id: new RegExp(`^${rawIdentifier.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i') },
      { bmdc_reg: new RegExp(`^${rawIdentifier.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i') },
    ];
    if (cleanPhone.length >= 8) {
      orConditions.push({ phone: cleanPhone });
      orConditions.push({ email: `${cleanPhone}@medical.local` });
    }

    const user = await User.findOne({ $or: orConditions });
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'এই তথ্য দিয়ে কোনো অ্যাকাউন্ট পাওয়া যায়নি।',
      });
    }

    if (user.password_hash && !verifyPassword(rawPassword, user.password_hash)) {
      return res.status(401).json({
        success: false,
        error: 'পাসওয়ার্ডটি সঠিক নয়।',
      });
    }

    await recordAudit({
      action: 'USER_LOGIN',
      target_collection: 'users',
      target_id: user._id,
      actor: user.name,
      user_ref: user._id,
      ip_address: req.ip,
    });

    res.json({ success: true, user: sanitizeUser(user) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/auth/logout
router.post('/logout', (_req, res) => {
  res.json({ success: true });
});

export default router;
