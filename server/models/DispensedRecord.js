import mongoose from 'mongoose';

const dispensedRecordSchema = new mongoose.Schema(
  {
    dispense_code: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    // Foreign Keys (1:1 relationship with PharmacyOrder via unique sparse FK)
    pharmacy_order_ref: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'PharmacyOrder',
      unique: true,
      sparse: true,
      default: null,
    },
    prescription_ref: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Prescription',
      default: null,
    },
    patient_ref: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    pharmacy_ref: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    prescription_code: { type: String, default: '' },
    patient_healthcare_id: { type: String, trim: true, index: true },
    patient_name: { type: String, required: true, trim: true },
    patient_phone: { type: String, default: '' },
    pharmacist_name: { type: String, default: 'ফার্মাসিস্ট' },
    dispense_status: { type: String, default: 'COMPLETED' },
    items: { type: [mongoose.Schema.Types.Mixed], default: [] },
    total_amount: { type: Number, default: 0 },
    payment_method: { type: String, default: 'ক্যাশ' },
    date: { type: String, default: '' },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'dispensed_records',
  }
);

export default mongoose.model('DispensedRecord', dispensedRecordSchema);
