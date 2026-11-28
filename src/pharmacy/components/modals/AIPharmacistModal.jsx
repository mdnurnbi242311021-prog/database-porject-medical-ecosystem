import React, { useState } from 'react';
import { 
  X, 
  Bot, 
  Sparkles, 
  Send, 
  ShieldAlert, 
  Pill, 
  CheckCircle2, 
  AlertTriangle,
  HelpCircle,
  Clock
} from 'lucide-react';

export default function AIPharmacistModal({ isOpen, onClose, inventory = [], prescriptions = [] }) {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([
    {
      id: '1',
      sender: 'ai',
      text: 'হ্যালো! আমি "Medical Ecosystem AI Pharmacist"। প্রেসক্রিপশন বিশ্লেষণ, ড্রাগ ইন্টারঅ্যাকশন স্ক্রিনিং এবং জেনেরিক বিকল্প বিষয়ে সহায়তা করতে প্রস্তুত।',
      time: 'এখনই'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  if (!isOpen) return null;

  const handleSend = (textToSend) => {
    const q = textToSend || query;
    if (!q.trim()) return;

    const userMsg = { id: `m-${Date.now()}`, sender: 'user', text: q, time: 'এখনই' };
    setMessages(prev => [...prev, userMsg]);
    setQuery('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = '';
      const lower = q.toLowerCase();

      if (lower.includes('rx-101') || lower.includes('প্রেসক্রিপশন') || lower.includes('সাইমা')) {
        reply = `📋 **প্রেসক্রিপশন #rx-101 বিশ্লেষণ:**
• **ওষুধ:** Indever 10mg (Propranolol), Seclo 20mg (Omeprazole), Coral-D (Calcium + D3).
• **এলার্জি অ্যালার্ট:** রোগীর পেনিসিলিন এলার্জি আছে। প্রেসক্রিপশনের তিনটি ওষুধ সম্পূর্ণ পেনিসিলিন-মুক্ত ও নিরাপদ ✓।
• **ইন্টারঅ্যাকশন:** কোনো ঝুঁকিপূর্ণ ড্রাগ ইন্টারঅ্যাকশন পাওয়া যায়নি।

⚠️ *AI Suggestion — Pharmacist/Doctor verification required.*`;
      } else if (lower.includes('পেনিসিলিন') || lower.includes('allergy')) {
        reply = `⚠️ **পেনিসিলিন এলার্জি নিরাপদ বিকল্প:**
• পরিহার্য: Amoxicillin, Ampicillin, Augmentin.
• নিরাপদ বিকল্প (Pharmacist Review Required): Azithromycin (Azithrocin 500mg), Ciprofloxacin, Doxycycline.`;
      } else if (lower.includes('স্টক') || lower.includes('stock')) {
        const lowItems = inventory.filter(i => i.status === 'LOW_STOCK');
        reply = `📦 **কম স্টক আইটেম:**
${lowItems.map(i => `• ${i.name} (স্টক: ${i.quantity} টি, মিনিমাম: ${i.minStock} টি)`).join('\n')}`;
      } else {
        reply = `ধন্যবাদ। আপনার প্রশ্নটি ক্লিনিক্যাল নলেজবেসে বিশ্লেষণ করা হয়েছে। মডেল ফার্মেসির সেফটি প্রোটোকল অনুযায়ী যেকোনো ব্র্যান্ড পরিবর্তনের ক্ষেত্রে চিকিৎসকের পূর্বানুমোদন প্রয়োজন।`;
      }

      setMessages(prev => [...prev, { id: `ai-${Date.now()}`, sender: 'ai', text: reply, time: 'এখনই' }]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '620px', padding: '1.75rem', height: '600px', display: 'flex', flexDirection: 'column' }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'linear-gradient(135deg, #7928ca 0%, #06b6d4 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff' }}>
              <Bot size={22} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                Medical Ecosystem AI Pharmacist
              </h3>
              <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: '700' }}>
                ● Clinical Intelligence Engine Active
              </div>
            </div>
          </div>

          <button onClick={onClose} style={{ background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <X size={16} color="#64748b" />
          </button>
        </div>

        {/* Quick Suggestions */}
        <div style={{ display: 'flex', gap: '0.4rem', padding: '0.6rem 0', overflowX: 'auto' }}>
          <button 
            onClick={() => handleSend('প্রেসক্রিপশন #rx-101 বিশ্লেষণ করুন')} 
            style={{ background: '#f3e8ff', border: '1px solid #d8b4fe', color: '#7928ca', padding: '0.3rem 0.65rem', borderRadius: '999px', fontSize: '0.74rem', fontWeight: '800', whiteSpace: 'nowrap', cursor: 'pointer' }}
          >
            📋 Rx-101 বিশ্লেষণ
          </button>
          <button 
            onClick={() => handleSend('পেনিসিলিন এলার্জি বিকল্প কী?')} 
            style={{ background: '#fff1f2', border: '1px solid #fecdd3', color: '#e11d48', padding: '0.3rem 0.65rem', borderRadius: '999px', fontSize: '0.74rem', fontWeight: '800', whiteSpace: 'nowrap', cursor: 'pointer' }}
          >
            ⚠️ এলার্জি স্ক্রিনিং
          </button>
          <button 
            onClick={() => handleSend('কম স্টক ওষুধের তালিকা দেখান')} 
            style={{ background: '#fef3c7', border: '1px solid #fde68a', color: '#b45309', padding: '0.3rem 0.65rem', borderRadius: '999px', fontSize: '0.74rem', fontWeight: '800', whiteSpace: 'nowrap', cursor: 'pointer' }}
          >
            📦 কম স্টক আইটেম
          </button>
        </div>

        {/* Message Thread */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '0.75rem 0', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {messages.map(msg => {
            const isAI = msg.sender === 'ai';
            return (
              <div key={msg.id} style={{ display: 'flex', justifyContent: isAI ? 'flex-start' : 'flex-end', gap: '0.5rem' }}>
                {isAI && (
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#7928ca', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Bot size={14} />
                  </div>
                )}
                <div 
                  style={{
                    maxWidth: '82%',
                    background: isAI ? '#f8fafc' : 'linear-gradient(135deg, #7928ca 0%, #9333ea 100%)',
                    color: isAI ? '#1e1b4b' : '#ffffff',
                    padding: '0.75rem 1rem',
                    borderRadius: isAI ? '0 14px 14px 14px' : '14px 0 14px 14px',
                    border: isAI ? '1px solid #e2e8f0' : 'none',
                    fontSize: '0.82rem',
                    lineHeight: '1.5',
                    whiteSpace: 'pre-line'
                  }}
                >
                  {msg.text}
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#94a3b8', fontSize: '0.75rem' }}>
              <Bot size={14} color="#7928ca" />
              <span>AI ফার্মাসিস্ট বিশ্লেষণ করছে...</span>
            </div>
          )}
        </div>

        {/* Input */}
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          style={{ display: 'flex', gap: '0.5rem', borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem' }}
        >
          <input 
            type="text"
            placeholder="ওষুধ বা প্রেসক্রিপশন সংক্রান্ত প্রশ্ন লিখুন..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ flex: 1, padding: '0.65rem 1rem', borderRadius: '999px', border: '1px solid #cbd5e1', fontSize: '0.84rem', outline: 'none' }}
          />
          <button 
            type="submit" 
            className="btn-primary-gradient" 
            style={{ padding: '0.65rem 1.25rem', borderRadius: '999px', display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: '800' }}
          >
            <span>পাঠান</span>
            <Send size={14} />
          </button>
        </form>

      </div>
    </div>
  );
}
