import React, { useState } from 'react';
import { 
  X, 
  Bot, 
  Sparkles, 
  Send, 
  Droplet, 
  Flame, 
  Heart, 
  CheckCircle2, 
  AlertTriangle,
  Award,
  Calendar,
  User,
  ShieldCheck,
  Clock,
  Copy,
  Check
} from 'lucide-react';

export default function AIBloodModal({ 
  isOpen, 
  onClose, 
  donors = [], 
  bloodRequests = [], 
  donorProfile, 
  bloodCamps = [] 
}) {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([
    {
      id: '1',
      sender: 'ai',
      text: 'হ্যালো! আমি **"Medical Ecosystem AI Blood Assistant"** (ক্লিনিক্যাল ব্লাড ও পার্সোনাল ডোনার এআই) 🩸\n\nআপনার **ব্যক্তিগত রক্তদান যোগ্যতা, পরবর্তী তারিখ ও ব্যাজ**, রক্তের গ্রুপ ম্যাচিং ও চার্ট, রক্তদানের স্বাস্থ্যবিধি, উপাদান ও প্লাটিলেট বিশ্লেষণ, দুর্লভ রক্ত (যেমন Bombay Group), রোগব্যাধি (থ্যালাসেমিয়া, ডেঙ্গু) কিংবা যেকোনো রক্ত বিষয়ক তথ্যে আমি তাৎক্ষণিক সাহায্য করতে প্রস্তুত।',
      time: 'এখনই'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  if (!isOpen) return null;

  const activeDonors = donors.filter(d => d.availability === 'AVAILABLE');
  const activeRequests = bloodRequests.filter(r => r.status !== 'FULFILLED' && r.status !== 'CANCELLED');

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

  const generateBloodAIResponse = (input) => {
    const q = input.toLowerCase().trim();

    // 1. Personal Eligibility & Schedule
    if (q.includes('আমার রক্তদানের যোগ্যতা') || q.includes('আমি কি এখন রক্ত দিতে পারব') || q.includes('আমার পরবর্তী রক্তদান') || q.includes('কত দিন বাকি') || q.includes('কবে রক্ত দিতে পারব')) {
      return `👤 **আপনার ব্যক্তিগত রক্তদান যোগ্যতা ও শিডিউল (${user.name}):**\n\n` +
        `• **রক্তের গ্রুপ:** 🩸 **${user.bloodGroup}**\n` +
        `• **সর্বশেষ রক্তদান:** 📅 ${user.lastDonationDateBn || '১৯ মে, ২০২৬'}\n` +
        `• **পরবর্তী রক্তদানের সম্ভাব্য তারিখ:** 🎯 **${eligibility.dateText}**\n` +
        (eligibility.ready ? 
          `• **বর্তমান অবস্থা:** 🟢 **আপনি এখন সম্পূর্ণ প্রস্তুত ও রক্তদানের যোগ্য!**\n` :
          `• **বর্তমান অবস্থা:** ⏳ এখনো **${eligibility.daysLeft} দিন** বাকি আছে।\n`) +
        `• **ডিজিটাল হেলথকার্ড আইডি:** \`${user.healthCardId || 'ME-BD-89021443'}\``;
    }

    // 2. Badges
    if (q.includes('আমার ব্যাজ') || q.includes('ব্যাজের নিয়ম') || q.includes('gold hero') || q.includes('পরবর্তী ব্যাজ')) {
      return `🏅 **আপনার ডোনার ব্যাজ ও প্রগ্রেস স্ট্যাটাস:**\n\n` +
        `• **বর্তমান ব্যাজ:** **${user.badge || 'Silver Hero 🥈'}**\n` +
        `• **মোট সম্পন্ন রক্তদান:** **${user.totalDonations || 4} বার**\n` +
        `• **পরবর্তী লক্ষ্য:** Gold Lifesaver 🥇 (৬ বার - আর মাত্র ২ বার রক্তদান প্রয়োজন!)\n\n` +
        `🏆 **ব্যাজ তালিকা:** Bronze (১-২) • Silver (৩-৫) • Gold (৬-৯) • Platinum (১০+)`;
    }

    // 3. Rare blood groups / Bombay Group
    if (q.includes('বোম্বে') || q.includes('bombay') || q.includes('গোল্ডেন ব্লাড') || q.includes('rh-null')) {
      return `🧬 **বোম্বে ব্লাড গ্রুপ (Bombay Blood Group - hh) সম্পর্কিত তথ্য:**\n\n` +
        `• এটি একটি অতি বিরল রক্তের গ্রুপ, যাতে H অ্যান্টিজেন থাকে না।\n` +
        `• বোম্বে গ্রুপের রোগীরা সাধারণ O- বা O+ রক্তও নিতে পারে না; এরা **শুধুমাত্র অন্য বোম্বে গ্রুপের রক্তই গ্রহণ করতে পারে**।\n` +
        `• দক্ষিণ এশিয়ায় প্রতি ১০ হাজারে ১ জনের এই রক্ত দেখা যায়।`;
    }

    // 4. Storage and shelf life
    if (q.includes('কত দিন ভালো থাকে') || q.includes('মেয়াদ') || q.includes('সংরক্ষণ') || q.includes('storage')) {
      return `❄️ **রক্ত ও এর উপাদানসমূহের সংরক্ষণ মেয়াদকাল:**\n\n` +
        `• 🩸 **হোল ব্লাড (Whole Blood):** ৩৫ দিন (২°C - ৬°C)\n` +
        `• 🔴 **প্যাকড রেড সেলস (PRBC):** ৪২ দিন (২°C - ৬°C)\n` +
        `• 🟡 **প্লাটিলেট (SDP/RDP):** ৫ দিন (২০°C - ২৪°C উইথ অ্যাজিটেটর)\n` +
        `• ❄️ **প্লাজমা (FFP):** ১ বছর (-১৮°C থেকে -৩০°C)\n` +
        `• 🧊 **ক্রায়োপ্রেসিপিটেট:** ১ বছর (-১৮°C এর নিচে)`;
    }

    // 5. Thalassemia & Dengue
    if (q.includes('থ্যালাসেমিয়া') || q.includes('thalassemia')) {
      return `🧬 **থ্যালাসেমিয়া ও রক্ত সঞ্চালন:**\n\n` +
        `• থ্যালাসেমিয়া রোগীদের প্রতি ২-৪ সপ্তাহ পর পর নিয়মিত **Leukodepleted PRBC** রক্ত নিতে হয়।\n` +
        `• অতিরিক্ত আয়রন জমলে চিকিৎসকের পরামর্শে আয়রন চিলেশন থেরাপি (Deferasirox) গ্রহণ করতে হয়।`;
    }

    if (q.includes('ডেঙ্গু') || q.includes('dengue') || q.includes('প্লাটিলেট')) {
      return `🦟 **ডেঙ্গু ফিভার ও প্লাটিলেট গাইডলাইন:**\n\n` +
        `• স্বাভাবিক মাত্রা: ১,৫০,০০০ - ৪,৫০,০০০ / mcL।\n` +
        `• প্লাটিলেট **২০,০০০-এর নিচে নামলে** বা রক্তক্ষরণের লক্ষণ দেখা দিলে জরুরি প্লাটিলেট (SDP/RDP) সঞ্চালন প্রয়োজন।`;
    }

    // 6. Blood group search
    const bgMatch = q.match(/\b(o\+|o-|a\+|a-|b\+|b-|ab\+|ab-)\b/i) || 
                    (q.includes('ও পজিটিভ') ? ['o+'] : null) || 
                    (q.includes('ও নেগেটিভ') ? ['o-'] : null);

    if (bgMatch && (q.includes('ডোনার') || q.includes('donor') || q.includes('আছে') || q.includes('প্রাপ্যতা'))) {
      const targetGroup = bgMatch[0].toUpperCase().replace(' ', '');
      const matched = donors.filter(d => d.bloodGroup === targetGroup && d.availability === 'AVAILABLE');

      return `🩸 **${targetGroup} রক্তের ডোনার প্রাপ্যতা:**\n\n` +
        `• **প্রস্তুত ভেরিফায়েড ডোনার:** ${matched.length} জন সক্রিয়।\n` +
        (matched.length > 0 ? 
          `• **শীর্ষ রক্তদাতা:** ` + matched.slice(0, 2).map(d => `${d.name} (${d.location}) - 📞 ${d.phone}`).join(', ') :
          `• ⚠️ বর্তমানে প্রস্তুত কোনো ${targetGroup} ডোনার নেই। ড্যাশবোর্ড থেকে জরুরি রিকোয়েস্ট পাঠান।`);
    }

    // 7. Compatibility
    if (q.includes('কার রক্ত কে') || q.includes('কাকে রক্ত দিতে') || q.includes('কার থেকে নিতে') || q.includes('কম্প্যাটিবিলিটি') || q.includes('ম্যাচিং')) {
      return `🧬 **রক্তের গ্রুপ ম্যাচিং ও কম্প্যাটিবিলিটি চার্ট:**\n\n` +
        `• **O- (Universal Donor):** সবাইকে দিতে পারে। নিতে পারে শুধু O- থেকে।\n` +
        `• **O+:** O+, A+, B+, AB+ কে দিতে পারে। নিতে পারে O+, O- থেকে।\n` +
        `• **A+:** A+, AB+ কে দিতে পারে। নিতে পারে A+, A-, O+, O- থেকে।\n` +
        `• **A-:** A+, A-, AB+, AB- কে দিতে পারে। নিতে পারে A-, O- থেকে।\n` +
        `• **B+:** B+, AB+ কে দিতে পারে। নিতে পারে B+, B-, O+, O- থেকে।\n` +
        `• **B-:** B+, B-, AB+, AB- কে দিতে পারে। নিতে পারে B-, O- থেকে।\n` +
        `• **AB+ (Universal Receiver):** সবার রক্ত নিতে পারে। দিতে পারে শুধু AB+ কে।\n` +
        `• **AB-:** AB+, AB- কে দিতে পারে। নিতে পারে AB-, A-, B-, O- থেকে।`;
    }

    // 8. Eligibility Rules
    if (q.includes('যোগ্যতা') || q.includes('শর্ত') || q.includes('কে দিতে পারবে') || q.includes('eligib') || q.includes('বয়স') || q.includes('ওজন')) {
      return `📋 **রক্তদানের প্রধান শর্তাবলী ও নিয়ম:**\n\n` +
        `১. **বয়স:** ১৮ থেকে ৬০/৬৫ বছর।\n` +
        `২. **ওজন:** ন্যূনতম ৫০ কেজি।\n` +
        `৩. **হিমোগ্লোবিন:** পুরুষ ১২.৫+ g/dL, মহিলা ১২.০+ g/dL।\n` +
        `৪. **রক্তচাপ ও পালস:** স্বাভাবিক (BP 120/80 mmHg, Pulse 60-100 bpm)।\n` +
        `৫. **ব্যবধান:** পুরুষ ৩ মাস (৯০ দিন), মহিলা ৪ মাস (১২০ দিন) পর পর।`;
    }

    // 9. Pre & Post Care
    if (q.includes('আগে কি') || q.includes('পরে কি') || q.includes('প্রস্তুতি') || q.includes('খাবার')) {
      return `🥣 **রক্তদানের আগে ও পরের জরুরি নিয়ম:**\n\n` +
        `🟢 **আগে:** ৭-৮ ঘণ্টা ঘুম, ২ ঘণ্টা আগে পুষ্টিকর খাবার ও পর্যাপ্ত পানি খান (কখনোই খালি পেটে রক্ত দেবেন না)।\n` +
        `🔴 **পরে:** ১৫ মিনিট বিশ্রাম নিন, স্যালাইন/জুস খান, ২৪ ঘণ্টায় ৩-৪ লিটার পানি পান করুন এবং ভারী কাজ পরিহার করুন।`;
    }

    return `ধন্যবাদ! 🩸 আমি ব্লাড ইন্টেলিজেন্স ইঞ্জিন। আপনি আপনার রক্তদান যোগ্যতা, পরবর্তী তারিখ, ব্যাজ, গ্রুপের চার্ট, রক্ত সংরক্ষণ মেয়াদ, প্লাটিলেট বা জরুরি চাহিদা সংক্রান্ত যেকোনো প্রশ্ন সরাসরি করতে পারেন।`;
  };

  const handleSend = (textToSend) => {
    const q = textToSend || query;
    if (!q.trim()) return;

    setMessages(prev => [...prev, { id: `u-${Date.now()}`, sender: 'user', text: q, time: 'এখনই' }]);
    setQuery('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = generateBloodAIResponse(q);
      reply += `\n\n⚠️ *AI Decision Support: চূড়ান্ত সিদ্ধান্ত অনুমোদিত হাসপাতাল ব্লাড ব্যাংক ও চিকিৎসকের তত্ত্বাবধানে সম্পন্ন হতে হবে।*`;

      setMessages(prev => [...prev, { id: `ai-${Date.now()}`, sender: 'ai', text: reply, time: 'এখনই' }]);
      setIsTyping(false);
    }, 450);
  };

  const handleCopyText = (text, id) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '680px', padding: '1.5rem', height: '620px', display: 'flex', flexDirection: 'column', borderRadius: '22px' }}
      >
        {/* Header with User Snapshot */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1.5px solid #f1f5f9', paddingBottom: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', boxShadow: '0 3px 8px rgba(239,68,68,0.3)' }}>
              <Bot size={24} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                  Medical Ecosystem AI Blood Copilot
                </h3>
                <span style={{ background: '#fee2e2', color: '#dc2626', fontSize: '0.65rem', fontWeight: '900', padding: '0.08rem 0.35rem', borderRadius: '4px' }}>
                  🩸 {user.bloodGroup}
                </span>
              </div>
              <div style={{ fontSize: '0.72rem', color: eligibility.ready ? '#059669' : '#d97706', fontWeight: '800' }}>
                ● {user.name} • {eligibility.ready ? 'রক্তদানে প্রস্তুত 🟢' : `আর ${eligibility.daysLeft} দিন পর যোগ্য ⏳`}
              </div>
            </div>
          </div>

          <button onClick={onClose} style={{ background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <X size={16} color="#64748b" />
          </button>
        </div>

        {/* Quick Prompt Chips */}
        <div style={{ display: 'flex', gap: '0.4rem', padding: '0.65rem 0', overflowX: 'auto' }}>
          <button onClick={() => handleSend('আমি কি এখন রক্ত দিতে পারব? আমার যোগ্যতা ও বাকি দিন হিসাব করুন')} style={{ background: '#f0fdf4', border: '1.2px solid #bbf7d0', color: '#059669', padding: '0.32rem 0.75rem', borderRadius: '999px', fontSize: '0.74rem', fontWeight: '800', whiteSpace: 'nowrap', cursor: 'pointer' }}>
            👤 আমার রক্তদান যোগ্যতা
          </button>
          <button onClick={() => handleSend('আমার ডোনার ব্যাজ ও পরবর্তী ব্যাজের শর্ত দেখান')} style={{ background: '#faf5ff', border: '1.2px solid #e9d5ff', color: '#7c3aed', padding: '0.32rem 0.75rem', borderRadius: '999px', fontSize: '0.74rem', fontWeight: '800', whiteSpace: 'nowrap', cursor: 'pointer' }}>
            🏅 আমার ব্যাজ প্রগ্রেস
          </button>
          <button onClick={() => handleSend('রক্তের গ্রুপ ম্যাচিং ও কম্প্যাটিবিলিটি চার্ট দেখান')} style={{ background: '#fee2e2', border: '1.2px solid #fca5a5', color: '#dc2626', padding: '0.32rem 0.75rem', borderRadius: '999px', fontSize: '0.74rem', fontWeight: '800', whiteSpace: 'nowrap', cursor: 'pointer' }}>
            🧬 গ্রুপ ম্যাচিং চার্ট
          </button>
          <button onClick={() => handleSend('রক্ত ও প্লাটিলেট কত দিন ভালো থাকে এবং সংরক্ষণের নিয়ম কি?')} style={{ background: '#ecfeff', border: '1.2px solid #a5f3fc', color: '#0891b2', padding: '0.32rem 0.75rem', borderRadius: '999px', fontSize: '0.74rem', fontWeight: '800', whiteSpace: 'nowrap', cursor: 'pointer' }}>
            ❄️ সংরক্ষণের মেয়াদ
          </button>
          <button onClick={() => handleSend('বোম্বে ব্লাড গ্রুপ কি এবং এরা কাদের রক্ত নিতে পারে?')} style={{ background: '#fffbeb', border: '1.2px solid #fde68a', color: '#d97706', padding: '0.32rem 0.75rem', borderRadius: '999px', fontSize: '0.74rem', fontWeight: '800', whiteSpace: 'nowrap', cursor: 'pointer' }}>
            🧬 বোম্বে ব্লাড গ্রুপ
          </button>
        </div>

        {/* Message Thread */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '0.5rem 0', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {messages.map(msg => {
            const isAI = msg.sender === 'ai';
            return (
              <div key={msg.id} style={{ display: 'flex', justifyContent: isAI ? 'flex-start' : 'flex-end', gap: '0.55rem' }}>
                {isAI && (
                  <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#dc2626', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Bot size={16} />
                  </div>
                )}
                <div 
                  style={{
                    maxWidth: '85%',
                    background: isAI ? '#f8fafc' : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                    color: isAI ? '#1e1b4b' : '#ffffff',
                    padding: '0.85rem 1.15rem',
                    borderRadius: isAI ? '0 14px 14px 14px' : '14px 0 14px 14px',
                    border: isAI ? '1.5px solid #e2e8f0' : 'none',
                    fontSize: '0.83rem',
                    lineHeight: '1.6',
                    whiteSpace: 'pre-line'
                  }}
                >
                  {msg.text}

                  {isAI && (
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.4rem', borderTop: '1px solid #e2e8f0', paddingTop: '0.25rem' }}>
                      <button
                        onClick={() => handleCopyText(msg.text, msg.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#64748b',
                          fontSize: '0.66rem',
                          fontWeight: '700',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.2rem'
                        }}
                      >
                        {copiedId === msg.id ? <Check size={11} color="#059669" /> : <Copy size={11} />}
                        <span>{copiedId === msg.id ? 'কপি হয়েছে' : 'কপি'}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#94a3b8', fontSize: '0.75rem' }}>
              <Bot size={14} color="#dc2626" />
              <span>AI রক্ত সহকারী বিশ্লেষণ করছে...</span>
            </div>
          )}
        </div>

        {/* Input */}
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          style={{ display: 'flex', gap: '0.5rem', borderTop: '1.5px solid #f1f5f9', paddingTop: '0.75rem' }}
        >
          <input 
            type="text"
            placeholder="আপনার রক্তদান যোগ্যতা, ব্যাজ, চার্ট, প্লাটিলেট বা রোগ সংক্রান্ত প্রশ্ন লিখুন..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ flex: 1, padding: '0.7rem 1.15rem', borderRadius: '999px', border: '1.5px solid #cbd5e1', fontSize: '0.84rem', outline: 'none' }}
          />
          <button 
            type="submit" 
            style={{ padding: '0.7rem 1.4rem', borderRadius: '999px', border: 'none', background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: '900', cursor: 'pointer' }}
          >
            <span>জিজ্ঞাসা</span>
            <Send size={14} />
          </button>
        </form>

      </div>
    </div>
  );
}
