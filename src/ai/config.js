/**
 * Medical Ecosystem AI Platform — Core Configuration & Constants
 */

export const AI_CONFIG = {
  VERSION: '3.0.0-AI-NATIVE',
  NAME: 'Medical Ecosystem AI',
  SHORT_NAME: 'MedAI',
  DISCLAIMER_PATIENT: 'AI-generated information is for assistance and education. It does not replace qualified medical professionals.',
  DISCLAIMER_CLINICAL: 'Clinical decision support only. Review before acting.',
  DISCLAIMER_IMAGING: 'AI-assisted visual observation. This does not replace professional diagnosis.',
  DISCLAIMER_BLOOD: 'Compatibility shown is informational. Final blood compatibility and crossmatching must be confirmed by the authorized blood bank.',
  MAX_RETRIES: 3,
  TIMEOUT_MS: 12000,
  SUPPORTED_LANGUAGES: ['bn', 'en', 'banglish']
};

export const AI_ROLES = {
  UNIVERSAL: {
    id: 'universal',
    title: 'Universal AI Assistant',
    badge: 'Universal Intelligence',
    description: 'সাধারণ জ্ঞান, বিজ্ঞান, কোডিং, গণিত, অনুবাদ ও দৈনন্দিন সহায়তা'
  },
  PATIENT: {
    id: 'patient',
    title: 'Personal Health Assistant',
    badge: 'Patient Health AI',
    description: 'রিপোর্ট বিশ্লেষণ, প্রেসক্রিপশন ব্যাখ্যা, স্বাস্থ্য ট্রেন্ড ও অ্যাপয়েন্টমেন্ট গাইড'
  },
  DOCTOR: {
    id: 'doctor',
    title: 'Clinical AI Copilot',
    badge: 'Doctor Clinical Copilot',
    description: 'ক্লিনিক্যাল সামারি, ড্রাগ ইন্টারেকশন চেক, ল্যাব ট্রেন্ড ও ভয়েস প্রেসক্রিপশন ড্রাফট'
  },
  HOSPITAL: {
    id: 'hospital',
    title: 'Hospital Operations AI',
    badge: 'Operations Copilot',
    description: 'বেড ও আইসিইউ অকুপেন্সি, এমার্জেন্সি ট্রায়াজ ফ্লো, অ্যাডমিশন ও ডিসচার্জ ট্র্যাকিং'
  },
  DIAGNOSTIC: {
    id: 'diagnostic',
    title: 'Lab Intelligence AI',
    badge: 'LIS Copilot',
    description: 'রিপোর্ট ওসিআর, প্যারামিটার শনাক্তকরণ, রেফারেন্স রেঞ্জ বিশ্লেষণ ও টেস্ট ট্র্যাকিং'
  },
  PHARMACY: {
    id: 'pharmacy',
    title: 'Medication Safety AI',
    badge: 'PMS Copilot',
    description: 'অ্যালার্জি ও ড্রাগ ইন্টারেকশন স্ক্রিনিং, প্রেসক্রিপশন যাচাই ও ইনভেন্টরি গাইড'
  },
  BLOOD: {
    id: 'blood',
    title: 'Blood Matching AI',
    badge: 'Blood Network Copilot',
    description: 'জরুরি রক্তের চাহিদা অগ্রাধিকার, ডোনার প্রোক্সিমিটি ম্যাচিং ও ক্যাম্প সমন্বয়'
  },
  ADMIN: {
    id: 'admin',
    title: 'System Analytics AI',
    badge: 'Analytics AI',
    description: 'ইকোসিস্টেম পারফরম্যান্স মেট্রিক্স, এআই রিকোয়েস্ট মনিটরিং ও সিকিউরিটি অডিট'
  }
};
