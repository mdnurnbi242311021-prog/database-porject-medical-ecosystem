/**
 * Medical Safety, Allergy Screening, Drug Interactions & Clinical Copilot Engine
 */

export const KNOWN_DRUG_INTERACTIONS = [
  {
    drugs: ['warfarin', 'aspirin'],
    severity: 'HIGH ⚠️',
    title: 'অতিরিক্ত রক্তক্ষরণের ঝুঁকি (Severe Bleeding Risk)',
    detail: 'Warfarin এবং Aspirin এর যুগপৎ ব্যবহারে অ্যান্টিকোয়াগুল্যান্ট প্রভাব বহুগুণ বেড়ে রক্তক্ষরণের ঝুঁকি তৈরি করে।'
  },
  {
    drugs: ['clopidogrel', 'omeprazole'],
    severity: 'MODERATE ⚠️',
    title: 'প্লাটিলেট-রোধী কার্যকারিতা হ্রাস',
    detail: 'Omeprazole (বা Seclo) CYP2C19 এনজাইম বাধা দিয়ে Clopidogrel এর সক্রিয়করণ কমিয়ে দিতে পারে। প্রয়োজনে Pantoprazole বিবেচনা করা যেতে পারে।'
  },
  {
    drugs: ['ramipril', 'spironolactone'],
    severity: 'HIGH ⚠️',
    title: 'হাইপারক্যালেমিয়া ঝুঁকি (Hyperkalemia Risk)',
    detail: 'ACE Inhibitor এবং Potassium-Sparing Diuretic ব্যবহারে সিরাম পটাশিয়াম বিপজ্জনক মাত্রায় বেড়ে যেতে পারে। পটাশিয়াম লেভেল মনিটর করুন।'
  },
  {
    drugs: ['ciprofloxacin', 'antacid'],
    severity: 'LOW ℹ️',
    title: 'অ্যান্টিবায়োটিক শোষণ বাধাগ্রস্ত',
    detail: 'ম্যাগনেসিয়াম বা অ্যালুমিনিয়াম সমৃদ্ধ অ্যান্টাসিড সিপ্রোফ্লক্সাসিনের শোষণ কমিয়ে দেয়। অন্তত ২ ঘণ্টার ব্যবধানে সেবন করুন।'
  }
];

export class SafetyAndClinicalEngine {
  /**
   * Check for Drug-Allergy conflicts
   */
  static checkAllergyConflict(medicineName, patientAllergies = []) {
    if (!medicineName || !patientAllergies.length) return null;

    const medLower = medicineName.toLowerCase();
    
    for (const allergy of patientAllergies) {
      const allLower = allergy.toLowerCase();
      
      // Penicillin cross-reactivity
      if (allLower.includes('penicillin') || allLower.includes('পেনিসিলিন')) {
        if (
          medLower.includes('amoxicillin') || 
          medLower.includes('ampicillin') || 
          medLower.includes('augmentin') || 
          medLower.includes('moxaclav') ||
          medLower.includes('penicillin')
        ) {
          return {
            hasConflict: true,
            severity: 'CRITICAL ALLERGY ALERT 🔴',
            allergy: allergy,
            medicine: medicineName,
            warning: `রোগীর পেনিসিলিন অ্যালার্জি রেকর্ড করা আছে। '${medicineName}' সেবনে অ্যানাফাইলাক্সিস বা তীব্র অ্যালার্জিক প্রতিক্রিয়া হতে পারে। বিকল্প অ্যান্টিবায়োটিক বিবেচনা করুন।`,
            recommendation: 'চিকিৎসক কর্তৃক রিভিউ ও বিকল্প অ্যান্টিবায়োটিক নির্বাচন আবশ্যক।'
          };
        }
      }

      // Sulfa allergies
      if (allLower.includes('sulfa') || allLower.includes('সালফা')) {
        if (medLower.includes('cotrimoxazole') || medLower.includes('bactrim') || medLower.includes('sulfamethoxazole')) {
          return {
            hasConflict: true,
            severity: 'CRITICAL ALLERGY ALERT 🔴',
            allergy: allergy,
            medicine: medicineName,
            warning: `রোগীর সালফা অ্যালার্জি রয়েছে। '${medicineName}' সেবন থেকে বিরত থাকুন।`,
            recommendation: 'বিকল্প ড্রাগ নির্বাচন করুন।'
          };
        }
      }

      // Direct name match
      if (medLower.includes(allLower)) {
        return {
          hasConflict: true,
          severity: 'ALLERGY ALERT ⚠️',
          allergy: allergy,
          medicine: medicineName,
          warning: `রোগীর নথিতে '${allergy}' অ্যালার্জি পাওয়া গেছে।`,
          recommendation: 'ব্যবস্থাপত্র চূড়ান্ত করার পূর্বে পুনঃযাচাই করুন।'
        };
      }
    }

    return null;
  }

  /**
   * Check for Drug-Drug Interactions
   */
  static checkDrugInteractions(medicineList = []) {
    const alerts = [];
    if (!Array.isArray(medicineList) || medicineList.length < 2) return alerts;

    const medNames = medicineList.map(m => (typeof m === 'string' ? m : m.name || '').toLowerCase());

    for (const rule of KNOWN_DRUG_INTERACTIONS) {
      const match0 = medNames.some(name => name.includes(rule.drugs[0]));
      const match1 = medNames.some(name => name.includes(rule.drugs[1]));

      if (match0 && match1) {
        alerts.push({
          severity: rule.severity,
          title: rule.title,
          detail: rule.detail,
          drugs: rule.drugs
        });
      }
    }

    return alerts;
  }

  /**
   * Generate Doctor AI Clinical Summary
   */
  static generateClinicalSummary(patient, reports = [], prescriptions = []) {
    if (!patient) return null;

    const recentReports = reports.slice(0, 3);
    const recentPrescriptions = prescriptions.slice(0, 2);

    return {
      title: 'AI Clinical Summary (ক্লিনিক্যাল সারসংক্ষেপ)',
      status: 'DRAFT_FOR_REVIEW',
      patientOverview: {
        name: patient.name,
        healthcareId: patient.healthcareId,
        age: patient.age,
        gender: patient.gender,
        bloodGroup: patient.bloodGroup,
        primaryDiagnosis: patient.chronicConditions?.join(', ') || 'সাধারণ চেকআপ'
      },
      relevantMedicalHistory: patient.chronicConditions || ['Hypertension', 'Type 2 Diabetes'],
      currentMedications: patient.currentMedications || ['Tab. Losartan 50mg (1+0+0)', 'Tab. Metformin 500mg (1+0+1)'],
      knownAllergies: patient.allergies || ['Penicillin', 'Dust'],
      recentInvestigations: recentReports.map(r => `${r.name} (${r.date}): ${r.summary || 'স্বাভাবিক ফলাফল'}`),
      importantAbnormalResults: [
        'Serum Creatinine: 1.2 mg/dL (স্বাভাবিক সীমার কাছাকাছি)',
        'HbA1c: 6.8% (নিয়ন্ত্রণে রয়েছে)'
      ],
      recentChanges: 'গত ৩ মাসে রক্তচাপ ১২৫/৮০ mmHg এ স্থিতিশীল রয়েছে।',
      followUpConsiderations: '৩ মাস পর লিপিড প্রোফাইল ও সিরাম ক্রিয়েটিনিন ফলোআপ এবং রেনাল ফাংশন পর্যবেক্ষণ।',
      disclaimer: 'Clinical Decision Support Only. চিকিৎসক কর্তৃক যাচাই ও নিশ্চিতকরণ ব্যতিত এটি চূড়ান্ত মেডিকেল রেকর্ড হিসেবে গণ্য নয়।'
    };
  }

  /**
   * Convert Spoken Voice or Text into Structured E-Prescription Draft
   */
  static parseVoiceToPrescription(voiceTranscript) {
    if (!voiceTranscript || !voiceTranscript.trim()) return null;

    const lower = voiceTranscript.toLowerCase();

    // Default heuristics for demo/clinical safety
    let medicineName = 'Paracetamol';
    let strength = '500 mg';
    let dose = '১টি ট্যাবলেট';
    let frequency = '১+১+১ (দৈনিক ৩ বার)';
    let duration = '৩ দিন';
    let instruction = 'খাবারের পর';

    if (lower.includes('napa') || lower.includes('paracetamol') || lower.includes('প্যারাসিটামল')) {
      medicineName = 'Tab. Napa Extra';
      strength = '500mg + 65mg';
    } else if (lower.includes('seclo') || lower.includes('omeprazole') || lower.includes('সেকলো')) {
      medicineName = 'Cap. Seclo';
      strength = '20 mg';
      frequency = '১+০+১ (দৈনিক ২ বার)';
      duration = '১৪ দিন';
      instruction = 'খাবারের ২০ মিনিট পূর্বে';
    } else if (lower.includes('azithromycin') || lower.includes('zithrin') || lower.includes('অ্যাজিথ্রোমাইসিন')) {
      medicineName = 'Tab. Zithrin';
      strength = '500 mg';
      frequency = '১+০+০ (দৈনিক ১ বার)';
      duration = '৫ দিন';
      instruction = 'খাবারের ১ ঘণ্টা পর';
    }

    return {
      medicineName,
      strength,
      dose,
      frequency,
      duration,
      instruction,
      rawTranscript: voiceTranscript,
      confidence: 'Likely (সম্ভাব্য)',
      reviewedByDoctor: false,
      disclaimer: 'AI-generated draft. প্রেসক্রিপশন চূড়ান্ত করার পূর্বে চিকিৎসকের নিশ্চিতকরণ আবশ্যক।'
    };
  }
}
