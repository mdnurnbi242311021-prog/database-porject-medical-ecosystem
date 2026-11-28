import React, { useState } from 'react';
import { 
  Bot, 
  Sparkles, 
  Send, 
  Droplet, 
  Flame, 
  CheckCircle2, 
  ShieldCheck, 
  AlertTriangle,
  Info,
  Heart,
  Calendar,
  Activity,
  Award,
  User,
  Clock,
  BookOpen,
  Volume2,
  Copy,
  Check
} from 'lucide-react';

export default function AIBloodAssistant({
  donors = [],
  bloodRequests = [],
  donorProfile,
  bloodCamps = []
}) {
  const [messages, setMessages] = useState([
    {
      id: '1',
      sender: 'ai',
      text: 'হ্যালো! আমি **"Medical Ecosystem AI Blood Assistant"** (ক্লিনিক্যাল ব্লাড ও পার্সোনাল ডোনার ইন্টেলিজেন্স ইঞ্জিন) 🩸\n\nআপনার **ব্যক্তিগত রক্তদান যোগ্যতা, পরবর্তী তারিখ ও ব্যাজ ট্র্যাকিং**, রক্তের গ্রুপ ম্যাচিং ও চার্ট, রক্তদানের স্বাস্থ্যবিধি, উপাদান ও প্লাটিলেট বিশ্লেষণ, দুর্লভ রক্তের গ্রুপ (যেমন Bombay Group), রোগব্যাধি (থ্যালাসেমিয়া, অ্যানিমিয়া, ডেঙ্গু) কিংবা যেকোনো রক্ত বিষয়ক তথ্যে আমি সাহায্য করতে প্রস্তুত।',
      time: 'এখনই'
    }
  ]);
  const [query, setQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [copiedId, setCopiedId] = useState(null);

  const activeDonors = donors.filter(d => d.availability === 'AVAILABLE');
  const activeRequests = bloodRequests.filter(r => r.status !== 'FULFILLED' && r.status !== 'CANCELLED');

  // User Profile calculations
  const user = donorProfile || {
    name: 'তানভীর আহমেদ',
    bloodGroup: 'O+',
    totalDonations: 4,
    badge: 'Silver Hero 🥈',
    lastDonationDate: '2026-05-19',
    lastDonationDateBn: '১৯ মে, ২০২৬',
    nextDonationDateBn: '১৭ আগস্ট, ২০২৬',
    healthCardId: 'ME-BD-89021443',
    availability: 'AVAILABLE',
    gender: 'পুরুষ'
  };

  // Safe donation date calculate
  const calculateEligibility = () => {
    try {
      const last = new Date(user.lastDonationDate || '2026-05-19');
      if (isNaN(last.getTime())) return { ready: true, daysLeft: 0, dateText: '১৭ আগস্ট, ২০২৬' };
      const intervalDays = user.gender?.includes('মহিলা') ? 120 : 90;
      const next = new Date(last);
      next.setDate(next.getDate() + intervalDays);
      const now = new Date();
      const diffTime = next.getTime() - now.getTime();
      const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      const ready = daysLeft <= 0;
      return {
        ready,
        daysLeft: Math.max(0, daysLeft),
        dateText: next.toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric' }),
        intervalDays
      };
    } catch {
      return { ready: true, daysLeft: 0, dateText: '১৭ আগস্ট, ২০২৬', intervalDays: 90 };
    }
  };

  const eligibility = calculateEligibility();

  // Comprehensive Clinical Blood Intelligence Knowledge Engine
  const generateBloodAIResponse = (input) => {
    const q = input.toLowerCase().trim();

    // =========================================================================
    // 1. PERSONAL USER CONTEXT & STATUS INQUIRIES
    // =========================================================================
    if (q.includes('আমার রক্তদানের যোগ্যতা') || q.includes('আমি কি এখন রক্ত দিতে পারব') || q.includes('আমার পরবর্তী রক্তদান') || q.includes('কত দিন বাকি') || q.includes('কবে রক্ত দিতে পারব') || q.includes('আমার এলিজিবিলিটি')) {
      return `👤 **আপনার ব্যক্তিগত রক্তদান যোগ্যতা ও শিডিউল রিপোর্ট (${user.name}):**\n\n` +
        `• **রক্তের গ্রুপ:** 🩸 **${user.bloodGroup}**\n` +
        `• **সর্বশেষ রক্তদান:** 📅 ${user.lastDonationDateBn || '১৯ মে, ২০২৬'}\n` +
        `• **রক্তদানের বিরতি নীতি:** ${eligibility.intervalDays} দিন (${user.gender || 'পুরুষ'})\n` +
        `• **পরবর্তী রক্তদানের সম্ভাব্য তারিখ:** 🎯 **${eligibility.dateText}**\n` +
        (eligibility.ready ? 
          `• **বর্তমান অবস্থা:** 🟢 **আপনি এখন সম্পূর্ণ প্রস্তুত ও রক্তদানের যোগ্য!** আপনার সুস্বাস্থ্য অন্য একটি জীবন বাঁচাতে পারে।\n` :
          `• **বর্তমান অবস্থা:** ⏳ এখনো **${eligibility.daysLeft} দিন** বাকি আছে। সম্পূর্ণ ৯০ দিন অতিক্রান্ত হলে আপনি পুনরায় দিতে পারবেন।\n`) +
        `• **ডিজিটাল হেলথকার্ড আইডি:** 🆔 \`${user.healthCardId || 'ME-BD-89021443'}\`\n` +
        `• **লাইভ এভেইল্যাবিলিটি:** ${user.availability === 'AVAILABLE' ? '🟢 প্রস্তুত (Available)' : '🟡 স্থগিত'}\n\n` +
        `💡 আপনার স্ট্যাটাস অন/অফ করতে ড্যাশবোর্ডের শীর্ষের টগল বাটনে ক্লিক করুন।`;
    }

    if (q.includes('আমার ব্যাজ') || q.includes('ব্যাজের নিয়ম') || q.includes('gold hero') || q.includes('silver hero') || q.includes('পরবর্তী ব্যাজ') || q.includes('অর্জিত ব্যাজ')) {
      const donations = user.totalDonations || 4;
      let nextBadge = '';
      let needed = 0;
      if (donations < 3) {
        nextBadge = 'Silver Hero 🥈 (৩ বার)';
        needed = 3 - donations;
      } else if (donations < 6) {
        nextBadge = 'Gold Lifesaver 🥇 (৬ বার)';
        needed = 6 - donations;
      } else if (donations < 10) {
        nextBadge = 'Platinum Legend 💎 (১০ বার)';
        needed = 10 - donations;
      } else {
        nextBadge = 'National Diamond Hero 👑 (১৫+ বার)';
        needed = 15 - donations;
      }

      return `🏅 **আপনার ডোনার ব্যাজ ও প্রগ্রেস স্ট্যাটাস:**\n\n` +
        `• **বর্তমান অর্জিত ব্যাজ:** **${user.badge || 'Silver Hero 🥈'}**\n` +
        `• **মোট সম্পন্ন রক্তদান:** **${donations} বার**\n` +
        `• **পরবর্তী লক্ষ্য ব্যাজ:** **${nextBadge}** (আর মাত্র **${Math.max(1, needed)} বার** রক্তদান প্রয়োজন!)\n\n` +
        `🏆 **ইকোসিস্টেম ব্যাজ র্যাঙ্কিং চার্ট:**\n` +
        `১. 🥉 **Bronze Donor:** ১-২ বার রক্তদান\n` +
        `২. 🥈 **Silver Hero:** ৩-৫ বার রক্তদান\n` +
        `৩. 🥇 **Gold Lifesaver:** ৬-৯ বার রক্তদান\n` +
        `৪. 💎 **Platinum Legend:** ১০-১৪ বার রক্তদান\n` +
        `৫. 👑 **National Diamond Hero:** ১৫+ বার রক্তদান\n\n` +
        `🎁 প্রতিটি রক্তদানের পর স্বাস্থ্য অধিদপ্তরের স্বীকৃতি সহ পয়েন্ট ও ডিজিটাল সার্টিফিকেট স্বয়ংক্রিয়ভাবে প্রোফাইলে যুক্ত হয়।`;
    }

    if (q.includes('সার্টিফিকেট') || q.includes('certificate') || q.includes('আমার প্রশংসাপত্র') || q.includes('ডাউনলোড')) {
      return `📜 **ডিজিটাল রক্তদান সার্টিফিকেট সংগ্রহ নির্দেশিকা:**\n\n` +
        `১. আপনার **${user.totalDonations || 4} বার** রক্তদানের প্রতিটি ট্রানজেকশনের জন্য DGHS ও Medical Ecosystem ভেরিফায়েড ডিজিটাল সার্টিফিকেট প্রস্তুত রয়েছে।\n` +
        `২. সার্টিফিকেট দেখতে বা PDF ডাউনলোড করতে বাম পাশের মেন্যু থেকে **"রক্তদানের ইতিহাস (History)"** ট্যাবে যান।\n` +
        `৩. সেখানে প্রতিটি রক্তদানের পাশে **"সার্টিফিকেট ডাউনলোড (PDF)"** বাটনে ক্লিক করুন।\n` +
        `৪. এই সার্টিফিকেটগুলোতে অফিশিয়াল ভেরিফিকেশন QR কোড ও ইউনিক ট্রানজেকশন হ্যাশ সংবলিত রয়েছে।`;
    }

    if (q.includes('আমার আইডি') || q.includes('স্বাস্থ্য কার্ড') || q.includes('health card') || q.includes('আইডি কার্ড')) {
      return `🆔 **আপনার ডিজিটাল রক্তদাতা কার্ড ও আইডি:**\n\n` +
        `• **ডোনারের নাম:** ${user.name}\n` +
        `• **হেলথকার্ড আইডি:** \`${user.healthCardId || 'ME-BD-89021443'}\`\n` +
        `• **রক্তের গ্রুপ:** 🩸 ${user.bloodGroup}\n` +
        `• **এনআইডি/মোবাইল ভেরিফিকেশন:** ✓ ১০০% ডিজিটালি ভেরিফায়েড\n` +
        `• **জরুরি যোগাযোগ:** 📞 ${user.phone || '01712-987654'}\n\n` +
        `💡 হাসপাতাল বা রক্তদান ক্যাম্পে এই আইডি প্রদর্শন করলে তাৎক্ষণিক পরিচয় ও স্বাস্থ্য রেকর্ড যাচাই করা সম্ভব।`;
    }

    // =========================================================================
    // 2. RARE BLOOD GROUPS, BOMBAY GROUP & EMERGENCY TRANSFUSION
    // =========================================================================
    if (q.includes('বোম্বে') || q.includes('bombay') || q.includes('গোল্ডেন ব্লাড') || q.includes('rh-null') || q.includes('বিরল রক্ত') || q.includes('দুর্লভ')) {
      return `🧬 **বোম্বে ব্লাড গ্রুপ ও অতি বিরল রক্তের গ্রুপ সম্পর্কিত বৈজ্ঞানিক তথ্য:**\n\n` +
        `১. **বোম্বে ব্লাড গ্রুপ (Bombay Blood Group - hh / Oh):**\n` +
        `   • ১৯৫২ সালে ভারতের মুম্বাইয়ে (বোম্বে) ড. ওয়াই এম ভেন্ডে প্রথম এটি আবিষ্কার করেন।\n` +
        `   • এদের লোহিত কণিকায় 'H অ্যান্টিজেন' থাকে না, ফলে এরা সাধারণ O+ বা O- রক্তও গ্রহণ করতে পারে না (মারাত্মক রিঅ্যাকশন হয়)।\n` +
        `   • এরা **শুধুমাত্র অন্য কোনো বোম্বে ব্লাড গ্রুপের ব্যক্তির রক্তই গ্রহণ করতে পারে**।\n` +
        `   • বিশ্বে প্রতি ১০ লাখে মাত্র ৪ জন এবং দক্ষিণ এশিয়ায় প্রতি ১০ হাজারে ১ জনের এই বিরল গ্রুপ দেখা যায়।\n\n` +
        `২. **গোল্ডেন ব্লাড (Rh-null):**\n` +
        `   • যাদের রক্তে কোনো প্রকার Rh অ্যান্টিজেন (মোট ৬১টি অ্যান্টিজেনের একটিও) থাকে না।\n` +
        `   • এটি বিশ্বের সবচেয়ে দুর্লভ রক্ত—গোটা বিশ্বে মাত্র ৫০ জনেরও কম মানুষের শরীরে এই রক্ত পাওয়া গেছে!\n\n` +
        `⚠️ *জরুরি প্রয়োজনে বোম্বে বা বিরল রক্তের জন্য জাতীয় রক্ত সঞ্চালন পরিষদ ও বিরল রক্তদাতা রেজিস্ট্রিতে যোগাযোগ করতে হয়।*`;
    }

    if (q.includes('আনক্রসম্যাচড') || q.includes('uncrossmatch') || q.includes('জরুরি এক্সিডেন্টে কোন রক্ত') || q.includes('এক্সিডেন্টে রক্ত') || q.includes('ট্রমা রক্ত')) {
      return `🚨 **জরুরি ট্রমা ও আনক্রসম্যাচড রক্ত সঞ্চালন প্রোটোকল (Emergency Transfusion):**\n\n` +
        `১. **লেভেল-১ ট্রমা ও অতিরিক্ত রক্তক্ষরণ:**\n` +
        `   • রোগীর ক্রস-ম্যাচিং করার জন্য ১৫-৩০ মিনিট সময় না থাকলে অবিলম্বে **O Negative (মহিলা ও শিশুদের ক্ষেত্রে)** অথবা **O Positive (প্রাপ্তবয়স্ক পুরুষদের ক্ষেত্রে)** প্যাকড রেড সেল দেওয়া হয়।\n` +
        `২. **ক্রস-ম্যাচিংয়ের গুরুত্ব:**\n` +
        `   • মেজর ক্রস-ম্যাচিং: রোগীর সিরাম + ডোনারের লোহিত রক্তকণিকা (অ্যাগ্লুটিনেশন পরীক্ষা)।\n` +
        `   • মাইনর ক্রস-ম্যাচিং: রোগীর লোহিত কণিকা + ডোনারের সিরাম।\n` +
        `৩. **ম্যাসিভ ট্রান্সফিউশন প্রোটোকল (MTP):**\n` +
        `   • ১:১:১ অনুপাতে PRBC : FFP : Platelets প্রদান করা হয় যাতে রক্তের জমাট বাঁধার ক্ষমতা ও অক্সিজেন পরিবহন বজায় থাকে।`;
    }

    // =========================================================================
    // 3. BLOOD COMPONENTS, APHERESIS & STORAGE SHELF LIFE
    // =========================================================================
    if (q.includes('কত দিন ভালো থাকে') || q.includes('মেয়াদ কত দিন') || q.includes('সংরক্ষণ') || q.includes('storage') || q.includes('shelf life') || q.includes('ব্লাড ব্যাংক সংরক্ষণ')) {
      return `❄️ **রক্ত ও এর উপাদানসমূহের সংরক্ষণ তাপমাত্রা ও মেয়াদকাল (Storage Guidelines):**\n\n` +
        `• 🩸 **হোল ব্লাড (Whole Blood):**\n` +
        `  - তাপমাত্রা: **২°C থেকে ৬°C** (CPDA-1 প্রিজারভেটিভ)\n` +
        `  - মেয়াদকাল: **৩৫ দিন**\n\n` +
        `• 🔴 **প্যাকড রেড সেলস (PRBC):**\n` +
        `  - তাপমাত্রা: **২°C থেকে ৬°C** (SAGM দ্রবণ)\n` +
        `  - মেয়াদকাল: **৪২ দিন**\n\n` +
        `• 🟡 **প্লাটিলেট কনসেনট্রেট (RDP / SDP):**\n` +
        `  - তাপমাত্রা: **২০°C থেকে ২৪°C** (কন্টিনিউয়াস অ্যাজিটেটরে সর্বদা নড়াচড়ায় রাখতে হয়)\n` +
        `  - মেয়াদকাল: মাত্র **৫ দিন**\n\n` +
        `• ❄️ **ফ্রেশ ফ্রোজেন প্লাজমা (FFP):**\n` +
        `  - তাপমাত্রা: **-১৮°C থেকে -৩০°C** বা তার নিচে\n` +
        `  - মেয়াদকাল: **১ বছর (১২ মাস)**\n\n` +
        `• 🧊 **ক্রায়োপ্রেসিপিটেট (Cryoprecipitate):**\n` +
        `  - তাপমাত্রা: **-১৮°C এর নিচে**\n` +
        `  - মেয়াদকাল: **১ বছর**`;
    }

    if (q.includes('অ্যাফেরেসিস') || q.includes('apheresis') || q.includes('sdp') || q.includes('rdp') || q.includes('সিঙ্গেল ডোনার প্লাটিলেট')) {
      return `🧪 **অ্যাফেরেসিস (Apheresis) ও প্লাটিলেট প্রস্তুত প্রণালী:**\n\n` +
        `১. **সিঙ্গেল ডোনার প্লাটিলেট (SDP - Apheresis):**\n` +
        `   • অ্যাফেরেসিস মেশিনের সাহায্যে একজন মাত্র রক্তদাতার শরীর থেকে রক্ত নিয়ে শুধু প্লাটিলেট রেখে বাকি রক্ত তৎক্ষণাৎ রক্তদাতার শরীরে ফিরিয়ে দেওয়া হয়।\n` +
        `   • একটি SDP ব্যাগ সাধারণ ৬-৮ ব্যাগ রক্তের প্লাটিলেটের সমতুল্য!\n` +
        `   • এতে রোগীর শরীরে অ্যান্টিবডি তৈরির ঝুঁকি অনেক কমে যায়।\n` +
        `   • রক্তদাতা প্রতি ১৫ দিন পর পর প্লাটিলেট দিতে পারেন।\n\n` +
        `২. **রেন্ডম ডোনার প্লাটিলেট (RDP):**\n` +
        `   • সাধারণ ১ ব্যাগ রক্ত সেন্ট্রিফিউজ করে সামান্য পরিমাণ প্লাটিলেট আলাদা করা হয়। রোগীর জন্য একসাথে ৪-৬ ব্যাগ RDP প্রয়োজন হয়।`;
    }

    // =========================================================================
    // 4. BLOOD DISEASES: THALASSEMIA, HEMOPHILIA, LEUKEMIA, DENGUE, ANEMIA
    // =========================================================================
    if (q.includes('থ্যালাসেমিয়া') || q.includes('thalassemia')) {
      return `🧬 **থ্যালাসেমিয়া রোগ ও রক্ত সঞ্চালন ব্যবস্থাপনা:**\n\n` +
        `১. **রোগের বিবরণ:** এটি একটি বংশগত রক্তের রোগ, যেখানে শরীরে পর্যাপ্ত ও কার্যকর হিমোগ্লোবিন তৈরি হতে পারে না।\n` +
        `২. **চিকিৎসা ও রক্তদান:**\n` +
        `   • থ্যালাসেমিয়া মেজর আক্রান্ত রোগীকে প্রতি ২ থেকে ৪ সপ্তাহ পর পর নিয়মিত **লিউকো-ফিল্টার্ড PRBC (Packed Red Cells)** রক্ত দিতে হয়।\n` +
        `৩. **আয়রন ওভারলোড ও চিলেশন:**\n` +
        `   • বারবার রক্ত নেওয়ার ফলে শরীরে অতিরিক্ত ক্ষতিকর আয়রন জমা হয়, যা হার্ট ও লিভারের ক্ষতি করে। তাই চিকিৎসকের পরামর্শে আয়রন চিলেশন ওষুধ (যেমন Deferasirox) নিয়মিত খেতে হয়।\n` +
        `৪. **প্রতিরোধ:**\n` +
        `   • বিয়ের পূর্বে বর ও কনের **Hb Electrophoresis (হিমোগ্লোবিন ইলেকট্রোফোরেসিস)** টেস্ট করিয়ে থ্যালাসেমিয়া বাহক কিনা তা নিশ্চিত হওয়া জরুরি।`;
    }

    if (q.includes('হিমোফিলিয়া') || q.includes('hemophilia')) {
      return `🩸 **হিমোফিলিয়া (Hemophilia) রোগ ও ক্লটিং ফ্যাক্টর:**\n\n` +
        `• **কারণ:** এটি রক্ত জমাট বাঁধার ফ্যাক্টরের ঘাটতিজনিত জন্মগত রোগ। আঘাত পেলে রক্তপাত সহজে বন্ধ হয় না।\n` +
        `• **ধরন:**\n` +
        `  - হিমোফিলিয়া-এ (Factor VIII এর ঘাটতি - ৮৫% ক্ষেত্রে)\n` +
        `  - হিমোফিলিয়া-বি (Factor IX এর ঘাটতি)\n` +
        `• **ব্যবস্থাপনা:** রক্তপাতের জরুরি মুহূর্তে ক্রায়োপ্রেসিপিটেট (Cryo), ফ্রেশ ফ্রোজেন প্লাজমা (FFP) বা ফ্যাক্টর কনসেনট্রেট ইনজেকশন দিতে হয়।`;
    }

    if (q.includes('ডেঙ্গু') || q.includes('dengue') || q.includes('প্লাটিলেট কমে') || q.includes('platelet drop')) {
      return `🦟 **ডেঙ্গু ফিভার ও প্লাটিলেট কাউন্ট সংক্রান্ত ক্লিনিক্যাল গাইডলাইন:**\n\n` +
        `• **স্বাভাবিক প্লাটিলেট মাত্রা:** ১,৫০,০০০ থেকে ৪,৫০,০০০ / mcL।\n` +
        `• **কখন প্লাটিলেট দিতে হবে?**\n` +
        `  - প্লাটিলেট **২০,০০০-এর নিচে নামলে** (রক্তক্ষরণের তীব্র ঝুঁকি থাকে)।\n` +
        `  - প্লাটিলেট ৫০,০০০-এর নিচে থাকা অবস্থায় মাড়ি, নাক, বমি বা মলের সাথে রক্তক্ষরণ (Bleeding manifestations) দেখা দিলে।\n` +
        `• **জরুরি করণীয়:**\n` +
        `  ১. রোগীকে প্রচুর তরল খাবার (ওরাল স্যালাইন, ডাবের পানি, সুপ, ফলের জুস) পান করান।\n` +
        `  ২. কোনো অবস্থাতেই অ্যাসপিরিন বা ব্যথানাশক NSAID ওষুধ খাওয়াবেন না (এতে রক্তক্ষরণ বাড়ে)।\n` +
        `  ৩. রক্তের গ্রুপ ম্যাচিং সম্পন্ন রক্তদাতা ও ব্লাড ব্যাংক প্রস্তুত রাখুন।`;
    }

    if (q.includes('হিমোগ্লোবিন বাড়া') || q.includes('অ্যানিমিয়া') || q.includes('রক্তস্বল্পতা') || q.includes('রক্ত বাড়ানোর খাবার') || q.includes('hemoglobin')) {
      return `🥗 **রক্তস্বল্পতা (Anemia) দূর করা ও হিমোগ্লোবিন বৃদ্ধির কার্যকর খাদ্যতালিকা:**\n\n` +
        `১. **আয়রন সমৃদ্ধ আমিষ:** খাসি বা গরুর কলিজা, ডিমের কুসুম, ছোট মাছ, মুরগির মাংস।\n` +
        `২. **সবজি ও শাক:** কচু শাক, লাল শাক, পালং শাক, বিটরুট, ব্রকলি, গাজর।\n` +
        `৩. **ফলমূল ও বাদাম:** ডালিম/বেদানা, আপেল, খেজুর, কিসমিস, কাজুবাদাম, কাঠবাদাম।\n` +
        `৪. **ভিটামিন-সি সমৃদ্ধ খাবার (খুবই জরুরি):** লেবু, আমলকি, পেয়ারা, কমলা—ভিটামিন সি অন্ত্রে আয়রন শোষণের ক্ষমতা বহুগুণ বাড়িয়ে দেয়।\n` +
        `৫. **বর্জনীয়:** খাবারের ঠিক পর পর চা বা কফি খাওয়া পরিহার করুন (ট্যানিন আয়রন শোষণে বাধা দেয়)।`;
    }

    // =========================================================================
    // 5. TTI SCREENING & LAB TESTS BEFORE TRANSFUSION
    // =========================================================================
    if (q.includes('টেস্ট') || q.includes('পরীক্ষা') || q.includes('স্ক্রিনিং') || q.includes('tti') || q.includes('ল্যাব টেস্ট') || q.includes('রক্তের পরীক্ষা')) {
      return `🧪 **রক্ত সঞ্চালনের পূর্বে ৫টি বাধ্যতামূলক বাধ্যতামূলক স্ক্রিনিং টেস্ট (DGHS ও WHO):**\n\n` +
        `১. **HIV 1 & 2:** এইডস ভাইরাস সংক্রমণ স্ক্রিনিং।\n` +
        `২. **Hepatitis B (HBsAg):** হেপাটাইটিস-বি লিভার ইনফেকশন।\n` +
        `৩. **Hepatitis C (Anti-HCV):** হেপাটাইটিস-সি লিভার ইনফেকশন।\n` +
        `৪. **Syphilis (VDRL / TPHA):** সিফিলিস ব্যাকটেরিয়া স্ক্রিনিং।\n` +
        `৫. **Malaria (MP):** ম্যালেরিয়া পরজীবী টেস্ট।\n\n` +
        `এছাড়াও **ABO & Rh গ্রুপিং** এবং রোগীর রক্তের সাথে ডোনারের রক্তের **মেজর ও মাইনর ক্রস-ম্যাচিং** সম্পন্ন করা বাধ্যতামূলক।`;
    }

    // =========================================================================
    // 6. LEGAL & ETHICAL GUIDELINES
    // =========================================================================
    if (q.includes('আইন') || q.includes('কেনাবেচা') || q.includes('টাকা দিয়ে রক্ত') || q.includes('রক্ত বিক্রি') || q.includes('আইনি')) {
      return `⚖️ **বাংলাদেশে রক্ত সঞ্চালন সংক্রান্ত আইন ও নৈতিক বিধিমালা:**\n\n` +
        `• **নিরাপদ রক্ত সঞ্চালন আইন ২০০২:** বাংলাদেশে বাণিজ্যিক উদ্দেশ্যে রক্ত কেনাবেচা বা পেশাদার রক্তদাতা ব্যবহার সম্পূর্ণ **আইনত নিষিদ্ধ ও দণ্ডনীয় অপরাধ**।\n` +
        `• রক্ত শুধুমাত্র স্বেচ্ছাসেবী রক্তদাতাদের কাছ থেকে বিনামূল্যে সংগ্রহ করতে হবে।\n` +
        `• ব্লাড ব্যাংকগুলো শুধুমাত্র স্ক্রিনিং, ব্যাগ, সংরক্ষণ ও ল্যাব প্রসেসিংয়ের অনুমোদিত খরচ চার্জ করতে পারে, রক্তের কোনো মূল্য নেওয়া যাবে না।`;
    }

    // =========================================================================
    // 7. SPECIFIC BLOOD GROUP DONOR SEARCH
    // =========================================================================
    const bgMatch = q.match(/\b(o\+|o-|a\+|a-|b\+|b-|ab\+|ab-)\b/i) || 
                    (q.includes('ও পজিটিভ') ? ['o+'] : null) || 
                    (q.includes('ও নেগেটিভ') ? ['o-'] : null) || 
                    (q.includes('এ পজিটিভ') ? ['a+'] : null) || 
                    (q.includes('বি পজিটিভ') ? ['b+'] : null) || 
                    (q.includes('এবি পজিটিভ') ? ['ab+'] : null);

    if (bgMatch && (q.includes('ডোনার') || q.includes('donor') || q.includes('খুঁজ') || q.includes('আছে') || q.includes('প্রাপ্যতা') || q.includes('লাগবে'))) {
      const targetGroup = bgMatch[0].toUpperCase().replace(' ', '');
      const matched = donors.filter(d => d.bloodGroup === targetGroup && d.availability === 'AVAILABLE');
      const allWithGroup = donors.filter(d => d.bloodGroup === targetGroup);

      return `🩸 **${targetGroup} রক্তের ডোনার প্রাপ্যতা রিপোর্ট:**\n\n` +
        `• **প্রস্তুত ভেরিফায়েড রক্তদাতা:** ${matched.length} জন (মোট নিবন্ধিত: ${allWithGroup.length} জন)\n` +
        (matched.length > 0 ? 
          `• **শীর্ষ ডোনারগণ:**\n` + matched.slice(0, 3).map((d, i) => `  ${i + 1}. **${d.name}** (📍 ${d.location || 'ঢাকা'}) - 📞 ${d.phone || '01711-XXXXXX'} [${d.badge || 'Verified'}]`).join('\n') :
          `• ⚠️ বর্তমানে প্রস্তুত কোনো ${targetGroup} ডোনার পাওয়া যায়নি। আপনি ড্যাশবোর্ড থেকে **"রক্তের অনুরোধ (Emergency Request)"** পাঠালে নিকটস্থ ডোনারদের ফোনে সরাসরি অ্যালার্ট পৌঁছাবে।\n`) +
        `\n\n💡 বিকল্প কম্প্যাটিবিলিটি দেখতে "ম্যাচিং চার্ট" জিজ্ঞাসা করুন।`;
    }

    // =========================================================================
    // 8. BLOOD GROUP COMPATIBILITY MATRIX
    // =========================================================================
    if (q.includes('কার রক্ত কে') || q.includes('কাকে রক্ত দিতে') || q.includes('কার থেকে নিতে') || q.includes('কম্প্যাটিবিলিটি') || q.includes('ম্যাচিং') || q.includes('compatibility') || q.includes('chart') || q.includes('ম্যাচ')) {
      return `🧬 **রক্তের গ্রুপ ম্যাচিং ও কম্প্যাটিবিলিটি চার্ট (Clinical Red Cell Matrix):**\n\n` +
        `• **O- (Universal Red Cell Donor):** সবাইকে দিতে পারে (O-, O+, A-, A+, B-, B+, AB-, AB+)। নিতে পারে শুধু O- থেকে।\n` +
        `• **O+ (Positive):** O+, A+, B+, AB+ কে দিতে পারে। রক্ত নিতে পারে O+, O- থেকে।\n` +
        `• **A+ (Positive):** A+, AB+ কে দিতে পারে। রক্ত নিতে পারে A+, A-, O+, O- থেকে।\n` +
        `• **A- (Negative):** A+, A-, AB+, AB- কে দিতে পারে। রক্ত নিতে পারে A-, O- থেকে।\n` +
        `• **B+ (Positive):** B+, AB+ কে দিতে পারে। রক্ত নিতে পারে B+, B-, O+, O- থেকে।\n` +
        `• **B- (Negative):** B+, B-, AB+, AB- কে দিতে পারে। রক্ত নিতে পারে B-, O- থেকে।\n` +
        `• **AB+ (Universal Recipient):** সবার রক্ত নিতে পারে। দিতে পারে শুধু AB+ কে।\n` +
        `• **AB- (Negative):** AB+, AB- কে দিতে পারে। রক্ত নিতে পারে AB-, A-, B-, O- থেকে।\n\n` +
        `⚠️ *রক্ত সঞ্চালনের পূর্বে ব্লাড ব্যাংকে বাধ্যতামূলকভাবে মেজর ও মাইনর ক্রস-ম্যাচিং সম্পন্ন করতে হবে।*`;
    }

    // =========================================================================
    // 9. ELIGIBILITY RULES
    // =========================================================================
    if (q.includes('যোগ্যতা') || q.includes('শর্ত') || q.includes('কে দিতে পারবে') || q.includes('eligib') || q.includes('বয়স') || q.includes('ওজন') || q.includes('হিমোগ্লোবিন')) {
      return `📋 **রক্তদানের আবশ্যিক ক্লিনিক্যাল যোগ্যতা ও শর্তাবলী (WHO & DGHS Standards):**\n\n` +
        `১. **বয়স:** ১৮ থেকে ৬০/৬৫ বছর (সুস্থ প্রাপ্তবয়স্ক)।\n` +
        `২. **ওজন:** ন্যূনতম ৫০ কেজি (১১০ পাউন্ড)।\n` +
        `৩. **হিমোগ্লোবিন লেভেল:** পুরুষদের ন্যূনতম ১২.৫ g/dL, মহিলাদের ন্যূনতম ১২.০ g/dL।\n` +
        `৪. **রক্তচাপ (BP):** সিস্টোলিক ১০০-১৪০ mmHg এবং ডায়াস্টোলিক ৬০-৯০ mmHg।\n` +
        `৫. **পালস ও তাপমাত্রা:** স্বাভাবিক পালস (৬০-১০০ bpm) এবং শরীরের তাপমাত্রা ৯৮.৬°F (জ্বরমুক্ত)।\n` +
        `৬. **রক্তদানের ব্যবধান:**\n` +
        `   • পুরুষ রক্তদাতা: প্রতি **৩ মাস (৯০ দিন)** পর পর।\n` +
        `   • মহিলা রক্তদাতা: প্রতি **৪ মাস (১২০ দিন)** পর পর।\n\n` +
        `✅ *রক্ত দেওয়ার আগে অবশ্যই পর্যাপ্ত পুষ্টিকর খাবার ও পানি পান করে আসতে হবে।*`;
    }

    // =========================================================================
    // 10. PRE & POST CARE
    // =========================================================================
    if (q.includes('আগে কি') || q.includes('পরে কি') || q.includes('প্রস্তুতি') || q.includes('যত্ন') || q.includes('খাবার') || q.includes('খাওয়')) {
      return `🥣 **রক্তদানের আগে ও পরের জরুরি স্বাস্থ্যবিধি ও যত্ন:**\n\n` +
        `🟢 **রক্তদানের পূর্বে করণীয়:**\n` +
        `১. আগের রাতে অন্তত ৭-৮ ঘণ্টার ভালো ঘুম নিশ্চিত করুন।\n` +
        `২. রক্তদানের ২-৩ ঘণ্টা আগে স্বাস্থ্যকর খাবার ও প্রচুর পানি/ফলের জুস পান করুন (কখনোই খালি পেটে রক্ত দেবেন না)।\n` +
        `৩. রক্তদানের অন্তত ৪ ঘণ্টা আগে থেকে ধূমপান পরিহার করুন।\n\n` +
        `🔴 **রক্তদানের পরে করণীয়:**\n` +
        `১. রক্তদানের পর অন্তত ১৫-২০ মিনিট বেডে শুয়ে বিশ্রাম নিন।\n` +
        `২. জুস, স্যালাইন বা হালকা নাস্তা গ্রহণ করুন।\n` +
        `৩. পরবর্তী ২৪ ঘণ্টায় অন্তত ৩-৪ লিটার পানি পান করুন।\n` +
        `৪. সেদিন কোনো ভারী ব্যায়াম, ওজন তোলা বা পরিশ্রমের কাজ করবেন না।\n` +
        `৫. সুঁই ফোটানোর ব্যান্ডেজটি ৪-৫ ঘণ্টা রাখুন।`;
    }

    // =========================================================================
    // 11. EMERGENCY REQUESTS
    // =========================================================================
    if (q.includes('emergency') || q.includes('urgent') || q.includes('জরুরি') || q.includes('অনুরোধ') || q.includes('চাহিদা')) {
      return `🚨 **লাইভ জরুরি রক্তের চাহিদা ট্র্যাকিং (${activeRequests.length} টি সক্রিয় রিকোয়েস্ট):**\n\n` +
        activeRequests.slice(0, 3).map((r, i) => 
          `${i + 1}. **${r.patientName}** (রক্তের গ্রুপ: **${r.bloodGroup}**) - প্রয়োজন: **${r.unitsNeeded} ব্যাগ**\n` +
          `   🏥 হাসপাতাল: ${r.hospital} (${r.department || 'Emergency'})\n` +
          `   ⚡ জরুরিত্ব: ${r.urgency} • নিশ্চিত: ${r.unitsConfirmed || 0}/${r.unitsNeeded} ব্যাগ`
        ).join('\n\n') +
        `\n\n📢 আপনি ডোনার হিসেবে যুক্ত থাকলে বা রক্তের অনুরোধ করতে চাইলে উপরের **"রক্তের অনুরোধ (Request Blood)"** বাটনে ক্লিক করুন।`;
    }

    // =========================================================================
    // DEFAULT ASSISTANT MENU
    // =========================================================================
    return `ধন্যবাদ আপনার স্বাস্থ্য জিজ্ঞাসার জন্য! 🩸\n\n` +
      `আমি Medical Ecosystem এর **AI Blood Intelligence Engine**। আমি নিম্নোক্ত যেকোনো বিষয়ে তাৎক্ষণিক সাহায্য করতে প্রস্তুত:\n\n` +
      `• 👤 **আমার রক্তদানের যোগ্যতা ও শিডিউল** ("আমি কি এখন রক্ত দিতে পারব?")\n` +
      `• 🏅 **আমার ডোনার ব্যাজ ও প্রগ্রেস** ("পরবর্তী ব্যাজের শর্ত কি?")\n` +
      `• 📜 **ডিজিটাল রক্তদান সার্টিফিকেট ও হেলথকার্ড আইডি**\n` +
      `• 🧬 **রক্তের গ্রুপ ম্যাচিং চার্ট ও বোম্বে গ্রুপ (Bombay Blood Group)**\n` +
      `• ❄️ **রক্ত ও প্লাটিলেট সংরক্ষণের তাপমাত্রা ও মেয়াদকাল**\n` +
      `• 🧪 **থ্যালাসেমিয়া, হিমোফিলিয়া ও ডেঙ্গুতে প্লাটিলেট প্রোটোকল**\n` +
      `• 🩸 **নির্দিষ্ট রক্তের গ্রুপ ডোনার সন্ধান ও কল অপশন**\n\n` +
      `দয়া করে আপনার সুনির্দিষ্ট প্রশ্নটি বাংলায় বা ইংরেজিতে লিখুন!`;
  };

  const handleSend = (textToSend) => {
    const q = textToSend || query;
    if (!q.trim()) return;

    setMessages(prev => [...prev, { id: `u-${Date.now()}`, sender: 'user', text: q, time: 'এখনই' }]);
    setQuery('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = generateBloodAIResponse(q);
      reply += `\n\n⚠️ *AI Decision Support: রক্তদান ও ক্রস-ম্যাচিংয়ের চূড়ান্ত সিদ্ধান্ত অনুমোদিত হাসপাতাল ব্লাড ব্যাংক ও চিকিৎসকের তত্ত্বাবধানে সম্পন্ন হওয়া আবশ্যক।*`;

      setMessages(prev => [...prev, { id: `ai-${Date.now()}`, sender: 'ai', text: reply, time: 'এখনই' }]);
      setIsTyping(false);
    }, 450);
  };

  // Pre-defined category prompts
  const categoryPrompts = {
    all: [
      { label: '👤 আমার রক্তদানের যোগ্যতা ও বাকি দিন', query: 'আমি কি এখন রক্ত দিতে পারব? আমার যোগ্যতা ও বাকি দিন হিসাব করুন' },
      { label: '🏅 আমার ডোনার ব্যাজ ও অগ্রগতি', query: 'আমার ডোনার ব্যাজ ও পরবর্তী ব্যাজের শর্ত দেখান' },
      { label: '🧬 রক্তের গ্রুপ ম্যাচিং চার্ট', query: 'রক্তের গ্রুপ ম্যাচিং ও কম্প্যাটিবিলিটি চার্ট দেখান' },
      { label: '❄️ রক্ত ও প্লাটিলেট কত দিন ভালো থাকে?', query: 'রক্ত ও প্লাটিলেট কত দিন ভালো থাকে এবং সংরক্ষণের নিয়ম কি?' },
      { label: '🦟 ডেঙ্গু রোগীর প্লাটিলেট ও রক্তের ব্যবহার', query: 'ডেঙ্গু রোগীর প্লাটিলেট কমে গেলে কি করণীয় এবং কখন রক্ত দিতে হয়?' },
      { label: '🧬 বোম্বে ব্লাড গ্রুপ ও বিরল রক্ত কি?', query: 'বোম্বে ব্লাড গ্রুপ কি এবং এরা কাদের রক্ত নিতে পারে?' }
    ],
    user: [
      { label: '👤 আমি কি এখন রক্ত দিতে পারব?', query: 'আমার রক্তদানের যোগ্যতা আছে কি না? পরবর্তী রক্তদানের তারিখ কবে?' },
      { label: '🏅 আমার ব্যাজ কীভাবে আপগ্রেড করব?', query: 'আমার বর্তমান ব্যাজ এবং Gold Hero হওয়ার শর্ত কি?' },
      { label: '📜 রক্তদানের ডিজিটাল সার্টিফিকেট', query: 'আমার রক্তদানের সার্টিফিকেট কীভাবে ডাউনলোড করব?' },
      { label: '🆔 আমার ডিজিটাল হেলথকার্ড ও ডোনার আইডি', query: 'আমার ডিজিটাল হেলথকার্ড আইডি ও ডোনার প্রোফাইল দেখান' }
    ],
    matching: [
      { label: '🧬 পূর্ণাঙ্গ ব্লাড গ্রুপ ম্যাচিং চার্ট', query: 'রক্তের গ্রুপ ম্যাচিং ও কম্প্যাটিবিলিটি চার্ট দেখান' },
      { label: '🩸 O- নেগেটিভ কেন সর্বজনীন রক্তদাতা?', query: 'O- রক্তদাতা কাকে কাকে রক্ত দিতে পারে এবং কার থেকে নিতে পারে?' },
      { label: '🩸 AB+ পজিটিভ সর্বজনীন গ্রহীতার নিয়ম', query: 'AB+ রক্ত কার কার রক্ত গ্রহণ করতে পারে?' },
      { label: '🧬 বোম্বে ব্লাড গ্রুপ (Bombay Blood Group)', query: 'বোম্বে ব্লাড গ্রুপ কি এবং এদের রক্তের বিশেষত্ব কি?' }
    ],
    rules: [
      { label: '📋 রক্তদানের আবশ্যিক যোগ্যতা ও বয়স', query: 'রক্তদানের আবশ্যিক ক্লিনিক্যাল যোগ্যতা ও শর্ত কি কি?' },
      { label: '🚫 কাদের জন্য রক্তদান সাময়িক বা স্থায়ী নিষেধ?', query: 'কারা রক্ত দিতে পারবে না বা সাময়িক নিষেধাজ্ঞা কি কি?' },
      { label: '🥣 রক্তদানের আগে ও পরের খাদ্যতালিকা ও যত্ন', query: 'রক্তদানের আগে ও পরে কি কি খাবার ও যত্ন নেওয়া উচিত?' },
      { label: '🥗 হিমোগ্লোবিন দ্রুত বৃদ্ধির উপায়', query: 'রক্তস্বল্পতা দূর করতে ও হিমোগ্লোবিন দ্রুত বাড়াতে কি খেতে হবে?' }
    ],
    medical: [
      { label: '❄️ রক্তের উপাদান ও সংরক্ষণের মেয়াদ', query: 'রক্তের বিভিন্ন উপাদান (PRBC, Platelet, FFP) কত দিন ভালো থাকে?' },
      { label: '🧪 সিঙ্গেল ডোনার প্লাটিলেট (SDP) অ্যাফেরেসিস', query: 'সিঙ্গেল ডোনার প্লাটিলেট (SDP) ও অ্যাফেরেসিস কি?' },
      { label: '🩸 থ্যালাসেমিয়া রোগীর রক্তের নিয়ম', query: 'থ্যালাসেমিয়া কি এবং থ্যালাসেমিয়া রোগীর রক্তের নিয়মাবলী কি?' },
      { label: '🩸 হিমোফিলিয়া ও ফ্যাক্টর ঘাটতি', query: 'হিমোফিলিয়া কি এবং এদের কি উপাদান দিতে হয়?' },
      { label: '🧪 রক্ত দেওয়ার আগে ৫টি ল্যাব টেস্ট', query: 'রক্ত সঞ্চালনের আগে কি কি ল্যাব টেস্ট ও স্ক্রিনিং করা বাধ্যতামূলক?' }
    ]
  };

  const currentPrompts = categoryPrompts[activeCategory] || categoryPrompts.all;

  const handleCopyText = (text, id) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      
      {/* 1. Header with Live Dynamic Profile Status */}
      <div 
        style={{
          background: 'linear-gradient(135deg, #ffffff 0%, #fff1f2 50%, #faf5ff 100%)',
          borderRadius: '18px',
          padding: '1.25rem 1.5rem',
          border: '1.5px solid #fecaca',
          boxShadow: '0 4px 16px rgba(239, 68, 68, 0.05)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.25rem' }}>
            <Sparkles size={16} color="#dc2626" />
            <span style={{ background: '#fee2e2', color: '#dc2626', border: '1px solid #fecaca', fontSize: '0.68rem', fontWeight: '900', padding: '0.1rem 0.45rem', borderRadius: '4px' }}>
              ক্লিনিক্যাল রক্ত ও ডোনার বিশেষজ্ঞ এআই
            </span>
            <span style={{ background: '#ecfdf5', color: '#059669', fontSize: '0.68rem', fontWeight: '800', padding: '0.08rem 0.4rem', borderRadius: '4px' }}>
              ● পার্সোনালাইজড লাইভ ইন্টেলিজেন্স
            </span>
          </div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1e1b4b', margin: '0.2rem 0 0' }}>
            Medical Ecosystem AI রক্ত সহকারী (Clinical Blood Copilot)
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.78rem', color: '#64748b' }}>
            আপনার ব্যক্তিগত রক্তদান ট্র্যাকিং, গ্রুপ ম্যাচিং, বিরল রক্তের গ্রুপ, ডেঙ্গু প্লাটিলেট ও ক্লিনিক্যাল নির্দেশিকা।
          </p>
        </div>

        {/* Live User Badge Snapshot */}
        <div style={{ background: '#ffffff', border: '1.2px solid #fed7aa', borderRadius: '12px', padding: '0.55rem 0.85rem', display: 'flex', alignItems: 'center', gap: '0.75rem', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#fee2e2', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '0.95rem' }}>
            {user.bloodGroup}
          </div>
          <div>
            <div style={{ fontSize: '0.82rem', fontWeight: '900', color: '#1e1b4b' }}>
              {user.name} ({user.badge || 'Silver Hero 🥈'})
            </div>
            <div style={{ fontSize: '0.68rem', color: eligibility.ready ? '#059669' : '#d97706', fontWeight: '800' }}>
              {eligibility.ready ? '🟢 রক্তদানে প্রস্তুত' : `⏳ আর ${eligibility.daysLeft} দিন পর যোগ্য`}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Interactive Category Tabs */}
      <div style={{ display: 'flex', gap: '0.35rem', overflowX: 'auto', paddingBottom: '2px' }}>
        {[
          { id: 'all', label: '✨ সকল তথ্য' },
          { id: 'user', label: '👤 আমার প্রোফাইল ও হিস্ট্রি' },
          { id: 'matching', label: '🧬 রক্তের গ্রুপ ও চার্ট' },
          { id: 'rules', label: '📋 যোগ্যতা ও স্বাস্থ্যবিধি' },
          { id: 'medical', label: '🧪 উপাদান ও রোগব্যাধি' }
        ].map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            style={{
              background: activeCategory === cat.id ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' : '#ffffff',
              color: activeCategory === cat.id ? '#ffffff' : '#334155',
              border: activeCategory === cat.id ? 'none' : '1.2px solid #cbd5e1',
              borderRadius: '999px',
              padding: '0.35rem 0.85rem',
              fontSize: '0.76rem',
              fontWeight: '800',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              boxShadow: activeCategory === cat.id ? '0 2px 8px rgba(239, 68, 68, 0.25)' : 'none'
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* 3. Quick Action Chips based on Category */}
      <div style={{ display: 'flex', gap: '0.45rem', overflowX: 'auto', paddingBottom: '4px' }}>
        {currentPrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(p.query)}
            style={{
              background: '#f8fafc',
              border: '1.2px solid #e2e8f0',
              color: '#1e1b4b',
              padding: '0.38rem 0.85rem',
              borderRadius: '999px',
              fontSize: '0.75rem',
              fontWeight: '800',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
            }}
          >
            <span>{p.label}</span>
          </button>
        ))}
      </div>

      {/* 4. Chat Messages Thread */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          padding: '1.5rem',
          border: '1.5px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
          display: 'flex',
          flexDirection: 'column',
          height: '560px'
        }}
      >
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', paddingRight: '0.5rem' }}>
          {messages.map(m => {
            const isAI = m.sender === 'ai';

            return (
              <div key={m.id} style={{ display: 'flex', justifyContent: isAI ? 'flex-start' : 'flex-end', gap: '0.65rem' }}>
                {isAI && (
                  <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 2px 6px rgba(239,68,68,0.25)' }}>
                    <Bot size={20} />
                  </div>
                )}

                <div 
                  style={{
                    maxWidth: '85%',
                    background: isAI ? '#f8fafc' : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                    color: isAI ? '#1e1b4b' : '#ffffff',
                    padding: '0.95rem 1.25rem',
                    borderRadius: isAI ? '0 16px 16px 16px' : '16px 0 16px 16px',
                    border: isAI ? '1.5px solid #e2e8f0' : 'none',
                    fontSize: '0.85rem',
                    lineHeight: '1.65',
                    whiteSpace: 'pre-line',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                    position: 'relative'
                  }}
                >
                  {m.text}

                  {isAI && (
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem', borderTop: '1px solid #e2e8f0', paddingTop: '0.35rem' }}>
                      <button
                        onClick={() => handleCopyText(m.text, m.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#64748b',
                          fontSize: '0.68rem',
                          fontWeight: '700',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}
                      >
                        {copiedId === m.id ? <Check size={12} color="#059669" /> : <Copy size={12} />}
                        <span>{copiedId === m.id ? 'কপি হয়েছে' : 'কপি করুন'}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#94a3b8', fontSize: '0.78rem' }}>
              <Bot size={16} color="#ef4444" />
              <span>AI রক্ত সহকারী তথ্য বিশ্লেষণ করছে...</span>
            </div>
          )}
        </div>

        {/* Input */}
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          style={{ display: 'flex', gap: '0.6rem', borderTop: '1px solid #f1f5f9', paddingTop: '0.85rem', marginTop: '0.5rem' }}
        >
          <input 
            type="text"
            placeholder="আপনার রক্তদান যোগ্যতা, ব্যাজ, গ্রুপের চার্ট, উপাদান বা রোগ সংক্রান্ত প্রশ্ন লিখুন..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ flex: 1, padding: '0.75rem 1.25rem', borderRadius: '999px', border: '1.5px solid #cbd5e1', fontSize: '0.86rem', outline: 'none' }}
          />
          <button 
            type="submit"
            style={{
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '999px',
              padding: '0.75rem 1.5rem',
              fontWeight: '900',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              boxShadow: '0 3px 10px rgba(239, 68, 68, 0.3)'
            }}
          >
            <span>জিজ্ঞাসা</span>
            <Send size={15} />
          </button>
        </form>
      </div>

    </div>
  );
}
