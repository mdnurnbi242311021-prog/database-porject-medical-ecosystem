import mongoose from 'mongoose';

const labOrderSchema = new mongoose.Schema(
  {
    order_code: {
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
    doctor_ref: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    prescription_ref: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Prescription',
      default: null,
    },
    diagnostic_center_ref: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    patient_healthcare_id: { type: String, trim: true, index: true },
    patient_name: { type: String, required: true, trim: true },
    patient_phone: { type: String, default: '' },
    center_name: { type: String, default: 'সেন্ট্রাল ল্যাব' },
    tests: { type: [mongoose.Schema.Types.Mixed], default: [] },
    test_name: { type: String, required: true, trim: true },
    category: { type: String, default: 'প্যাথলজি ও হেমাটোলজি' },
    priority: { type: String, default: 'Routine' },
    status: {
      type: String,
      enum: ['PENDING', 'ACCEPTED', 'SAMPLE_COLLECTED', 'IN_PROCESSING', 'COMPLETED', 'CANCELLED'],
      default: 'PENDING',
      index: true,
    },
    cost: { type: Number, default: 650 },
    doctor_name: { type: String, default: 'রেফার্ড চিকিৎসক' },
    sample_type: { type: String, default: 'Blood' },
    clinical_notes: { type: String, default: '' },
    results: { type: mongoose.Schema.Types.Mixed, default: null },
    report_url: { type: String, default: '' },
    verified_by: { type: String, default: '' },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'lab_orders',
  }
);

export default mongoose.model('LabOrder', labOrderSchema);
