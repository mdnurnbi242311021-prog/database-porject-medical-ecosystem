import express from 'express';
import Notification from '../models/Notification.js';
import { isValidObjectId, resolveUserObjectId, ensureDBConnected } from '../utils/helpers.js';

const router = express.Router();

function formatNotif(doc) {
  const n = doc.toObject ? doc.toObject() : doc;
  return {
    _id: String(n._id),
    id: n.notif_code || String(n._id),
    recipient_user_id: n.recipient_user_id,
    notification_type: n.notification_type,
    title: n.title,
    message: n.message,
    related_entity_id: n.related_entity_id,
    related_entity_type: n.related_entity_type,
    is_read: n.is_read,
    created_at: n.created_at,
  };
}

router.get('/', ensureDBConnected, async (req, res) => {
  try {
    const filter = {};
    if (req.query.recipient) filter.recipient_user_id = req.query.recipient;
    const list = await Notification.find(filter).sort({ created_at: -1 }).limit(100).lean();
    res.json({ success: true, count: list.length, data: list.map(formatNotif) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/', ensureDBConnected, async (req, res) => {
  try {
    const b = req.body || {};
    const code = b.notif_code || b.id || `notif-${Date.now()}`;
    const recipientRef = await resolveUserObjectId({
      id: b.recipient_ref,
      healthcareId: b.recipient_user_id,
    });

    const payload = {
      notif_code: code,
      recipient_ref: recipientRef,
      recipient_user_id: b.recipient_user_id || 'all',
      notification_type: b.notification_type || 'GENERAL',
      title: b.title || 'নোটিফিকেশন',
      message: b.message || '',
      related_entity_id: b.related_entity_id ? String(b.related_entity_id) : '',
      related_entity_type: b.related_entity_type || 'system',
      is_read: Boolean(b.is_read),
    };

    const saved = await Notification.findOneAndUpdate(
      { notif_code: code },
      { $set: payload },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(201).json({ success: true, data: formatNotif(saved) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

router.put('/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const b = req.body || {};
    const updates = {};
    if (b.is_read !== undefined) updates.is_read = Boolean(b.is_read);
    if (b.title !== undefined) updates.title = b.title;
    if (b.message !== undefined) updates.message = b.message;

    const query = isValidObjectId(key) ? { _id: key } : { notif_code: key };
    const updated = await Notification.findOneAndUpdate(query, { $set: updates }, { new: true });
    if (!updated) return res.status(404).json({ success: false, error: 'Notification not found' });
    res.json({ success: true, data: formatNotif(updated) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

router.delete('/:id', ensureDBConnected, async (req, res) => {
  try {
    const key = req.params.id;
    const query = isValidObjectId(key) ? { _id: key } : { notif_code: key };
    const deleted = await Notification.findOneAndDelete(query);
    if (!deleted) return res.status(404).json({ success: false, error: 'Notification not found' });
    res.json({ success: true, deletedId: deleted.notif_code });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
