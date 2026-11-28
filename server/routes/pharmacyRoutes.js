import express from 'express';
import PharmacyOrder from '../models/PharmacyOrder.js';
import DispensedRecord from '../models/DispensedRecord.js';
import PharmacyInventory from '../models/PharmacyInventory.js';
import Prescription from '../models/Prescription.js';
import { isValidObjectId, resolveUserObjectId, ensureDBConnected, recordAudit } from '../utils/helpers.js';

const router = express.Router();

function formatPharmacyOrder(doc) {
  const o = doc.toObject ? doc.toObject() : doc;
  return {
    _id: String(o._id),
    id: o.order_code || String(o._id),
    orderCode: o.order_code,
    prescriptionId: o.prescription_code || (o.prescription_ref ? String(o.prescription_ref) : ''),
    patientId: o.patient_ref ? String(o.patient_ref) : o.patient_healthcare_id,
    patientName: o.patient_name,
    patientHealthcareId: o.patient_healthcare_id,
    patientPhone: o.patient_phone,
    items: o.items || [],
    totalAmount: o.total_amount,
    total: o.total_amount,
    paymentMethod: o.payment_method,
    deliveryAddress: o.delivery_address,
    status: o.status,
    pharmacistNotes: o.pharmacist_notes,
    createdAt: o.created_at,
  };
}

function formatDispenseRecord(doc) {
  const d = doc.toObject ? doc.toObject() : doc;
  return {
    _id: String(d._id),
    id: d.dispense_code || String(d._id),
    dispenseCode: d.dispense_code,
    prescriptionId: d.prescription_code,
    patientName: d.patient_name,
    patientHealthcareId: d.patient_healthcare_id,
    patientPhone: d.patient_phone,
    pharmacist: d.pharmacist_name,
    pharmacistName: d.pharmacist_name,
    dispenseStatus: d.dispense_status,
    items: d.items || [],
    totalAmount: d.total_amount,
    paymentMethod: d.payment_method,
    date: d.date,
    createdAt: d.created_at,
  };
}

// ==================== PHARMACY ORDERS CRUD ====================

router.get('/orders', ensureDBConnected, async (req, res) => {
  try {
    const filter = {};
    if (req.query.patientHealthcareId) filter.patient_healthcare_id = req.query.patientHealthcareId;
    if (req.query.status) filter.status = req.query.status;
    const list = await PharmacyOrder.find(filter).sort({ created_at: -1 }).limit(200).lean();
    res.json({ success: true, count: list.length, data: list.map(formatPharmacyOrder) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/orders', ensureDBConnected, async (req, res) => {
  try {
    const b = req.body || {};
    const code = b.order_code || b.id || `rx-ord-${Date.now()}`;
    const rxCode = b.prescriptionId || b.prescription_id || b.prescription_code || '';

    const patientRef = await resolveUserObjectId({
      id: b.patient_ref || b.patientId,
      healthcareId: b.patientHealthcareId || b.patient_healthcare_id,
      phone: b.patientPhone || b.patient_phone,
    });

    let prescriptionRef = null;
    if (rxCode) {
      const rx = await Prescription.findOne({ prescription_code: rxCode }).select('_id').lean();
      if (rx) prescriptionRef = rx._id;
    }

    const payload = {
      order_code: code,
      prescription_ref: prescriptionRef,
      patient_ref: patientRef,
      prescription_code: rxCode,
      patient_healthcare_id: b.patientHealthcareId || b.patient_healthcare_id || '',
      patient_name: b.patientName || b.patient_name || 'নিবন্ধিত রোগী',
      patient_phone: b.patientPhone || b.patient_phone || '',
      items: Array.isArray(b.items || b.medicines) ? (b.items || b.medicines) : [],
      total_amount: Number(b.totalAmount || b.total_amount || b.total) || 0,
      payment_method: b.paymentMethod || b.payment_method || 'ক্যাশ অন ডেলিভারি',
      delivery_address: b.deliveryAddress || b.delivery_address || b.address || 'ঢাকা, বাংলাদেশ',
      status: b.status || 'PENDING',
      pharmacist_notes: b.pharmacistNotes || b.pharmacist_notes || '',
    };

    const saved = await PharmacyOrder.findOneAndUpdate(
      { order_code: code },
      { $set: payload },
      { new: true, upsert: true, runValidators: true }
    );

    await recordAudit({
      action: 'PHARMACY_ORDER_CREATED',
      target_collection: 'pharmacy_orders',
      target_id: saved.order_code,
      actor: saved.patient_name,
      user_ref: patientRef,
      ip_address: req.ip,
    });

    res.status(201).json({ success: true, data: formatPharmacyOrder(saved) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

async function updatePharmacyOrder(req, res) {
  try {
    const key = req.params.id;
    const b = req.body || {};
    const updates = {};
    if (b.status !== undefined) updates.status = b.status;
    if (b.pharmacistNotes !== undefined || b.pharmacist_notes !== undefined) {
      updates.pharmacist_notes = b.pharmacistNotes ?? b.pharmacist_notes;
    }
    if (b.deliveryAddress !== undefined || b.delivery_address !== undefined) {
      updates.delivery_address = b.deliveryAddress ?? b.delivery_address;
    }
    if (b.totalAmount !== undefined || b.total_amount !== undefined) {
      updates.total_amount = Number(b.totalAmount ?? b.total_amount);
    }

    const query = isValidObjectId(key) ? { _id: key } : { order_code: key };
    const updated = await PharmacyOrder.findOneAndUpdate(query, { $set: updates }, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ success: false, error: 'Pharmacy order not found' });

    await recordAudit({
      action: 'PHARMACY_ORDER_UPDATED',
      target_collection: 'pharmacy_orders',
      target_id: updated.order_code,
      actor: 'pharmacy',
      ip_address: req.ip,
    });

    res.json({ success: true, data: formatPharmacyOrder(updated) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
}

router.put('/orders/:id', ensureDBConnected, updatePharmacyOrder);
router.patch('/orders/:id', ensureDBConnected, updatePharmacyOrder);

router.delete('/orders/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const query = isValidObjectId(key) ? { _id: key } : { order_code: key };
    const deleted = await PharmacyOrder.findOneAndDelete(query);
    if (!deleted) return res.status(404).json({ success: false, error: 'Pharmacy order not found' });

    await recordAudit({
      action: 'PHARMACY_ORDER_DELETED',
      target_collection: 'pharmacy_orders',
      target_id: deleted.order_code,
      actor: req.query.actor || 'pharmacy',
      ip_address: req.ip,
    });

    res.json({ success: true, message: 'Pharmacy order deleted from MongoDB Atlas', deletedId: deleted.order_code });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ==================== DISPENSED RECORDS CRUD ====================

router.get('/dispensed', ensureDBConnected, async (req, res) => {
  try {
    const filter = {};
    if (req.query.patientHealthcareId) filter.patient_healthcare_id = req.query.patientHealthcareId;
    const list = await DispensedRecord.find(filter).sort({ created_at: -1 }).limit(200).lean();
    res.json({ success: true, count: list.length, data: list.map(formatDispenseRecord) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/dispensed', ensureDBConnected, async (req, res) => {
  try {
    const b = req.body || {};
    const code = b.dispense_code || b.id || `disp-${Date.now()}`;
    const rxCode = b.prescriptionId || b.prescription_id || '';

    const patientRef = await resolveUserObjectId({
      healthcareId: b.patientHealthcareId || b.patient_healthcare_id,
      phone: b.patientPhone || b.patient_phone,
    });

    let pharmacyOrderRef = null;
    if (b.pharmacyOrderId || b.orderId) {
      const po = await PharmacyOrder.findOne({ order_code: b.pharmacyOrderId || b.orderId }).select('_id').lean();
      if (po) pharmacyOrderRef = po._id;
    }

    let prescriptionRef = null;
    if (rxCode) {
      const rx = await Prescription.findOne({ prescription_code: rxCode }).select('_id').lean();
      if (rx) prescriptionRef = rx._id;
    }

    const payload = {
      dispense_code: code,
      pharmacy_order_ref: pharmacyOrderRef,
      prescription_ref: prescriptionRef,
      patient_ref: patientRef,
      prescription_code: rxCode,
      patient_healthcare_id: b.patientHealthcareId || b.patient_healthcare_id || '',
      patient_name: b.patientName || b.patient_name || 'নিবন্ধিত রোগী',
      patient_phone: b.patientPhone || b.patient_phone || '',
      pharmacist_name: b.pharmacist || b.pharmacistName || b.pharmacist_name || 'ফার্মাসিস্ট',
      dispense_status: b.dispenseStatus || b.dispense_status || 'COMPLETED',
      items: Array.isArray(b.items) ? b.items : [],
      total_amount: Number(b.totalAmount || b.total_amount) || 0,
      payment_method: b.paymentMethod || b.payment_method || 'ক্যাশ',
      date: b.date || new Date().toISOString().slice(0, 10),
    };

    const saved = await DispensedRecord.findOneAndUpdate(
      { dispense_code: code },
      { $set: payload },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(201).json({ success: true, data: formatDispenseRecord(saved) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

router.delete('/dispensed/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const query = isValidObjectId(key) ? { _id: key } : { dispense_code: key };
    const deleted = await DispensedRecord.findOneAndDelete(query);
    if (!deleted) return res.status(404).json({ success: false, error: 'Dispensed record not found' });
    res.json({ success: true, deletedId: deleted.dispense_code });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ==================== PHARMACY INVENTORY CRUD ====================

function formatInventoryItem(doc) {
  const m = doc.toObject ? doc.toObject() : doc;
  return {
    _id: String(m._id),
    id: m.sku_code || String(m._id),
    skuCode: m.sku_code,
    pharmacyName: m.pharmacy_name,
    brand: m.brand,
    name: m.brand,
    generic: m.generic_name,
    genericName: m.generic_name,
    category: m.category,
    batch: m.batch_no,
    batchNo: m.batch_no,
    expiryDate: m.expiry_date,
    price: m.unit_price,
    unitPrice: m.unit_price,
    quantity: m.quantity,
    minStock: m.min_stock,
    status: m.status,
    updatedAt: m.updated_at,
  };
}

router.get('/inventory', ensureDBConnected, async (_req, res) => {
  try {
    const list = await PharmacyInventory.find().sort({ updated_at: -1 }).limit(200).lean();
    res.json({ success: true, count: list.length, data: list.map(formatInventoryItem) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/inventory', ensureDBConnected, async (req, res) => {
  try {
    const b = req.body || {};
    const code = b.sku_code || b.id || `MED-${Date.now().toString().slice(-6)}`;
    const qty = Number(b.quantity) || 0;
    const minStock = Number(b.minStock || b.min_stock) || 20;
    const status = qty <= 0 ? 'OUT_OF_STOCK' : qty <= minStock ? 'LOW_STOCK' : 'IN_STOCK';

    const payload = {
      sku_code: code,
      pharmacy_name: b.pharmacyName || b.pharmacy_name || 'মডেল ফার্মেসি',
      brand: b.brand || b.name || 'Medicine',
      generic_name: b.generic || b.genericName || b.generic_name || '',
      category: b.category || 'Tablet',
      batch_no: b.batch || b.batchNo || b.batch_no || 'B-2026',
      expiry_date: b.expiryDate || b.expiry_date || '2028-12-31',
      unit_price: Number(b.price || b.unitPrice || b.unit_price) || 0,
      quantity: qty,
      min_stock: minStock,
      status,
    };

    const saved = await PharmacyInventory.findOneAndUpdate(
      { sku_code: code },
      { $set: payload },
      { new: true, upsert: true, runValidators: true }
    );

    await recordAudit({
      action: 'INVENTORY_ITEM_SAVED',
      target_collection: 'pharmacy_inventory',
      target_id: saved.sku_code,
      actor: saved.pharmacy_name,
      ip_address: req.ip,
    });

    res.status(201).json({ success: true, data: formatInventoryItem(saved) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

router.put('/inventory/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const b = req.body || {};
    const query = isValidObjectId(key) ? { _id: key } : { sku_code: key };
    const existing = await PharmacyInventory.findOne(query);
    if (!existing) return res.status(404).json({ success: false, error: 'Inventory item not found' });

    if (b.brand !== undefined) existing.brand = b.brand;
    if (b.generic !== undefined || b.genericName !== undefined || b.generic_name !== undefined) {
      existing.generic_name = b.generic ?? b.genericName ?? b.generic_name;
    }
    if (b.price !== undefined || b.unitPrice !== undefined || b.unit_price !== undefined) {
      existing.unit_price = Number(b.price ?? b.unitPrice ?? b.unit_price);
    }
    if (b.deltaQty !== undefined) {
      existing.quantity = Math.max(0, (existing.quantity || 0) + Number(b.deltaQty));
    } else if (b.quantity !== undefined) {
      existing.quantity = Math.max(0, Number(b.quantity));
    }
    existing.status = existing.quantity <= 0 ? 'OUT_OF_STOCK' : existing.quantity <= existing.min_stock ? 'LOW_STOCK' : 'IN_STOCK';
    await existing.save();

    await recordAudit({
      action: 'INVENTORY_STOCK_UPDATED',
      target_collection: 'pharmacy_inventory',
      target_id: existing.sku_code,
      actor: 'pharmacy',
      ip_address: req.ip,
    });

    res.json({ success: true, data: formatInventoryItem(existing) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

router.delete('/inventory/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const query = isValidObjectId(key) ? { _id: key } : { sku_code: key };
    const deleted = await PharmacyInventory.findOneAndDelete(query);
    if (!deleted) return res.status(404).json({ success: false, error: 'Inventory item not found' });

    await recordAudit({
      action: 'INVENTORY_ITEM_DELETED',
      target_collection: 'pharmacy_inventory',
      target_id: deleted.sku_code,
      actor: req.query.actor || 'pharmacy',
      ip_address: req.ip,
    });

    res.json({ success: true, deletedId: deleted.sku_code });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
