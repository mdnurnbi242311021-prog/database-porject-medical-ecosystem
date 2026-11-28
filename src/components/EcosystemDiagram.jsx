import React, { useState } from 'react';
import { 
  User, 
  Stethoscope, 
  Building2, 
  Layers, 
  Pill, 
  Ambulance, 
  Droplet, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Zap 
} from 'lucide-react';
import { useEcosystem } from '../context/EcosystemContext';

export default function EcosystemDiagram({ onNavigateToPortal, onOpenModal, currentLang }) {
  const { language, t } = useEcosystem();
  const activeLang = language || currentLang || 'bn';
  const isEn = activeLang === 'en';

  const [activeEntityId, setActiveEntityId] = useState('patient');

  const entities = [
    {
      id: 'patient',
      nameBn: 'রোগী ও পরিবার',
      nameEn: 'Patient & Family Portal',
      tagBn: 'মূল সুবিধাভোগী',
      tagEn: 'Core Beneficiary',
      badgeBn: 'স্মার্ট হেলথ আইডি: HD-4F3A8B',
      badgeEn: 'Smart Health ID: HD-4F3A8B',
      icon: User,
      color: '#c026d3',
      bgGradient: 'linear-gradient(135deg, #fdf4ff 0%, #fae8ff 100%)',
      accentColor: '#9333ea',
      hotspot: { top: '3%', left: '42%', width: '16%', height: '23%' },
      roleBn: 'একটি আজীবন ইউনিক ডিজিটাল Healthcare ID-এর মাধ্যমে রোগীর জন্ম থেকে আজীবন সব প্রেসক্রিপশন, ল্যাব টেস্ট রিপোর্ট ও চিকিৎসা হিস্ট্রি এক ক্লিকে সুরক্ষিত রাখা।',
      roleEn: 'Securely consolidates lifelong electronic prescriptions, pathology test reports, and clinical history from birth under a single unique Digital Healthcare ID.',
      coreBenefitsBn: [
        'কাগজের ফাইল টানার চিরতরে অবসান — সব রিপোর্ট ও প্রেসক্রিপশন আজীবন ক্লাউডে সংরক্ষিত',
        'এক ক্লিকেই দেশের সেরা বিএমডিসি নিবন্ধিত বিশেষজ্ঞ ডাক্তারদের সিরিয়াল বুকিং ও টেলিমেডিসিন',
        'ল্যাব টেস্টের রেজাল্ট প্রস্তুত হওয়ামাত্র স্বয়ংক্রিয়ভাবে নিজের স্মার্টফোনে নোটিফিকেশন ও পিডিএফ ভিউ',
        'ব্লাড প্রেশার, ব্লাড সুগার, পালস ও বিএমআই এর মতো ভাইটালসের লাইভ গ্রাফ ও স্বাস্থ্য সতর্কতা',
        'জরুরি স্বাস্থ্য বিপদে ১-ট্যাপ এসওএস (SOS), অ্যাম্বুলেন্স কল ও রক্তের গ্রুপ নোটিফিকেশন'
      ],
      coreBenefitsEn: [
        'End carrying paper files forever — all medical reports & prescriptions securely stored in cloud for life',
        'Instant 1-click serial booking and telemedicine with top BMDC-registered specialist doctors',
        'Instant push notifications and PDF downloads the moment diagnostic lab results are verified',
        'Live visual trend graphs and smart health alerts for Blood Pressure, Blood Sugar, Pulse & BMI',
        '1-Tap Emergency SOS dispatch, live ambulance booking & targeted blood donor notifications'
      ],
      howItHelpsBn: [
        {
          title: 'সময়, খরচ ও ঝামেলা কমায়',
          desc: 'পুরোনো রিপোর্ট ও প্রেসক্রিপশন সহজে খুঁজে পাওয়া যায়, ফলে অপ্রয়োজনীয় পরীক্ষা-নিরীক্ষা ও বারবার একই তথ্য দেওয়ার ঝামেলা কমে।'
        },
        {
          title: 'স্বয়ংক্রিয় সংযোগ',
          desc: 'ডাক্তার প্রেসক্রিপশন দিলে ফার্মেসি সাথে সাথে দেখতে পায়, ল্যাবে টেস্ট করালে রিপোর্ট অটো প্রোফাইলে জমা হয় এবং হাসপাতালে হেলথ আইডি স্ক্যান করলেই প্রিভিয়াস হিস্ট্রি পাওয়া যায়।'
        },
        {
          title: 'ফাইল টানার দিন শেষ',
          desc: 'ডাক্তারের কাছে গাদা গাদা প্রেসক্রিপশন ও রিপোর্টের ফাইল নেওয়ার ঝামেলা নেই — শুধু Healthcare ID সাথে রাখুন, ডাক্তার এক ক্লিকেই সব হিস্ট্রি দেখে নির্ভুল ডায়াগনসিস করবেন।'
        }
      ],
      howItHelpsEn: [
        {
          title: 'Saves Time, Cost & Hassle',
          desc: 'Instantly retrieve past records. Eliminates duplicate tests and repeated medical questionnaires, accelerating clinical care.'
        },
        {
          title: 'Automated Real-Time Sync',
          desc: 'Prescriptions appear instantly at pharmacies, lab results sync automatically into patient vault, and hospitals retrieve history in 1 click.'
        },
        {
          title: 'No More Paper Files',
          desc: 'Carry only your digital Healthcare ID. Doctors review full clinical records in seconds for high-precision diagnostic decision making.'
        }
      ],
      portalTarget: 'patient-portal',
      ctaTextBn: 'রোগী পোর্টালে প্রবেশ করুন',
      ctaTextEn: 'Enter Patient Portal'
    },
    {
      id: 'doctor',
      nameBn: 'ডাক্তার ও কনসালটেশন',
      nameEn: 'BMDC Specialist Doctor',
      tagBn: 'ক্লিনিক্যাল সেবা প্রদানকারী',
      tagEn: 'Clinical Care Provider',
      badgeBn: 'বিএমডিসি ভেরিফাইড প্র্যাকটিশনার',
      badgeEn: 'BMDC Verified Practitioner',
      icon: Stethoscope,
      color: '#4f46e5',
      bgGradient: 'linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)',
      accentColor: '#4f46e5',
      hotspot: { top: '18%', left: '12%', width: '19%', height: '25%' },
      roleBn: 'বিএমডিসি নিবন্ধিত চিকিৎসকদের জন্য স্মার্ট ই-প্রেসক্রিপশন প্যাড, অটো ডিজিটাল সিগনেচার, পেপারলেস চেম্বার এবং লাইভ টেলিমেডিসিন ওয়ার্কস্পেস।',
      roleEn: 'Next-generation paperless chamber workspace with smart e-prescriptions, automatic digital signatures, BMDC verification, and live telemedicine.',
      coreBenefitsBn: [
        '১-ক্লিক ড্রপডাউন ড্রাগ সিলেক্টর ও দ্রুততম সময়ে নির্ভুল ই-প্রেসক্রিপশন জেনারেটর',
        'অফিসিয়াল বিএমডিসি ভেরিফিকেশন শিল্ড ও স্বয়ংক্রিয় সুরক্ষিত ডিজিটাল সিগনেচার',
        'রোগীর বিগত সব ল্যাব রিপোর্ট, রেডিওলজি ইমেজ ও পূর্বের প্রেসক্রিপশন ১-ক্লিকে বিশ্লেষণ',
        'এইচডি টেলিমেডিসিন ভিডিও কনসালটেশন ও লাইভ রোগী সিরিয়াল ট্র্যাকিং',
        'AI ক্লিনিক্যাল কো-পাইলট ও ড্রাগ ওভারল্যাপ/ইন্টারঅ্যাকশন এলার্ট'
      ],
      coreBenefitsEn: [
        '1-click drug search & dosage builder for rapid, error-free electronic prescription generation',
        'Official BMDC verified practitioner shield with automated tamper-proof digital cryptographic signatures',
        '1-click instant access to patient lifelong lab records, DICOM radiology scans & previous prescriptions',
        'Integrated HD video telemedicine chamber and live patient appointment queue management',
        'AI Clinical Copilot for real-time drug interaction checks, dosage alerts & diagnostic assistance'
      ],
      howItHelpsBn: [
        {
          title: 'ভুল চিকিৎসার ঝুঁকি শূন্য',
          desc: 'হাতে লেখার অস্পষ্টতা এবং ওষুধের ভুল বানানের মারাত্মক ঝুঁকি সম্পূর্ণ দূর হয়। রোগী সঠিক ডোজ ও ব্যবহারের নিয়ম স্পষ্টভাবে বুঝতে পারেন।'
        },
        {
          title: 'রিয়েল-টাইম ল্যাব সিঙ্ক',
          desc: 'রোগী ল্যাবে টেস্ট দেওয়ামাত্র রেজাল্ট সরাসরি ডাক্তারের চেম্বার স্ক্রিনে চলে আসে, ফলে রোগীকে টেস্টের রিপোর্ট নিয়ে পুনরায় চেম্বারে এসে সিরিয়াল দিতে হয় না।'
        },
        {
          title: 'স্মার্ট ও পেপারলেস চেম্বার',
          desc: 'চেম্বারের সহকারী ছাড়াই অটোমেটিক সিরিয়াল ও রোগী হিস্ট্রি ম্যানেজ হয়, চিকিৎসকের মূল্যবান সময় বাঁচে এবং রোগীর আস্থা বৃদ্ধি পায়।'
        }
      ],
      howItHelpsEn: [
        {
          title: 'Zero Medication Errors',
          desc: 'Eliminates illegible handwriting risks and wrong brand names. Patients get crystal clear digital dosages with meal & duration instructions.'
        },
        {
          title: 'Real-Time Lab Sync',
          desc: 'Diagnostic results push directly onto the doctor’s screen as soon as validated by the lab, saving follow-up visit friction.'
        },
        {
          title: 'Paperless Smart Practice',
          desc: 'Automated queue management and instant record recall streamline consultations and save valuable clinical time.'
        }
      ],
      portalTarget: 'doctor-portal',
      ctaTextBn: 'ডাক্তার পোর্টালে প্রবেশ করুন',
      ctaTextEn: 'Enter Doctor Portal'
    },
    {
      id: 'hospital',
      nameBn: 'স্মার্ট হাসপাতাল (HIS)',
      nameEn: 'Smart Hospital System',
      tagBn: 'হাসপাতাল কেয়ার ফ্যাসিলিটি',
      tagEn: 'Healthcare Facility',
      badgeBn: 'লাইভ আইসিইউ ও বেড ম্যাট্রিক্স',
      badgeEn: 'Live ICU & Bed Matrix',
      icon: Building2,
      color: '#0284c7',
      bgGradient: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
      accentColor: '#0284c7',
      hotspot: { top: '14%', right: '14%', width: '21%', height: '26%' },
      roleBn: 'হাসপাতালের সেন্ট্রাল হসপিটাল ইনফরমেশন সিস্টেম (HIS), জরুরি আইসিইউ/কেবিন ট্র্যাকিং, ইনস্ট্যান্ট রোগী ভর্তি এবং অ্যাম্বুলেন্স ইনকামিং কোঅর্ডিনেশন।',
      roleEn: 'Central Hospital Information System (HIS) with live ICU bed occupancy tracking, paperless emergency admissions, and ambulance telemetry reception.',
      coreBenefitsBn: [
        'লাইভ আইসিইউ (ICU), সিসিইউ ও কেবিন বেড প্রাপ্যতা রিয়েল-টাইম মনিটরিং',
        'হেলথ আইডি স্ক্যান করে তাৎক্ষণিক কাগজবিহীন ইমার্জেন্সি ভর্তি অটোমেশন',
        'সেন্ট্রাল ইলেকট্রনিক মেডিকেল রেকর্ডস (EMR), নার্সিং চার্ট ও ইনপেশেন্ট বিলিং',
        'অপারেশন থিয়েটার (OT) শিডিউলিং ও বিশেষজ্ঞ চিকিৎসকদের অন-ডিউটি রোস্টার',
        'ইনকামিং অ্যাম্বুলেন্স থেকে রোগীর লাইভ ভাইটালস গ্রহণ ও ইমার্জেন্সি প্রস্তুতি'
      ],
      coreBenefitsEn: [
        'Real-time ICU, CCU, general ward, and cabin bed availability monitoring matrix',
        'Instant paperless emergency admission via Digital Healthcare ID QR verification',
        'Integrated Inpatient EMR, computerized nursing charts, digital orders, and automated billing',
        'Operation Theater (OT) schedule management and specialist doctor on-duty rosters',
        'In-transit telemetry reception from ambulances for immediate ER trauma team readiness'
      ],
      howItHelpsBn: [
        {
          title: 'হাসপাতালে ছোটাছুটি বন্ধ',
          desc: 'আইসিইউ বা কেবিন খালি আছে কিনা তা দূর থেকেই রিয়েল-টাইম দেখা যায়, ফলে সংকটাপন্ন রোগীকে নিয়ে হাসপাতাল থেকে হাসপাতালে দৌড়াদৌড়ির যন্ত্রণা দূর হয়।'
        },
        {
          title: 'গোল্ডেন আওয়ারের সেরা প্রস্তুতি',
          desc: 'অ্যাম্বুলেন্সে রোগী থাকা অবস্থাতেই হাসপাতালের ইমার্জেন্সি ডাক্তাররা রোগীর লাইভ কন্ডিশন দেখতে পান এবং রোগী পৌঁছামাত্র চিকিৎসা শুরু হয়।'
        },
        {
          title: 'স্বচ্ছ বিলিং ও দ্রুত ছাড়পত্র',
          desc: 'সব ওষুধ, টেস্ট ও ডাক্তারের রাউন্ড স্বয়ংক্রিয়ভাবে বিলিং সিস্টেমে যুক্ত হয়, ফলে ডিসচার্জের সময় দীর্ঘ ভোগান্তি পোহাতে হয় না।'
        }
      ],
      howItHelpsEn: [
        {
          title: 'Eliminates Bed Hunting',
          desc: 'Citizens and emergency responders view real-time ICU/cabin availability before departure, ending critical hospital-hopping delays.'
        },
        {
          title: 'Golden Hour Preparedness',
          desc: 'ER teams view incoming patient vitals while in the ambulance, enabling instant resuscitation upon patient arrival.'
        },
        {
          title: 'Transparent Fast Discharge',
          desc: 'All medicines, tests, and doctor rounds sync directly into itemized billing for swift paperless discharge.'
        }
      ],
      portalTarget: 'hospital-portal',
      ctaTextBn: 'হাসপাতাল পোর্টালে প্রবেশ করুন',
      ctaTextEn: 'Enter Hospital Portal'
    },
    {
      id: 'diagnostics',
      nameBn: 'ডায়াগনস্টিক ও ল্যাবরেটরি',
      nameEn: 'Diagnostics & Pathology Lab',
      tagBn: 'ইমেজিং ও প্যাথলজি এলআইএস',
      tagEn: 'Imaging & Pathology LIS',
      badgeBn: 'ক্লাউড ডাইকম ও অটো-LIS সিঙ্ক',
      badgeEn: 'Cloud DICOM & Auto-LIS Sync',
      icon: Layers,
      color: '#0891b2',
      bgGradient: 'linear-gradient(135deg, #ecfeff 0%, #cffafe 100%)',
      accentColor: '#0891b2',
      hotspot: { top: '46%', left: '3%', width: '21%', height: '26%' },
      roleBn: 'রক্ত, প্রস্রাব ও প্যাথলজি টেস্টের পাশাপাশি এক্স-রে, আল্ট্রাসাউন্ড, সিটি স্ক্যান ও এমআরআই ইমেজ স্বয়ংক্রিয়ভাবে রোগীর ডিজিটাল প্রোফাইলে ডেলিভারি।',
      roleEn: 'Automated Laboratory Information System (LIS) delivering blood/urine test results and high-resolution DICOM radiology scans directly to patient & doctor profiles.',
      coreBenefitsBn: [
        'বারকোডযুক্ত স্মার্ট স্যাম্পল ট্র্যাকিং ও অটো-অ্যানালাইজার ক্লাউড সিঙ্ক',
        'হাই-রেজোলিউশন ক্লাউড এক্স-রে/স্ক্যান ভিউয়ার ও কিউআর ভেরিফায়েড রিপোর্ট',
        'টেস্ট সম্পন্ন হওয়ামাত্র স্বয়ংক্রিয়ভাবে রোগী ও প্রেসক্রাইবকারী ডাক্তারের ড্যাশবোর্ডে পুশ',
        'রেফারেন্স রেঞ্জের বাইরে থাকলে স্বয়ংক্রিয় ক্রিটিক্যাল ভ্যালু এলার্ট নোটিফিকেশন',
        'আজীবন ডিজিটাল টেস্ট আর্কাইভ — রিপোর্ট ছিঁড়ে যাওয়া বা নষ্ট হওয়ার কোনো ভয় নেই'
      ],
      coreBenefitsEn: [
        'Barcode-driven sample tracking with automated biochemical analyzer cloud integration',
        'High-resolution cloud DICOM X-Ray/MRI/CT viewer with tamper-evident QR verification',
        'Instant automatic report dispatch to patient smartphone and referring doctor dashboard',
        'Automated critical value alert flags for abnormal lab findings requiring urgent action',
        'Lifelong secure digital archive — zero risk of lost, damaged, or faded medical test films'
      ],
      howItHelpsBn: [
        {
          title: 'দ্বিতীয়বার ল্যাবে আসার ভোগান্তি শেষ',
          desc: 'রিপোর্ট আনতে রোগীকে পুনরায় কষ্ট করে ডায়াগনস্টিক সেন্টারে আসতে হয় না; রিপোর্ট প্রস্তুত হওয়ামাত্রই তা রোগীর ফোনে চলে যায়।'
        },
        {
          title: 'ডাক্তারের নিখুঁত রোগ নির্ণয়',
          desc: 'ডাক্তার তার চেম্বারে বসেই রোগীর ফুল-স্ক্রিন হাই-রেজোলিউশন ইমেজ ও পূর্ববর্তী ল্যাব ট্রেন্ড একসাথে পর্যবেক্ষণ করতে পারেন।'
        },
        {
          title: 'ম্যানুয়াল ভুলের অবসান',
          desc: 'মেশিন থেকে অটোমেটিক রেজাল্ট সিঙ্ক হওয়ায় টাইপিং মিসটেক বা ভুল মান ইনপুটের কোনো সুযোগ থাকে না।'
        }
      ],
      howItHelpsEn: [
        {
          title: 'No Repeat Lab Visits',
          desc: 'Patients don’t need to physically return to the lab; verified test results and digital films arrive instantly on their mobile phone.'
        },
        {
          title: 'High-Precision Diagnostics',
          desc: 'Doctors inspect full-resolution digital scan films and historical parameter trends directly on their workstation.'
        },
        {
          title: 'Zero Manual Entry Errors',
          desc: 'Direct analyzer-to-cloud data ingestion prevents transcription typos and incorrect reference values.'
        }
      ],
      portalTarget: 'diagnostic-portal',
      ctaTextBn: 'ডায়াগনস্টিক ল্যাব পোর্টালে প্রবেশ করুন',
      ctaTextEn: 'Enter Diagnostic Lab Portal'
    },
    {
      id: 'pharmacy',
      nameBn: 'মডেল ফার্মেসি ও ওষুধ',
      nameEn: 'Model Pharmacy (PMS)',
      tagBn: 'ওষুধ ব্যবস্থাপনা ও ডিসপেন্সিং',
      tagEn: 'Medicine Dispensing & Inventory',
      badgeBn: 'ভেরিফাইড PMS ও কিউআর ডিসপেন্সিং',
      badgeEn: 'Verified PMS & QR Dispensing',
      icon: Pill,
      color: '#d97706',
      bgGradient: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
      accentColor: '#d97706',
      hotspot: { top: '43%', right: '3%', width: '23%', height: '27%' },
      roleBn: 'ডিজিটাল প্রেসক্রিপশন কিউআর কোড স্ক্যান করে সঠিক ওষুধ যাচাই, জেনেরিক অল্টারনেটিভ সিলেকশন এবং ফার্মেসি স্টক ইনভেন্টরি অটোমেশন।',
      roleEn: 'Secure pharmacy management with instant QR prescription validation, brand/generic matching, batch tracking, and inventory control.',
      coreBenefitsBn: [
        'রোগীর প্রেসক্রিপশন কিউআর কোড স্ক্যান করে সাথে সাথে আসল প্রেসক্রিপশন যাচাই',
        'ভুল ওষুধ দেওয়ার মারাত্মক ঝুঁকি ০% — ডাক্তারের প্রেসক্রাইব করা সঠিক ওষুধ ডিসপেন্সিং',
        'জেনেরিক ও ব্র্যান্ড অল্টারনেটিভ ড্রাগ সিলেকশন ও রিয়েল-টাইম স্টক প্রাপ্যতা যাচাই',
        'মেয়াদোত্তীর্ণ ও নকল ওষুধ প্রতিরোধে স্বয়ংক্রিয় ব্যাচ ও এক্সপায়ারি ট্র্যাকিং',
        'জরুরি ওষুধের হোম ডেলিভারি ও ক্রনিক রোগীদের রিফিল শিডিউলিং'
      ],
      coreBenefitsEn: [
        'Instant cryptographic QR validation of authentic doctor e-prescriptions',
        '0% medication dispensing error — exact doctor-prescribed medicine, strength & dosage match',
        'Intelligent generic alternative recommendations and live branch inventory checks',
        'Automated batch & expiry date tracking preventing counterfeit or expired drug sales',
        'Fast home delivery fulfillment and automated prescription refills for chronic patients'
      ],
      howItHelpsBn: [
        {
          title: 'হাতের লেখার ভুল দূর',
          desc: 'ডাক্তারের প্রেসক্রিপশন স্পষ্টভাবে ফার্মাসিস্টের স্ক্রিনে ভেসে ওঠে, ফলে ভুল ওষুধ দেওয়ার কারণে প্রাণহানির ঝুঁকি থাকে না।'
        },
        {
          title: 'ওষুধের সহজ প্রাপ্যতা',
          desc: 'রোগী ঘরে বসেই দেখতে পারেন কোন ফার্মেসিতে প্রেসক্রাইব করা ওষুধ পাওয়া যাচ্ছে, ফলে দোকানে দোকানে ঘোরার হয়রানি বাঁচে।'
        },
        {
          title: 'স্বচ্ছ ডিজিটাল ভাউচার',
          desc: 'প্রতিটি ক্রয়ের ডিজিটাল রসিদ রোগীর প্রোফাইলে সেভ থাকে, যা ভবিষ্যৎ রেফারেন্সের জন্য কাজে লাগে।'
        }
      ],
      howItHelpsEn: [
        {
          title: 'Eliminates Dispensing Errors',
          desc: 'Clear digital prescriptions prevent life-threatening errors caused by illegible handwritten doctor scripts.'
        },
        {
          title: 'Find Medicines Instantly',
          desc: 'Patients view real-time neighborhood pharmacy stock, avoiding traveling from store to store in emergencies.'
        },
        {
          title: 'Digital Purchase Receipts',
          desc: 'Every medicine purchase logs an itemized digital receipt in the patient health ledger for tax and insurance claims.'
        }
      ],
      portalTarget: 'pharmacy-portal',
      ctaTextBn: 'ফার্মেসি পোর্টালে প্রবেশ করুন',
      ctaTextEn: 'Enter Pharmacy Portal'
    },
    {
      id: 'ambulance',
      nameBn: 'জরুরি অ্যাম্বুলেন্স',
      nameEn: 'Emergency Ambulance',
      tagBn: 'ক্রিটিক্যাল কেয়ার ট্রান্সপোর্ট',
      tagEn: 'Critical Care Transport',
      badgeBn: 'জিপিএস লাইভ ট্র্যাকিং ও আইসিইউ',
      badgeEn: 'GPS Live Tracking & ICU',
      icon: Ambulance,
      color: '#dc2626',
      bgGradient: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
      accentColor: '#dc2626',
      hotspot: { bottom: '6%', left: '16%', width: '22%', height: '25%' },
      roleBn: 'জিপিএস লাইভ ট্র্যাকিংযুক্ত আইসিইউ ও নন-আইসিইউ অ্যাম্বুলেন্স অটো-ডিসপ্যাচ এবং যাত্রাপথেই হাসপাতালের ইমার্জেন্সির সাথে লাইভ ভাইটালস সিঙ্ক।',
      roleEn: 'Rapid GPS-dispatched emergency ambulance fleet with onboard ICU life support and real-time patient telemetry linked to hospital trauma units.',
      coreBenefitsBn: [
        '১-ক্লিকে তাৎক্ষণিক জিপিএস এমার্জেন্সি কল ও নিকটস্থ খালি অ্যাম্বুলেন্স ডিসপ্যাচ',
        'গুগল ম্যাপে লাইভ রিয়েল-টাইম লোকেশন ও পৌঁছানোর আনুমানিক সময় (ETA) ট্র্যাকিং',
        'অক্সিজেন, ভেন্টিলেটর, কার্ডিয়াক মনিটর ও দক্ষ প্যারামেডিক লাইফ-সাপোর্ট সুবিধা',
        'ট্রানজিটে থাকা অবস্থায় রোগীর পালস ও অক্সিজেন লেভেল হাসপাতালের ডাক্তারদের স্ক্রিনে লাইভ সিঙ্ক',
        'মধ্যরাতে বা সংকটাপন্ন মুহূর্তে ফিক্সড ফেয়ারে দ্রুততম সেবা পাওয়ার নিশ্চয়তা'
      ],
      coreBenefitsEn: [
        '1-click emergency dispatch locating the closest available ICU/standard ambulance',
        'Real-time GPS tracking on Google Maps with precise estimated time of arrival (ETA)',
        'Equipped with oxygen cylinders, portable ventilators, multiparameter cardiac monitors & paramedics',
        'In-transit telemetry transmission syncing patient SpO2 & BP live with emergency hospital doctors',
        'Transparent fixed fair guarantee during midnight crises with 24/7 centralized dispatch'
      ],
      howItHelpsBn: [
        {
          title: 'জরুরি দরকষাকষির অবসান',
          desc: 'অ্যাম্বুলেন্স খোঁজা নিয়ে ফোনে ফোনে দরকষাকষি বা দেরি হওয়ার কোনো সুযোগ নেই; সরাসরি সিস্টেম থেকে সবচেয়ে কাছের অ্যাম্বুলেন্স চলে আসে।'
        },
        {
          title: 'যাত্রাপথেই লাইফ সাপোর্ট',
          desc: 'রোগী অ্যাম্বুলেন্সে উঠতেই চিকিৎসা শুরু হয়ে যায় এবং গন্তব্য হাসপাতালের ডাক্তাররা রোগী পৌঁছার আগেই সব প্রস্তুতি সম্পন্ন রাখেন।'
        },
        {
          title: 'গোল্ডেন আওয়ারের নিশ্চয়তা',
          desc: 'ট্রমা ও হার্ট অ্যাটাকের রোগীদের ক্ষেত্রে প্রতিটি সেকেন্ড মূল্যবান — দ্রুততম সময়ে হাসপাতালে পৌঁছে জীবন রক্ষা সম্ভব হয়।'
        }
      ],
      howItHelpsEn: [
        {
          title: 'No Panic Phone Bargaining',
          desc: 'Avoid frantic phone calls or price exploitation in crises; algorithm automatically dispatches nearest certified ambulance.'
        },
        {
          title: 'En-Route Critical Care',
          desc: 'Patient resuscitation begins on the road while hospital doctors prepare the trauma bay before arrival.'
        },
        {
          title: 'Preserving the Golden Hour',
          desc: 'For strokes and cardiac arrests, every minute saved translates directly to saved lives and minimized trauma damage.'
        }
      ],
      portalTarget: 'blood-portal',
      ctaTextBn: 'জরুরি অ্যাম্বুলেন্স কল করুন',
      ctaTextEn: 'Call Emergency Ambulance'
    },
    {
      id: 'blood',
      nameBn: 'জরুরি রক্তদান নেটওয়ার্ক',
      nameEn: 'Blood Donation Network',
      tagBn: 'জীবন রক্ষাকারী নেটওয়ার্ক',
      tagEn: 'Lifesaving Network',
      badgeBn: '৬৪ জেলায় লাইভ রক্তদাতা ডাটাবেজ',
      badgeEn: '64 Districts Live Donor Network',
      icon: Droplet,
      color: '#e11d48',
      bgGradient: 'linear-gradient(135deg, #fff1f2 0%, #ffe4e6 100%)',
      accentColor: '#be123c',
      hotspot: { bottom: '4%', right: '20%', width: '23%', height: '26%' },
      roleBn: 'বাংলাদেশের ৬৪ জেলার লাইভ নিবন্ধিত রক্তদাতাদের ডিজিটাল নেটওয়ার্ক — জরুরি রক্তের প্রয়োজনে মুহূর্তের মধ্যে রক্তের গ্রুপ ও এলাকা অনুযায়ী ডোনার কানেক্ট।',
      roleEn: 'Nationwide digital network of voluntary blood donors across all 64 districts — instant donor matchmaking by blood group, geolocation, and availability.',
      coreBenefitsBn: [
        'রক্তের নির্দিষ্ট গ্রুপ ও বর্তমান জেলা/উপজেলা অনুযায়ী নিকটস্থ রক্তদাতা সার্চ',
        'জরুরি রক্তের প্রয়োজনে নিবন্ধিত রক্তদাতাদের কাছে ১-ক্লিকে স্বয়ংক্রিয় এসএমএস ও কল অ্যালার্ট',
        'রক্তদাতার সর্বশেষ রক্তদানের তারিখ ও ফিটনেস হিস্ট্রি যাচাইয়ের সুবিধা',
        'হাসপাতালের ব্লাড ব্যাংক ও প্ল্যাটফর্মের লাইভ ডোনার পুলের মধ্যে সরাসরি সংযোগ',
        'রক্তদাতাদের জন্য ডিজিটাল ডোনেশন ট্র্যাকার ও মানবিক স্বাস্থ্য স্বীকৃতি ব্যাজ'
      ],
      coreBenefitsEn: [
        'Instant donor lookup filtered by precise blood group (A+, B+, O+, AB+, etc.) and district/upazila',
        '1-click automated SMS & call broadcast to matched eligible donors in emergency situations',
        'Automated 90-day eligibility safety tracking protecting donor health and fitness',
        'Direct integration between hospital blood banks and active voluntary community donors',
        'Digital donation badges, certificates, and recognition for altruistic voluntary lifesavers'
      ],
      howItHelpsBn: [
        {
          title: 'মুহূর্তের মধ্যে রক্তের সন্ধান',
          desc: 'সোশ্যাল মিডিয়ায় পোস্ট করে বা আত্মীয়-স্বজনকে ফোন করে অসহায়ভাবে অপেক্ষা করতে হয় না; নিকটস্থ সক্রিয় রক্তদাতাদের সরাসরি কল করা যায়।'
        },
        {
          title: 'নিরাপদ ও নিয়মিত রক্তদান',
          desc: 'সিস্টেমে রক্তদাতার ৩ মাসের মেয়াদ স্বয়ংক্রিয়ভাবে ট্র্যাক হয়, ফলে রক্তদাতার স্বাস্থ্যের কোনো ক্ষতি না করে নিরাপদ রক্তদান নিশ্চিত হয়।'
        },
        {
          title: 'জাতীয় জীবনের সুরক্ষা ঢাল',
          desc: 'থ্যালাসেমিয়া রোগী, প্রসূতি মা ও ট্রমা রোগীদের জন্য সময়মতো রক্ত পাওয়ার নিশ্চয়তা তৈরি করে অমূল্য জীবন রক্ষা করা সম্ভব হয়।'
        }
      ],
      howItHelpsEn: [
        {
          title: 'Instant Blood Match',
          desc: 'No waiting desperately for social media responses; directly connect with verified donors nearby in seconds.'
        },
        {
          title: 'Safe & Regular Donation',
          desc: 'System automatically enforces mandatory 3-month gap intervals to ensure donor safety and wellbeing.'
        },
        {
          title: 'Lifesaving Safety Shield',
          desc: 'Provides reliable, timely blood transfusions for thalassemia patients, maternity emergencies, and trauma victims.'
        }
      ],
      portalTarget: 'blood-portal',
      ctaTextBn: 'রক্তদান নেটওয়ার্কে প্রবেশ করুন',
      ctaTextEn: 'Enter Blood Network'
    }
  ];

  const currentEntity = entities.find(e => e.id === activeEntityId) || entities[0];
  const EntityIcon = currentEntity.icon;

  const currentName = isEn ? currentEntity.nameEn : currentEntity.nameBn;
  const currentTag = isEn ? currentEntity.tagEn : currentEntity.tagBn;
  const currentBadge = isEn ? currentEntity.badgeEn : currentEntity.badgeBn;
  const currentRole = isEn ? currentEntity.roleEn : currentEntity.roleBn;
  const currentBenefits = isEn ? currentEntity.coreBenefitsEn : currentEntity.coreBenefitsBn;
  const currentHowItHelps = isEn ? currentEntity.howItHelpsEn : currentEntity.howItHelpsBn;
  const currentCtaText = isEn ? currentEntity.ctaTextEn : currentEntity.ctaTextBn;

  return (
    <section 
      id="portals-section" 
      style={{
        position: 'relative',
        padding: '5rem 0 4.5rem 0',
        background: 'linear-gradient(180deg, #fbfaff 0%, #f6f2ff 50%, #f4f8ff 100%)',
        overflow: 'hidden'
      }}
    >
      <div id="portals" style={{ position: 'relative', top: '-80px' }} />

      <div className="app-container" style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 1.25rem' }}>
        
        {/* =========================================================================
            1. UNIFIED SECTION HEADER
            ========================================================================= */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 
            style={{ 
              fontSize: 'clamp(2rem, 3.8vw, 3.2rem)', 
              fontWeight: '900', 
              color: '#0f172a', 
              margin: '0 0 0.75rem 0',
              lineHeight: 1.2,
              letterSpacing: '-0.02em'
            }}
          >
            {isEn ? (
              <>Everything Connected in <span style={{ background: 'linear-gradient(135deg, #7928ca 0%, #c026d3 50%, #db2777 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>One Unified Ecosystem</span></>
            ) : (
              <>একটি ইকোসিস্টেমে <span style={{ background: 'linear-gradient(135deg, #7928ca 0%, #c026d3 50%, #db2777 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>সবকিছু সংযুক্ত</span></>
            )}
          </h2>

          <p 
            style={{ 
              fontSize: 'clamp(0.95rem, 1.3vw, 1.08rem)', 
              color: '#475569', 
              maxWidth: '780px', 
              margin: '0 auto', 
              lineHeight: 1.65,
              fontWeight: '500'
            }}
          >
            {isEn 
              ? 'Patients, Doctors, Hospitals, Diagnostics, Pharmacies, Ambulances, and Blood Donors — all seamlessly interconnected on a secure digital healthcare platform.'
              : 'রোগী, ডাক্তার, হাসপাতাল, ডায়াগনস্টিক, ফার্মেসি, অ্যাম্বুলেন্স ও রক্তদাতা—সবাই একটি নিরাপদ ডিজিটাল প্ল্যাটফর্মে সংযুক্ত।'
            }
          </p>

          {/* User Instruction Highlight Bar */}
          <div 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              marginTop: '1.25rem',
              padding: '0.55rem 1.35rem',
              background: 'linear-gradient(135deg, #f3e8ff 0%, #ede9fe 100%)',
              border: '1.5px solid #d8b4fe',
              borderRadius: '999px',
              color: '#581c87',
              fontSize: '0.92rem',
              fontWeight: '800',
              boxShadow: '0 4px 14px rgba(121, 40, 202, 0.1)'
            }}
          >
            <span style={{ fontSize: '1.1rem' }}>👉</span>
            <span>
              {isEn 
                ? 'Click on any 3D Portal Node on the left to explore our real-world services'
                : 'পাশের ৩D Portal-এ Click করুন এবং আমাদের সেবাসমূহ জানুন'
              }
            </span>
          </div>
        </div>

        {/* =========================================================================
            2. MAIN INTERACTIVE SPLIT GRID (LEFT: 3D NETWORK MAP | RIGHT: DYNAMIC INFO)
            ========================================================================= */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.08fr) minmax(0, 1.12fr)',
            gap: '2.25rem',
            alignItems: 'stretch'
          }}
          className="ecosystem-merged-grid"
        >
          
          {/* =======================================================================
              LEFT: REALISTIC 3D ECOSYSTEM NETWORK SCENE WITH CLICKABLE HOTSPOTS
              ======================================================================= */}
          <div 
            style={{
              position: 'relative',
              borderRadius: '30px',
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(248, 244, 255, 0.92) 100%)',
              border: '1.5px solid rgba(255, 255, 255, 0.95)',
              boxShadow: '0 20px 50px -10px rgba(121, 40, 202, 0.14), inset 0 0 30px rgba(255, 255, 255, 0.8)',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              overflow: 'hidden'
            }}
            className="ecosystem-3d-wrapper"
          >
            
            {/* Top Interactive Indicator */}
            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.4rem 0.85rem',
                marginBottom: '0.5rem',
                borderBottom: '1px solid rgba(121, 40, 202, 0.1)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }} className="animate-radar" />
                <span style={{ fontSize: '0.78rem', fontWeight: '800', color: '#1e1b4b' }}>
                  {isEn ? 'Interactive 3D Network (7 Live Stakeholder Nodes)' : 'Interactive 3D Network (৭টি লাইভ স্টেকহোল্ডার নোড)'}
                </span>
              </div>
              <span style={{ fontSize: '0.74rem', fontWeight: '800', color: currentEntity.color, background: `${currentEntity.color}15`, padding: '0.18rem 0.6rem', borderRadius: '6px' }}>
                {isEn ? `Selected: ${currentEntity.nameEn}` : `নির্বাচিত: ${currentEntity.nameBn}`}
              </span>
            </div>

            {/* 3D Network Image Container with Live Positioned Hotspots */}
            <div 
              style={{
                position: 'relative',
                width: '100%',
                borderRadius: '22px',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0,0,0,0.06)'
              }}
            >
              {/* Main Realistic 3D Ecosystem Artwork */}
              <img 
                src="/images/medical_ecosystem_network_3d.jpg" 
                alt="Medical Ecosystem 3D Connected Healthcare Platform"
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  borderRadius: '22px',
                  filter: 'contrast(1.02) saturate(1.04)'
                }}
              />

              {/* Clickable Hotspots overlay positioned precisely over the 7 active 3D nodes */}
              {entities.map((ent) => {
                const isSelected = ent.id === activeEntityId;
                const entName = isEn ? ent.nameEn : ent.nameBn;
                return (
                  <div
                    key={ent.id}
                    onClick={() => setActiveEntityId(ent.id)}
                    style={{
                      position: 'absolute',
                      ...ent.hotspot,
                      cursor: 'pointer',
                      zIndex: 15,
                      borderRadius: '50%',
                      transition: 'all 0.25s ease'
                    }}
                    title={isEn ? `Click to view ${ent.nameEn} services` : `ক্লিক করে ${ent.nameBn} এর বিস্তারিত সুবিধা জানুন`}
                    className="hotspot-node"
                  >
                    {/* Pulsing Selection Halo */}
                    {isSelected && (
                      <div 
                        style={{
                          position: 'absolute',
                          inset: '-8px',
                          borderRadius: '50%',
                          border: `3px solid ${ent.color}`,
                          background: `radial-gradient(circle, ${ent.color}33 0%, transparent 70%)`,
                          boxShadow: `0 0 25px ${ent.color}88`,
                          pointerEvents: 'none',
                          animation: 'pulseGlowRing 2s infinite'
                        }}
                      />
                    )}

                    {/* Active Selected Node Floating Badge */}
                    {isSelected && (
                      <div 
                        style={{
                          position: 'absolute',
                          top: '-14px',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          background: ent.color,
                          color: '#ffffff',
                          fontSize: '0.66rem',
                          fontWeight: '900',
                          padding: '0.2rem 0.55rem',
                          borderRadius: '999px',
                          whiteSpace: 'nowrap',
                          boxShadow: `0 4px 12px ${ent.color}66`,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          zIndex: 20
                        }}
                      >
                        <Sparkles size={11} color="#ffffff" />
                        <span>{entName}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Quick Interactive Selector Chips (Below 3D Graphic for Easy Touch) */}
            <div style={{ marginTop: '0.95rem' }}>
              <div style={{ fontSize: '0.74rem', fontWeight: '800', color: '#64748b', marginBottom: '0.45rem' }}>
                {isEn ? '⚡ Direct Stakeholder Node Selector:' : '⚡ সরাসরি স্টেকহোল্ডার নোড নির্বাচন করুন:'}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {entities.map((ent) => {
                  const isSelected = ent.id === activeEntityId;
                  const EntIcon = ent.icon;
                  const chipLabel = isEn ? ent.nameEn : ent.nameBn;
                  return (
                    <button
                      key={ent.id}
                      onClick={() => setActiveEntityId(ent.id)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        padding: '0.38rem 0.8rem',
                        borderRadius: '999px',
                        background: isSelected ? ent.color : '#ffffff',
                        color: isSelected ? '#ffffff' : '#334155',
                        border: `1.5px solid ${isSelected ? ent.color : '#e2e8f0'}`,
                        fontSize: '0.76rem',
                        fontWeight: '800',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        boxShadow: isSelected ? `0 4px 12px ${ent.color}44` : '0 1px 3px rgba(0,0,0,0.03)'
                      }}
                    >
                      <EntIcon size={13} color={isSelected ? '#ffffff' : ent.color} />
                      <span>{chipLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>


          {/* =======================================================================
              RIGHT: DYNAMIC COMPREHENSIVE INFORMATION & STORYTELLING PANEL
              ======================================================================= */}
          <div 
            style={{
              position: 'relative',
              borderRadius: '30px',
              background: '#ffffff',
              border: '1.5px solid rgba(226, 232, 240, 0.9)',
              boxShadow: '0 20px 50px -10px rgba(0, 0, 0, 0.07)',
              padding: '2.25rem 2.25rem 2rem 2.25rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              overflow: 'hidden'
            }}
            className="ecosystem-info-card"
          >
            
            {/* Ambient Corner Accent */}
            <div 
              style={{
                position: 'absolute',
                top: '-10%',
                right: '-10%',
                width: '280px',
                height: '280px',
                borderRadius: '50%',
                background: `radial-gradient(circle, ${currentEntity.color}18 0%, transparent 70%)`,
                filter: 'blur(40px)',
                pointerEvents: 'none'
              }}
            />

            <div>
              {/* Header: Entity Icon, Name & Verified Badge */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div 
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '18px',
                      background: currentEntity.bgGradient,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: `0 8px 20px ${currentEntity.color}25`,
                      border: `1.5px solid ${currentEntity.color}44`
                    }}
                  >
                    <EntityIcon size={30} color={currentEntity.color} />
                  </div>
                  <div>
                    <span 
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: '800',
                        color: currentEntity.color,
                        letterSpacing: '0.04em',
                        textTransform: 'uppercase'
                      }}
                    >
                      {currentTag}
                    </span>
                    <h3 style={{ fontSize: '1.65rem', fontWeight: '900', color: '#0f172a', margin: '0.1rem 0 0 0', lineHeight: 1.2 }}>
                      {currentName}
                    </h3>
                    <div style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: '700' }}>
                      {isEn ? currentEntity.nameBn : currentEntity.nameEn}
                    </div>
                  </div>
                </div>

                <div 
                  style={{
                    padding: '0.35rem 0.75rem',
                    borderRadius: '999px',
                    background: `${currentEntity.color}15`,
                    color: currentEntity.color,
                    fontSize: '0.74rem',
                    fontWeight: '800',
                    border: `1px solid ${currentEntity.color}33`,
                    whiteSpace: 'nowrap'
                  }}
                >
                  {currentBadge}
                </div>
              </div>

              {/* 1. Core Role Summary (কী কাজ করে / What it does) */}
              <div 
                style={{
                  padding: '0.85rem 1.15rem',
                  borderRadius: '16px',
                  background: currentEntity.bgGradient,
                  border: `1px solid ${currentEntity.color}33`,
                  fontSize: '0.92rem',
                  color: '#1e1b4b',
                  fontWeight: '600',
                  lineHeight: 1.55,
                  marginBottom: '1.25rem'
                }}
              >
                <strong style={{ color: currentEntity.color }}>
                  {isEn ? '🎯 What it does: ' : '🎯 কী কাজ করে: '}
                </strong>
                {currentRole}
              </div>

              {/* 2. Key Concrete Services (এই ইকোসিস্টেমের মাধ্যমে কী কী সেবা ও সুবিধা পাচ্ছেন) */}
              <div style={{ marginBottom: '1.25rem' }}>
                <div style={{ fontSize: '0.86rem', fontWeight: '900', color: '#1e1b4b', marginBottom: '0.55rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Zap size={15} color={currentEntity.color} />
                  <span>
                    {isEn ? 'Key Ecosystem Services & Real-World Benefits:' : 'ইকোসিস্টেমের প্রধান সেবা ও বাস্তব সুবিধাসমূহ:'}
                  </span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.5rem' }}>
                  {currentBenefits.map((srv, idx) => (
                    <div 
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.55rem',
                        fontSize: '0.86rem',
                        color: '#334155',
                        lineHeight: 1.45,
                        background: '#f8fafc',
                        padding: '0.45rem 0.75rem',
                        borderRadius: '10px',
                        border: '1px solid #f1f5f9'
                      }}
                    >
                      <CheckCircle2 size={16} color={currentEntity.color} style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{srv}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Three Essential Storytelling Impact Pillars */}
              <div 
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '0.65rem',
                  marginBottom: '1.25rem'
                }}
                className="info-pillars-grid"
              >
                {currentHowItHelps.map((pillar, idx) => (
                  <div 
                    key={idx}
                    style={{
                      padding: '0.75rem 0.8rem',
                      borderRadius: '14px',
                      background: '#ffffff',
                      border: '1.5px solid #e2e8f0',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.02)'
                    }}
                  >
                    <div style={{ fontSize: '0.78rem', fontWeight: '900', color: currentEntity.color, marginBottom: '0.25rem' }}>
                      ✓ {pillar.title}
                    </div>
                    <p style={{ fontSize: '0.76rem', color: '#475569', margin: 0, lineHeight: 1.4 }}>
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>

            </div>

            {/* Bottom Direct Portal Action Button */}
            <div style={{ paddingTop: '0.5rem', borderTop: '1px solid #f1f5f9' }}>
              <button
                onClick={() => {
                  if (onNavigateToPortal) {
                    onNavigateToPortal(currentEntity.portalTarget);
                  }
                }}
                style={{
                  width: '100%',
                  padding: '0.85rem 1.5rem',
                  borderRadius: '14px',
                  background: `linear-gradient(135deg, ${currentEntity.color} 0%, ${currentEntity.accentColor} 100%)`,
                  color: '#ffffff',
                  fontSize: '0.96rem',
                  fontWeight: '900',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.65rem',
                  boxShadow: `0 8px 24px ${currentEntity.color}35`,
                  transition: 'all 0.25s ease'
                }}
                className="action-btn-hover"
              >
                <span>{currentCtaText}</span>
                <ArrowRight size={18} />
              </button>
            </div>

          </div>

        </div>

      </div>

      <style>{`
        @keyframes pulseGlowRing {
          0%, 100% { transform: scale(1); opacity: 0.9; }
          50% { transform: scale(1.18); opacity: 0.4; }
        }
        .hotspot-node:hover {
          filter: drop-shadow(0 0 14px rgba(121, 40, 202, 0.8));
          transform: scale(1.08);
        }
        .action-btn-hover:hover {
          transform: translateY(-2px);
          filter: brightness(1.08);
        }
        @media (max-width: 1024px) {
          .ecosystem-merged-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .info-pillars-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
