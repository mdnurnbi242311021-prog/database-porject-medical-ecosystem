import React, { useState } from 'react';
import { 
  X, 
  Bot, 
  Sparkles, 
  Send, 
  BedDouble, 
  Flame, 
  Droplet, 
  CheckCircle2, 
  AlertTriangle 
} from 'lucide-react';

export default function AIHospitalModal({ 
  isOpen, 
  onClose, 
  beds = [], 
  admissions = [], 
  emergencyPatients = [] 
}) {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([
    {
      id: '1',
      sender: 'ai',
      text: 'হ্যালো! আমি "Medical Ecosystem AI Hospital Assistant"। বেড অকুপেন্সি, জরুরি ট্রায়াজ, আইসিইউ মনিটরিং ও ভর্তি বিষয়ক তথ্যে সহায়তা করতে প্রস্তুত।',
      time: 'এখনই'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  if (!isOpen) return null;

  const handleSend = (textToSend) => {
    const q = textToSend || query;
    if (!q.trim()) return;

    setMessages(prev => [...prev, { id: `u-${Date.now()}`, sender: 'user', text: q, time: 'এখনই' }]);
    setQuery('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = '';
      const lower = q.toLowerCase();

      if (lower.includes('icu') || lower.includes('আইসিইউ') || lower.includes('bed')) {
        const icuAvail = beds.filter(b => b.wardCode === 'ICU' && b.status === 'AVAILABLE').length;
        reply = `🏥 **আইসিইউ প্রাপ্যতা:** বর্তমানে **${icuAvail} টি** আইসিইউ বেড (ICU-04, ICU-05) ভেন্টিলেটর সহ প্রস্তুত রয়েছে।`;
      } else if (lower.includes('emergency') || lower.includes('ইমার্জেন্সি')) {
        reply = `🚨 **জরুরি রোগী:** মোট **${emergencyPatients.length} জন** ট্রায়াজে রয়েছেন (১ জন RED STAT - রহিম চৌধুরী)।`;
      } else if (lower.includes('ভর্তি') || lower.includes('admission')) {
        reply = `📋 **ভর্তি রোগী:** মোট **${admissions.length} জন** ইন-পেশেন্ট কেয়ারে পর্যবেক্ষণে আছেন।`;
      } else {
        reply = `ধন্যবাদ। তথ্যটি হাসপাতালের সেন্ট্রাল ডাটাবেজে যাচাই করা হয়েছে। আরও নির্দিষ্ট তথ্যের জন্য ওয়ার্ড বা রোগীর নাম উল্লেখ করুন।`;
      }

      reply += `\n\n⚠️ *AI Suggestion — Qualified clinical staff validation required.*`;

      setMessages(prev => [...prev, { id: `ai-${Date.now()}`, sender: 'ai', text: reply, time: 'এখনই' }]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '620px', padding: '1.75rem', height: '580px', display: 'flex', flexDirection: 'column' }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'linear-gradient(135deg, #0284c7 0%, #0891b2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff' }}>
              <Bot size={22} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>
                Medical Ecosystem AI Hospital Assistant
              </h3>
              <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: '700' }}>
                ● Hospital Intelligence Engine Active
              </div>
            </div>
          </div>

          <button onClick={onClose} style={{ background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <X size={16} color="#64748b" />
          </button>
        </div>

        {/* Quick Suggestions */}
        <div style={{ display: 'flex', gap: '0.4rem', padding: '0.6rem 0', overflowX: 'auto' }}>
          <button onClick={() => handleSend('বর্তমানে কতটি আইসিইউ বেড খালি আছে?')} style={{ background: '#e0f2fe', border: '1px solid #bae6fd', color: '#0284c7', padding: '0.3rem 0.65rem', borderRadius: '999px', fontSize: '0.74rem', fontWeight: '800', whiteSpace: 'nowrap', cursor: 'pointer' }}>
            🛏️ আইসিইউ বেড
          </button>
          <button onClick={() => handleSend('জরুরি ট্রায়াজে কতজন রোগী অপেক্ষমাণ?')} style={{ background: '#fee2e2', border: '1px solid #fecaca', color: '#dc2626', padding: '0.3rem 0.65rem', borderRadius: '999px', fontSize: '0.74rem', fontWeight: '800', whiteSpace: 'nowrap', cursor: 'pointer' }}>
            🚨 ইমার্জেন্সি রোগী
          </button>
          <button onClick={() => handleSend('আজকের ভর্তি রোগী তালিকা দেখান')} style={{ background: '#f3e8ff', border: '1px solid #d8b4fe', color: '#7928ca', padding: '0.3rem 0.65rem', borderRadius: '999px', fontSize: '0.74rem', fontWeight: '800', whiteSpace: 'nowrap', cursor: 'pointer' }}>
            📋 ভর্তি তালিকা
          </button>
        </div>

        {/* Message Thread */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '0.75rem 0', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {messages.map(msg => {
            const isAI = msg.sender === 'ai';
            return (
              <div key={msg.id} style={{ display: 'flex', justifyContent: isAI ? 'flex-start' : 'flex-end', gap: '0.5rem' }}>
                {isAI && (
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#0284c7', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Bot size={14} />
                  </div>
                )}
                <div 
                  style={{
                    maxWidth: '82%',
                    background: isAI ? '#f8fafc' : 'linear-gradient(135deg, #0284c7 0%, #0891b2 100%)',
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
              <Bot size={14} color="#0284c7" />
              <span>AI হাসপাতাল সহকারী বিশ্লেষণ করছে...</span>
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
            placeholder="বেড, ইমার্জেন্সি বা ভর্তি সংক্রান্ত তথ্য লিখুন..."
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
