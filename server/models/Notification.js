import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    notif_code: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    // Foreign Key
    recipient_ref: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    recipient_user_id: { type: String, default: 'all', index: true },
    notification_type: { type: String, default: 'GENERAL' },
    title: { type: String, required: true, trim: true },
    message: { type: String, default: '' },
    related_entity_id: { type: String, default: '' },
    related_entity_type: { type: String, default: 'system' },
    is_read: { type: Boolean, default: false, index: true },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'notifications',
  }
);

export default mongoose.model('Notification', notificationSchema);
