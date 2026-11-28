import mongoose from 'mongoose';

const auditLogSchema = new mongoose.Schema(
  {
    // Foreign Key (1:N from User)
    user_ref: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    action: { type: String, required: true, trim: true },
    target_collection: { type: String, required: true, trim: true },
    target_id: { type: String, default: '' },
    actor: { type: String, default: 'system' },
    ip_address: { type: String, default: '' },
    status: { type: String, default: 'VERIFIED' },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: false },
    collection: 'audit_logs',
  }
);

export default mongoose.model('AuditLog', auditLogSchema);
