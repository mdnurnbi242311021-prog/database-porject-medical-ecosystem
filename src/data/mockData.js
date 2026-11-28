// ==========================================================================
// MEDICAL ECOSYSTEM - ECOSYSTEM ARCHITECTURE & WORKFLOW METADATA
// Strict Real Data Policy: Zero fake user accounts, fake doctors, or fake blood donors.
// Real accounts are created via registration and stored in the database.
// ==========================================================================

export const DOCTORS_DATA = [];
export const BLOOD_DONORS_DATA = [];

export const SERVICES_DATA = [
  {
    id: 'serv-patient',
    title: 'রোগী সেবা ও ডিজিটাল হেলথ আইডি',
    subtitle: 'Patient Care & Digital ID',
    desc: 'আজীবন জাতীয় স্বাস্থ্য পরিচয়পত্র, প্রেসক্রিপশন ও রিপোর্ট অটো-আর্কাইভ সুবিধা।',
    iconKey: 'serv-patient',
    gradient: 'linear-gradient(135deg, #7928ca, #9333ea)',
    bgLight: '#f5f3ff',
    badge: 'Core Identity',
    portalKey: 'patient-portal',
    points: ['ইউনিক ডিজিটাল QR হেলথ আইডি', 'আজীবন প্রেসক্রিপশন ও হিস্ট্রি', 'লাইভ ভাইটাল সাইন ট্র্যাকিং']
  },
  {
    id: 'serv-doctor',
    title: 'ডাক্তার ও ই-প্রেসক্রিপশন চেম্বার',
    subtitle: 'Doctor EMR & Prescription',
    desc: 'রোগীর পূর্বের ইতিহাস দেখে দ্রুত সঠিক প্রেসক্রিপশন প্রদান ও স্মার্ট ক্লিনিক্যাল কো-পাইলট।',
    iconKey: 'serv-doctor',
    gradient: 'linear-gradient(135deg, #ec4899, #f43f5e)',
    bgLight: '#fdf2f8',
    badge: 'Clinical EMR',
    portalKey: 'doctor-portal',
    points: ['স্মার্ট ড্রাগ ইন্টারঅ্যাকশন ড্রাফটিং', 'ডিজিটাল চেম্বার কিউ ম্যানেজমেন্ট', 'BMDC ভেরিফায়েড প্রফাইল']
  },
  {
    id: 'serv-lab',
    title: 'ডায়াগনস্টিক ল্যাব ও অটো-রিপোর্ট',
    subtitle: 'Diagnostic LIS Automation',
    desc: 'টেস্ট সম্পন্ন হতেই স্বয়ংক্রিয়ভাবে রোগীর ডিজিটাল প্রোফাইলে কিউআর ভেরিফায়েড রিপোর্ট যুক্ত।',
    iconKey: 'serv-lab',
    gradient: 'linear-gradient(135deg, #06b6d4, #0891b2)',
    bgLight: '#ecfeff',
    badge: 'Lab LIS',
    portalKey: 'diagnostic-portal',
    points: ['বারকোড স্যাম্পল ট্র্যাকিং', 'ডিজিটাল সিগনেচার রিপোর্ট', 'স্বয়ংক্রিয় পেশেন্ট নোটিফিকেশন']
  },
  {
    id: 'serv-hospital',
    title: 'হাসপাতাল বেড ও ইমার্জেন্সি ভর্তি',
    subtitle: 'Hospital HIS & Bed Tracking',
    desc: 'আইসিইউ, সিসিইউ, কেবিন বেড লাইভ মনিটরিং এবং জরুরি রোগী ভর্তি অটোমেশন।',
    iconKey: 'serv-hospital',
    gradient: 'linear-gradient(135deg, #10b981, #059669)',
    bgLight: '#f0fdf4',
    badge: 'Hospital HIS',
    portalKey: 'hospital-portal',
    points: ['লাইভ বেড প্রাপ্যতা ট্র্যাকিং', 'ইমার্জেন্সি ট্রায়াজ ও ওটি শিডিউল', 'সেন্ট্রাল নার্সিং MAR সিঙ্ক']
  },
  {
    id: 'serv-pharmacy',
    title: 'ফার্মেসি ও স্মার্ট ডিসপেনসিং',
    subtitle: 'Pharmacy Dispensing & Stock',
    desc: 'ভেরিফায়েড ডিজিটাল প্রেসক্রিপশন দেখে দ্রুত ওষুধ ডিসপেনস ও ইনভেন্টরি ম্যানেজমেন্ট।',
    iconKey: 'serv-pharmacy',
    gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
    bgLight: '#fffbeb',
    badge: 'Pharmacy PMS',
    portalKey: 'pharmacy-portal',
    points: ['প্রেসক্রিপশন কিউআর রিডার', 'লাইভ ইনভেন্টরি ট্র্যাকিং', 'ডিসপেন্সিং অডিট লগ']
  },
  {
    id: 'serv-blood',
    title: 'জরুরি রক্তদাতা নেটওয়ার্ক',
    subtitle: 'Emergency Blood Network',
    desc: 'জরুরি মুহূর্তে সঠিক গ্রুপের রক্তদাতার সন্ধান এবং রক্তদানের স্মার্ট ট্র্যাকিং।',
    iconKey: 'serv-blood',
    gradient: 'linear-gradient(135deg, #ef4444, #dc2626)',
    bgLight: '#fef2f2',
    badge: 'Blood Hub',
    portalKey: 'blood-portal',
    points: ['লোকেশন অনুযায়ী দাতা সন্ধান', 'ডিজিটাল ডোনার ব্যাজ ও ইতিহাস', 'জরুরি রক্তের আবেদন প্রচার']
  }
];

export const JOURNEY_STEPS = [
  {
    num: '০১',
    title: 'ডিজিটাল হেলথ আইডি',
    subtitle: 'Instant Healthcare ID',
    desc: 'সহজ রেজিস্ট্রেশনের মাধ্যমে রোগী একটি আজীবন কিউআর কোডযুক্ত নিরাপদ ডিজিটাল হেলথ আইডি লাভ করেন।'
  },
  {
    num: '০২',
    title: 'ডাক্তার সন্ধান ও সিরিয়াল',
    subtitle: 'Search & Appointment',
    desc: '৬৪ জেলার যেকোনো বিশেষায়িত বিএমডিসি ভেরিফায়েড ডাক্তারের চেম্বার বা অনলাইন সিরিয়াল বুকিং।'
  },
  {
    num: '০৩',
    title: 'স্মার্ট ক্লিনিক্যাল কনসালটেশন',
    subtitle: 'Clinical Consultation',
    desc: 'ডাক্তার রোগীর পূর্বের স্বাস্থ্য ইতিহাস ও রিপোর্ট দেখে নির্ভুল প্রেসক্রিপশন প্রস্তুত করেন।'
  },
  {
    num: '০৪',
    title: 'ডায়াগনস্টিক টেস্ট ও অটো-সিঙ্ক',
    subtitle: 'Lab Test & Auto Sync',
    desc: 'ল্যাবে স্যাম্পল দেওয়ার পর টেস্ট রিপোর্ট তৈরি হওয়ামাত্রই রোগীর প্রোফাইলে সরাসরি যুক্ত হয়।'
  },
  {
    num: '০৫',
    title: 'ফার্মেসি থেকে সঠিক ওষুধ প্রাপ্তি',
    subtitle: 'Pharmacy Dispensing',
    desc: 'ডিজিটাল প্রেসক্রিপশন স্ক্যান করে ফার্মেসি থেকে জেনুইন ওষুধ ও সঠিক ডোজ গ্রহণ।'
  },
  {
    num: '০৬',
    title: 'আজীবন সুরক্ষিত কেয়ার ট্র্যাকিং',
    subtitle: 'Lifetime Cloud Record',
    desc: 'রোগীর সমস্ত প্রেসক্রিপশন, রিপোর্ট ও ভাইটালস ইতিহাস এক ক্লিকেই আজীবন সংরক্ষিত থাকে।'
  }
];

export const ECOSYSTEM_NODES = [
  {
    id: 'patient',
    name: 'রোগী (Patient)',
    icon: 'User',
    color: '#8b5cf6',
    bgColor: '#f3e8ff',
    description: 'ব্যক্তিগত Healthcare ID, ডিজিটাল রিপোর্ট এবং ডাক্তার বুকিং সুবিধা।',
    features: ['একটি ইউনিক হেলথ আইডি', 'আজীবন প্রেসক্রিপশন আর্কাইভ', 'লাইভ ভাইটাল ট্র্যাকিং', 'ইমার্জেন্সি এসওএস']
  },
  {
    id: 'doctor',
    name: 'ডাক্তার (Doctor)',
    icon: 'Stethoscope',
    color: '#ec4899',
    bgColor: '#fce7f3',
    description: 'রোগীর পূর্বের ইতিহাস দেখে দ্রুত সঠিক প্রেসক্রিপশন ও টেলিমেডিসিন।',
    features: ['স্মার্ট ই-প্রেসক্রিপশন', 'পেশেন্ট হিস্ট্রি এক ক্লিকে', 'ডিজিটাল অ্যাপয়েন্টমেন্ট শিডিউলিং', 'ভেরিফায়েড প্রফাইল']
  },
  {
    id: 'family',
    name: 'পরিবার (Family)',
    icon: 'Users',
    color: '#3b82f6',
    bgColor: '#dbeafe',
    description: 'এক অ্যাকাউন্ট থেকে পুরো পরিবারের স্বাস্থ্য সুরক্ষা ব্যবস্থাপনা।',
    features: ['প্যারেন্ট কেয়ার ট্র্যাকিং', 'শিশু টিকাদান অ্যালার্ট', 'ফ্যামিলি মেডিসিন সিঙ্ক', 'শেয়ার্ড রিপোর্ট ভিউয়ার']
  },
  {
    id: 'hospital',
    name: 'হাসপাতাল (Hospital)',
    icon: 'Building2',
    color: '#10b981',
    bgColor: '#d1fae5',
    description: 'আইসিইউ, কেবিন বেড ট্র্যাকিং এবং ইমার্জেন্সি ভর্তি অটোমেশন।',
    features: ['লাইভ বেড স্ট্যাটাস', 'জরুরি ওটি শিডিউল', 'ডিজিটাল এডমিশন', 'ইমার্জেন্সি অ্যাম্বুলেন্স লিংক']
  },
  {
    id: 'diagnostic',
    name: 'ডায়াগনস্টিক ল্যাব (Lab)',
    icon: 'FlaskConical',
    color: '#06b6d4',
    bgColor: '#cffafe',
    description: 'টেস্ট সম্পন্ন হতেই স্বয়ংক্রিয়ভাবে রোগীর প্রোফাইলে রিপোর্ট যুক্ত।',
    features: ['কিউআর ভেরিফায়েড রিপোর্ট', 'অটো সিঙ্ক উইথ প্রেসক্রিপশন', 'স্মার্ট ট্রেন্ড অ্যানালাইসিস', 'ল্যাব বুকিং ছাড়']
  },
  {
    id: 'pharmacy',
    name: 'ফার্মেসি (Pharmacy)',
    icon: 'Pill',
    color: '#f59e0b',
    bgColor: '#fef3c7',
    description: 'ভেরিফায়েড ডিজিটাল প্রেসক্রিপশন দেখে দ্রুত হোম ডেলিভারি।',
    features: ['প্রেসক্রিপশন কিউআর রিডার', 'ডিজিটাল ডিসপেন্সিং হিস্ট্রি', 'ওষুধ স্টক রিয়েল-টাইম চেক', 'ন্যায্য মূল্য নির্ধারণ']
  },
  {
    id: 'blood',
    name: 'ব্লাড নেটওয়ার্ক (Blood)',
    icon: 'Droplets',
    color: '#ef4444',
    bgColor: '#fee2e2',
    description: 'জরুরি মুহূর্তে রক্তদাতার সন্ধান এবং রক্তদানের ডিজিটাল কার্ড।',
    features: ['লোকেশন অনুযায়ী দাতা সন্ধান', 'ডিজিটাল ডোনার ব্যাজ', 'রক্তদান পরবর্তী কাউন্টডাউন', 'জরুরি এসএমএস অ্যালার্ট']
  },
  {
    id: 'ai',
    name: 'এআই সহকারী (AI)',
    icon: 'Bot',
    color: '#ec4899',
    bgColor: '#fdf2f8',
    description: 'প্রেসক্রিপশন এনালাইসিস, রিপোর্ট ইন্টারপ্রিটেশন ও ক্লিনিক্যাল ট্রায়াজ।',
    features: ['স্মার্ট প্রেসক্রিপশন রিডার', 'সহজ রিপোর্ট সামারি', '২৪/৭ লক্ষণ যাচাই']
  }
];

export const AI_FEATURES = [
  {
    id: 'ai-presc',
    title: 'প্রেসক্রিপশন রিডার ও বিশ্লেষণ',
    subtitle: 'Prescription Intelligence',
    description: 'হাতে লেখা বা স্ক্যান করা প্রেসক্রিপশন এআই দ্বারা স্বয়ংক্রিয়ভাবে পড়ে ওষুধের নাম, খাওয়ার নিয়ম ও পার্শ্বপ্রতিক্রিয়া বাংলায় বুঝিয়ে দেয়।',
    icon: 'BrainCircuit',
    tag: 'OCR + Clinical AI',
    color: '#7928ca'
  },
  {
    id: 'ai-report',
    title: 'ল্যাব রিপোর্ট সহজ বাংলায় ব্যাখ্যা',
    subtitle: 'Smart Lab Analysis',
    description: 'রক্ত পরীক্ষা বা ডায়াগনস্টিক রিপোর্টের জটিল মেডিকেল টার্ম সাধারণ রোগীকে সহজ ভাষায় ব্যাখ্যা করে এবং সতর্কবার্তা দেয়।',
    icon: 'Sparkles',
    tag: 'Diagnostic AI',
    color: '#06b6d4'
  },
  {
    id: 'ai-doctor',
    title: 'ডাক্তারদের জন্য স্মার্ট প্রেসক্রিপশন ড্রাফট',
    subtitle: 'Clinical Decision Support',
    description: 'রোগীর লক্ষণ শুনে ড্রাগ ইন্টারঅ্যাকশন ও অ্যালার্জি বিশ্লেষণ করে প্রেসক্রিপশন তৈরিতে ডাক্তারকে স্বয়ংক্রিয় পরামর্শ প্রদান করে।',
    icon: 'Stethoscope',
    tag: 'Clinical Support',
    color: '#ec4899'
  },
  {
    id: 'ai-triage',
    title: 'জরুরি হেলথ ট্রায়াজ ও ফার্স্ট এইড',
    subtitle: 'Instant Symptom Triage',
    description: 'জরুরি পরিস্থিতিতে উপসর্গের গুরুত্ব মূল্যায়ন করে তাৎক্ষণিক প্রাথমিক চিকিৎসার গাইডলাইন ও নিকটস্থ হাসপাতালে যোগাযোগে সহায়তা করে।',
    icon: 'Bot',
    tag: 'Emergency Triage',
    color: '#10b981'
  }
];

export const FAQ_ITEMS = [
  {
    question: 'মেডিকেল ইকোসিস্টেম কী এবং এটি কীভাবে কাজ করে?',
    answer: 'মেডিকেল ইকোসিস্টেম হলো বাংলাদেশের স্বাস্থ্যসেবাকে একীভূত করার একটি ডিজিটাল প্ল্যাটফর্ম। এখানে রোগী, ডাক্তার, হাসপাতাল, ডায়াগনস্টিক সেন্টার, ফার্মেসি ও রক্তদাতারা একটি একক সুরক্ষিত নেটওয়ার্কে সংযুক্ত থাকে।'
  },
  {
    question: 'আমার স্বাস্থ্য তথ্য ও রিপোর্ট কতটা নিরাপদ?',
    answer: 'আপনার সমস্ত স্বাস্থ্য তথ্য ২৫৬-বিট এন্ড-টু-এন্ড এনক্রিপশন দ্বারা সুরক্ষিত। আপনার স্পষ্ট অনুমতি ছাড়া কোনো ডাক্তার বা হাসপাতাল আপনার রিপোর্ট দেখতে পারবে না।'
  },
  {
    question: 'ডিজিটাল Healthcare ID কী এবং এটি দিয়ে কী সুবিধা পাবো?',
    answer: 'ডিজিটাল Healthcare ID হলো আপনার আজীবন জাতীয় স্বাস্থ্য পরিচয়পত্র। এটি দিয়ে যেকোনো সংযুক্ত হাসপাতাল, ডাক্তার বা ডায়াগনস্টিকে আপনার অতীতের চিকিৎসাপত্র দ্রুত স্ক্যান করা যায়।'
  },
  {
    question: 'জরুরি মুহূর্তে কীভাবে রক্তের জন্য আবেদন করবো?',
    answer: 'ব্লাড নেটওয়ার্ক অপশনে গিয়ে রোগীর রক্তের গ্রুপ, স্থান ও কত ব্যাগ প্রয়োজন তা লিখে সাবমিট করলেই নিকটস্থ যোগ্য রক্তদাতাদের কাছে স্বয়ংক্রিয় নোটিফিকেশন পৌঁছে যায়।'
  }
];
