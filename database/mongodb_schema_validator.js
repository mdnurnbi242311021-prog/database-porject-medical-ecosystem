/**
 * ============================================================================
 * MEDICAL ECOSYSTEM — MONGODB ATLAS DATABASE SCHEMA & VALIDATOR SCRIPT
 * Database Name: medical_ecosystem
 * Collections: 10 Normalized Collections with PKs, Unique Keys, and FK Refs
 *
 * Run in mongosh:
 *   mongosh "<your-mongodb-atlas-uri>" database/mongodb_schema_validator.js
 * ============================================================================
 */

use('medical_ecosystem');

// 1. users (PK: _id, Unique: healthcare_id, email)
db.createCollection('users', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['role', 'name'],
      properties: {
        healthcare_id: { bsonType: ['string', 'null'] },
        email: { bsonType: ['string', 'null'] },
        phone: { bsonType: ['string', 'null'] },
        role: { enum: ['patient', 'doctor', 'diagnostic', 'pharmacy', 'hospital', 'blood', 'admin'] },
        name: { bsonType: 'string' },
        blood_group: { bsonType: ['string', 'null'] },
        district: { bsonType: ['string', 'null'] },
        verification_status: { enum: ['VERIFIED', 'APPROVED', 'PENDING', 'UNDER_REVIEW', 'REJECTED'] }
      }
    }
  }
});
db.users.createIndex({ healthcare_id: 1 }, { unique: true, sparse: true });
db.users.createIndex({ email: 1 }, { unique: true, sparse: true });
db.users.createIndex({ phone: 1 });
db.users.createIndex({ role: 1 });

// 2. appointments (PK: _id, Unique: appointment_code, FKs: patient_ref -> users._id, doctor_ref -> users._id)
db.createCollection('appointments');
db.appointments.createIndex({ appointment_code: 1 }, { unique: true });
db.appointments.createIndex({ patient_ref: 1 });
db.appointments.createIndex({ doctor_ref: 1 });
db.appointments.createIndex({ patient_healthcare_id: 1 });

// 3. prescriptions (PK: _id, Unique: prescription_code, FKs: patient_ref, doctor_ref, appointment_ref)
db.createCollection('prescriptions');
db.prescriptions.createIndex({ prescription_code: 1 }, { unique: true });
db.prescriptions.createIndex({ patient_ref: 1 });
db.prescriptions.createIndex({ doctor_ref: 1 });

// 4. lab_orders (PK: _id, Unique: order_code, FKs: patient_ref, doctor_ref, prescription_ref, diagnostic_center_ref)
db.createCollection('lab_orders');
db.lab_orders.createIndex({ order_code: 1 }, { unique: true });
db.lab_orders.createIndex({ patient_ref: 1 });

// 5. lab_reports (PK: _id, Unique: report_code, 1:1 Unique FK: lab_order_ref -> lab_orders._id)
db.createCollection('lab_reports');
db.lab_reports.createIndex({ report_code: 1 }, { unique: true });
db.lab_reports.createIndex({ lab_order_ref: 1 }, { unique: true, sparse: true });

// 6. pharmacy_orders (PK: _id, Unique: order_code, FKs: prescription_ref, patient_ref, pharmacy_ref)
db.createCollection('pharmacy_orders');
db.pharmacy_orders.createIndex({ order_code: 1 }, { unique: true });
db.pharmacy_orders.createIndex({ prescription_ref: 1 });

// 7. dispensed_records (PK: _id, Unique: dispense_code, 1:1 Unique FK: pharmacy_order_ref -> pharmacy_orders._id)
db.createCollection('dispensed_records');
db.dispensed_records.createIndex({ dispense_code: 1 }, { unique: true });
db.dispensed_records.createIndex({ pharmacy_order_ref: 1 }, { unique: true, sparse: true });

// 8. blood_requests (PK: _id, Unique: request_code, FKs: patient_ref, donor_ref)
db.createCollection('blood_requests');
db.blood_requests.createIndex({ request_code: 1 }, { unique: true });
db.blood_requests.createIndex({ blood_group: 1, district: 1 });

// 9. medical_documents (PK: _id, Unique: doc_code, FK: patient_ref -> users._id)
db.createCollection('medical_documents');
db.medical_documents.createIndex({ doc_code: 1 }, { unique: true });
db.medical_documents.createIndex({ patient_ref: 1 });

// 10. audit_logs (PK: _id, FK: user_ref -> users._id)
db.createCollection('audit_logs');
db.audit_logs.createIndex({ user_ref: 1 });
db.audit_logs.createIndex({ created_at: -1 });

print('Medical Ecosystem MongoDB schema and indexes created successfully!');

// 11. hospital_admissions (PK: _id, UK: admission_code, FKs: patient_ref, hospital_ref, doctor_ref)
db.createCollection('hospital_admissions');
db.hospital_admissions.createIndex({ admission_code: 1 }, { unique: true });
db.hospital_admissions.createIndex({ patient_ref: 1 });
db.hospital_admissions.createIndex({ status: 1 });

// 12. pharmacy_inventory (PK: _id, UK: sku_code, FK: pharmacy_ref -> users._id)
db.createCollection('pharmacy_inventory');
db.pharmacy_inventory.createIndex({ sku_code: 1 }, { unique: true });
db.pharmacy_inventory.createIndex({ pharmacy_ref: 1 });

// 13. patient_vitals (PK: _id, UK: vital_code, FK: patient_ref -> users._id)
db.createCollection('patient_vitals');
db.patient_vitals.createIndex({ vital_code: 1 }, { unique: true });
db.patient_vitals.createIndex({ patient_ref: 1 });

// 14. notifications (PK: _id, UK: notif_code, FK: recipient_ref -> users._id)
db.createCollection('notifications');
db.notifications.createIndex({ notif_code: 1 }, { unique: true });
db.notifications.createIndex({ recipient_user_id: 1, is_read: 1 });

print('All 14 Medical Ecosystem MongoDB collections & indexes ready!');
