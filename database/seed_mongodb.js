/**
 * Seed Script — Populates MongoDB Atlas with realistic demo records
 * across all 10 collections with valid Foreign Key (ObjectId) references.
 *
 * Run: npm run db:seed
 */
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../server/config/db.js';
import { hashPassword } from '../server/utils/helpers.js';
import User from '../server/models/User.js';
import Appointment from '../server/models/Appointment.js';
import Prescription from '../server/models/Prescription.js';
import LabOrder from '../server/models/LabOrder.js';
import LabReport from '../server/models/LabReport.js';
import PharmacyOrder from '../server/models/PharmacyOrder.js';
import DispensedRecord from '../server/models/DispensedRecord.js';
import PharmacyInventory from '../server/models/PharmacyInventory.js';
import HospitalAdmission from '../server/models/HospitalAdmission.js';
import PatientVital from '../server/models/PatientVital.js';
import BloodRequest from '../server/models/BloodRequest.js';
import MedicalDocument from '../server/models/MedicalDocument.js';
import Notification from '../server/models/Notification.js';
import AuditLog from '../server/models/AuditLog.js';

dotenv.config();

async function seedDatabase() {
  const connected = await connectDB();
  if (!connected) {
    console.error('Aborting seed: configure MONGODB_URI in .env first.');
    process.exit(1);
  }

  console.log('[Seed] Populating Medical Ecosystem MongoDB Atlas database...');

  // 1. Seed Users (Patient, Doctor, Diagnostic, Pharmacy, Hospital, Donor, Admin)
  const patient = await User.findOneAndUpdate(
    { healthcare_id: 'ME-BD-17112233' },
    {
      $set: {
        healthcare_id: 'ME-BD-17112233',
        email: 'rahim.patient@medical.local',
        phone: '01717112233',
        password_hash: hashPassword('123456'),
        role: 'patient',
        name: 'মোঃ রহিম আহমেদ',
        name_en: 'Md. Rahim Ahmed',
        age: 34,
        gender: 'পুরুষ',
        blood_group: 'O+',
        district: 'ঢাকা',
        division: 'ঢাকা',
        address: 'ধানমন্ডি, ঢাকা-১২০৯',
        allergies: ['Penicillin'],
        chronic_diseases: ['Hypertension'],
        verification_status: 'VERIFIED',
      },
    },
    { upsert: true, new: true }
  );

  const doctor = await User.findOneAndUpdate(
    { email: 'dr.kamrul@medical.local' },
    {
      $set: {
        email: 'dr.kamrul@medical.local',
        phone: '01819223344',
        password_hash: hashPassword('123456'),
        role: 'doctor',
        name: 'ডাঃ কামরুল ইসলাম',
        name_en: 'Dr. Kamrul Islam',
        bmdc_reg: 'A-45821',
        specialty: 'Cardiology',
        degrees: 'MBBS, FCPS (Medicine), MD (Cardiology)',
        hospital_name: 'ঢাকা মেডিকেল কলেজ হাসপাতাল',
        chamber: 'পপুলার ডায়াগনস্টিক, ধানমন্ডি',
        consultation_fee: '1000',
        district: 'ঢাকা',
        verification_status: 'APPROVED',
      },
    },
    { upsert: true, new: true }
  );

  const diagnostic = await User.findOneAndUpdate(
    { email: 'lab.popular@medical.local' },
    {
      $set: {
        email: 'lab.popular@medical.local',
        phone: '01911334455',
        password_hash: hashPassword('123456'),
        role: 'diagnostic',
        name: 'পপুলার ডায়াগনস্টিক সেন্টার',
        center_name: 'পপুলার ডায়াগনস্টিক সেন্টার, ধানমন্ডি',
        lab_license_no: 'DGHS-LAB-2026-091',
        district: 'ঢাকা',
        verification_status: 'APPROVED',
      },
    },
    { upsert: true, new: true }
  );

  const pharmacy = await User.findOneAndUpdate(
    { email: 'pharmacy.lazz@medical.local' },
    {
      $set: {
        email: 'pharmacy.lazz@medical.local',
        phone: '01611445566',
        password_hash: hashPassword('123456'),
        role: 'pharmacy',
        name: 'লাজ ফার্মা মডেল ফার্মেসি',
        pharmacy_name: 'লাজ ফার্মা, কলাবাগান',
        drug_license_no: 'DGDA-PH-77412',
        chief_pharmacist: 'মোঃ তানভীর হাসান',
        district: 'ঢাকা',
        verification_status: 'APPROVED',
      },
    },
    { upsert: true, new: true }
  );

  const donor = await User.findOneAndUpdate(
    { email: 'donor.arif@medical.local' },
    {
      $set: {
        email: 'donor.arif@medical.local',
        phone: '01511556677',
        password_hash: hashPassword('123456'),
        role: 'blood',
        name: 'আরিফুল ইসলাম',
        blood_group: 'O+',
        district: 'ঢাকা',
        total_donations: 6,
        donor_status: 'AVAILABLE',
        verification_status: 'VERIFIED',
      },
    },
    { upsert: true, new: true }
  );

  // 2. Seed Appointment (FK -> patient, doctor)
  const appointment = await Appointment.findOneAndUpdate(
    { appointment_code: 'APT-2026-1001' },
    {
      $set: {
        appointment_code: 'APT-2026-1001',
        patient_ref: patient._id,
        doctor_ref: doctor._id,
        patient_healthcare_id: patient.healthcare_id,
        patient_name: patient.name,
        patient_phone: patient.phone,
        doctor_name: doctor.name,
        doctor_specialty: doctor.specialty,
        date: '2026-11-30',
        time: '05:30 PM',
        type: 'চেম্বার কনসালটেশন',
        location: doctor.chamber,
        fee: 1000,
        is_online: false,
        queue_no: 'Q-04',
        status: 'Upcoming',
        symptoms: 'হালকা বুকে ব্যথা ও উচ্চ রক্তচাপ',
      },
    },
    { upsert: true, new: true }
  );

  // 3. Seed Prescription (FK -> patient, doctor, appointment)
  const prescription = await Prescription.findOneAndUpdate(
    { prescription_code: 'RX-2026-2001' },
    {
      $set: {
        prescription_code: 'RX-2026-2001',
        patient_ref: patient._id,
        doctor_ref: doctor._id,
        appointment_ref: appointment._id,
        patient_healthcare_id: patient.healthcare_id,
        patient_name: patient.name,
        patient_phone: patient.phone,
        patient_age: String(patient.age),
        patient_gender: patient.gender,
        doctor_name: doctor.name,
        doctor_specialty: doctor.specialty,
        doctor_bmdc: doctor.bmdc_reg,
        hospital_name: doctor.hospital_name,
        diagnosis: 'Stage 1 Essential Hypertension',
        advice: 'কম লবণযুক্ত খাবার খাবেন এবং প্রতিদিন ৩০ মিনিট হাঁটবেন।',
        follow_up: '১৪ দিন পর',
        medicines: [
          { name: 'Tab. Bizoran 5/20', dosage: '1+0+0', duration: '14 Days' },
          { name: 'Tab. Sergel 20mg', dosage: '1+0+1', duration: '14 Days' },
        ],
        tests: ['ECG (12-Lead)', 'Lipid Profile (Fasting)'],
        digital_verification_code: 'DGHS-SIG-882410',
        date: '2026-11-28',
      },
    },
    { upsert: true, new: true }
  );

  // 4. Seed Lab Order (FK -> patient, doctor, prescription, diagnostic)
  const labOrder = await LabOrder.findOneAndUpdate(
    { order_code: 'LAB-2026-3001' },
    {
      $set: {
        order_code: 'LAB-2026-3001',
        patient_ref: patient._id,
        doctor_ref: doctor._id,
        prescription_ref: prescription._id,
        diagnostic_center_ref: diagnostic._id,
        patient_healthcare_id: patient.healthcare_id,
        patient_name: patient.name,
        patient_phone: patient.phone,
        center_name: diagnostic.center_name,
        tests: ['ECG (12-Lead)', 'Lipid Profile (Fasting)'],
        test_name: 'ECG & Fasting Lipid Profile',
        category: 'কার্ডিওলজি ও বায়োকেমিস্ট্রি',
        priority: 'Routine',
        status: 'COMPLETED',
        cost: 1650,
        doctor_name: doctor.name,
        sample_type: 'Blood',
      },
    },
    { upsert: true, new: true }
  );

  // 5. Seed Lab Report (1:1 FK -> labOrder)
  await LabReport.findOneAndUpdate(
    { report_code: 'REP-2026-4001' },
    {
      $set: {
        report_code: 'REP-2026-4001',
        lab_order_ref: labOrder._id,
        patient_ref: patient._id,
        diagnostic_center_ref: diagnostic._id,
        order_code: labOrder.order_code,
        patient_healthcare_id: patient.healthcare_id,
        patient_name: patient.name,
        test_name: labOrder.test_name,
        category: labOrder.category,
        findings: 'Normal Sinus Rhythm on ECG. Total Cholesterol: 188 mg/dL (Borderline Normal).',
        verified_by: 'ডাঃ নুসরাত জাহান (প্যাথলজিস্ট)',
      },
    },
    { upsert: true, new: true }
  );

  // 6. Seed Pharmacy Order (FK -> prescription, patient, pharmacy)
  const pharmacyOrder = await PharmacyOrder.findOneAndUpdate(
    { order_code: 'PHARM-2026-5001' },
    {
      $set: {
        order_code: 'PHARM-2026-5001',
        prescription_ref: prescription._id,
        patient_ref: patient._id,
        pharmacy_ref: pharmacy._id,
        prescription_code: prescription.prescription_code,
        patient_healthcare_id: patient.healthcare_id,
        patient_name: patient.name,
        patient_phone: patient.phone,
        items: prescription.medicines,
        total_amount: 490,
        payment_method: 'bKash',
        delivery_address: patient.address,
        status: 'DISPENSED',
      },
    },
    { upsert: true, new: true }
  );

  // 7. Seed Dispensed Record (1:1 FK -> pharmacyOrder)
  await DispensedRecord.findOneAndUpdate(
    { dispense_code: 'DISP-2026-6001' },
    {
      $set: {
        dispense_code: 'DISP-2026-6001',
        pharmacy_order_ref: pharmacyOrder._id,
        prescription_ref: prescription._id,
        patient_ref: patient._id,
        pharmacy_ref: pharmacy._id,
        prescription_code: prescription.prescription_code,
        patient_healthcare_id: patient.healthcare_id,
        patient_name: patient.name,
        patient_phone: patient.phone,
        pharmacist_name: pharmacy.chief_pharmacist,
        dispense_status: 'COMPLETED',
        items: prescription.medicines,
        total_amount: 490,
        payment_method: 'bKash',
        date: '2026-11-28',
      },
    },
    { upsert: true, new: true }
  );

  // 8. Seed Blood Request (FK -> patient, donor)
  await BloodRequest.findOneAndUpdate(
    { request_code: 'BLD-2026-7001' },
    {
      $set: {
        request_code: 'BLD-2026-7001',
        patient_ref: patient._id,
        donor_ref: donor._id,
        patient_healthcare_id: patient.healthcare_id,
        patient_name: patient.name,
        blood_group: 'O+',
        units_needed: 1,
        urgency: 'URGENT',
        hospital_name: 'ঢাকা মেডিকেল কলেজ হাসপাতাল',
        district: 'ঢাকা',
        contact_phone: patient.phone,
        status: 'MATCHED',
      },
    },
    { upsert: true, new: true }
  );

  // 9. Seed Medical Document (FK -> patient)
  await MedicalDocument.findOneAndUpdate(
    { doc_code: 'DOC-2026-8001' },
    {
      $set: {
        doc_code: 'DOC-2026-8001',
        patient_ref: patient._id,
        patient_healthcare_id: patient.healthcare_id,
        name: 'Previous_ECG_Report_2025.pdf',
        doc_type: 'patient_record',
        category: 'ল্যাব রিপোর্ট',
        file_size: '1.20 MB',
        mime_type: 'application/pdf',
        uploaded_by: patient.name,
      },
    },
    { upsert: true, new: true }
  );

  // 10. Seed Hospital Admission (FK -> patient, doctor)
  await HospitalAdmission.findOneAndUpdate(
    { admission_code: 'ADM-2026-9001' },
    {
      $set: {
        admission_code: 'ADM-2026-9001',
        patient_ref: patient._id,
        doctor_ref: doctor._id,
        patient_healthcare_id: patient.healthcare_id,
        patient_name: patient.name,
        patient_phone: patient.phone,
        hospital_name: 'ঢাকা সেন্ট্রাল স্পেশালাইজড হাসপাতাল',
        attending_doctor: doctor.name,
        ward_name: 'Cardiology Ward A',
        bed_no: 'C-204',
        diagnosis: 'Hypertensive Observation & ECG Monitoring',
        triage_priority: 'NORMAL',
        admission_date: '2026-11-28',
        total_bill: 4500,
        status: 'ADMITTED',
      },
    },
    { upsert: true, new: true }
  );

  // 11. Seed Pharmacy Inventory (FK -> pharmacy)
  await PharmacyInventory.findOneAndUpdate(
    { sku_code: 'MED-SKU-001' },
    {
      $set: {
        sku_code: 'MED-SKU-001',
        pharmacy_ref: pharmacy._id,
        pharmacy_name: pharmacy.pharmacy_name,
        brand: 'Bizoran 5/20',
        generic_name: 'Amlodipine + Olmesartan',
        category: 'Antihypertensive Tablet',
        batch_no: 'BZ-2026-88',
        expiry_date: '2028-06-30',
        unit_price: 22,
        quantity: 240,
        min_stock: 30,
        status: 'IN_STOCK',
      },
    },
    { upsert: true, new: true }
  );

  // 12. Seed Patient Vitals (FK -> patient)
  await PatientVital.findOneAndUpdate(
    { vital_code: 'VIT-2026-101' },
    {
      $set: {
        vital_code: 'VIT-2026-101',
        patient_ref: patient._id,
        patient_healthcare_id: patient.healthcare_id,
        patient_name: patient.name,
        bp: '124/82',
        heart_rate: '74 bpm',
        blood_sugar: '5.8 mmol/L',
        spo2: '98%',
        temperature: '98.4°F',
        weight: '71 kg',
        recorded_by: 'Patient Self-Log',
        notes: 'Morning routine checkup',
      },
    },
    { upsert: true, new: true }
  );

  // 13. Seed Persistent Notification (FK -> patient)
  await Notification.findOneAndUpdate(
    { notif_code: 'NOTIF-2026-001' },
    {
      $set: {
        notif_code: 'NOTIF-2026-001',
        recipient_ref: patient._id,
        recipient_user_id: patient.healthcare_id,
        notification_type: 'APPOINTMENT_CONFIRMED',
        title: 'অ্যাপয়েন্টমেন্ট নিশ্চিত হয়েছে ✓',
        message: 'ডাঃ কামরুল ইসলাম এর সাথে আপনার সিরিয়াল (Q-04) নিশ্চিত করা হয়েছে।',
        related_entity_id: appointment.appointment_code,
        related_entity_type: 'appointment',
        is_read: false,
      },
    },
    { upsert: true, new: true }
  );

  // 14. Seed Audit Log (FK -> patient)
  await AuditLog.create({
    user_ref: patient._id,
    action: 'DATABASE_SEED_COMPLETED',
    target_collection: 'all_14_collections',
    target_id: 'medical_ecosystem',
    actor: 'DBMS Seed Script',
    status: 'VERIFIED',
  });

  console.log('[Seed] All 14 MongoDB Atlas collections seeded successfully!');
  await mongoose.disconnect();
  process.exit(0);
}

seedDatabase().catch((err) => {
  console.error('[Seed Error]:', err);
  process.exit(1);
});
