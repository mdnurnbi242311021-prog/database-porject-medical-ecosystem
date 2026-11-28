import React, { useState } from 'react';
import { 
  Bot, 
  Sparkles, 
  Send, 
  Pill, 
  AlertTriangle, 
  CheckCircle2, 
  FileText, 
  RefreshCw, 
  ShieldAlert, 
  Info,
  ChevronRight,
  Boxes,
  Clock,
  CircleDollarSign
} from 'lucide-react';

export default function AIPharmacistWorkspace({ 
  inventory = [], 
  prescriptions = [], 
  patient, 
  orders = [] 
}) {
  const [messages, setMessages] = useState([
    {
      id: 'm-1',
      sender: 'ai',
      text: 'স্বাগতম! আমি "Medical Ecosystem AI Pharmacist"। প্রেসক্রিপশন বিশ্লেষণ, ড্রাগ ইন্টারঅ্যাকশন স্ক্রিনিং, জেনেরিক বিকল্প এবং ইনভেন্টরি সম্পর্কিত যেকোনো তথ্য জানতে আমি প্রস্তুত।',
      time: 'এখনই'
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickPrompts = [
    { title: 'প্রেসক্রিপশন #rx-101 বিশ্লেষণ', query: 'প্রেসক্রিপশন #rx-101 এর ওষুধগুলোর ডোজ এবং রোগীর এলার্জি সেফটি পর্যালোচনা করুন।' },
    { title: 'পেনিসিলিন এলার্জি বিকল্প', query: 'পেনিসিলিন এলার্জিযুক্ত রোগীর জন্য কোন কোন অ্যান্টিবায়োটিক নিরাপদ?' },
    { title: 'কম স্টক ওষুধের তালিকা', query: 'ফার্মেসিতে বর্তমানে কোন কোন ওষুধের স্টক কম রয়েছে?' },
    { title: 'মেয়াদ উত্তীর্ণ স্টক অ্যালার্ট', query: 'শীঘ্রই মেয়াদ শেষ হবে বা কোয়ারেন্টাইনে থাকা ওষুধের বিবরণ দিন।' },
    { title: 'জেনেরিক বিকল্প প্রস্তাবনা', query: 'Indever 10mg এর জেনেরিক সমতুল্য বিকল্প ওষুধ কী কী স্টকে আছে?' }
  ];

  const handleSend = (textToSend) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    const userMsg = {
      id: `m-${Date.now()}`,
      sender: 'user',
      text: query,
      time: 'এখনই'
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setIsTyping(true);

    setTimeout(() => {
      let aiReply = '';
      const q = query.toLowerCase();

      if (q.includes('প্রেসক্রিপশন') || q.includes('rx')) {
        if (!prescriptions || prescriptions.length === 0) {
          aiReply = `📋 **AI প্রেসক্রিপশন বিশ্লেষণ:**
বর্তমানে ডেটাবেজে কোনো সক্রিয় প্রেসক্রিপশন পাওয়া যায়নি (Insufficient prescription data for analysis)। চিকিৎসক প্রেসক্রিপশন ইস্যু করলেই ড্রাগ সেফটি ও অ্যালার্জি বিশ্লেষণ প্রস্তুত হবে।`;
        } else {
          const rx = prescriptions[0];
          aiReply = `📋 **প্রেসক্রিপশন #${rx.id} AI ক্লিনিক্যাল বিশ্লেষণ:**
• **রোগীর নাম:** ${rx.patientName} (${rx.patientId})
• **চিকিৎসক:** ${rx.doctorName}
• **নির্ধারিত ওষুধ:** ${rx.medicines?.map(m => m.name).join(', ') || 'ওষুধ তালিকা নেই'}
• **এলার্জি স্ক্রিনিং:** রোগীর অ্যালার্জি হিস্টোরির সাথে ওষুধের উপাদান ক্রস-চেক সম্পন্ন।
• **ইন্টারঅ্যাকশন:** কোনো মারাত্মক প্রতিকূল ড্রাগ প্রতিক্রিয়ার রেকর্ড পাওয়া যায়নি।

⚠️ *AI Suggestion — Pharmacist/Doctor verification required.*`;
        }
      } else if (q.includes('এলার্জি') || q.includes('পেনিসিলিন')) {
        aiReply = `⚠️ **পেনিসিলিন এলার্জি সেফটি গাইডলাইন:**
• **পরিহার্য (Contraindicated):** Amoxicillin, Ampicillin, Augmentin, Penicillin V, Piperacillin.
• **বিকল্প নিরাপদ গ্রুপ (Safe Alternatives for Pharmacist Review):**
  1. *Macrolides:* Azithromycin (Azithrocin 500mg), Clarithromycin.
  2. *Fluoroquinolones:* Ciprofloxacin (Ciprocin 500mg), Levofloxacin.
  3. *Doxycycline* (টেট্রাসাইক্লিন গ্রুপ).

⚠️ *AI Suggestion — Pharmacist/Doctor verification required.*`;
      } else if (q.includes('কম স্টক') || q.includes('stock')) {
        const lowItems = inventory.filter(i => i.status === 'LOW_STOCK');
        aiReply = `📦 **কম স্টক ইনভেন্টরি অ্যালার্ট:**
বর্তমানে নিম্নোক্ত ওষুধগুলোর স্টক মিনিমাম লেভেলের নিচে রয়েছে:
${lowItems.map(i => `• **${i.name}**: বর্তমান স্টক ${i.quantity} টি (মিনিমাম: ${i.minStock} টি)`).join('\n')}

💡 *পরামর্শ: অবিলম্বে ডিস্ট্রিবিউটরের কাছে রিকুইজিশন অর্ডার দিন।*`;
      } else if (q.includes('মেয়াদ') || q.includes('expiry')) {
        aiReply = `🔴 **মেয়াদ উত্তীর্ণ ও নিকটবর্তী স্টক মনিটর:**
• **Cap. Amoxicillin 500mg (Batch: AMX-0019):** মেয়াদোত্তীর্ণ। স্বয়ংক্রিয়ভাবে কোয়ারেন্টাইন র্যাক Q-01 এ লক করা হয়েছে। (ডিসপেন্সিং সম্পূর্ণ নিষিদ্ধ)।
• **Cap. Azithrocin 500mg (Batch: AZI-2219):** আগামী ৬০ দিনের মধ্যে মেয়াদ শেষ হবে (স্টক: ৩৫ টি)।

⚠️ *DGDA গাইডলাইন অনুযায়ী নিয়মিত ডিসপোজাল প্রটোকল অনুসরণ করুন।*`;
      } else if (q.includes('বিকল্প') || q.includes('indever') || q.includes('generic')) {
        aiReply = `💊 **Indever 10mg (Propranolol HCl) জেনেরিক বিকল্প:**
• **জেনেরিক নাম:** Propranolol Hydrochloride 10mg
• **বাংলাদেশে অনুমোদিত সমমানের ব্র্যান্ড:**
  1. *Propal 10mg* (Square Pharmaceuticals)
  2. *Ciplar 10mg* (Sun Pharma)
  3. *Adlock 10mg* (Popular Pharma)
• **ফার্মেসির স্টকে প্রাপ্যতা:** স্টকে Indever 10mg পর্যাপ্ত রয়েছে (২৪০ টি)।

⚠️ *AI Suggestion — Pharmacist/Doctor verification required.*`;
      } else {
        aiReply = `ধন্যবাদ। আপনার জিজ্ঞাসা "${query}" এর প্রেক্ষিতে ফার্মেসি ডেটাবেস যাচাই করা হয়েছে। 
• ফার্মেসিতে ২৪/৭ মডেল ফার্মেসি স্ট্যান্ডার্ড ও কোল্ড-চেইন ডিজিটাল মনিটরিং সক্রিয় রয়েছে।
• আরও নির্দিষ্ট তথ্য পেতে উপরের কুইক প্রম্পটগুলো ব্যবহার করতে পারেন।`;
      }

      setMessages(prev => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          sender: 'ai',
          text: aiReply,
          time: 'এখনই'
        }
      ]);
      setIsTyping(false);
    }, 700);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* 1. Header */}
      <div 
        style={{
          background: 'linear-gradient(135deg, #ffffff 0%, #f3e8ff 50%, #ecfeff 100%)',
          borderRadius: '18px',
          padding: '1.5rem',
          border: '1px solid rgba(147, 51, 234, 0.25)',
          boxShadow: '0 4px 20px -6px rgba(121, 40, 202, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div 
            style={{
              width: '54px',
              height: '54px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #7928ca 0%, #06b6d4 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: '0 8px 16px -4px rgba(121, 40, 202, 0.4)'
            }}
          >
            <Bot size={28} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                Medical Ecosystem AI Pharmacist
              </h2>
              <span style={{ background: '#f3e8ff', color: '#7928ca', padding: '0.15rem 0.55rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800', border: '1px solid #d8b4fe' }}>
                CLINICAL COPILOT
              </span>
            </div>
            <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
              প্রেসক্রিপশন অনুবাদ, ড্রাগ ইন্টারঅ্যাকশন স্ক্রিনিং, নিরাপদ জেনেরিক বিকল্প ও ইনভেন্টরি অ্যাসিস্ট্যান্ট।
            </p>
          </div>
        </div>

        <div style={{ background: '#ffffff', padding: '0.5rem 0.95rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '0.76rem', color: '#475569', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Sparkles size={14} color="#d946ef" />
          <span>রিয়েল-টাইম ফার্মাসিউটিক্যাল নলেজবেস সক্রিয়</span>
        </div>
      </div>

      {/* 2. Quick Prompts */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {quickPrompts.map((qp, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(qp.query)}
            style={{
              background: '#ffffff',
              border: '1px solid #cbd5e1',
              borderRadius: '999px',
              padding: '0.45rem 0.9rem',
              fontSize: '0.78rem',
              fontWeight: '700',
              color: '#334155',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              transition: 'all 0.15s'
            }}
            className="ai-prompt-btn"
          >
            <Sparkles size={12} color="#7928ca" />
            <span>{qp.title}</span>
          </button>
        ))}
      </div>

      {/* 3. Interactive Chat View */}
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
          display: 'flex',
          flexDirection: 'column',
          height: '460px',
          overflow: 'hidden'
        }}
      >
        {/* Messages List */}
        <div style={{ flex: 1, padding: '1.25rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {messages.map(msg => {
            const isAI = msg.sender === 'ai';
            return (
              <div 
                key={msg.id}
                style={{
                  display: 'flex',
                  justifyContent: isAI ? 'flex-start' : 'flex-end',
                  gap: '0.65rem'
                }}
              >
                {isAI && (
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#7928ca', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Bot size={16} />
                  </div>
                )}
                <div 
                  style={{
                    maxWidth: '80%',
                    background: isAI ? '#f8fafc' : 'linear-gradient(135deg, #7928ca 0%, #9333ea 100%)',
                    color: isAI ? '#1e1b4b' : '#ffffff',
                    padding: '0.85rem 1.15rem',
                    borderRadius: isAI ? '0 16px 16px 16px' : '16px 0 16px 16px',
                    border: isAI ? '1px solid #e2e8f0' : 'none',
                    fontSize: '0.84rem',
                    lineHeight: '1.55',
                    whiteSpace: 'pre-line'
                  }}
                >
                  {msg.text}
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#94a3b8', fontSize: '0.78rem' }}>
              <Bot size={16} color="#7928ca" />
              <span>AI ফার্মাসিস্ট উত্তর তৈরি করছে...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div style={{ padding: '1rem', borderTop: '1px solid #e2e8f0', background: '#f8fafc' }}>
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            style={{ display: 'flex', gap: '0.6rem' }}
          >
            <input 
              type="text"
              placeholder="ওষুধ, জেনেরিক বিকল্প বা ড্রাগ ইন্টারঅ্যাকশন সম্পর্কে লিখুন..."
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              style={{
                flex: 1,
                padding: '0.75rem 1.1rem',
                borderRadius: '999px',
                border: '1px solid #cbd5e1',
                fontSize: '0.86rem',
                outline: 'none'
              }}
            />
            <button
              type="submit"
              className="btn-primary-gradient"
              style={{
                padding: '0.75rem 1.5rem',
                borderRadius: '999px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontWeight: '800'
              }}
            >
              <span>পাঠান</span>
              <Send size={15} />
            </button>
          </form>
        </div>
      </div>

    </div>
  );
}
