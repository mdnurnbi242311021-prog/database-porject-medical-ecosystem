import mongoose from 'mongoose';

const hospitalAdmissionSchema = new mongoose.Schema(
  {
    admission_code: {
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
    hospital_ref: {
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
    patient_healthcare_id: { type: String, trim: true, index: true },
    patient_name: { type: String, required: true, trim: true },
    patient_phone: { type: String, default: '' },
    hospital_name: { type: String, default: 'ঢাকা সেন্ট্রাল স্পেশালাইজড হাসপাতাল' },
    attending_doctor: { type: String, default: '' },
    ward_name: { type: String, default: 'General Ward' },
    bed_no: { type: String, default: 'B-101' },
    diagnosis: { type: String, default: '' },
    triage_priority: { type: String, enum: ['NORMAL', 'URGENT', 'CRITICAL', 'CODE_RED'], default: 'NORMAL' },
    admission_date: { type: String, default: '' },
    discharge_date: { type: String, default: '' },
    discharge_summary: { type: String, default: '' },
    total_bill: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['ADMITTED', 'EMERGENCY', 'UNDER_OBSERVATION', 'ICU', 'DISCHARGED', 'CANCELLED'],
      default: 'ADMITTED',
      index: true,
    },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'hospital_admissions',
  }
);

export default mongoose.model('HospitalAdmission', hospitalAdmissionSchema);
