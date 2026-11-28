import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    // Unique Business Identifier (Patient Healthcare ID, e.g., ME-BD-17123456)
    healthcare_id: {
      type: String,
      trim: true,
      unique: true,
      sparse: true,
      index: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      unique: true,
      sparse: true,
      index: true,
    },
    phone: {
      type: String,
      trim: true,
      index: true,
    },
    password_hash: {
      type: String,
      default: '',
    },
    role: {
      type: String,
      required: true,
      enum: ['patient', 'doctor', 'diagnostic', 'pharmacy', 'hospital', 'blood', 'admin'],
      default: 'patient',
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    name_en: {
      type: String,
      trim: true,
      default: '',
    },
    age: { type: Number, default: null },
    gender: { type: String, default: '' },
    blood_group: { type: String, default: 'O+', index: true },
    nid: { type: String, default: '' },
    address: { type: String, default: '' },
    district: { type: String, default: 'ঢাকা', index: true },
    division: { type: String, default: '' },
    upazila: { type: String, default: '' },
    emergency_contact: { type: String, default: '' },
    avatar: { type: String, default: '' },

    // Patient Clinical Attributes
    allergies: { type: [mongoose.Schema.Types.Mixed], default: [] },
    chronic_diseases: { type: [mongoose.Schema.Types.Mixed], default: [] },
    surgeries: { type: [mongoose.Schema.Types.Mixed], default: [] },

    // Doctor Attributes
    bmdc_reg: { type: String, trim: true, index: true, default: '' },
    specialty: { type: String, default: '' },
    degrees: { type: String, default: '' },
    hospital_name: { type: String, default: '' },
    chamber: { type: String, default: '' },
    consultation_fee: { type: String, default: '800' },
    consultation_hours: { type: String, default: '' },

    // Diagnostic Center Attributes
    lab_license_no: { type: String, default: '' },
    center_name: { type: String, default: '' },

    // Pharmacy Attributes
    drug_license_no: { type: String, default: '' },
    pharmacy_name: { type: String, default: '' },
    chief_pharmacist: { type: String, default: '' },

    // Hospital Attributes
    hospital_license_no: { type: String, default: '' },
    total_beds: { type: Number, default: 0 },
    icu_beds: { type: Number, default: 0 },

    // Blood Donor Attributes
    last_donation_date: { type: String, default: '' },
    total_donations: { type: Number, default: 0 },
    donor_status: { type: String, enum: ['AVAILABLE', 'UNAVAILABLE', 'COOLDOWN'], default: 'AVAILABLE' },

    verification_status: {
      type: String,
      enum: ['VERIFIED', 'APPROVED', 'PENDING', 'UNDER_REVIEW', 'REJECTED'],
      default: 'VERIFIED',
    },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'users',
  }
);

export default mongoose.model('User', userSchema);
