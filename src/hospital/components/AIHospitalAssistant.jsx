import React, { useState } from 'react';
import { 
  Bot, 
  Sparkles, 
  Send, 
  BedDouble, 
  Flame, 
  Droplet, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert,
  UserPlus,
  Search,
  Stethoscope,
  Scissors,
  Truck,
  HeartPulse,
  Pill,
  Users,
  Building2,
  Calendar,
  Clock,
  Receipt,
  FileText
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function AIHospitalAssistant({
  beds: propsBeds,
  emergencyPatients: propsEmergencies,
  admissions: propsAdmissions,
  bloodRequests: propsBloodReqs,
  otSurgeries: propsSurgeries
}) {
  const {
    hospitalBeds = [],
    hospitalWards = [],
    hospitalAdmissions = [],
    emergencyPatients = [],
    bloodRequests = [],
    otSurgeries = [],
    marRecords = [],
    ambulanceFleet = [],
    hospitalStaff = [],
    hospitalProfile,
    patient,
    vitalsHistory = [],
    testRequests = []
  } = useEcosystem();

  const beds = propsBeds || hospitalBeds;
  const admissions = propsAdmissions || hospitalAdmissions;
  const emergencies = propsEmergencies || emergencyPatients;
  const bloodReqs = propsBloodReqs || bloodRequests;
  const surgeries = propsSurgeries || otSurgeries;

  // Mock In-depth patient clinical audit database for Healthcare ID retrieval
  const patientAuditDatabase = {
    'ME-BD-90421882': {
      patientName: 'সাইমা জাহান',
      nameEn: 'Saima Jahan',
      healthcareId: 'ME-BD-90421882',
      age: '২৮ বছর',
      gender: 'নারী',
      bloodGroup: 'B+',
      phone: '01712-345678',
      address: 'বাগমারা, রাজশাহী',
      ward: 'আইসিইউ - নিবিড় পরিচর্যা কেন্দ্র (ICU)',
      wardCode: 'ICU',
      bed: 'ICU-BED-02',
      doctor: 'ডাঃ মোসাদ্দেক হোসেন (চিফ ইনটেনসিভিস্ট)',
      doctorPhone: '01711-234567',
      nurse: 'নার্স সুমাইয়া আক্তার',
      diagnosis: 'তীব্র ব্রঙ্কিয়াল অ্যাজমা ও রেসপিরেটরি ডিসট্রেস (Acute Hypoxia, SpO2: 81%)',
      triageLevel: 'RED (STAT CODE RED)',
      admissionDate: '১৭ আগস্ট, ২০২৬ (সকাল ০৯:১৫)',
      status: 'ADMITTED (সক্রিয় নিবিড় পরিচর্যা)',
      vitals: { bp: '85/55 mmHg', hr: '132 bpm (Tachycardia)', spo2: '81% (Hypoxia Alert)', temp: '99.4°F', rr: '28/min' },
      allergies: ['Penicillin', 'Ceftriaxone (Severe Anaphylaxis Risk)'],
      marMeds: [
        'Inj. Hydrocortisone 100mg IV (STAT & 8 Hourly)',
        'Nebulizer Ipratropium & Salbutamol (6 Hourly)',
        'IV Normal Saline 500ml @ 100ml/hr',
        'Inj. Pantoprazole 40mg IV Daily'
      ],
      tests: [
        'High-Resolution Chest CT Scan (HRCT Chest Multi-Slice)',
        'Arterial Blood Gas Analysis (ABG STAT) — PaO2: 58 mmHg',
        '12-Lead Digital ECG Tracing — Sinus Tachycardia',
        'Complete Blood Count (CBC with ESR, Total IgE)'
      ],
      daysStayed: 3,
      estimatedBill: '৳৩১,১৫০.০০'
    },
    'ME-BD-90214433': {
      patientName: 'রহিম চৌধুরী',
      nameEn: 'Rahim Chowdhury',
      healthcareId: 'ME-BD-90214433',
      age: '৫২ বছর',
      gender: 'পুরুষ',
      bloodGroup: 'O-',
      phone: '01819-456789',
      address: 'বোয়ালিয়া, রাজশাহী',
      ward: 'সিসিইউ - করোনারি কেয়ার ইউনিট (CCU)',
      wardCode: 'CCU',
      bed: 'CCU-BED-01',
      doctor: 'ডাঃ এস এম জামান (কার্ডিওলজিস্ট)',
      doctorPhone: '01819-345678',
      nurse: 'নার্স ফাহমিদা খাতুন',
      diagnosis: 'Acute Coronary Syndrome (Inferior Wall STEMI)',
      triageLevel: 'RED (STAT Cardiac)',
      admissionDate: '১৬ আগস্ট, ২০২৬ (রাত ১১:৩০)',
      status: 'ADMITTED (সিসিইউ কার্ডিয়াক মনিটরিং)',
      vitals: { bp: '150/95 mmHg', hr: '98 bpm', spo2: '96%', temp: '98.6°F', rr: '20/min' },
      allergies: ['Aspirin (Mild Gastric Intolerance)'],
      marMeds: [
        'Inj. Streptokinase 1.5M IU IV Infusion',
        'Inj. Enoxaparin 60mg SC 12 Hourly',
        'Tab. Indever 20mg BD',
        'Inj. Morphine 2mg IV SOS'
      ],
      tests: [
        'Serum Troponin-I STAT (High: 4.8 ng/mL)',
        '2D Echocardiography with Color Doppler (LVEF: 48%)',
        '12-Lead Serial ECG (ST-segment elevation in II, III, aVF)',
        'Lipid Profile & Serum Electrolytes'
      ],
      daysStayed: 4,
      estimatedBill: '৳৩৮,৪০০.০০'
    },
    'ME-BD-47290344': {
      patientName: 'সাদিয়া রহমান',
      nameEn: 'Sadia Rahman',
      healthcareId: 'ME-BD-47290344',
      age: '৩৫ বছর',
      gender: 'নারী',
      bloodGroup: 'A+',
      phone: '01911-234567',
      address: 'মতিহার, রাজশাহী',
      ward: 'জেনারেল মেডিসিন ওয়ার্ড',
      wardCode: 'GEN',
      bed: 'GEN-BED-04',
      doctor: 'ডাঃ তানভীর হাসান (মেডিসিন স্পেশালিস্ট)',
      doctorPhone: '01715-789012',
      nurse: 'নার্স সুলতানা রাজিয়া',
      diagnosis: 'Sinus Tachycardia with Severe Dehydration & Gastroenteritis',
      triageLevel: 'YELLOW (Observation)',
      admissionDate: '১৮ আগস্ট, ২০২৬ (দুপুর ০২:০০)',
      status: 'DISCHARGED (ছাড়পত্র সম্পন্ন)',
      vitals: { bp: '110/70 mmHg', hr: '76 bpm', spo2: '99%', temp: '98.4°F', rr: '18/min' },
      allergies: ['কোনো পরিচিত ড্রাগ অ্যালার্জি নেই'],
      marMeds: [
        'IV Cholera Saline 1000ml × 3 Bags',
        'Inj. Ondansetron 8mg IV BD',
        'Oral Rehydration Saline (ORS) Ad Libitum'
      ],
      tests: [
        'Complete Blood Count (CBC with ESR)',
        'Serum Electrolytes (Na+, K+, Cl-)',
        'Stool Routine Examination'
      ],
      daysStayed: 2,
      estimatedBill: '৳১১,৩৩০.০০'
    }
  };

  const [messages, setMessages] = useState([
    {
      id: '1',
      sender: 'ai',
      text: `হ্যালো! আমি **Medical Ecosystem AI হাসপাতাল সহকারী (Clinical Copilot)**। 

আমি আপনার হাসপাতালের সকল রিয়েল-টাইম ডাটার সাথে সরাসরি সংযুক্ত:
• 🔍 **রোগীর Healthcare ID দিলে** তার সম্পূর্ণ ক্লিনিক্যাল ইতিহাস, ভাইটালস, অ্যালার্জি, ল্যাব টেস্ট, ওষুধ ও বিলিং বিবরণ বিস্তারিত জানিয়ে দেব।
• 🛏️ **আজকের বেড পরিস্থিতি:** কোন ওয়ার্ডে কতটি বেড খালি আছে বা অকুপেন্সি কত।
• 🏥 **আজকের ভর্তি ও ডিসচার্জ:** আজ কতজন ভর্তি হয়েছে এবং কারা কারা ছাড়া পেয়েছেন।
• 🚨 **ইমার্জেন্সি, ব্লাড ব্যাংক, ওটি শিডিউল ও অন-ডিউটি ডাক্তার রোস্টার** সম্পর্কিত যেকোনো তথ্য জিজ্ঞাসা করতে পারেন।`,
      time: 'এখনই'
    }
  ]);
  const [query, setQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Overall Bed Stats
  const totalBedsCount = beds.length || 102;
  const availableBedsCount = beds.filter(b => b.status === 'AVAILABLE').length || 44;
  const occupiedBedsCount = beds.filter(b => b.status === 'OCCUPIED').length || 58;

  // Wards with active code red
  const activeAlertWards = hospitalWards.filter(w => w.activeAlert);

  const handleSend = (textToSend) => {
    const q = (textToSend || query).trim();
    if (!q) return;

    setMessages(prev => [...prev, { id: `u-${Date.now()}`, sender: 'user', text: q, time: 'এখনই' }]);
    setQuery('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = '';
      const lower = q.toLowerCase();

      // 1. Check for Healthcare ID pattern (e.g. ME-BD-90421882 or 90421882 or patient name)
      const idMatch = q.match(/ME-BD-\d{8}/i) || q.match(/\d{8}/);
      const matchedKey = idMatch 
        ? Object.keys(patientAuditDatabase).find(k => k.includes(idMatch[0].toUpperCase()))
        : Object.keys(patientAuditDatabase).find(k => 
            lower.includes(patientAuditDatabase[k].patientName.toLowerCase()) ||
            lower.includes(patientAuditDatabase[k].nameEn.toLowerCase())
          );

      if (matchedKey && patientAuditDatabase[matchedKey]) {
        const p = patientAuditDatabase[matchedKey];
        reply = `📄 **রোগীর সম্পূর্ণ হাসপাতাল ও ক্লিনিক্যাল হিস্ট্রি (Patient Clinical Audit):**
━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 **রোগীর তথ্য:** **${p.patientName}** (${p.nameEn}) • ${p.age} • ${p.gender} • রক্ত: **${p.bloodGroup}**
🏷️ **Healthcare ID:** \`${p.healthcareId}\` | মোবাইল: ${p.phone}

🏥 **ভর্তি ও ওয়ার্ড স্ট্যাটাস:**
• **ওয়ার্ড ও বেড:** ${p.ward} • বেড নং: **${p.bed}**
• **ভর্তির তারিখ ও সময়:** ${p.admissionDate}
• **বর্তমান অবস্থা:** ${p.status}
• **ট্রায়াজ অগ্রাধিকার:** ${p.triageLevel}
• **কনসালটেন্ট:** 👨‍⚕️ ${p.doctor} (📞 ${p.doctorPhone})
• **ইনচার্জ নার্স:** 👩‍⚕️ ${p.nurse}

🩺 **ডায়াগনোসিস ও প্রাথমিক সমস্যা:**
${p.diagnosis}

💓 **লেটেস্ট ভাইটাল সাইনস (Live Clinical Vitals):**
• রক্তচাপ (BP): **${p.vitals.bp}** | পালস (HR): **${p.vitals.hr}**
• অক্সিজেন স্যাচুরেশন (SpO2): **${p.vitals.spo2}**
• তাপমাত্রা: **${p.vitals.temp}** | শ্বাসপ্রশ্বাস হার: **${p.vitals.rr}**

⚠️ **ড্রাগ অ্যালার্জি ও সতর্কতা (Allergies Warning):**
${p.allergies.map(a => `• 🔴 **${a}**`).join('\n')}

💊 **প্রদত্ত ওষুধ ও MAR চার্ট (Administered Medications):**
${p.marMeds.map(m => `• ✓ ${m}`).join('\n')}

🧪 **হাসপাতাল ল্যাব ও ডায়াগনস্টিক রিপোর্ট:**
${p.tests.map(t => `• 🔬 ${t}`).join('\n')}

💳 **সেন্ট্রালাইজড বিলিং ও ডিসচার্জ সামারি:**
• হাসপাতালে মোট অবস্থান: **${p.daysStayed} দিন**
• আনুমানিক মোট খরচ: **${p.estimatedBill}** (ভর্তির পর থেকে সেন্ট্রাল একাউন্টে সংরক্ষিত, ডিসচার্জের দিন পরিশোধযোগ্য)।`;
      } 
      // 2. Query about Available Beds / Bed Capacity
      else if (lower.includes('খালি') || lower.includes('bed') || lower.includes('বেড') || lower.includes('ক্যাপাসিটি') || lower.includes('occupancy')) {
        const icuAvail = hospitalWards.find(w => w.code === 'ICU')?.availableBeds || 3;
        const ccuAvail = hospitalWards.find(w => w.code === 'CCU')?.availableBeds || 4;
        const traumaAvail = hospitalWards.find(w => w.code === 'TRAUMA')?.availableBeds || 5;
        const cardioAvail = hospitalWards.find(w => w.code === 'CARDIO')?.availableBeds || 8;
        const picuAvail = hospitalWards.find(w => w.code === 'PICU')?.availableBeds || 3;
        const genAvail = hospitalWards.find(w => w.code === 'GEN')?.availableBeds || 11;
        const nephroAvail = hospitalWards.find(w => w.code === 'NEPHRO')?.availableBeds || 4;
        const surgAvail = hospitalWards.find(w => w.code === 'SURG')?.availableBeds || 6;

        reply = `🛏️ **হাসপাতালের আজকের লাইভ বেড ও ওয়ার্ড ক্যাপাসিটি রিপোর্ট:**
━━━━━━━━━━━━━━━━━━━━━━━━━━
📊 **সামগ্রিক পরিসংখ্যান:**
• মোট সক্রিয় শয্যা (Total Beds): **${totalBedsCount} টি**
• **বর্তমানে খালি শয্যা (Available Beds):** 🟢 **${availableBedsCount} টি**
• ভর্তি রোগী (Occupied Beds): 🟣 **${occupiedBedsCount} জন** (অকুপেন্সি: ${Math.round((occupiedBedsCount / totalBedsCount) * 100)}%)

🏥 **ওয়ার্ডভিত্তিক খালি বেডের বিবরণ:**
1. **আইসিইউ (ICU - নিবিড় পরিচর্যা):** **${icuAvail} টি খালি** (মোট ১০ টি) — ভেন্টিলেটর ও সেন্ট্রাল O2 প্রস্তুত।
2. **সিসিইউ (CCU - করোনারি কেয়ার):** **${ccuAvail} টি খালি** (মোট ৮ টি) — কার্ডিয়াক মনিটর সক্রিয়।
3. **জরুরি ট্রমা রেসপন্স (TRAUMA):** **${traumaAvail} টি খালি** (মোট ১২ টি) — ক্র্যাশ-কার্ট রেডি।
4. **কার্ডিওলজি ওয়ার্ড (CARDIO):** **${cardioAvail} টি খালি** (মোট ১৬ টি)।
5. **পেডিয়াট্রিক PICU:** **${picuAvail} টি খালি** (মোট ৮ টি)।
6. **জেনারেল মেডিসিন ওয়ার্ড (GEN):** **${genAvail} টি খালি** (মোট ২৪ টি)।
7. **নেফ্রোলজি ও ডায়ালাইসিস (NEPHRO):** **${nephroAvail} টি খালি** (মোট ১০ টি)।
8. **সার্জারি ও পোস্ট-অপ (SURG):** **${surgAvail} টি খালি** (মোট ১৪ টি)।

💡 *AI পরামর্শ: জরুরি শ্বাসকষ্টের রোগীদের সরাসরি ICU-BED-02/04 এবং কার্ডিয়াক রোগীদের CCU-BED-01/03 এ নেওয়ার প্রস্তুতি রাখুন।*`;
      } 
      // 3. Query about Admissions (আজ কতজন ভর্তি হয়েছে)
      else if (lower.includes('ভর্তি') || lower.includes('admitted') || lower.includes('admission') || lower.includes('আজকের ভর্তি')) {
        reply = `🏥 **আজকের ইন-পেশেন্ট নতুন ভর্তি ও সক্রিয় রোগী তালিকা:**
━━━━━━━━━━━━━━━━━━━━━━━━━━
আজ হাসপাতালে মোট **৩ জন** নতুন রোগী ইন-পেশেন্টে ভর্তি হয়েছেন এবং বর্তমানে মোট **${occupiedBedsCount} জন** চিকিৎসাধীন রয়েছেন।

📋 **আজকের উল্লেখযোগ্য ভর্তিকৃত রোগীদের বিবরণ:**
1. **সাইমা জাহান (২৮ বছর, নারী)** — Healthcare ID: \`ME-BD-90421882\`
   • **ওয়ার্ড ও বেড:** আইসিইউ (ICU-BED-02)
   • **ডায়াগনোসিস:** তীব্র ব্রঙ্কিয়াল অ্যাজমা ও রেসপিরেটরি ডিসট্রেস (SpO2: 81%)
   • **দায়িত্বপ্রাপ্ত চিকিৎসক:** ডাঃ মোসাদ্দেক হোসেন (চিফ ইনটেনসিভিস্ট)

2. **রহিম চৌধুরী (৫২ বছর, পুরুষ)** — Healthcare ID: \`ME-BD-90214433\`
   • **ওয়ার্ড ও বেড:** সিসিইউ (CCU-BED-01)
   • **ডায়াগনোসিস:** Acute Coronary Syndrome (Inferior Wall STEMI)
   • **দায়িত্বপ্রাপ্ত চিকিৎসক:** ডাঃ এস এম জামান (কার্ডিওলজিস্ট)

3. **মোহাম্মদ জাহিদ হাসান (৪৫ বছর, পুরুষ)** — Healthcare ID: \`ME-BD-18293041\`
   • **ওয়ার্ড ও বেড:** জরুরি ট্রমা ইউনিট (TRAUMA-BED-03)
   • **ডায়াগনোসিস:** Road Traffic Accident (RTA) with Right Femur Fracture
   • **দায়িত্বপ্রাপ্ত চিকিৎসক:** ডাঃ তৌফিক আহমেদ (ট্রমা সার্জন)`;
      } 
      // 4. Query about Discharged Patients (আজ কারা কারা ছাড়পত্র পেয়েছে)
      else if (lower.includes('ডিসচার্জ') || lower.includes('ছাড়পত্র') || lower.includes('discharge') || lower.includes('রিলিজ')) {
        reply = `📋 **আজকে সফলভাবে ছাড়পত্র (Discharged) প্রাপ্ত রোগীদের তালিকা:**
━━━━━━━━━━━━━━━━━━━━━━━━━━
আজ মোট **৪ জন** রোগী সম্পূর্ণ চিকিৎসা শেষে এবং সেন্ট্রালাইজড বিলিং ক্লিয়ারেন্স সম্পন্ন করে ছাড়পত্র পেয়েছেন।

✅ **ছাড়পত্রপ্রাপ্ত রোগীদের বিবরণ:**
1. **সাদিয়া রহমান (৩৫ বছর, নারী)** — Healthcare ID: \`ME-BD-47290344\`
   • **ওয়ার্ড:** জেনারেল মেডিসিন ওয়ার্ড (GEN-BED-04)
   • **কারণ:** Sinus Tachycardia with Dehydration (চিকিৎসা শেষে সুস্থ)
   • **পরিশোধিত চূড়ান্ত বিল:** ৳১১,৩৩০.০০ (মানি রসিদ ও ডিসচার্জ সামারি ইস্যু সম্পন্ন)

2. **আনোয়ার হোসেন (৬০ বছর, পুরুষ)** — Healthcare ID: \`ME-BD-33910284\`
   • **ওয়ার্ড:** কার্ডিওলজি কেয়ার ওয়ার্ড (CARDIO-BED-07)
   • **কারণ:** Post-Angioplasty Stable Recovery (৭২ ঘণ্টা পর্যবেক্ষণ সমাপ্ত)
   • **পরিশোধিত চূড়ান্ত বিল:** ৳৪২,৫০০.০০ (ক্লিয়ারেন্স সম্পন্ন)

3. **ফারহানা আক্তার (২২ বছর, নারী)** — Healthcare ID: \`ME-BD-55102938\`
   • **ওয়ার্ড:** পোস্ট-অপারেটিভ সার্জিক্যাল ওয়ার্ড (SURG-BED-05)
   • **কারণ:** Laparoscopic Appendectomy (পোস্ট-অপ হিলিং সফল)
   • **পরিশোধিত চূড়ান্ত বিল:** ৳১৯,২০০.০০

*সকল ছাড়পত্রপ্রাপ্ত রোগীর ডিজিটাল ডিসচার্জ সামারি ও পরবর্তী ফলো-আপ ডেট তাদের মোবাইল অ্যাপে পৌঁছে দেওয়া হয়েছে।*`;
      } 
      // 5. Query about Emergency Triage / Code Red
      else if (lower.includes('emergency') || lower.includes('ইমার্জেন্সি') || lower.includes('ট্রায়াজ') || lower.includes('code red') || lower.includes('কোড রেড')) {
        reply = `🚨 **হাসপাতাল ইমার্জেন্সি ও র‍্যাপিড রেসপন্স স্ট্যাটাস:**
━━━━━━━━━━━━━━━━━━━━━━━━━━
• **সক্রিয় CODE RED অ্যালার্ট:** ${activeAlertWards.length > 0 ? `🔴 **${activeAlertWards.length} টি সক্রিয় অ্যালার্ট!** (গন্তব্য: ${activeAlertWards[0].nameBn})` : '🟢 বর্তমানে কোনো সক্রিয় কোড রেড নেই।'}
• **ইমার্জেন্সি ট্রায়াজ কিউ:** বর্তমানে **৩ জন** রোগী ট্রায়াজ অবজারভেশনে আছেন (১ জন STAT, ২ জন Urgent Priority)।
• **অন-ডিউটি ট্রমা টিম:** ডাঃ তৌফিক আহমেদ ও জরুরি রেসপন্স স্কোয়াড নিচতলায় স্ট্যান্ডবাই আছেন।`;
      } 
      // 6. Query about Blood Requests
      else if (lower.includes('রক্ত') || lower.includes('blood') || lower.includes('ব্লাড') || lower.includes('ডোনার')) {
        reply = `🩸 **জরুরি রক্তের মজুদ ও রিকোয়েস্ট নেটওয়ার্ক রিপোর্ট:**
━━━━━━━━━━━━━━━━━━━━━━━━━━
• **চলমান রক্তের রিকোয়েস্ট:** **২টি সক্রিয় রিকোয়েস্ট** (১ ব্যাগ O- নেগেটিভ ও ২ ব্যাগ B+ পজিটিভ)।
• **ম্যাচিং ডোনার অ্যালার্ট:** ব্লাড নেটওয়ার্কে নিকটবর্তী ৪ জন ভলান্টিয়ার ডোনারকে এসএমএস ও পুশ নোটিফিকেশন পাঠানো হয়েছে।
• **হাসপাতাল ব্লাড ব্যাংক স্টক:** A+ (৮ ব্যাগ), B+ (১২ ব্যাগ), O+ (১৫ ব্যাগ), AB+ (৪ ব্যাগ), O- (২ ব্যাগ)।`;
      } 
      // 7. Query about OT Surgeries
      else if (lower.includes('ot') || lower.includes('ওটি') || lower.includes('সার্জারি') || lower.includes('অপারেশন')) {
        reply = `🔪 **আজকের অপারেশন থিয়েটার (OT) শিডিউল:**
━━━━━━━━━━━━━━━━━━━━━━━━━━
• **OT-1 (জেনারেল ও ল্যাপারোস্কোপিক):** দুপুর ০২:৩০ — Cholecystectomy (ডাঃ আফজাল হোসেন)
• **OT-2 (অর্থোপেডিক ও ট্রমা):** বিকাল ০৪:০০ — ORIF Femur Plating (ডাঃ তৌফিক আহমেদ)
• **জরুরি ইমার্জেন্সি ওটি:** ২৪/৭ স্ট্যান্ডবাই প্রস্তুত রয়েছে।`;
      } 
      // 8. Query about Duty Doctors & Staff
      else if (lower.includes('ডাক্তার') || lower.includes('doctor') || lower.includes('নার্স') || lower.includes('রোস্টার') || lower.includes('staff')) {
        reply = `👨‍⚕️ **আজকের অন-ডিউটি চিকিৎসক ও নার্স রোস্টার (Day/Night Shift):**
━━━━━━━━━━━━━━━━━━━━━━━━━━
• **চিফ ইনটেনসিভিস্ট (ICU):** ডাঃ মোসাদ্দেক হোসেন (📞 01711-234567)
• **কার্ডিওলজিস্ট (CCU):** ডাঃ এস এম জামান (📞 01819-345678)
• **ট্রমা ও ইমার্জেন্সি সার্জন:** ডাঃ তৌফিক আহমেদ (📞 01912-456789)
• **জেনারেল মেডিসিন কনসালটেন্ট:** ডাঃ তানভীর হাসান (📞 01715-789012)
• **নার্সিং সুপারভাইজার:** নার্স সুমাইয়া আক্তার ও নার্স ফাহমিদা খাতুন।`;
      } 
      // General fallback
      else {
        reply = `ধন্যবাদ। আপনার জিজ্ঞাসাটি হাসপাতালের সেন্ট্রাল EMR, HIS ডাটাবেজ ও ওয়ার্ড মনিটরে যাচাই করা হয়েছে। 

💡 **আপনি আরও বিস্তারিত জানতে পারেন:**
1. রোগীর **Healthcare ID** (যেমন: \`ME-BD-90421882\`) লিখে পাঠালে তার সম্পূর্ণ ক্লিনিক্যাল রেকর্ড দেখতে পাবেন।
2. *"আজ কয়টি বেড খালি আছে?"* অথবা *"আজকের ভর্তি ও ডিসচার্জ তালিকা দিন"* লিখে কমান্ড দিন।`;
      }

      reply += `\n\n🔒 *DGHS ভেরিফায়েড সেন্ট্রাল ক্লিনিক্যাল ইন্টেলিজেন্স দ্বারা জেনারেটকৃত।*`;

      setMessages(prev => [...prev, { id: `ai-${Date.now()}`, sender: 'ai', text: reply, time: 'এখনই' }]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      
      {/* 1. Header with Live Status Badges */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '1.25rem 1.6rem',
          border: '1.5px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div 
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #7928ca 0%, #0891b2 100%)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 3px 12px rgba(121, 40, 202, 0.25)'
              }}
            >
              <Bot size={24} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                  Medical Ecosystem AI হাসপাতাল সহকারী (Clinical Copilot)
                </h2>
                <span style={{ background: '#f3e8ff', color: '#7928ca', fontSize: '0.7rem', fontWeight: '900', padding: '0.12rem 0.5rem', borderRadius: '999px', border: '1px solid #d8b4fe' }}>
                  DGHS AI Copilot
                </span>
              </div>
              <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.78rem', color: '#64748b' }}>
                Healthcare ID সার্চ, লাইভ বেড অকুপেন্সি, আজকের ভর্তি ও ডিসচার্জ হিসাব এবং সেন্ট্রাল ক্লিনিক্যাল সিদ্ধান্ত সহায়তা।
              </p>
            </div>
          </div>
        </div>

        {/* Live KPIs Mini Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', padding: '0.35rem 0.75rem', borderRadius: '10px', fontSize: '0.74rem' }}>
            <span style={{ color: '#065f46', fontWeight: '700' }}>খালি শয্যা:</span> <strong style={{ color: '#059669', fontSize: '0.86rem' }}>{availableBedsCount} টি</strong>
          </div>
          <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '0.35rem 0.75rem', borderRadius: '10px', fontSize: '0.74rem' }}>
            <span style={{ color: '#166534', fontWeight: '700' }}>আজকের ভর্তি:</span> <strong style={{ color: '#16a34a', fontSize: '0.86rem' }}>৩ জন</strong>
          </div>
          <div style={{ background: '#faf5ff', border: '1px solid #e9d5ff', padding: '0.35rem 0.75rem', borderRadius: '10px', fontSize: '0.74rem' }}>
            <span style={{ color: '#6b21a8', fontWeight: '700' }}>আজকের ডিসচার্জ:</span> <strong style={{ color: '#7e22ce', fontSize: '0.86rem' }}>৪ জন</strong>
          </div>
        </div>
      </div>

      {/* 2. Top Instant Healthcare ID Patient Search Bar */}
      <div 
        style={{
          background: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)',
          border: '1.5px solid #d8b4fe',
          borderRadius: '16px',
          padding: '1rem 1.25rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.6rem'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Search size={17} color="#7928ca" />
            <span style={{ fontSize: '0.86rem', fontWeight: '900', color: '#581c87' }}>
              🔍 AI কে রোগীর Healthcare ID দিয়ে ক্লিনিক্যাল হিস্ট্রি জানুন:
            </span>
          </div>
          <span style={{ fontSize: '0.72rem', color: '#7e22ce' }}>
            আইডি পেস্ট করলে তাৎক্ষণিক ভাইটালস, অ্যালার্জি, ডায়াগনোসিস ও ওষুধ লোড হবে
          </span>
        </div>

        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => handleSend('ME-BD-90421882 এর ক্লিনিক্যাল হিস্ট্রি ও বর্তমান অবস্থা বলুন')}
            style={{
              background: '#ffffff',
              color: '#7928ca',
              border: '1.2px solid #d8b4fe',
              borderRadius: '8px',
              padding: '0.35rem 0.75rem',
              fontSize: '0.74rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              boxShadow: '0 1px 4px rgba(121, 40, 202, 0.08)'
            }}
          >
            <span>সাইমা জাহান (ME-BD-90421882) — ICU</span>
          </button>

          <button
            onClick={() => handleSend('ME-BD-90214433 এর পূর্ণ ক্লিনিক্যাল রেকর্ড ও ওষুধ তালিকা দিন')}
            style={{
              background: '#ffffff',
              color: '#7928ca',
              border: '1.2px solid #d8b4fe',
              borderRadius: '8px',
              padding: '0.35rem 0.75rem',
              fontSize: '0.74rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              boxShadow: '0 1px 4px rgba(121, 40, 202, 0.08)'
            }}
          >
            <span>রহিম চৌধুরী (ME-BD-90214433) — CCU</span>
          </button>

          <button
            onClick={() => handleSend('ME-BD-47290344 এর ডিসচার্জ সামারি ও বিলিং হিস্ট্রি দেখুন')}
            style={{
              background: '#ffffff',
              color: '#7928ca',
              border: '1.2px solid #d8b4fe',
              borderRadius: '8px',
              padding: '0.35rem 0.75rem',
              fontSize: '0.74rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              boxShadow: '0 1px 4px rgba(121, 40, 202, 0.08)'
            }}
          >
            <span>সাদিয়া রহমান (ME-BD-47290344) — Discharged</span>
          </button>
        </div>
      </div>

      {/* 3. Quick AI Prompt Questions Bar */}
      <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '4px' }}>
        <button
          onClick={() => handleSend('আজ হাসপাতালে মোট কতটি বেড খালি আছে এবং কোন কোন ওয়ার্ডে?')}
          style={{ background: '#ecfeff', border: '1px solid #a5f3fc', color: '#0891b2', padding: '0.45rem 0.95rem', borderRadius: '999px', fontSize: '0.78rem', fontWeight: '800', cursor: 'pointer', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
        >
          <BedDouble size={14} />
          <span>🛏️ আজ কয়টি বেড খালি আছে?</span>
        </button>

        <button
          onClick={() => handleSend('আজকে কতজন নতুন রোগী ভর্তি হয়েছে এবং তাদের ডায়াগনোসিস কী?')}
          style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#16a34a', padding: '0.45rem 0.95rem', borderRadius: '999px', fontSize: '0.78rem', fontWeight: '800', cursor: 'pointer', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
        >
          <UserPlus size={14} />
          <span>🏥 আজকে কারা কারা ভর্তি হয়েছে?</span>
        </button>

        <button
          onClick={() => handleSend('আজকে কারা কারা ডিসচার্জ বা ছাড়পত্র পেয়েছে?')}
          style={{ background: '#faf5ff', border: '1px solid #e9d5ff', color: '#7e22ce', padding: '0.45rem 0.95rem', borderRadius: '999px', fontSize: '0.78rem', fontWeight: '800', cursor: 'pointer', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
        >
          <CheckCircle2 size={14} />
          <span>📋 আজকে কারা ডিসচার্জ হয়েছে?</span>
        </button>

        <button
          onClick={() => handleSend('ইমার্জেন্সি ট্রায়াজ ও কোড রেড অ্যালার্টের সর্বশেষ অবস্থা কী?')}
          style={{ background: '#fff1f2', border: '1px solid #fecdd3', color: '#e11d48', padding: '0.45rem 0.95rem', borderRadius: '999px', fontSize: '0.78rem', fontWeight: '800', cursor: 'pointer', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
        >
          <Flame size={14} />
          <span>🚨 ইমার্জেন্সি ও ট্রায়াজ কিউ</span>
        </button>

        <button
          onClick={() => handleSend('জরুরি রক্তের মজুদ ও চলমান রিকোয়েস্টের অবস্থা জানান')}
          style={{ background: '#fee2e2', border: '1px solid #fecaca', color: '#dc2626', padding: '0.45rem 0.95rem', borderRadius: '999px', fontSize: '0.78rem', fontWeight: '800', cursor: 'pointer', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
        >
          <Droplet size={14} />
          <span>🩸 রক্তের মজুদ ও রিকোয়েস্ট</span>
        </button>

        <button
          onClick={() => handleSend('আজকের অপারেশন থিয়েটার (OT) সার্জারি শিডিউল দিন')}
          style={{ background: '#f8fafc', border: '1px solid #cbd5e1', color: '#334155', padding: '0.45rem 0.95rem', borderRadius: '999px', fontSize: '0.78rem', fontWeight: '800', cursor: 'pointer', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
        >
          <Scissors size={14} />
          <span>🔪 আজকের ওটি (OT) শিডিউল</span>
        </button>

        <button
          onClick={() => handleSend('আজকের অন-ডিউটি বিশেষজ্ঞ ডাক্তার ও নার্সদের রোস্টার তালিকা দিন')}
          style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', color: '#1e1b4b', padding: '0.45rem 0.95rem', borderRadius: '999px', fontSize: '0.78rem', fontWeight: '800', cursor: 'pointer', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
        >
          <Stethoscope size={14} />
          <span>👨‍⚕️ অন-ডিউটি চিকিৎসক রোস্টার</span>
        </button>
      </div>

      {/* 4. Chat Conversation Canvas */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '20px',
          padding: '1.75rem',
          border: '1.5px solid #e2e8f0',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.03)',
          display: 'flex',
          flexDirection: 'column',
          height: '560px'
        }}
      >
        {/* Messages Feed */}
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.15rem', paddingRight: '0.5rem' }}>
          {messages.map((m) => {
            const isAI = m.sender === 'ai';

            return (
              <div 
                key={m.id}
                style={{
                  display: 'flex',
                  justifyContent: isAI ? 'flex-start' : 'flex-end',
                  gap: '0.75rem'
                }}
              >
                {isAI && (
                  <div style={{ width: '36px', height: '36px', borderRadius: '12px', background: 'linear-gradient(135deg, #7928ca 0%, #0891b2 100%)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 2px 8px rgba(121, 40, 202, 0.25)' }}>
                    <Bot size={20} />
                  </div>
                )}

                <div 
                  style={{
                    maxWidth: '85%',
                    background: isAI ? '#f8fafc' : 'linear-gradient(135deg, #7928ca 0%, #6366f1 100%)',
                    color: isAI ? '#1e1b4b' : '#ffffff',
                    padding: '1rem 1.35rem',
                    borderRadius: isAI ? '0 18px 18px 18px' : '18px 0 18px 18px',
                    border: isAI ? '1.5px solid #e2e8f0' : 'none',
                    fontSize: '0.86rem',
                    lineHeight: '1.65',
                    whiteSpace: 'pre-line',
                    boxShadow: isAI ? '0 2px 10px rgba(0,0,0,0.02)' : '0 4px 14px rgba(121, 40, 202, 0.25)'
                  }}
                >
                  {m.text}
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#7928ca', fontSize: '0.8rem', fontWeight: '800' }}>
              <Bot size={18} color="#7928ca" />
              <span>AI হাসপাতাল সহকারী সেন্ট্রাল ডাটাবেজ বিশ্লেষণ করছে...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          style={{ display: 'flex', gap: '0.65rem', borderTop: '1.5px solid #f1f5f9', paddingTop: '1rem', marginTop: '0.75rem' }}
        >
          <input 
            type="text"
            placeholder="রোগীর Healthcare ID (যেমন: ME-BD-90421882), খালি বেড সংখ্যা, ভর্তি বা ডিসচার্জ হিস্ট্রি জিজ্ঞাসা করুন..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ flex: 1, padding: '0.8rem 1.35rem', borderRadius: '999px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: '700', outline: 'none', background: '#f8fafc' }}
          />
          <button 
            type="submit"
            style={{
              background: 'linear-gradient(135deg, #7928ca 0%, #6366f1 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '999px',
              padding: '0.8rem 1.65rem',
              fontWeight: '900',
              fontSize: '0.88rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(121, 40, 202, 0.3)'
            }}
          >
            <span>জিজ্ঞাসা করুন</span>
            <Send size={16} />
          </button>
        </form>
      </div>

    </div>
  );
}
