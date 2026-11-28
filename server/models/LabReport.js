import mongoose from 'mongoose';

const labReportSchema = new mongoose.Schema(
  {
    report_code: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    // Foreign Keys (1:1 relationship with LabOrder via unique sparse FK)
    lab_order_ref: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'LabOrder',
      unique: true,
      sparse: true,
      default: null,
    },
    patient_ref: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    diagnostic_center_ref: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    order_code: { type: String, default: '', index: true },
    patient_healthcare_id: { type: String, trim: true, index: true },
    patient_name: { type: String, required: true, trim: true },
    test_name: { type: String, required: true, trim: true },
    category: { type: String, default: 'প্যাথলজি' },
    findings: { type: String, default: '' },
    verified_by: { type: String, default: 'অনুমোদিত প্যাথলজিস্ট' },
    file_url: { type: String, default: '' },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'lab_reports',
  }
);

export default mongoose.model('LabReport', labReportSchema);
