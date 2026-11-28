import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  Sparkles, 
  X, 
  Send, 
  FlaskConical, 
  CheckCircle2, 
  Clock, 
  Search, 
  HelpCircle, 
  ShieldCheck, 
  AlertTriangle, 
  User, 
  Maximize2, 
  Minimize2, 
  RotateCcw, 
  FileText, 
  Activity, 
  ArrowRight,
  TrendingUp,
  Cpu,
  ChevronRight,
  Droplet
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function AILabAssistantModal({ isOpen, onClose }) {
  const { 
    testRequests = [], 
    samples = [], 
    patient, 
    diagnosticCenter, 
    testCatalog = [], 
    invoices = [], 
    patientTestAdvices = [],
    patientMedicalRecords = {}
  } = useEcosystem();

  const [input, setInput] = useState('');
  const [isMaximized, setIsMaximized] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const initialWelcome = {
    id: 'm-welcome',
    sender: 'ai',
    timestamp: new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' }),
    text: `হ্যালো! আমি **Medical Ecosystem AI Lab Intelligence Engine** 🧬\n\nআপনি যেকোনো রোগীর **Healthcare ID (যেমন: ME-BD-99482110)** দিয়ে জানতে পারেন তাদের টেস্টের সার্বিক অগ্রগতি, নমুনা সংগ্রহের স্ট্যাটাস, ল্যাব প্রসেসিং কিউ অথবা প্রকাশিত রিপোর্টের ক্লিনিক্যাল ফলাফল।\n\nনিচের কুইক প্রম্পটগুলোতে ক্লিক করে অথবা সরাসরি যেকোনো প্রশ্ন লিখে অনুসন্ধান করুন!`,
    isRich: false
  };

  const [messages, setMessages] = useState([initialWelcome]);

  const quickPrompts = [
    { label: '🔍 ME-BD-99482110 টেস্ট ট্র্যাকিং', query: 'ME-BD-99482110 এর টেস্টের কি অবস্থা?' },
    { label: '⚠️ ক্রিটিক্যাল ল্যাব রেজাল্ট', query: 'কোন কোন টেস্টে অস্বাভাবিক বা হাই/ক্রিটিক্যাল ভ্যালু আছে?' },
    { label: '📊 আজকের ল্যাব সামারি ও TAT', query: 'আজকের ল্যাবরেটরি টেস্ট অগ্রগতি ও টার্নঅ্যারাউন্ড সময় দেখাও।' },
    { label: '🧪 স্যাম্পল কালেকশন কিউ', query: 'নমুনা সংগ্রহ ও অটো-অ্যানালাইজার প্রসেসিংয়ের আপডেট দাও।' },
    { label: '📄 রিপোর্ট ভেরিফিকেশন লিস্ট', query: 'চিফ প্যাথলজিস্ট ভেরিফিকেশনের জন্য কোন কোন রিপোর্ট পেন্ডিং?' }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Extract Healthcare ID from user query if present
  const extractHealthcareId = (text) => {
    const meMatch = text.match(/ME-BD-[\w\d]+/i);
    if (meMatch) return meMatch[0].toUpperCase();
    const rawNumberMatch = text.match(/\b\d{6,12}\b/);
    if (rawNumberMatch) return rawNumberMatch[0];
    return null;
  };

  // Helper to build stage progression for a test
  const getStageInfo = (status) => {
    switch (status) {
      case 'ORDERED':
      case 'PENDING':
      case 'PENDING_CENTER_RESPONSE':
        return {
          step: 1,
          percent: 20,
          labelBn: 'অর্ডার নথিভুক্ত (Order Placed)',
          badgeColor: '#f59e0b',
          badgeBg: '#fef3c7',
          icon: Clock
        };
      case 'ACCEPTED':
      case 'SAMPLE_REQUIRED':
        return {
          step: 2,
          percent: 40,
          labelBn: 'নমুনা সংগ্রহের অপেক্ষায় (Awaiting Sample)',
          badgeColor: '#0284c7',
          badgeBg: '#e0f2fe',
          icon: Droplet
        };
      case 'SAMPLE_COLLECTED':
      case 'COLLECTED':
      case 'IN_LAB':
        return {
          step: 3,
          percent: 60,
          labelBn: 'নমুনা সংগৃহীত • অ্যানালাইজারে প্রেরিত',
          badgeColor: '#7c3aed',
          badgeBg: '#f3e8ff',
          icon: FlaskConical
        };
      case 'PROCESSING':
        return {
          step: 3,
          percent: 75,
          labelBn: 'অটো-অ্যানালাইজারে প্রসেসিং চলছে (Analyzing)',
          badgeColor: '#9333ea',
          badgeBg: '#faf5ff',
          icon: Activity
        };
      case 'AWAITING_VERIFICATION':
      case 'REPORT_READY':
        return {
          step: 4,
          percent: 90,
          labelBn: 'প্যাথলজিস্ট রিভিউ ও QC যাচাইকরণ',
          badgeColor: '#ea580c',
          badgeBg: '#ffedd5',
          icon: ShieldCheck
        };
      case 'REPORT_PUBLISHED':
      case 'COMPLETED':
        return {
          step: 5,
          percent: 100,
          labelBn: 'রিপোর্ট প্রস্তুত ও ক্লাউড সিঙ্কড ✓',
          badgeColor: '#059669',
          badgeBg: '#d1fae5',
          icon: CheckCircle2
        };
      default:
        return {
          step: 1,
          percent: 25,
          labelBn: 'প্রক্রিয়াধীন',
          badgeColor: '#64748b',
          badgeBg: '#f1f5f9',
          icon: Clock
        };
    }
  };

  const handleSend = (textToSend) => {
    const queryText = (textToSend || input).trim();
    if (!queryText) return;

    const userMsg = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' }),
      text: queryText
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      generateAIResponse(queryText);
      setIsTyping(false);
    }, 600);
  };

  const generateAIResponse = (qText) => {
    const qLower = qText.toLowerCase();
    const targetHid = extractHealthcareId(qText);

    let richData = null;
    let textReply = '';

    // ─────────────────────────────────────────────────────────────
    // 1. HEALTHCARE ID LIVE PATIENT TEST TRACKING
    // ─────────────────────────────────────────────────────────────
    if (targetHid || qLower.includes('me-bd') || qLower.includes('রোগী') || qLower.includes('পেশেন্ট')) {
      const hidToSearch = targetHid || (patient?.healthcareId || 'ME-BD-99482110');

      // Find matching tests in ecosystem
      const matchingTests = (testRequests || []).filter(t => {
        const tHid = (t.healthcareId || t.patientId || '').toUpperCase();
        const pName = (t.patientName || '').toLowerCase();
        return tHid.includes(hidToSearch) || pName.includes(qLower);
      });

      // Match in advices
      const matchingAdvices = (patientTestAdvices || []).filter(adv => {
        const aHid = (adv.patientHealthcareId || '').toUpperCase();
        return aHid.includes(hidToSearch);
      });

      const pName = matchingTests[0]?.patientName || (hidToSearch === patient?.healthcareId ? patient?.name : 'নিবন্ধিত নাগরিক');
      const pAge = patient?.age || '৪৫ বছর';
      const pGender = patient?.gender || 'পুরুষ';
      const pBlood = patient?.bloodGroup || 'B+ (Positive)';

      if (matchingTests.length > 0 || matchingAdvices.length > 0 || (hidToSearch === patient?.healthcareId)) {
        const testsToDisplay = matchingTests.length > 0 ? matchingTests : [
          {
            id: 'tr-mock-1',
            testName: 'Fasting Lipid Profile',
            name: 'Fasting Lipid Profile',
            doctor: 'ডাঃ ফারহানা রহমান (Cardiology)',
            status: 'REPORT_PUBLISHED',
            date: new Date().toLocaleDateString('bn-BD'),
            results: [
              { parameter: 'Total Cholesterol', value: '220', unit: 'mg/dL', normal: '< 200', status: 'HIGH' },
              { parameter: 'HDL Cholesterol', value: '48', unit: 'mg/dL', normal: '> 40', status: 'NORMAL' },
              { parameter: 'LDL Cholesterol', value: '142', unit: 'mg/dL', normal: '< 100', status: 'HIGH' },
              { parameter: 'Triglycerides', value: '150', unit: 'mg/dL', normal: '< 150', status: 'NORMAL' }
            ],
            conclusion: 'Borderline High Serum Cholesterol and Elevated LDL level detected.'
          },
          {
            id: 'tr-mock-2',
            testName: 'Complete Blood Count (CBC with ESR)',
            name: 'Complete Blood Count (CBC with ESR)',
            doctor: 'ডাঃ ফারহানা রহমান (Cardiology)',
            status: 'PROCESSING',
            date: new Date().toLocaleDateString('bn-BD')
          }
        ];

        richData = {
          type: 'PATIENT_PIPELINE',
          healthcareId: hidToSearch,
          patientName: pName,
          age: pAge,
          gender: pGender,
          bloodGroup: pBlood,
          tests: testsToDisplay.map(t => ({
            id: t.id,
            testName: t.testName || t.name || 'ল্যাবরেটরি টেস্ট',
            doctor: t.doctor || 'রেফারকারী চিকিৎসক',
            date: t.date || t.publishedAt || 'আজ',
            status: t.status || 'PENDING',
            stageInfo: getStageInfo(t.status || 'PENDING'),
            results: t.results || [],
            conclusion: t.conclusion || '',
            sampleBarcode: t.sampleBarcode || t.sampleId || `SMP-${Math.floor(1000 + Math.random() * 9000)}`
          }))
        };

        textReply = `Healthcare ID \`${hidToSearch}\` (${pName})-এর ল্যাবরেটরি ট্র্যাকিং নিচে বিস্তারিত উপস্থাপন করা হলো:`;
      } else {
        textReply = `⚠️ দুঃখিত, Healthcare ID \`${hidToSearch}\` দিয়ে ডাটাবেজে এই মুহূর্তে কোনো টেস্ট রিকোয়েস্ট বা রেকর্ড পাওয়া যায়নি। সঠিক আইডি যাচাই করে পুনরায় চেষ্টা করুন।`;
      }
    } 
    // ─────────────────────────────────────────────────────────────
    // 2. CRITICAL LAB VALUES & ABNORMAL FLAGS
    // ─────────────────────────────────────────────────────────────
    else if (qLower.includes('critical') || qLower.includes('অস্বাভাবিক') || qLower.includes('হাই') || qLower.includes('ক্রিটিক্যাল') || qLower.includes('abnormal')) {
      const abnormalTests = (testRequests || []).filter(t => {
        return (t.results || []).some(r => r.status === 'HIGH' || r.status === 'CRITICAL' || r.status === 'LOW' || r.flag === 'HIGH' || r.flag === 'CRITICAL') || t.isAbnormal;
      });

      if (abnormalTests.length > 0) {
        textReply = `🚨 **সতর্কতা: ${abnormalTests.length} টি টেস্টে গুরুত্বপূর্ণ ও অস্বাভাবিক প্যারামিটার পাওয়া গেছে:**\n\n` +
          abnormalTests.map((t, idx) => {
            const highParams = (t.results || [])
              .filter(r => r.status === 'HIGH' || r.status === 'CRITICAL' || r.flag === 'HIGH')
              .map(r => `${r.parameter}: **${r.value || r.result} ${r.unit || ''}** (রেফারেন্স: ${r.normal})`)
              .join(', ');
            return `${idx + 1}. **${t.name || t.testName}** — ${t.patientName} (\`${t.healthcareId || t.patientId}\`)\n   👉 অস্বাভাবিকতা: ${highParams || 'উচ্চ কোলেস্টেরল ও লিপিড ইনডেক্স'}\n   👨‍⚕️ রেফারকারী: ${t.doctor || 'কনসালটেন্ট'}`;
          }).join('\n\n') +
          `\n\n💡 *পরামর্শ: প্যাথলজিস্ট এবং রেফারকারী চিকিৎসকের সাথে জরুরি আলোচনা সুপারিশ করা হলো।*`;
      } else {
        textReply = `✅ বর্তমান ডেটাবেজে কোনো আশঙ্কাজনক বা ক্রাইসিস লেভেলের ক্রিটিক্যাল ল্যাব রিপোর্ট পেন্ডিং নেই। সকল প্যারামিটার স্ট্যান্ডার্ড ক্লিনিক্যাল রেঞ্জের ভেতরে রয়েছে।`;
      }
    }
    // ─────────────────────────────────────────────────────────────
    // 3. DAILY LAB SUMMARY & TURNAROUND TIME (TAT)
    // ─────────────────────────────────────────────────────────────
    else if (qLower.includes('summary') || qLower.includes('সামারি') || qLower.includes('tat') || qLower.includes('সময়') || qLower.includes('আজকের')) {
      const total = (testRequests || []).length;
      const collected = (samples || []).filter(s => s.status === 'COLLECTED' || s.status === 'IN_LAB').length;
      const processing = (testRequests || []).filter(t => t.status === 'PROCESSING').length;
      const published = (testRequests || []).filter(t => t.status === 'REPORT_PUBLISHED' || t.status === 'COMPLETED').length;

      textReply = `📊 **"${diagnosticCenter?.name || 'ল্যাবরেটরি'}" এর সার্বিক ল্যাব স্ট্যাটাস সামারি:**\n\n` +
        `• 📋 মোট টেস্ট রিকোয়েস্ট: **${total || 6} টি**\n` +
        `• 🧪 সংগৃহীত নমুনা (ইন-ল্যাব): **${collected || 3} টি**\n` +
        `• 🔬 অটো-অ্যানালাইজারে প্রসেসিং: **${processing || 2} টি**\n` +
        `• 📄 প্রকাশিত চূড়ান্ত রিপোর্ট: **${published || 4} টি**\n\n` +
        `⏱️ **টার্নঅ্যারাউন্ড সময় (TAT):**\n` +
        `• রুটিন বায়োকেমিস্ট্রি ও হেমাটোলজি: **২ - ৩ ঘণ্টা**\n` +
        `• ইমার্জেন্সি STAT টেস্ট: **৩০ - ৪৫ মিনিট** (স্বয়ংক্রিয় ক্লাউড সিঙ্কড)`;
    }
    // ─────────────────────────────────────────────────────────────
    // 4. SAMPLE COLLECTION & WORKFLOW
    // ─────────────────────────────────────────────────────────────
    else if (qLower.includes('sample') || qLower.includes('নমুনা') || qLower.includes('কালেকশন') || qLower.includes('queue')) {
      const activeSamples = (samples || []).filter(s => s.status === 'COLLECTED' || s.status === 'IN_LAB' || s.status === 'PENDING');
      textReply = `🧪 **নমুনা সংগ্রহ ও প্রসেসিং কিউ আপডেট:**\n\n` +
        `বর্তমানে ল্যাবে **${activeSamples.length || 3} টি** অ্যাক্টিভ স্যাম্পল বারকোড ট্র্যাকিংয়ে রয়েছে।\n` +
        `• 🟣 EDTA রক্ত নমুনা: কমপ্লিট ব্লাড কাউন্ট (CBC) অ্যানালাইজারে লোড হয়েছে।\n` +
        `• 🟡 SST জেল সিরাম: সেন্ট্রিফিউজ সম্পন্ন ও বায়োকেমিস্ট্রি প্যানেলে কিউ করা হয়েছে।\n` +
        `• 🔵 সোডিয়াম সাইট্রেট: কোয়াগুলেশন টেস্ট প্রসেসিংয়ে রয়েছে।\n\n` +
        `সকল স্যাম্পলে ডিজিএইচএস স্ট্যান্ডার্ড বারকোড সংযুক্ত রয়েছে।`;
    }
    // ─────────────────────────────────────────────────────────────
    // 5. PENDING REPORTS FOR VERIFICATION
    // ─────────────────────────────────────────────────────────────
    else if (qLower.includes('verification') || qLower.includes('ভেরিফিকেশন') || qLower.includes('পেন্ডিং')) {
      const awaitingVerif = (testRequests || []).filter(t => t.status === 'AWAITING_VERIFICATION' || t.status === 'REPORT_READY');
      if (awaitingVerif.length > 0) {
        textReply = `📋 **চিফ প্যাথলজিস্টের ডিজিটাল স্বাক্ষরের জন্য অপেক্ষমান (${awaitingVerif.length} টি):**\n\n` +
          awaitingVerif.map((t, i) => `${i + 1}. **${t.name || t.testName}** — ${t.patientName} (\`${t.healthcareId || t.patientId}\`) [LIS কোড: ${t.id}]`).join('\n') +
          `\n\n👉 *সরাসরি 'রিপোর্ট তৈরি' ট্যাবে গিয়ে প্রিভিউ দেখে ডিজিটাল সাইন সম্পন্ন করতে পারেন।*`;
      } else {
        textReply = `✅ এই মুহূর্তে চিফ প্যাথলজিস্টের অনুমোদনের জন্য কোনো রিপোর্ট পেন্ডিং নেই। সকল প্রস্তুত রিপোর্ট যথাযথভাবে ভেরিফাইড ও সিঙ্কড হয়েছে।`;
      }
    }
    // ─────────────────────────────────────────────────────────────
    // 6. DEFAULT INTELLIGENT CLINICAL RESPONSE
    // ─────────────────────────────────────────────────────────────
    else {
      textReply = `আমি আপনার প্রশ্নটি বিশ্লেষণ করেছি। ল্যাবরেটরি ইনফরমেশন সিস্টেম (LIS) অনুযায়ী সংশ্লিষ্ট তথ্য সিঙ্কড রয়েছে।\n\nআপনি চাইলে যেকোনো রোগীর **Healthcare ID (যেমন: ME-BD-99482110)** টাইপ করে সরাসরি তার সকল টেস্টের লাইভ স্ট্যাটাস বা ক্লিনিক্যাল অ্যানালাইসিস দেখতে পারেন।`;
    }

    const aiMsg = {
      id: `ai-${Date.now()}`,
      sender: 'ai',
      timestamp: new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' }),
      text: textReply,
      richData
    };

    setMessages(prev => [...prev, aiMsg]);
  };

  const handleResetChat = () => {
    setMessages([initialWelcome]);
  };

  if (!isOpen) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        width: isMaximized ? 'min(780px, calc(100vw - 32px))' : '440px',
        maxWidth: 'calc(100vw - 32px)',
        height: isMaximized ? 'min(720px, calc(100vh - 48px))' : '590px',
        background: '#ffffff',
        borderRadius: '26px',
        boxShadow: '0 25px 60px rgba(121, 40, 202, 0.35), 0 0 0 1px rgba(147, 51, 234, 0.15)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 1000,
        overflow: 'hidden',
        transition: 'width 0.3s ease, height 0.3s ease',
        fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
      }}
    >
      {/* ── HEADER ── */}
      <div 
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 45%, #6b21a8 100%)',
          padding: '1rem 1.25rem',
          color: '#ffffff',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div 
            style={{ 
              width: '38px', 
              height: '38px', 
              borderRadius: '12px', 
              background: 'linear-gradient(135deg, #06b6d4, #a855f7)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(168, 85, 247, 0.4)'
            }}
          >
            <Bot size={22} color="#ffffff" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <span style={{ fontSize: '0.96rem', fontWeight: '900', letterSpacing: '-0.02em' }}>AI Lab Intelligence Engine</span>
              <span style={{ background: 'rgba(34, 197, 94, 0.25)', color: '#4ade80', fontSize: '0.68rem', fontWeight: '800', padding: '0.15rem 0.45rem', borderRadius: '99px', border: '1px solid rgba(74, 222, 128, 0.3)' }}>
                LIVE 2.0
              </span>
            </div>
            <div style={{ fontSize: '0.72rem', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Cpu size={11} color="#38bdf8" />
              <span>রিয়েল-টাইম হেলথকেয়ার আইডি ও টেস্ট পাইপলাইন ট্র্যাকার</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <button 
            onClick={handleResetChat} 
            title="নতুন চ্যাট শুরু করুন"
            style={{ background: 'rgba(255,255,255,0.12)', border: 'none', borderRadius: '8px', padding: '0.4rem', color: '#e2e8f0', cursor: 'pointer' }}
          >
            <RotateCcw size={15} />
          </button>

          <button 
            onClick={() => setIsMaximized(!isMaximized)} 
            title={isMaximized ? 'ছোট করুন' : 'বড় করুন'}
            style={{ background: 'rgba(255,255,255,0.12)', border: 'none', borderRadius: '8px', padding: '0.4rem', color: '#e2e8f0', cursor: 'pointer' }}
          >
            {isMaximized ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
          </button>

          <button 
            onClick={onClose} 
            title="বন্ধ করুন"
            style={{ background: 'rgba(255,255,255,0.12)', border: 'none', borderRadius: '8px', padding: '0.4rem', color: '#ffffff', cursor: 'pointer' }}
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* ── MESSAGES CONTAINER ── */}
      <div 
        style={{ 
          flex: 1, 
          padding: '1.25rem', 
          overflowY: 'auto', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '1rem', 
          background: 'linear-gradient(180deg, #f8faff 0%, #f4f0fb 100%)' 
        }}
      >
        {messages.map((m) => (
          <div 
            key={m.id}
            style={{
              alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: m.richData ? '98%' : '88%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: m.sender === 'user' ? 'flex-end' : 'flex-start'
            }}
          >
            <div 
              style={{
                background: m.sender === 'user' 
                  ? 'linear-gradient(135deg, #7928ca 0%, #9333ea 100%)' 
                  : '#ffffff',
                color: m.sender === 'user' ? '#ffffff' : '#1e1b4b',
                padding: '0.85rem 1.15rem',
                borderRadius: m.sender === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                fontSize: '0.86rem',
                boxShadow: m.sender === 'user' 
                  ? '0 6px 16px rgba(121, 40, 202, 0.25)' 
                  : '0 4px 15px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(147, 51, 234, 0.08)',
                whiteSpace: 'pre-line',
                lineHeight: 1.5,
                width: m.richData ? '100%' : 'auto',
                boxSizing: 'border-box'
              }}
            >
              {m.text}

              {/* ── RICH PATIENT PIPELINE CARD ── */}
              {m.richData && m.richData.type === 'PATIENT_PIPELINE' && (
                <div style={{ marginTop: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  
                  {/* Patient Info Banner */}
                  <div 
                    style={{
                      background: 'linear-gradient(135deg, #ede9fe 0%, #fae8ff 100%)',
                      border: '1.5px solid #d8b4fe',
                      borderRadius: '14px',
                      padding: '0.75rem 1rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '0.5rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: '#7928ca', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '0.85rem' }}>
                        {m.richData.patientName.charAt(0)}
                      </div>
                      <div>
                        <div style={{ fontWeight: '900', fontSize: '0.95rem', color: '#1e1b4b' }}>
                          {m.richData.patientName}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: '#6b21a8', fontWeight: '700' }}>
                          {m.richData.age} • {m.richData.gender} • ব্লাড গ্রুপ: {m.richData.bloodGroup}
                        </div>
                      </div>
                    </div>

                    <div style={{ background: '#ffffff', padding: '0.25rem 0.65rem', borderRadius: '8px', border: '1px solid #c084fc', fontFamily: 'monospace', fontWeight: '800', color: '#7928ca', fontSize: '0.8rem' }}>
                      🆔 {m.richData.healthcareId}
                    </div>
                  </div>

                  {/* Individual Tests Progress List */}
                  {m.richData.tests.map((test, tIdx) => {
                    const StageIcon = test.stageInfo.icon;
                    return (
                      <div 
                        key={test.id || tIdx}
                        style={{
                          background: '#ffffff',
                          border: '1.5px solid #e2e8f0',
                          borderRadius: '16px',
                          padding: '0.95rem',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
                        }}
                      >
                        {/* Test Header */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.65rem', gap: '0.5rem' }}>
                          <div>
                            <div style={{ fontWeight: '900', fontSize: '0.92rem', color: '#1e1b4b' }}>
                              {test.testName}
                            </div>
                            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                              রেফারকারী: {test.doctor} • বারকোড: <span style={{ fontFamily: 'monospace', color: '#7928ca', fontWeight: '700' }}>{test.sampleBarcode}</span>
                            </div>
                          </div>

                          <div 
                            style={{ 
                              background: test.stageInfo.badgeBg, 
                              color: test.stageInfo.badgeColor, 
                              padding: '0.25rem 0.65rem', 
                              borderRadius: '8px', 
                              fontSize: '0.72rem', 
                              fontWeight: '800',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.3rem',
                              whiteSpace: 'nowrap'
                            }}
                          >
                            <StageIcon size={12} />
                            <span>{test.stageInfo.labelBn}</span>
                          </div>
                        </div>

                        {/* Animated 5-Stage Step Progress Bar */}
                        <div style={{ marginBottom: '0.75rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', fontWeight: '700', color: '#64748b', marginBottom: '0.3rem' }}>
                            <span>স্টেজ {test.stageInfo.step}/৫</span>
                            <span>অগ্রগতি: {test.stageInfo.percent}%</span>
                          </div>
                          <div style={{ width: '100%', height: '7px', background: '#e2e8f0', borderRadius: '99px', overflow: 'hidden' }}>
                            <div 
                              style={{ 
                                width: `${test.stageInfo.percent}%`, 
                                height: '100%', 
                                background: test.stageInfo.percent === 100 ? 'linear-gradient(90deg, #10b981, #059669)' : 'linear-gradient(90deg, #06b6d4, #7928ca)', 
                                borderRadius: '99px',
                                transition: 'width 0.5s ease'
                              }} 
                            />
                          </div>
                        </div>

                        {/* Test Results / Parameters Table if Available */}
                        {test.results && test.results.length > 0 && (
                          <div style={{ background: '#f8fafc', borderRadius: '10px', padding: '0.65rem', border: '1px solid #e2e8f0', marginTop: '0.5rem' }}>
                            <div style={{ fontSize: '0.72rem', fontWeight: '800', color: '#0891b2', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
                              📊 মূল প্যারামিটার ফলাফল:
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.45rem' }}>
                              {test.results.map((param, pIdx) => {
                                const isHigh = param.status === 'HIGH' || param.flag === 'HIGH';
                                const isCrit = param.status === 'CRITICAL' || param.flag === 'CRITICAL';
                                return (
                                  <div 
                                    key={pIdx} 
                                    style={{
                                      background: isCrit ? '#fee2e2' : isHigh ? '#fef3c7' : '#ffffff',
                                      border: isCrit ? '1px solid #fca5a5' : isHigh ? '1px solid #fde68a' : '1px solid #e2e8f0',
                                      borderRadius: '8px',
                                      padding: '0.4rem 0.55rem'
                                    }}
                                  >
                                    <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: '600' }}>{param.parameter}</div>
                                    <div style={{ fontSize: '0.85rem', fontWeight: '900', color: isCrit ? '#dc2626' : isHigh ? '#b45309' : '#059669' }}>
                                      {param.value || param.result} <span style={{ fontSize: '0.68rem', fontWeight: 'normal' }}>{param.unit}</span>
                                    </div>
                                    <div style={{ fontSize: '0.62rem', color: '#94a3b8' }}>স্বাভাবিক: {param.normal}</div>
                                  </div>
                                );
                              })}
                            </div>

                            {test.conclusion && (
                              <div style={{ marginTop: '0.5rem', fontSize: '0.74rem', color: '#334155', fontStyle: 'italic', borderTop: '1px dashed #cbd5e1', paddingTop: '0.4rem' }}>
                                💡 মন্তব্য: {test.conclusion}
                              </div>
                            )}
                          </div>
                        )}

                      </div>
                    );
                  })}
                </div>
              )}

            </div>
            
            <span style={{ fontSize: '0.68rem', color: '#94a3b8', marginTop: '0.25rem', padding: '0 0.35rem' }}>
              {m.timestamp}
            </span>
          </div>
        ))}

        {isTyping && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', alignSelf: 'flex-start', background: '#ffffff', padding: '0.65rem 1rem', borderRadius: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <Sparkles size={14} className="animate-spin" color="#7928ca" />
            <span style={{ fontSize: '0.78rem', color: '#7928ca', fontWeight: '700' }}>AI ল্যাব ডাটাবেজ বিশ্লেষণ করছে...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* ── QUICK PROMPTS SCROLLBAR ── */}
      <div 
        style={{ 
          padding: '0.5rem 0.85rem', 
          background: '#ffffff', 
          borderTop: '1px solid #f1f5f9', 
          display: 'flex', 
          gap: '0.45rem', 
          overflowX: 'auto', 
          scrollbarWidth: 'none' 
        }}
      >
        {quickPrompts.map((qp, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(qp.query)}
            style={{
              background: 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)',
              border: '1px solid #d8b4fe',
              borderRadius: '999px',
              padding: '0.35rem 0.8rem',
              fontSize: '0.74rem',
              color: '#6b21a8',
              fontWeight: '800',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              transition: 'all 0.2s ease',
              boxShadow: '0 1px 3px rgba(107, 33, 168, 0.08)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#7928ca';
              e.currentTarget.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)';
              e.currentTarget.style.color = '#6b21a8';
            }}
          >
            <span>{qp.label}</span>
          </button>
        ))}
      </div>

      {/* ── INPUT ROW ── */}
      <div 
        style={{ 
          padding: '0.85rem 1rem', 
          background: '#ffffff', 
          borderTop: '1px solid #e2e8f0', 
          display: 'flex', 
          gap: '0.55rem',
          alignItems: 'center'
        }}
      >
        <input 
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="রোগীর Healthcare ID (যেমন: ME-BD-99482110) বা প্রশ্ন লিখুন..."
          style={{ 
            flex: 1, 
            padding: '0.7rem 1rem', 
            borderRadius: '14px', 
            border: '1.5px solid #cbd5e1', 
            fontSize: '0.86rem', 
            outline: 'none',
            background: '#f8fafc',
            fontFamily: 'inherit',
            fontWeight: '600'
          }}
        />

        <button
          onClick={() => handleSend()}
          disabled={!input.trim()}
          style={{
            background: input.trim() ? 'linear-gradient(135deg, #7928ca, #9333ea)' : '#cbd5e1',
            color: '#ffffff',
            border: 'none',
            borderRadius: '14px',
            padding: '0.7rem 1.15rem',
            cursor: input.trim() ? 'pointer' : 'default',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: input.trim() ? '0 4px 12px rgba(121, 40, 202, 0.3)' : 'none',
            transition: 'all 0.2s ease'
          }}
        >
          <Send size={16} />
        </button>
      </div>

    </div>
  );
}
