import mongoose from 'mongoose';

const prescriptionSchema = new mongoose.Schema(
  {
    prescription_code: {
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
      index: true,
    },
    appointment_ref: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Appointment',
      default: null,
    },
    patient_healthcare_id: { type: String, trim: true, index: true },
    patient_name: { type: String, required: true, trim: true },
    patient_phone: { type: String, default: '' },
    patient_age: { type: String, default: '' },
    patient_gender: { type: String, default: '' },
    doctor_name: { type: String, required: true, trim: true },
    doctor_specialty: { type: String, default: '' },
    doctor_bmdc: { type: String, default: '', index: true },
    hospital_name: { type: String, default: '' },
    diagnosis: { type: String, default: 'ক্লিনিক্যাল স্বাস্থ্য পরামর্শ' },
    advice: { type: String, default: '' },
    follow_up: { type: String, default: '' },
    medicines: { type: [mongoose.Schema.Types.Mixed], default: [] },
    tests: { type: [mongoose.Schema.Types.Mixed], default: [] },
    signature: { type: String, default: '' },
    signature_image: { type: String, default: '' },
    seal_image: { type: String, default: '' },
    digital_verification_code: { type: String, default: '' },
    date: { type: String, default: '' },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'prescriptions',
  }
);

export default mongoose.model('Prescription', prescriptionSchema);
