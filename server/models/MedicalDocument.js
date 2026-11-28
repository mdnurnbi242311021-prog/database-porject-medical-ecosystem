import mongoose from 'mongoose';

const medicalDocumentSchema = new mongoose.Schema(
  {
    doc_code: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    // Foreign Key (1:N from User[Patient])
    patient_ref: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    patient_healthcare_id: { type: String, trim: true, index: true },
    name: { type: String, required: true, trim: true },
    doc_type: { type: String, default: 'general' },
    category: { type: String, default: 'ডকুমেন্ট' },
    file_size: { type: String, default: '' },
    mime_type: { type: String, default: '' },
    file_url: { type: String, default: '' },
    uploaded_by: { type: String, default: 'Patient' },
    notes: { type: String, default: '' },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'medical_documents',
  }
);

export default mongoose.model('MedicalDocument', medicalDocumentSchema);
