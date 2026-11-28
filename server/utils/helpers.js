import crypto from 'crypto';
import mongoose from 'mongoose';
import User from '../models/User.js';
import AuditLog from '../models/AuditLog.js';

export function standardizePhone(rawPhone) {
  if (!rawPhone) return '';
  const digits = String(rawPhone).replace(/[^0-9]/g, '');
  if (digits.startsWith('880')) return '0' + digits.slice(3);
  if (digits.length === 10 && !digits.startsWith('0')) return '0' + digits;
  return digits;
}

export function hashPassword(password) {
  if (!password) return '';
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  if (!password || !storedHash) return false;
  if (!storedHash.includes(':')) {
    return String(password) === String(storedHash);
  }
  const [salt, key] = storedHash.split(':');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  try {
    return crypto.timingSafeEqual(Buffer.from(key, 'hex'), Buffer.from(derived, 'hex'));
  } catch {
    return false;
  }
}

export function isValidObjectId(val) {
  return Boolean(val && mongoose.Types.ObjectId.isValid(val) && String(new mongoose.Types.ObjectId(val)) === String(val));
}

export async function resolveUserObjectId({ id, healthcareId, phone, bmdc, name, role } = {}) {
  try {
    if (isValidObjectId(id)) return id;
    const orConditions = [];
    if (healthcareId) orConditions.push({ healthcare_id: healthcareId });
    if (phone) {
      const clean = standardizePhone(phone);
      if (clean) orConditions.push({ phone: clean });
    }
    if (bmdc) orConditions.push({ bmdc_reg: bmdc });
    if (orConditions.length > 0) {
      const found = await User.findOne({ $or: orConditions }).select('_id').lean();
      if (found) return found._id;
    }
    if (name && role) {
      const foundByName = await User.findOne({ role, name }).select('_id').lean();
      if (foundByName) return foundByName._id;
    }
  } catch {
    // Non-fatal FK resolution fallback
  }
  return null;
}

export async function recordAudit({ action, target_collection, target_id, actor = 'system', user_ref = null, ip_address = '' }) {
  try {
    await AuditLog.create({
      action,
      target_collection,
      target_id: String(target_id || ''),
      actor,
      user_ref: isValidObjectId(user_ref) ? user_ref : null,
      ip_address,
      status: 'VERIFIED',
    });
  } catch {
    // Audit logging should never crash primary CRUD flows
  }
}

export function ensureDBConnected(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      error: 'MongoDB Atlas is not connected. Set MONGODB_URI in your .env file and restart the backend server.',
    });
  }
  next();
}
