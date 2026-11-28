import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema(
  {
    appointment_code: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    // Foreign Keys (1:N from User[Patient] and User[Doctor] -> resolves Patient M:N Doctor)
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
    patient_healthcare_id: { type: String, trim: true, index: true },
    patient_name: { type: String, required: true, trim: true },
    patient_phone: { type: String, default: '' },
    doctor_name: { type: String, required: true, trim: true },
    doctor_specialty: { type: String, default: '' },
    date: { type: String, required: true },
    time: { type: String, default: '10:00 AM' },
    type: { type: String, default: 'চেম্বার কনসালটেশন' },
    location: { type: String, default: 'ঢাকা' },
    fee: { type: Number, default: 800 },
    is_online: { type: Boolean, default: false },
    queue_no: { type: String, default: 'Q-01' },
    status: {
      type: String,
      enum: ['Upcoming', 'Waiting', 'Confirmed', 'In-Consultation', 'Completed', 'Cancelled', 'Rejected'],
      default: 'Waiting',
      index: true,
    },
    symptoms: { type: String, default: '' },
    notes: { type: String, default: '' },
    rejection_reason: { type: String, default: '' },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'appointments',
  }
);

export default mongoose.model('Appointment', appointmentSchema);
