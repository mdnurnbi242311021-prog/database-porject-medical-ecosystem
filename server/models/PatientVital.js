import mongoose from 'mongoose';

const patientVitalSchema = new mongoose.Schema(
  {
    vital_code: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    // Foreign Key
    patient_ref: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    patient_healthcare_id: { type: String, trim: true, index: true },
    patient_name: { type: String, default: '' },
    bp: { type: String, default: '120/80' },
    heart_rate: { type: String, default: '72 bpm' },
    blood_sugar: { type: String, default: '5.6 mmol/L' },
    spo2: { type: String, default: '98%' },
    temperature: { type: String, default: '98.6°F' },
    weight: { type: String, default: '' },
    recorded_by: { type: String, default: 'Patient Self-Log' },
    notes: { type: String, default: '' },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'patient_vitals',
  }
);

export default mongoose.model('PatientVital', patientVitalSchema);
