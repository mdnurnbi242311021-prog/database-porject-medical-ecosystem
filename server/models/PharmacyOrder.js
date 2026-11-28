import mongoose from 'mongoose';

const pharmacyOrderSchema = new mongoose.Schema(
  {
    order_code: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    // Foreign Keys
    prescription_ref: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Prescription',
      default: null,
      index: true,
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
    items: { type: [mongoose.Schema.Types.Mixed], default: [] },
    total_amount: { type: Number, default: 0 },
    payment_method: { type: String, default: 'ক্যাশ অন ডেলিভারি' },
    delivery_address: { type: String, default: 'ঢাকা, বাংলাদেশ' },
    status: {
      type: String,
      enum: ['PENDING', 'VERIFIED', 'PACKING', 'OUT_FOR_DELIVERY', 'DELIVERED', 'DISPENSED', 'CANCELLED'],
      default: 'PENDING',
      index: true,
    },
    pharmacist_notes: { type: String, default: '' },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'pharmacy_orders',
  }
);

export default mongoose.model('PharmacyOrder', pharmacyOrderSchema);
