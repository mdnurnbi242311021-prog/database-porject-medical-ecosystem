import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
  Bot, 
  Sparkles, 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Copy, 
  Check, 
  ShieldCheck, 
  AlertCircle, 
  FileText, 
  Heart, 
  Activity, 
  Pill, 
  Salad, 
  Bandage, 
  Flame, 
  HelpCircle,
  RefreshCw
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { AIService } from '../../ai/engine/aiService';

export default function PortalAIAssistant() {
  const ecosystem = useEcosystem();
  const { patient, vitals, prescriptions, testRequests, uploadedDocuments } = ecosystem;

  // Initialize AIService instance
  const aiService = useMemo(() => new AIService(ecosystem), [ecosystem]);

  const [messages, setMessages] = useState([
    {
      id: 'msg-welcome',
      sender: 'ai',
      badge: 'Clinical Copilot Active',
      text: `হ্যালো ${patient?.name || 'সম্মানিত রোগী'}! আমি আপনার প্ল্যাটফর্ম-কানেক্টেড **Personal AI Health Copilot**। 

আপনার রোগ লক্ষণ, প্রেসক্রিপশন, রক্তচাপ, ল্যাব টেস্ট রিপোর্ট, ওষুধের সঠিক ডোজ, ডায়েট ও জরুরি প্রাথমিক চিকিৎসা সংক্রান্ত যেকোনো প্রশ্ন করতে পারেন। আমি ২৪/৭ আপনাকে চিকিৎসাবিজ্ঞানসম্মত তথ্য প্রদানে প্রস্তুত।`,
      suggestions: [
        'আমার প্রেসক্রিপশন বুঝিয়ে দিন',
        'রক্তচাপ ও হার্ট রেট বিশ্লেষণ',
        'জ্বর ও ডেঙ্গু লক্ষণ গাইড',
        'গ্যাস্ট্রিক ও বুক জ্বালা প্রতিকার'
      ],
      timestamp: new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [activeCategoryTab, setActiveCategoryTab] = useState('symptoms');

  const chatContainerRef = useRef(null);
  const isInitialMount = useRef(true);

  // Auto scroll to bottom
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
  }, [messages, isTyping, streamingText]);

  // Categorized Prompt Library
  const promptCategories = {
    symptoms: [
      'জ্বর ও ডেঙ্গুর বিপদচিহ্ন কি কি?',
      'সর্দি, কাশি ও গলা ব্যথার ঘরোয়া উপায়',
      'গ্যাস্ট্রিক ও বুক জ্বালাপোড়া সমাধান',
      'মাথাব্যথা ও মাইগ্রেন উপশম গাইড'
    ],
    medicines: [
      'প্যারাসিটামল সেবনের নিরাপদ ডোজ কত?',
      'খাওয়ার কতক্ষণ আগে ওমিপ্রাজল খেতে হয়?',
      'অ্যান্টিবায়োটিক সেবনে কি কি সতর্কতা জরুরি?'
    ],
    myhealth: [
      'আমার আজকের প্রেসক্রিপশন বুঝিয়ে দিন',
      'আমার রক্তচাপ ও হার্ট রেট রেঞ্জ বিশ্লেষণ',
      'আমার BMI এবং আদর্শ ওজন লক্ষ্যমাত্রা',
      'আমার সিবিসি (CBC) ল্যাব রিপোর্ট সারাংশ'
    ],
    diet: [
      'ডায়াবেটিস রোগীর আদর্শ খাদ্যতালিকা',
      'উচ্চ রক্তচাপ ও হার্টের জন্য উপকারী ডায়েট',
      'সুস্থ থাকতে প্রতিদিন কতটুকু পানি পান করবেন?'
    ],
    firstaid: [
      'সামান্য কেটে গেলে প্রাথমিক চিকিৎসা কি?',
      'শরীরের কোনো অংশ পুড়ে গেলে করণীয় কি?',
      'কুকুর বা বিড়াল কামড়ালে তাৎক্ষণিক পদক্ষেপ'
    ]
  };

  // Web Speech API Voice Recognition (STT)
  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('আপনার ব্রাউজারে ভয়েস ইনপুট ফিচার সমর্থিত নয়। দয়া করে লিখে প্রশ্ন করুন।');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'bn-BD';
    recognition.continuous = false;
    recognition.interimResults = false;

    if (!isListening) {
      setIsListening(true);
      recognition.start();

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setIsListening(false);
        if (transcript) {
          setInput(transcript);
          handleSend(transcript);
        }
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };
    } else {
      recognition.stop();
      setIsListening(false);
    }
  };

  // Text to Speech (TTS)
  const handleSpeak = (text) => {
    if (!('speechSynthesis' in window)) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    // Strip markdown formatting for clear speech
    const cleanText = text
      .replace(/[#*`_~]/g, '')
      .replace(/•/g, '')
      .replace(/\[.*?\]/g, '')
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'bn-BD';
    utterance.rate = 1.0;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Main Query Dispatcher
  const handleSend = async (textToSend = input) => {
    const q = textToSend.trim();
    if (!q) return;

    const userMsgId = `usr-${Date.now()}`;
    setMessages(prev => [
      ...prev,
      {
        id: userMsgId,
        sender: 'user',
        text: q,
        timestamp: new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })
      }
    ]);

    setInput('');
    setIsTyping(true);
    setStreamingText('');

    try {
      aiService.updateState(ecosystem);

      const response = await aiService.sendQuery({
        query: q,
        role: 'patient',
        userContext: {
          patientName: patient?.name,
          patientId: patient?.healthcareId,
          division: patient?.division,
          district: patient?.district
        }
      });

      const aiReply = response.textReply || 'আপনার প্রশ্নটি বিশ্লেষণ করা হয়েছে। সুনির্দিষ্ট চিকিৎসার জন্য সংশ্লিষ্ট বিশেষজ্ঞ চিকিৎসকের পরামর্শ নিন।';

      setMessages(prev => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          badge: response.badge || 'AI Clinical Analysis',
          text: aiReply,
          sources: response.sources || ['Medical Ecosystem Clinical AI'],
          suggestions: response.suggestions || [],
          timestamp: new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: 'ai',
          badge: 'Health Assistant',
          text: `আপনার প্রশ্নের উত্তর তৈরি করা সম্ভব হচ্ছে। অনুগ্রহ করে পুনরায় লিখুন বা নিচের কুইক প্রম্পট নির্বাচন করুন।`,
          timestamp: new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsTyping(false);
      setStreamingText('');
    }
  };

  // Simple Markdown Styler
  const renderFormattedContent = (content) => {
    if (!content) return null;
    const lines = content.split('\n');

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        {lines.map((line, idx) => {
          const trimmed = line.trim();
          if (!trimmed) return <div key={idx} style={{ height: '0.3rem' }} />;

          // H3 Heading
          if (trimmed.startsWith('### ')) {
            return (
              <h4 key={idx} style={{ fontSize: '1rem', fontWeight: '900', color: '#1e1b4b', margin: '0.5rem 0 0.2rem 0', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                {trimmed.replace('### ', '')}
              </h4>
            );
          }

          // Bullet Points
          if (trimmed.startsWith('* ') || trimmed.startsWith('• ') || trimmed.startsWith('- ')) {
            const textContent = trimmed.substring(2);
            return (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.88rem', lineHeight: '1.5' }}>
                <span style={{ color: '#7928ca', fontWeight: 'bold' }}>•</span>
                <span dangerouslySetInnerHTML={{ __html: textContent.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/_(.*?)_/g, '<em>$1</em>') }} />
              </div>
            );
          }

          // Numbered Items
          if (/^\d+\./.test(trimmed)) {
            return (
              <div key={idx} style={{ fontSize: '0.88rem', lineHeight: '1.5', paddingLeft: '0.3rem' }} dangerouslySetInnerHTML={{ __html: trimmed.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/_(.*?)_/g, '<em>$1</em>') }} />
            );
          }

          // Alerts and quotes
          if (trimmed.startsWith('⚠️') || trimmed.startsWith('🚨') || trimmed.startsWith('💡') || trimmed.startsWith('🔒')) {
            return (
              <div 
                key={idx} 
                style={{ 
                  background: trimmed.startsWith('🚨') ? '#fee2e2' : trimmed.startsWith('⚠️') ? '#fef3c7' : '#f3e8ff', 
                  border: `1px solid ${trimmed.startsWith('🚨') ? '#fca5a5' : trimmed.startsWith('⚠️') ? '#fde047' : '#d8b4fe'}`,
                  borderRadius: '10px', 
                  padding: '0.55rem 0.85rem', 
                  margin: '0.4rem 0',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  color: trimmed.startsWith('🚨') ? '#991b1b' : trimmed.startsWith('⚠️') ? '#854d0e' : '#581c87'
                }}
                dangerouslySetInnerHTML={{ __html: trimmed.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/_(.*?)_/g, '<em>$1</em>') }}
              />
            );
          }

          // Normal Paragraph with Bold Parser
          return (
            <p key={idx} style={{ margin: 0, fontSize: '0.9rem', lineHeight: '1.55' }} dangerouslySetInnerHTML={{ __html: trimmed.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/_(.*?)_/g, '<em>$1</em>') }} />
          );
        })}
      </div>
    );
  };

  return (
    <div 
      className="glass-card"
      style={{
        background: '#ffffff',
        borderRadius: '24px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 8px 30px rgba(0,0,0,0.04)',
        margin: '1.75rem 0',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* ========================================================
          1. HEADER WITH PULSING ROBOT BADGE & VOICE TRIGGER
          ======================================================== */}
      <div 
        style={{
          background: 'linear-gradient(135deg, #1e1035 0%, #2e1065 60%, #3b0764 100%)',
          color: '#ffffff',
          padding: '1.25rem 1.75rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.85rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div 
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #7928ca 0%, #ec4899 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 15px rgba(236, 72, 153, 0.4)',
              position: 'relative'
            }}
          >
            <Bot size={26} color="#ffffff" />
            <span style={{ position: 'absolute', bottom: '-2px', right: '-2px', width: '12px', height: '12px', background: '#10b981', borderRadius: '50%', border: '2px solid #1e1035' }} />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '900', letterSpacing: '0.02em', margin: 0 }}>
                MEDICAL ECOSYSTEM AI
              </h3>
              <span style={{ fontSize: '0.68rem', background: 'rgba(255,255,255,0.18)', padding: '0.15rem 0.55rem', borderRadius: '999px', fontWeight: '800', letterSpacing: '0.04em' }}>
                CLINICAL GRADE • 24/7
              </span>
            </div>
            <div style={{ fontSize: '0.78rem', color: '#d8b4fe', marginTop: '0.15rem' }}>
              রোগীর রিয়েল-টাইম তথ্য, প্রেসক্রিপশন, উপসর্গ ও চিকিৎসা সহায়ক ইঞ্জিন
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {/* Voice Input Button */}
          <button
            type="button"
            onClick={handleVoiceInput}
            style={{
              background: isListening ? '#ef4444' : 'rgba(255, 255, 255, 0.15)',
              border: isListening ? '1.5px solid #ffffff' : '1px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '999px',
              padding: '0.45rem 0.95rem',
              color: '#ffffff',
              fontSize: '0.8rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              transition: 'all 0.2s',
              boxShadow: isListening ? '0 0 15px rgba(239, 68, 68, 0.6)' : 'none'
            }}
          >
            {isListening ? <MicOff size={15} /> : <Mic size={15} />}
            <span>{isListening ? 'শুনছি... (বলুন)' : 'ভয়েস AI'}</span>
          </button>

          {/* Reset chat button */}
          <button
            type="button"
            onClick={() => {
              setMessages([{
                id: 'msg-welcome-reset',
                sender: 'ai',
                badge: 'Clinical Copilot Active',
                text: `হ্যালো ${patient?.name || 'সম্মানিত রোগী'}! নতুন আলোচনার জন্য আমি প্রস্তুত। যেকোনো স্বাস্থ্য বিষয়ক প্রশ্ন লিখুন।`,
                suggestions: ['আমার আজকের প্রেসক্রিপশন', 'রক্তচাপ ও হার্ট রেট', 'জ্বর ও ডেঙ্গু লক্ষণ'],
                timestamp: new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })
              }]);
            }}
            title="নতুন চ্যাট শুরু করুন"
            style={{
              background: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.25)',
              borderRadius: '10px',
              padding: '0.45rem',
              color: '#ffffff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <RefreshCw size={15} />
          </button>
        </div>
      </div>

      {/* ========================================================
          2. CHAT MESSAGES STREAM CANVAS
          ======================================================== */}
      <div 
        ref={chatContainerRef}
        style={{
          padding: '1.5rem',
          minHeight: '340px',
          maxHeight: '440px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.15rem',
          background: 'linear-gradient(180deg, #fdfcff 0%, #f7f5ff 100%)'
        }}
      >
        {messages.map((m) => {
          const isAi = m.sender === 'ai';
          return (
            <div
              key={m.id}
              style={{
                alignSelf: isAi ? 'flex-start' : 'flex-end',
                maxWidth: isAi ? '88%' : '75%',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.35rem'
              }}
            >
              {/* Message Bubble */}
              <div
                style={{
                  padding: isAi ? '1.15rem 1.35rem' : '0.85rem 1.25rem',
                  borderRadius: isAi ? '22px 22px 22px 6px' : '22px 22px 6px 22px',
                  background: isAi ? '#ffffff' : 'linear-gradient(135deg, #7928ca 0%, #9333ea 100%)',
                  color: isAi ? '#1e1b4b' : '#ffffff',
                  border: isAi ? '1.5px solid #e9d5ff' : 'none',
                  boxShadow: isAi ? '0 4px 18px rgba(121, 40, 202, 0.06)' : '0 4px 14px rgba(121, 40, 202, 0.25)',
                  fontSize: '0.92rem',
                  lineHeight: 1.6,
                  position: 'relative'
                }}
              >
                {/* AI Badge & Audio Tools Header */}
                {isAi && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem', paddingBottom: '0.4rem', borderBottom: '1px solid #f3e8ff' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <span style={{ fontSize: '0.72rem', background: '#f3e8ff', color: '#7928ca', padding: '0.15rem 0.55rem', borderRadius: '6px', fontWeight: '800' }}>
                        {m.badge || 'Clinical AI'}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      {/* Text to speech voice button */}
                      <button
                        type="button"
                        onClick={() => handleSpeak(m.text)}
                        title="AI ভয়েস শুনুন"
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#7928ca', padding: '0.2rem' }}
                      >
                        <Volume2 size={15} />
                      </button>

                      {/* Copy message button */}
                      <button
                        type="button"
                        onClick={() => handleCopy(m.id, m.text)}
                        title="কপি করুন"
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: copiedId === m.id ? '#059669' : '#94a3b8', padding: '0.2rem' }}
                      >
                        {copiedId === m.id ? <Check size={14} /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>
                )}

                {/* Formatted Content */}
                {isAi ? renderFormattedContent(m.text) : (
                  <div style={{ fontSize: '0.92rem', fontWeight: '600' }}>{m.text}</div>
                )}

                {/* AI Source Tagging */}
                {isAi && m.sources && m.sources.length > 0 && (
                  <div style={{ marginTop: '0.75rem', paddingTop: '0.4rem', borderTop: '1px solid #f1f5f9', fontSize: '0.72rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
                    <ShieldCheck size={13} color="#059669" />
                    <span>উৎস: {m.sources.join(' • ')}</span>
                  </div>
                )}
              </div>

              {/* Message Time and Interactive Suggestion Pills */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', alignSelf: isAi ? 'flex-start' : 'flex-end', fontSize: '0.72rem', color: '#94a3b8', paddingLeft: '0.4rem' }}>
                <span>{m.timestamp}</span>
              </div>

              {/* Interactive Follow-up Pills (for AI messages) */}
              {isAi && m.suggestions && m.suggestions.length > 0 && (
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: '0.25rem' }}>
                  {m.suggestions.map((sug, sIdx) => (
                    <button
                      key={sIdx}
                      type="button"
                      onClick={() => handleSend(sug)}
                      style={{
                        background: '#ffffff',
                        border: '1px solid #d8b4fe',
                        borderRadius: '999px',
                        padding: '0.25rem 0.75rem',
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        color: '#6b21a8',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        transition: 'all 0.15s'
                      }}
                    >
                      <Sparkles size={11} color="#9333ea" />
                      <span>{sug}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {/* Typing Animation indicator */}
        {isTyping && (
          <div style={{ alignSelf: 'flex-start', background: '#ffffff', padding: '0.75rem 1.1rem', borderRadius: '18px 18px 18px 4px', fontSize: '0.84rem', color: '#7928ca', border: '1.5px solid #e9d5ff', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 2px 10px rgba(0,0,0,0.03)' }}>
            <div style={{ display: 'flex', gap: '4px' }}>
              <span className="typing-dot" style={{ width: '6px', height: '6px', background: '#7928ca', borderRadius: '50%' }} />
              <span className="typing-dot" style={{ width: '6px', height: '6px', background: '#9333ea', borderRadius: '50%' }} />
              <span className="typing-dot" style={{ width: '6px', height: '6px', background: '#ec4899', borderRadius: '50%' }} />
            </div>
            <span style={{ fontWeight: '700' }}>AI ক্লিনিক্যাল নলেজবেস ও স্বাস্থ্য রেকর্ড বিশ্লেষণ করছে...</span>
          </div>
        )}
      </div>

      {/* ========================================================
          3. CATEGORIZED QUICK HEALTH PROMPT TABS
          ======================================================== */}
      <div style={{ background: '#f8fafc', borderTop: '1px solid #e2e8f0', padding: '0.65rem 1.25rem' }}>
        
        {/* Category Selector Tabs */}
        <div style={{ display: 'flex', gap: '0.35rem', overflowX: 'auto', paddingBottom: '0.4rem', marginBottom: '0.5rem' }}>
          {[
            { id: 'symptoms', label: '🩺 উপসর্গ ও রোগ', icon: Activity },
            { id: 'myhealth', label: '📊 আমার প্রোফাইল', icon: Heart },
            { id: 'medicines', label: '💊 ওষুধ তথ্য', icon: Pill },
            { id: 'diet', label: '🥗 ডায়েট ও পুষ্টি', icon: Salad },
            { id: 'firstaid', label: '🩹 প্রাথমিক চিকিৎসা', icon: Bandage }
          ].map(cat => {
            const Icon = cat.icon;
            const isSel = activeCategoryTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategoryTab(cat.id)}
                style={{
                  padding: '0.35rem 0.75rem',
                  borderRadius: '999px',
                  border: isSel ? '1.5px solid #7928ca' : '1px solid #cbd5e1',
                  background: isSel ? '#f3e8ff' : '#ffffff',
                  color: isSel ? '#6b21a8' : '#475569',
                  fontSize: '0.78rem',
                  fontWeight: isSel ? '800' : '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  whiteSpace: 'nowrap'
                }}
              >
                <Icon size={13} color={isSel ? '#7928ca' : '#64748b'} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Prompt Chips corresponding to selected category */}
        <div style={{ display: 'flex', gap: '0.4rem', overflowX: 'auto', paddingBottom: '0.2rem' }}>
          {promptCategories[activeCategoryTab]?.map((promptText, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSend(promptText)}
              style={{
                background: '#ffffff',
                border: '1px solid #cbd5e1',
                borderRadius: '10px',
                padding: '0.4rem 0.8rem',
                fontSize: '0.78rem',
                fontWeight: '600',
                color: '#1e293b',
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                transition: 'all 0.15s',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}
            >
              <Sparkles size={11} color="#7928ca" />
              <span>{promptText}</span>
            </button>
          ))}
        </div>

      </div>

      {/* ========================================================
          4. INTUITIVE QUERY INPUT FORM
          ======================================================== */}
      <form 
        onSubmit={(e) => { e.preventDefault(); handleSend(); }}
        style={{ 
          padding: '0.85rem 1.25rem', 
          background: '#ffffff', 
          borderTop: '1px solid #e2e8f0', 
          display: 'flex', 
          gap: '0.65rem',
          alignItems: 'center'
        }}
      >
        <div style={{ position: 'relative', flex: 1 }}>
          <input 
            type="text"
            placeholder="যেকোনো রোগ, লক্ষণ, ওষুধ, ডায়েট বা রিপোর্ট নিয়ে বাংলায় বা ইংরেজিতে লিখুন..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isTyping}
            style={{ 
              width: '100%', 
              padding: '0.75rem 1.15rem', 
              border: '1.5px solid #cbd5e1', 
              borderRadius: '999px', 
              outline: 'none', 
              fontSize: '0.92rem',
              fontWeight: '600',
              color: '#1e1b4b',
              background: '#f8fafc'
            }}
          />
        </div>

        <button 
          type="submit" 
          disabled={!input.trim() || isTyping}
          className="btn-primary-gradient" 
          style={{ 
            padding: '0.75rem 1.4rem', 
            borderRadius: '999px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            fontSize: '0.88rem',
            fontWeight: '800',
            opacity: (!input.trim() || isTyping) ? 0.6 : 1,
            cursor: (!input.trim() || isTyping) ? 'not-allowed' : 'pointer'
          }}
        >
          <span>জিজ্ঞাসা করুন</span>
          <Send size={15} />
        </button>
      </form>

      {/* Footer Legal Disclaimer */}
      <div style={{ padding: '0.45rem 1.25rem', background: '#faf5ff', borderTop: '1px solid #f3e8ff', fontSize: '0.72rem', color: '#6b21a8', textAlign: 'center' }}>
        🔒 AI-উৎপন্ন তথ্য স্বাস্থ্য সচেতনতার জন্য। যেকোনো জটিলতায় সর্বদা রেজিস্টার্ড চিকিৎসকের পরামর্শ নিন।
      </div>
    </div>
  );
}
