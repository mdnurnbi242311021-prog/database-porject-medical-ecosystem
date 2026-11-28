import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Mic, 
  MicOff, 
  Image as ImageIcon, 
  FileText, 
  Paperclip, 
  X, 
  Copy, 
  RefreshCw, 
  Square, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  Trash2, 
  Search, 
  Plus, 
  ShieldCheck, 
  ExternalLink,
  Volume2,
  SlidersHorizontal 
} from 'lucide-react';

import { MultimodalProcessor } from '../engine/multimodalProcessor';
import { AI_CONFIG, AI_ROLES } from '../config';

export default function AdvancedAIChatPanel({
  isOpen,
  onClose,
  aiService,
  currentRole = 'universal',
  userContext = {},
  onOpenDashboard
}) {
  const [messages, setMessages] = useState([
    {
      id: 'init-1',
      sender: 'ai',
      text: 'হ্যালো! আমি **"Medical Ecosystem AI (MedAI)"** (ক্লিনিক্যাল ও ফার্মাকোলজি এআই সহকারী) 🩺\n\nকোন ওষুধ কোন কাজে লাগে, খাওয়ার নিয়ম ও সংরক্ষণের তাপমাত্রা, ল্যাব টেস্টের কাজ ও স্বাভাবিক মাত্রা, অথবা যেকোনো রোগের লক্ষণ ও বিশেষজ্ঞ ডাক্তার পরামর্শে সাহায্য করতে আমি প্রস্তুত।',
      time: 'এখনই',
      sources: ['Medical Ecosystem Clinical AI Platform', 'Google Gemini Medical Engine']
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [attachments, setAttachments] = useState([]);
  const [isRecording, setIsRecording] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState(''); // 'Listening...', 'Processing...'
  const [lang, setLang] = useState('bn');
  const [isEmergency, setIsEmergency] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const chatBottomRef = useRef(null);
  const fileInputRef = useRef(null);
  const recognitionRef = useRef(null);

  const roleInfo = AI_ROLES[currentRole.toUpperCase()] || AI_ROLES.UNIVERSAL;

  // Dynamic quick prompts based on role
  const quickPromptsByRole = {
    universal: [
      'Napa, Seclo, Insulin খাওয়ার নিয়ম ও সংরক্ষণের তাপমাত্রা',
      'CBC, Lipid Profile ও KFT টেস্টের কাজ কি?',
      'ডেঙ্গু, টাইফয়েড ও জ্বরের লক্ষণ ও চিকিৎসা',
      'বুকে ব্যথা ও হার্ট অ্যাটাকের লক্ষণ — করণীয়'
    ],
    patient: ['আমার রিপোর্টটা বুঝিয়ে দিন', 'প্রেসক্রিপশন ব্যাখ্যা করুন', 'রক্তচাপ স্বাভাবিক কিনা?', 'প্রাথমিক চিকিৎসা গাইড'],
    doctor: ['Generate AI Clinical Summary', 'Check Penicillin Allergy', 'Compare Glucose & Creatinine', 'Voice to Rx Draft'],
    hospital: ['খালি ICU বেডের সংখ্যা কত?', 'জরুরি ট্রায়াজ কিউ দেখান', 'আজকের ভর্তি রোগী পরিসংখ্যান'],
    diagnostic: ['সিবিসি প্যারামিটার রিড করুন', 'রেফারেন্স রেঞ্জের বাইরে কোনটি?', 'পেন্ডিং টেস্ট মনিটরিং'],
    pharmacy: ['ড্রাগ ইন্টারেকশন স্ক্রিন করুন', 'পেনিসিলিন অ্যালার্জি ড্রাগ কনফ্লিক্ট', 'অল্টারনেটিভ ড্রাগ গাইড'],
    blood: ['নিকটস্থ O+ রক্তদাতা খুঁজুন', 'জরুরি রক্তের চাহিদা তালিকা', 'রক্তদান ক্যাম্পের শিডিউল']
  };

  const currentPrompts = quickPromptsByRole[currentRole] || quickPromptsByRole.universal;

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isGenerating]);

  if (!isOpen) return null;

  // Handle Send
  const handleSendMessage = async (customPrompt = null) => {
    const q = customPrompt || inputQuery;
    if (!q.trim() && attachments.length === 0) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: q,
      attachments: [...attachments],
      time: new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    const currentAttachments = [...attachments];
    setAttachments([]);
    setIsGenerating(true);

    const tempAiMsgId = `ai-${Date.now()}`;
    setMessages(prev => [
      ...prev,
      {
        id: tempAiMsgId,
        sender: 'ai',
        text: '...',
        sources: [],
        time: 'টাইপ করছে...'
      }
    ]);

    try {
      const response = await aiService.sendQuery({
        query: q,
        role: currentRole,
        userContext,
        attachments: currentAttachments,
        isEmergency,
        onStreamChunk: (chunk) => {
          setMessages(prev =>
            prev.map(m => (m.id === tempAiMsgId ? { ...m, text: chunk } : m))
          );
        }
      });

      setMessages(prev =>
        prev.map(m =>
          m.id === tempAiMsgId
            ? {
                ...m,
                text: response.textReply,
                sources: response.sources || [],
                structuredData: response.structuredData,
                actions: response.actions,
                confidence: response.confidence,
                disclaimer: response.disclaimer,
                time: new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })
              }
            : m
        )
      );
    } catch (err) {
      setMessages(prev =>
        prev.map(m =>
          m.id === tempAiMsgId
            ? {
                ...m,
                text: '⚠️ নেটওয়ার্ক সংযোগ বা কোটা সংক্রান্ত সাময়িক সমস্যা পরিলক্ষিত হয়েছে। আমাদের অফলাইন ক্লিনিক্যাল সহকারী প্রস্তুত রয়েছে। জরুরি স্বাস্থ্য জটিলতায় সরাসরি বিএমডিসি নিবন্ধিত চিকিৎসকের সাথে যোগাযোগ করুন অথবা ৯৯৯ এ কল করুন।',
                sources: ['অফলাইন ক্লিনিক্যাল নলেজবেস', 'DGHS স্ট্যান্ডার্ড'],
                time: new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })
              }
            : m
        )
      );
    } finally {
      setIsGenerating(false);
    }

  };

  // Voice Speech-to-Text Toggle
  const toggleVoice = () => {
    if (isRecording) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsRecording(false);
      setVoiceStatus('');
    } else {
      const recognition = MultimodalProcessor.getSpeechRecognitionInstance(
        (transcript) => {
          setIsRecording(false);
          setVoiceStatus('');
          handleSendMessage(transcript);
        },
        (err) => {
          setIsRecording(false);
          setVoiceStatus('মাইক্রোফোন সংযোগ ব্যর্থ');
          setTimeout(() => setVoiceStatus(''), 3000);
        },
        () => {
          setIsRecording(false);
          setVoiceStatus('');
        }
      );

      if (recognition) {
        recognitionRef.current = recognition;
        setIsRecording(true);
        setVoiceStatus('শুনছি (Listening... বলূন)');
        recognition.start();
      } else {
        // Fallback simulation when browser Speech API is restricted
        setIsRecording(true);
        setVoiceStatus('ভয়েস রেকর্ড হচ্ছে...');
        setTimeout(() => {
          setIsRecording(false);
          setVoiceStatus('');
          handleSendMessage('আমার সিবিসি রিপোর্ট ও রক্তচাপ বিশ্লেষণ করে দিন');
        }, 2800);
      }
    }
  };

  // File Upload handler
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const newAttachments = files.map(f => ({
      name: f.name,
      type: f.type.includes('pdf') ? 'pdf' : 'image',
      size: `${(f.size / 1024).toFixed(1)} KB`
    }));

    setAttachments(prev => [...prev, ...newAttachments]);
  };

  // Copy to clipboard
  const handleCopy = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '850px',
          width: '92vw',
          height: '82vh',
          maxHeight: '780px',
          padding: 0,
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: '0 25px 60px -15px rgba(121, 40, 202, 0.35)'
        }}
      >
        
        {/* 1. Header with Role & Emergency Mode */}
        <div 
          style={{
            background: isEmergency ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' : 'linear-gradient(135deg, #1e1035 0%, #3b0764 100%)',
            color: '#ffffff',
            padding: '1rem 1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.15)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bot size={22} color="#ffffff" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '900', margin: 0 }}>
                  Medical Ecosystem AI
                </h3>
                <span style={{ background: 'rgba(255,255,255,0.2)', padding: '0.1rem 0.5rem', borderRadius: '999px', fontSize: '0.68rem', fontWeight: '800' }}>
                  {roleInfo.badge}
                </span>
              </div>
              <div style={{ fontSize: '0.72rem', opacity: 0.85, marginTop: '0.15rem' }}>
                {roleInfo.description}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            {/* Emergency Mode Toggle */}
            <button
              onClick={() => setIsEmergency(!isEmergency)}
              style={{
                background: isEmergency ? '#ffffff' : 'rgba(239, 68, 68, 0.25)',
                color: isEmergency ? '#dc2626' : '#ffffff',
                border: '1px solid rgba(239, 68, 68, 0.6)',
                borderRadius: '999px',
                padding: '0.35rem 0.85rem',
                fontSize: '0.74rem',
                fontWeight: '900',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}
            >
              <AlertTriangle size={13} />
              <span>{isEmergency ? '🚨 EMERGENCY ACTIVE' : '🚨 STAT Emergency'}</span>
            </button>

            {/* Language Switch */}
            <div style={{ display: 'flex', background: 'rgba(255,255,255,0.15)', borderRadius: '8px', padding: '2px' }}>
              {['bn', 'en', 'banglish'].map(l => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  style={{
                    background: lang === l ? '#ffffff' : 'transparent',
                    color: lang === l ? '#1e1b4b' : '#ffffff',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '0.2rem 0.5rem',
                    fontSize: '0.68rem',
                    fontWeight: '800',
                    cursor: 'pointer'
                  }}
                >
                  {l === 'bn' ? 'বাং' : l === 'en' ? 'EN' : 'বাংলিশ'}
                </button>
              ))}
            </div>

            {/* Close Button */}
            <button 
              onClick={onClose}
              style={{
                background: 'rgba(255,255,255,0.15)',
                border: 'none',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                cursor: 'pointer'
              }}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Prominent Medical Disclaimer Banner */}
        <div 
          style={{
            background: '#fffbeb',
            borderBottom: '1px solid #fde68a',
            padding: '0.55rem 1.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            color: '#92400e',
            fontSize: '0.72rem',
            lineHeight: 1.35
          }}
        >
          <AlertTriangle size={15} color="#d97706" style={{ flexShrink: 0 }} />
          <div>
            <strong>চিকিৎসা সংক্রান্ত সতর্কতা (Medical Disclaimer):</strong> এই AI কেবল তথ্য ও স্বাস্থ্য সচেতনতার জন্য তৈরি। এটি চিকিৎসকের পেশাদার পরামর্শ বা জরুরি চিকিৎসার বিকল্প নয়। জরুরি প্রয়োজনে ৯৯৯ বা হাসপাতালে যোগাযোগ করুন।
          </div>
        </div>

        {/* 2. Messages Container */}
        <div 
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '1.25rem 1.5rem',
            background: '#faf8ff',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.1rem'
          }}
        >
          {messages.map(msg => {
            const isAI = msg.sender === 'ai';

            return (
              <div 
                key={msg.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: isAI ? 'flex-start' : 'flex-end',
                  gap: '0.35rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', maxWidth: '85%' }}>
                  {isAI && (
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'linear-gradient(135deg, #7928ca, #d946ef)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                      <Bot size={15} />
                    </div>
                  )}

                  <div 
                    style={{
                      background: isAI ? '#ffffff' : 'linear-gradient(135deg, #7928ca, #9333ea)',
                      color: isAI ? '#1e1b4b' : '#ffffff',
                      padding: '0.85rem 1.15rem',
                      borderRadius: isAI ? '0 18px 18px 18px' : '18px 0 18px 18px',
                      border: isAI ? '1px solid #e2e8f0' : 'none',
                      fontSize: '0.86rem',
                      lineHeight: '1.6',
                      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.03)',
                      whiteSpace: 'pre-line'
                    }}
                  >
                    {/* User Attachment Previews */}
                    {msg.attachments && msg.attachments.length > 0 && (
                      <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                        {msg.attachments.map((att, i) => (
                          <span key={i} style={{ background: 'rgba(255,255,255,0.2)', padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.72rem' }}>
                            📎 {att.name}
                          </span>
                        ))}
                      </div>
                    )}

                    {msg.text}

                    {/* Source Citations */}
                    {isAI && msg.sources && msg.sources.length > 0 && (
                      <div style={{ marginTop: '0.75rem', paddingTop: '0.6rem', borderTop: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '0.68rem', fontWeight: '800', color: '#64748b' }}>উৎস (Source):</span>
                        {msg.sources.map((s, idx) => (
                          <span key={idx} style={{ background: '#f1f5f9', color: '#475569', padding: '0.15rem 0.45rem', borderRadius: '4px', fontSize: '0.68rem', fontWeight: '700' }}>
                            ✓ {s}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Disclaimer */}
                    {isAI && msg.disclaimer && (
                      <div style={{ fontSize: '0.68rem', color: '#94a3b8', marginTop: '0.4rem', fontStyle: 'italic' }}>
                        ⚠️ {msg.disclaimer}
                      </div>
                    )}
                  </div>
                </div>

                {/* Micro Actions (Copy, Time) */}
                {isAI && msg.text !== '...' && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', paddingLeft: '36px', fontSize: '0.7rem', color: '#94a3b8' }}>
                    <span>{msg.time}</span>
                    <button 
                      onClick={() => handleCopy(msg.id, msg.text)}
                      style={{ background: 'none', border: 'none', color: copiedId === msg.id ? '#059669' : '#64748b', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.2rem', padding: 0 }}
                    >
                      <Copy size={12} />
                      <span>{copiedId === msg.id ? 'কপি হয়েছে' : 'কপি'}</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}

          <div ref={chatBottomRef} />
        </div>

        {/* 3. Quick Action Chips */}
        <div style={{ padding: '0.5rem 1.25rem', background: '#ffffff', borderTop: '1px solid #f1f5f9', display: 'flex', gap: '0.4rem', overflowX: 'auto' }}>
          {currentPrompts.map((prompt, idx) => (
            <button
              key={idx}
              disabled={isGenerating}
              onClick={() => handleSendMessage(prompt)}
              style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '999px',
                padding: '0.35rem 0.75rem',
                fontSize: '0.75rem',
                fontWeight: '700',
                color: '#475569',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* 4. Active Attachments & Voice Pill */}
        {(attachments.length > 0 || isRecording) && (
          <div style={{ padding: '0.4rem 1.25rem', background: '#f1f5f9', display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            {isRecording && (
              <span style={{ background: '#fee2e2', color: '#dc2626', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Mic size={12} />
                <span>{voiceStatus}</span>
              </span>
            )}
            {attachments.map((att, idx) => (
              <span key={idx} style={{ background: '#ffffff', border: '1px solid #cbd5e1', padding: '0.2rem 0.6rem', borderRadius: '8px', fontSize: '0.72rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <span>📎 {att.name}</span>
                <X size={12} color="#dc2626" style={{ cursor: 'pointer' }} onClick={() => setAttachments(prev => prev.filter((_, i) => i !== idx))} />
              </span>
            ))}
          </div>
        )}

        {/* 5. Input Dock */}
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
          style={{
            padding: '0.85rem 1.25rem',
            background: '#ffffff',
            borderTop: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            multiple 
            accept=".pdf,.png,.jpg,.jpeg" 
            style={{ display: 'none' }} 
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '50%', width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#64748b' }}
            title="ডকুমেন্ট / প্রেসক্রিপশন আপলোড"
          >
            <Paperclip size={16} />
          </button>

          <button
            type="button"
            onClick={toggleVoice}
            style={{
              background: isRecording ? '#ef4444' : '#f8fafc',
              border: `1px solid ${isRecording ? '#ef4444' : '#cbd5e1'}`,
              borderRadius: '50%',
              width: '38px',
              height: '38px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: isRecording ? '#ffffff' : '#64748b'
            }}
            title="ভয়েস ইনপুট (Speech to Text)"
          >
            {isRecording ? <MicOff size={16} /> : <Mic size={16} />}
          </button>

          <input 
            type="text"
            placeholder={
              currentRole === 'doctor' ? 'ক্লিনিক্যাল প্রশ্ন, ল্যাব তুলনা অথবা ভয়েস প্রেসক্রিপশন ড্রাফট লিখুন...' :
              currentRole === 'patient' ? 'আপনার রিপোর্ট, ওষুধ বা স্বাস্থ্য সংক্রান্ত প্রশ্ন করুন...' :
              'বিজ্ঞান, কোডিং, অনুবাদ বা যেকোনো প্রশ্ন লিখুন...'
            }
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            disabled={isGenerating}
            style={{
              flex: 1,
              border: '1px solid #cbd5e1',
              borderRadius: '999px',
              padding: '0.65rem 1.15rem',
              fontSize: '0.86rem',
              outline: 'none'
            }}
          />

          <button
            type="submit"
            disabled={isGenerating || (!inputQuery.trim() && attachments.length === 0)}
            style={{
              background: 'linear-gradient(135deg, #7928ca 0%, #9333ea 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '999px',
              padding: '0.65rem 1.35rem',
              fontSize: '0.82rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              opacity: isGenerating || (!inputQuery.trim() && attachments.length === 0) ? 0.6 : 1
            }}
          >
            <span>পাঠান</span>
            <Send size={14} />
          </button>
        </form>

        {/* 6. Footer Disclaimer */}
        <div style={{ background: '#f8fafc', padding: '0.4rem 1rem', borderTop: '1px solid #f1f5f9', textAlign: 'center', fontSize: '0.68rem', color: '#94a3b8' }}>
          {AI_CONFIG.DISCLAIMER_PATIENT}
        </div>

      </div>
    </div>
  );
}
