import mongoose from 'mongoose';

const bloodRequestSchema = new mongoose.Schema(
  {
    request_code: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    // Foreign Keys
    patient_ref: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    donor_ref: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    patient_healthcare_id: { type: String, trim: true, index: true },
    patient_name: { type: String, required: true, trim: true },
    blood_group: { type: String, required: true, index: true },
    units_needed: { type: Number, default: 1 },
    urgency: { type: String, enum: ['CRITICAL', 'URGENT', 'NORMAL'], default: 'URGENT' },
    hospital_name: { type: String, default: '' },
    district: { type: String, default: 'ঢাকা', index: true },
    contact_phone: { type: String, default: '' },
    notes: { type: String, default: '' },
    status: {
      type: String,
      enum: ['OPEN', 'MATCHED', 'FULFILLED', 'CANCELLED'],
      default: 'OPEN',
      index: true,
    },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'blood_requests',
  }
);

export default mongoose.model('BloodRequest', bloodRequestSchema);
