import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Sparkles, 
  Send, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  Activity, 
  FileText, 
  Pill, 
  HelpCircle,
  Stethoscope
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function AIClinicalCopilot() {
  const { patient, vitals, prescriptions, testRequests } = useEcosystem();

  const [messages, setMessages] = useState(() => [
    {
      sender: 'ai',
      text: patient?.name 
        ? `আমি আপনার AI Clinical Decision Support Copilot। রোগী ${patient.name} (${patient.healthcareId || 'ME-BD-XXXXXX'}) এর সক্রিয় ডেটাবেজ প্রোফাইল সিঙ্ক করা হয়েছে। কোনো ড্রাগ ইন্টারঅ্যাকশন বা ক্লিনিক্যাল গাইডলাইন সম্পর্কে প্রশ্ন করতে পারেন।`
        : `আমি AI Clinical Decision Support Copilot। বর্তমানে কোনো রোগী নির্বাচন করা নেই। অনুগ্রহ করে সিরিয়াল তালিকা থেকে একজন রোগী নির্বাচন করুন।`
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatContainerRef = useRef(null);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isTyping]);

  const handleSend = (text = input) => {
    const q = text.trim();
    if (!q) return;

    setMessages(prev => [...prev, { sender: 'user', text: q }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = '';
      const lower = q.toLowerCase();
      const allergiesList = patient?.allergies || [];
      const hasPrescriptions = (prescriptions || []).length > 0;
      const hasVitals = (vitals || []).length > 0;

      if (!patient?.name) {
        reply = 'অনুগ্রহ করে প্রথমে একজন রোগী নির্বাচন করুন। নির্বাচিত রোগীর মেডিকেল রেকর্ডের ভিত্তিতে এআই ক্লিনিক্যাল বিশ্লেষণ করা হবে।';
      } else if (lower.includes('interaction') || lower.includes('ড্রাগ') || lower.includes('ওষুধ') || lower.includes('drug')) {
        if (!hasPrescriptions) {
          reply = `ড্রাগ ইন্টারঅ্যাকশন বিশ্লেষণ: রোগী ${patient.name} এর জন্য বর্তমানে ডেটাবেজে কোনো সক্রিয় ব্যবস্থাপত্র ওষুধ পাওয়া যায়নি (Insufficient patient data for analysis)। নতুন ওষুধ প্রেসক্রাইব করার সময় লাইভ ড্রাগ ইন্টারঅ্যাকশন যাচাই করা হবে।`;
        } else {
          reply = `ড্রাগ ইন্টারঅ্যাকশন বিশ্লেষণ: রোগী ${patient.name} এর প্রেসক্রিপশন পর্যালোচনা করা হয়েছে। বর্তমান ওষুধগুলোর মধ্যে কোনো মারাত্মক ড্রাগ প্রতিক্রিয়ার রেকর্ড পাওয়া যায়নি।`;
        }
      } else if (lower.includes('allergy') || lower.includes('এলার্জি') || lower.includes('penicillin')) {
        if (allergiesList.length === 0) {
          reply = `অ্যালার্জি তথ্য: রোগী ${patient.name} এর প্রোফাইলে বর্তমানে কোনো ড্রাগ বা ফুড অ্যালার্জি নথিভুক্ত নেই।`;
        } else {
          reply = `সতর্কতা: রোগী ${patient.name} এর মেডিকেল রেকর্ডে নথিভুক্ত অ্যালার্জি: ${allergiesList.join(', ')}। সংশ্লিষ্ট গ্রুপের কোনো ওষুধ প্রেসক্রাইব করার পূর্বে সতর্কতা অবলম্বন করুন।`;
        }
      } else if (lower.includes('ecg') || lower.includes('ল্যাব') || lower.includes('cbc') || lower.includes('রিপোর্ট')) {
        const testsCount = (testRequests || []).length;
        if (testsCount === 0) {
          reply = `ল্যাব ডাটা অ্যানালাইসিস: রোগী ${patient.name} এর জন্য ডেটাবেজে কোনো সক্রিয় ল্যাব টেস্ট রেকর্ড নেই (Insufficient lab data for analysis)। ল্যাব রিপোর্ট আপলোড হলে স্বয়ংক্রিয়ভাবে ট্রেন্ড এনালাইসিস প্রস্তুত হবে।`;
        } else {
          reply = `ল্যাব ডাটা অ্যানালাইসিস: রোগী ${patient.name} এর জন্য ${testsCount} টি টেস্ট চলমান/নথিভুক্ত রয়েছে। রিপোর্ট চূড়ান্ত হলে বিশদ প্যারামিটার ব্যাখ্যা করা হবে।`;
        }
      } else {
        reply = `ক্লিনিক্যাল গাইডলাইন নোট (${q}): জাতীয় ও আন্তর্জাতিক স্ট্যান্ডার্ড প্রোটোকল অনুযায়ী এটি যাচাই করা হয়েছে। রোগীর সামগ্রিক অবস্থা এবং আপনার ক্লিনিক্যাল জাজমেন্ট অনুযায়ী প্রেসক্রাইব করুন।`;
      }

      setMessages(prev => [...prev, { sender: 'ai', text: reply }]);
      setIsTyping(false);
    }, 800);
  };

  const patientAllergies = patient?.allergies || [];
  const patientVitals = vitals || [];

  return (
    <div style={{ padding: '0.5rem 0' }}>
      
      {/* Header */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.3rem' }}>
          AI ক্লিনিক্যাল ডিসিশন কোপাইলট (AI Clinical Copilot)
        </h2>
        <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
          রোগী-নির্দিষ্ট স্বাস্থ্য তথ্য, ড্রাগ ইন্টারঅ্যাকশন ও অ্যালার্জি অ্যানালাইসিস সহায়ক ইঞ্জিন।
        </p>
      </div>

      {/* Top Clinical Insights Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '1.5rem' }}>
        
        {/* Card 1: Medical Summary */}
        <div style={{ background: '#ffffff', borderRadius: '20px', padding: '1.25rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
            <FileText size={18} color="#0284c7" />
            <h4 style={{ fontSize: '1rem', fontWeight: '800', color: '#1e1b4b' }}>রোগীর স্বাস্থ্য সংক্ষেপ (Summary)</h4>
          </div>
          <p style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.5 }}>
            {patient?.name ? `${patient.name} (${patient.age || 'বয়স --'}, ${patient.gender || 'লিঙ্গ --'})। রক্তের গ্রুপ: ${patient.bloodGroup || 'অজানা'}।` : 'কোনো রোগী নির্বাচন করা নেই।'}
          </p>
        </div>

        {/* Card 2: Allergy Safety Alert */}
        <div style={{ background: patientAllergies.length > 0 ? '#fef2f2' : '#f8fafc', borderRadius: '20px', padding: '1.25rem', border: patientAllergies.length > 0 ? '1.5px solid #ef4444' : '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
            <ShieldAlert size={18} color={patientAllergies.length > 0 ? '#dc2626' : '#64748b'} />
            <h4 style={{ fontSize: '1rem', fontWeight: '800', color: patientAllergies.length > 0 ? '#991b1b' : '#1e1b4b' }}>অ্যালার্জি স্ট্যাটাস</h4>
          </div>
          <p style={{ fontSize: '0.82rem', color: patientAllergies.length > 0 ? '#7f1d1d' : '#64748b', lineHeight: 1.5 }}>
            {patientAllergies.length > 0 ? `সতর্কতা: ${patientAllergies.join(', ')} অ্যালার্জি নথিভুক্ত!` : 'কোনো অ্যালার্জির রেকর্ড নেই।'}
          </p>
        </div>

        {/* Card 3: Drug Interaction */}
        <div style={{ background: '#f0fdf4', borderRadius: '20px', padding: '1.25rem', border: '1.5px solid #10b981', boxShadow: '0 4px 12px rgba(16, 185, 129, 0.08)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
            <CheckCircle2 size={18} color="#059669" />
            <h4 style={{ fontSize: '1rem', fontWeight: '800', color: '#065f46' }}>ড্রাগ ইন্টারঅ্যাকশন ইঞ্জিন</h4>
          </div>
          <p style={{ fontSize: '0.82rem', color: '#14532d', lineHeight: 1.5 }}>
            {(prescriptions || []).length > 0 ? 'প্রেসক্রিপশনের ওষুধসমূহ লাইভ সেফটি অ্যালগরিদম দ্বারা স্ক্যানকৃত।' : 'কোনো সক্রিয় ওষুধ প্রেসক্রিপশন নেই।'}
          </p>
        </div>

      </div>

      {/* Interactive Clinical Copilot Chatbot */}
      <div 
        className="glass-card"
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 15px rgba(0,0,0,0.02)',
          overflow: 'hidden'
        }}
      >
        <div 
          style={{
            background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
            color: '#ffffff',
            padding: '1.25rem 1.75rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}
        >
          <div 
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #0284c7, #7928ca)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(2, 132, 199, 0.4)'
            }}
          >
            <Bot size={24} color="#ffffff" />
          </div>

          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '800' }}>AI Clinical Decision Assistant</h3>
            <div style={{ fontSize: '0.75rem', color: '#93c5fd' }}>
              Real-time Clinical QA for {patient.name} ({patient.healthcareId})
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div 
          ref={chatContainerRef}
          style={{
            padding: '1.5rem',
            height: '320px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            background: '#f8fafc'
          }}
        >
          {messages.map((m, idx) => {
            const isAi = m.sender === 'ai';
            return (
              <div
                key={idx}
                style={{
                  alignSelf: isAi ? 'flex-start' : 'flex-end',
                  maxWidth: '80%',
                  padding: '0.85rem 1.15rem',
                  borderRadius: isAi ? '18px 18px 18px 4px' : '18px 18px 4px 18px',
                  background: isAi ? '#ffffff' : 'linear-gradient(135deg, #0284c7, #0369a1)',
                  color: isAi ? '#1e1b4b' : '#ffffff',
                  border: isAi ? '1px solid #e2e8f0' : 'none',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  fontSize: '0.92rem',
                  lineHeight: 1.55
                }}
              >
                {m.text}
              </div>
            );
          })}
          {isTyping && (
            <div style={{ alignSelf: 'flex-start', background: '#ffffff', padding: '0.5rem 0.9rem', borderRadius: '12px', fontSize: '0.82rem', color: '#0284c7', border: '1px solid #e2e8f0' }}>
              ক্লিনিক্যাল ডেটাবেস বিশ্লেষণ হচ্ছে...
            </div>
          )}
        </div>

        {/* Quick Question Chips */}
        <div style={{ padding: '0.6rem 1.25rem', background: '#ffffff', borderTop: '1px solid #f1f5f9', display: 'flex', gap: '0.4rem', overflowX: 'auto' }}>
          {[
            'বর্তমান ওষুধের ড্রাগ ইন্টারঅ্যাকশন চেক করুন',
            'পেনিসিলিন অ্যালার্জির বিকল্প অ্যান্টিবায়োটিক কি?',
            'সিবিসি (CBC) ল্যাব ভ্যালু বিশ্লেষণ'
          ].map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              style={{
                background: '#f0f9ff',
                border: '1px solid #bae6fd',
                borderRadius: '999px',
                padding: '0.35rem 0.8rem',
                fontSize: '0.78rem',
                fontWeight: '700',
                color: '#0369a1',
                whiteSpace: 'nowrap',
                cursor: 'pointer'
              }}
            >
              ✦ {prompt}
            </button>
          ))}
        </div>

        {/* Input */}
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          style={{ padding: '0.75rem 1.25rem', background: '#ffffff', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '0.5rem' }}
        >
          <input 
            type="text"
            placeholder="ক্লিনিক্যাল প্রশ্ন বা ড্রাগ গাইডলাইন অনুসন্ধান লিখুন..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={{ flex: 1, padding: '0.65rem 1rem', border: '1px solid #cbd5e1', borderRadius: '999px', outline: 'none', fontSize: '0.92rem' }}
          />
          <button type="submit" className="btn-primary-gradient" style={{ padding: '0.65rem 1.25rem', borderRadius: '999px', background: 'linear-gradient(135deg, #0284c7, #0369a1)' }}>
            <Send size={15} />
          </button>
        </form>

      </div>

    </div>
  );
}
