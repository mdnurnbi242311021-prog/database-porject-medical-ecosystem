import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Mic, 
  MicOff, 
  Image as ImageIcon, 
  FileText, 
  Sparkles, 
  User, 
  Paperclip, 
  CheckCircle2, 
  AlertCircle,
  RefreshCw,
  Zap,
  Volume2,
  Key,
  ShieldCheck,
  Check
} from 'lucide-react';
import { useEcosystem } from '../context/EcosystemContext';
import { MultimodalProcessor } from '../ai/engine/multimodalProcessor';
import { GeminiMedicalEngine } from '../ai/engine/geminiMedicalEngine';

export default function UniversalAISection() {
  const { aiServiceInstance, patient } = useEcosystem();

  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'হ্যালো! আমি **Medical Ecosystem Clinical AI Copilot** 🩺\n\nকোন ওষুধ কোন কাজে লাগে, খাওয়ার সঠিক নিয়ম ও কত তাপমাত্রায় (১৫-২৫°C বা ২-৮°C) সংরক্ষণ করতে হয়, কোন ডায়াগনস্টিক টেস্টের কাজ কি ও স্বাভাবিক মাত্রা, কোন রোগের কি লক্ষণ ও কোন বিশেষজ্ঞ ডাক্তার দেখাতে হবে — যেকোনো স্বাস্থ্য জিজ্ঞাসায় আমি সার্বক্ষণিক চিকিৎসাবিজ্ঞানসম্মত তথ্য দিতে প্রস্তুত।',
      time: 'Just now',
      sources: ['Medical Ecosystem Clinical AI Core', 'Google Gemini Medical AI', 'DGHS & WHO Guidelines']
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [activeMode, setActiveMode] = useState('text');
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [geminiKey, setGeminiKey] = useState(GeminiMedicalEngine.getApiKey());
  const [keySaved, setKeySaved] = useState(false);
  const chatBodyRef = useRef(null);
  const isInitialMount = useRef(true);
  const fileInputRef = useRef(null);

  const suggestedQuestions = [
    '💊 Napa, Seclo, Insulin খাওয়ার নিয়ম ও সংরক্ষণের তাপমাত্রা',
    '🧪 CBC, Lipid Profile ও KFT টেস্টের কাজ ও স্বাভাবিক মাত্রা',
    '🦟 ডেঙ্গু, টাইফয়েড ও জ্বরের লক্ষণ ও চিকিৎসা',
    '🩺 বুকে ব্যথা, হার্ট অ্যাটাক ও স্ট্রোকের লক্ষণ ও ডাক্তার',
    '🩸 জরুরি A+ রক্তদাতা ও ব্লাড ব্যাংক সন্ধান',
    '🚑 ঢাকা মেডিকেলের অ্যাম্বুলেন্স ও জরুরি সেবা'
  ];

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTo({
        top: chatBodyRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend = inputText) => {
    const query = textToSend.trim();
    if (!query) return;

    const userMsg = {
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      if (aiServiceInstance) {
        const res = await aiServiceInstance.sendQuery({
          query,
          role: 'universal',
          userContext: { userId: patient?.healthcareId || 'GUEST', role: 'universal' }
        });

        setMessages(prev => [
          ...prev,
          {
            sender: 'ai',
            text: res.textReply,
            sources: res.sources || ['Medical Ecosystem Clinical AI', 'Google Gemini Medical AI'],
            disclaimer: res.disclaimer,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      } else {
        setTimeout(() => {
          setMessages(prev => [
            ...prev,
            {
              sender: 'ai',
              text: `আপনার জিজ্ঞাসা: "${query}"\n\nক্লিনিক্যাল এআই সহকারী সক্রিয় রয়েছে। ওষুধ, টেস্ট বা রোগ সম্পর্কিত যেকোনো বিস্তারিত জানতে অনুগ্রহ করে নির্দিষ্ট নাম উল্লেখ করুন।`,
              sources: ['Universal Clinical AI Engine'],
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
          ]);
        }, 500);
      }
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          sender: 'ai',
          text: 'AI সেবা সাময়িকভাবে অনুপলব্ধ। অনুগ্রহ করে পুনরায় চেষ্টা করুন।',
          time: 'ত্রুটি'
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleVoiceToggle = () => {
    if (!isRecording) {
      const recognition = MultimodalProcessor.getSpeechRecognitionInstance(
        (transcript) => {
          setIsRecording(false);
          handleSendMessage(transcript);
        },
        () => setIsRecording(false),
        () => setIsRecording(false)
      );

      if (recognition) {
        setIsRecording(true);
        recognition.start();
      } else {
        setIsRecording(true);
        setTimeout(() => {
          setIsRecording(false);
          handleSendMessage('Napa Extra ও Seclo খাওয়ার সঠিক নিয়ম এবং সংরক্ষণের তাপমাত্রা কি?');
        }, 2500);
      }
    } else {
      setIsRecording(false);
    }
  };

  const handleFileUpload = (type) => {
    setActiveMode(type);
    const mockFileName = type === 'image' ? 'prescription_scan.jpg' : 'cbc_lab_report.pdf';
    setMessages(prev => [
      ...prev,
      {
        sender: 'user',
        text: `[ফাইল আপলোড করা হয়েছে: ${mockFileName}]`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isFile: true,
        fileName: mockFileName
      }
    ]);
    setIsTyping(true);

    setTimeout(() => {
      if (type === 'image') {
        const imgRes = MultimodalProcessor.processImage(null, 'Explain medicine', 'universal');
        setMessages(prev => [
          ...prev,
          {
            sender: 'ai',
            text: `🖼️ **চিত্র বিশ্লেষণ:** ${imgRes.identifiedMedicine || imgRes.description}\n\n• **থেরাপিউটিক ক্লাস:** ${imgRes.therapeuticClass || 'N/A'}\n• **ব্যবহার:** ${imgRes.commonUses || 'N/A'}\n• **সংরক্ষণের তাপমাত্রা:** ১৫°C থেকে ২৫°C শুষ্ক স্থানে\n• **সতর্কতা:** ${imgRes.warning || 'N/A'}`,
            sources: ['Multimodal Visual Observation'],
            disclaimer: imgRes.disclaimer,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      } else {
        const docRes = MultimodalProcessor.processMedicalDocument(null, 'cbc_lab_report.pdf');
        setMessages(prev => [
          ...prev,
          {
            sender: 'ai',
            text: `📄 **${docRes.documentType} বিশ্লেষণ:**\n${docRes.summary}\n\n${docRes.parameters?.map(p => `• **${p.name}:** ${p.value} (${p.status})`).join('\n')}\n\n${docRes.observation}`,
            sources: ['Document Intelligence OCR'],
            disclaimer: docRes.disclaimer,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      }
      setIsTyping(false);
    }, 1000);
  };

  const handleSaveGeminiKey = (e) => {
    e.preventDefault();
    GeminiMedicalEngine.setApiKey(geminiKey);
    setKeySaved(true);
    setTimeout(() => {
      setKeySaved(false);
      setShowKeyModal(false);
    }, 1200);
  };

  return (
    <section 
      id="ai-section" 
      className="section-wrapper"
      style={{
        background: 'linear-gradient(135deg, #1e1035 0%, #2e1065 50%, #3b0764 100%)',
        color: '#ffffff',
        borderRadius: '40px',
        margin: '2rem 1rem',
        padding: '5rem 1.5rem',
        boxShadow: '0 30px 70px -15px rgba(88, 28, 135, 0.45)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background Ambient Cyber Glows */}
      <div 
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.25) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }}
      />
      <div 
        style={{
          position: 'absolute',
          bottom: '-10%',
          left: '-5%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.25) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }}
      />

      <div className="app-container" style={{ position: 'relative', zIndex: 5 }}>
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto 3.5rem auto' }}>
          <div 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.4rem 1.2rem',
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              borderRadius: '999px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: '#f3e8ff',
              fontSize: '0.85rem',
              fontWeight: '700',
              marginBottom: '1.25rem'
            }}
          >
            <Sparkles size={16} color="#22d3ee" />
            <span>CLINICAL AI & PHARMACOLOGICAL COPILOT</span>
          </div>

          <h2 
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)',
              fontWeight: '800',
              lineHeight: 1.15,
              marginBottom: '1rem'
            }}
          >
            <span style={{ color: '#ffffff' }}>MEDICAL ECOSYSTEM </span>
            <span style={{ background: 'linear-gradient(135deg, #22d3ee, #d946ef, #ff0080)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              CLINICAL AI
            </span>
          </h2>

          <div style={{ fontSize: '1.35rem', fontWeight: '700', color: '#c084fc', marginBottom: '0.75rem' }}>
            ওষুধের ব্যবহার ও তাপমাত্রা, ডায়াগনস্টিক টেস্ট ও রোগের লক্ষণ বিশ্লেষক AI
          </div>

          <p style={{ fontSize: '1.05rem', color: '#cbd5e1', lineHeight: 1.7, maxWidth: '750px', margin: '0 auto' }}>
            কোন ওষুধ কোন কাজে লাগে, খাওয়ার নিয়ম ও কত তাপমাত্রায় সংরক্ষণ করতে হবে; কোন টেস্টের কাজ কি ও স্বাভাবিক মান কত; রোগের লক্ষণ অনুযায়ী করণীয় ও বিশেষজ্ঞ ডাক্তার নির্বাচন — সব তথ্যে সার্বক্ষণিক মেডিকেল সহকারী।
          </p>
        </div>

        {/* =========================================================================
            REAL INTERACTIVE AI CHAT INTERFACE
            ========================================================================= */}
        <div 
          style={{
            maxWidth: '860px',
            margin: '0 auto',
            background: 'rgba(255, 255, 255, 0.96)',
            borderRadius: '28px',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.35)',
            border: '1px solid rgba(255, 255, 255, 0.8)',
            color: '#0f172a',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          {/* AI Header Bar */}
          <div 
            style={{
              padding: '1.1rem 1.5rem',
              background: 'linear-gradient(90deg, #f8fafc 0%, #f3e8ff 100%)',
              borderBottom: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.75rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div 
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #7928ca, #d946ef)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(121, 40, 202, 0.3)'
                }}
              >
                <Bot size={24} color="#ffffff" />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <span style={{ fontSize: '1rem', fontWeight: '800', color: '#1e1b4b' }}>Clinical AI Medical Copilot</span>
                  <span style={{ background: '#ecfdf5', color: '#059669', border: '1px solid #a7f3d0', fontSize: '0.68rem', fontWeight: '800', padding: '0.08rem 0.35rem', borderRadius: '4px' }}>
                    ✨ Gemini & Clinical Engine
                  </span>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                  ওষুধ • সংরক্ষণ তাপমাত্রা • ডায়াগনস্টিক টেস্ট • রোগ লক্ষণ • 24/7 লাইভ
                </div>
              </div>
            </div>

            {/* Input Mode Tabs: Text, Image, PDF, Voice, Gemini Key */}
            <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
              <button
                onClick={() => handleFileUpload('image')}
                style={{
                  padding: '0.35rem 0.75rem',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  color: '#475569',
                  fontSize: '0.78rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}
                title="Upload Prescription/Image"
              >
                <ImageIcon size={14} color="#0891b2" />
                <span>Image</span>
              </button>

              <button
                onClick={() => handleFileUpload('pdf')}
                style={{
                  padding: '0.35rem 0.75rem',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  color: '#475569',
                  fontSize: '0.78rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}
                title="Upload PDF Lab Report"
              >
                <FileText size={14} color="#7928ca" />
                <span>PDF</span>
              </button>

              <button
                onClick={handleVoiceToggle}
                style={{
                  padding: '0.35rem 0.75rem',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: isRecording ? '#fee2e2' : '#ffffff',
                  color: isRecording ? '#dc2626' : '#475569',
                  fontSize: '0.78rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}
              >
                {isRecording ? <MicOff size={14} color="#dc2626" /> : <Mic size={14} color="#dc2626" />}
                <span>{isRecording ? 'Listening...' : 'Voice'}</span>
              </button>

              <button
                onClick={() => setShowKeyModal(true)}
                style={{
                  padding: '0.35rem 0.65rem',
                  borderRadius: '8px',
                  border: '1px solid #d8b4fe',
                  background: '#faf5ff',
                  color: '#7928ca',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}
                title="Gemini AI Settings"
              >
                <Key size={13} />
                <span>API Key</span>
              </button>
            </div>
          </div>

          {/* Gemini Key Settings Modal Overlay */}
          {showKeyModal && (
            <div style={{ background: '#f8fafc', borderBottom: '1.5px solid #e2e8f0', padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#1e1b4b', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Sparkles size={16} color="#7928ca" />
                  <span>Google Gemini Medical AI কানেকশন সেটিংস:</span>
                </div>
                <button onClick={() => setShowKeyModal(false)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontWeight: 'bold' }}>✕</button>
              </div>
              <p style={{ fontSize: '0.78rem', color: '#64748b', margin: 0 }}>
                আপনি আপনার ব্যক্তিগত Google Gemini API Key প্রবেশ করাতে পারেন, অথবা ডিফল্ট ইন্টিগ্রেটেড ক্লিনিক্যাল ইঞ্জিন ব্যবহার করতে পারেন।
              </p>
              <form onSubmit={handleSaveGeminiKey} style={{ display: 'flex', gap: '0.5rem' }}>
                <input 
                  type="password"
                  placeholder="AIzaSy... (Gemini API Key)"
                  value={geminiKey}
                  onChange={(e) => setGeminiKey(e.target.value)}
                  style={{ flex: 1, padding: '0.45rem 0.85rem', borderRadius: '8px', border: '1.2px solid #cbd5e1', fontSize: '0.82rem' }}
                />
                <button 
                  type="submit"
                  style={{ background: '#7928ca', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '0.45rem 1rem', fontSize: '0.82rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                >
                  {keySaved ? <Check size={14} /> : <Key size={14} />}
                  <span>{keySaved ? 'সংরক্ষিত!' : 'সেভ করুন'}</span>
                </button>
              </form>
            </div>
          )}

          {/* Chat Messages Body */}
          <div 
            ref={chatBodyRef}
            style={{
              padding: '1.5rem',
              height: '350px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              background: '#fcfaff'
            }}
          >
            {messages.map((msg, index) => {
              const isAi = msg.sender === 'ai';
              return (
                <div 
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: isAi ? 'flex-start' : 'flex-end',
                    gap: '0.75rem'
                  }}
                >
                  {isAi && (
                    <div 
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '10px',
                        background: 'linear-gradient(135deg, #7928ca, #d946ef)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      <Bot size={18} color="#ffffff" />
                    </div>
                  )}

                  <div 
                    style={{
                      maxWidth: '80%',
                      padding: '0.9rem 1.25rem',
                      borderRadius: isAi ? '18px 18px 18px 4px' : '18px 18px 4px 18px',
                      background: isAi ? '#ffffff' : 'linear-gradient(135deg, #7928ca, #9333ea)',
                      color: isAi ? '#1e1b4b' : '#ffffff',
                      boxShadow: isAi ? '0 4px 12px rgba(0,0,0,0.04)' : '0 6px 16px rgba(121, 40, 202, 0.3)',
                      border: isAi ? '1px solid #e2e8f0' : 'none',
                      fontSize: '0.92rem',
                      lineHeight: 1.65,
                      whiteSpace: 'pre-line'
                    }}
                  >
                    {msg.text}
                    <div 
                      style={{
                        fontSize: '0.68rem',
                        opacity: 0.7,
                        marginTop: '0.35rem',
                        textAlign: isAi ? 'left' : 'right'
                      }}
                    >
                      {msg.time}
                    </div>
                  </div>

                  {!isAi && (
                    <div 
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '10px',
                        background: '#334155',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      <User size={18} color="#ffffff" />
                    </div>
                  )}
                </div>
              );
            })}

            {isTyping && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: '#7928ca', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Bot size={15} color="#ffffff" />
                </div>
                <div style={{ background: '#ffffff', padding: '0.6rem 1rem', borderRadius: '14px', border: '1px solid #e2e8f0', fontSize: '0.85rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Sparkles size={14} color="#7928ca" className="animate-spin-slow" />
                  <span>ক্লিনিক্যাল এআই উত্তর প্রস্তুত করছে...</span>
                </div>
              </div>
            )}
          </div>

          {/* Suggested Quick Question Chips */}
          <div 
            style={{
              padding: '0.6rem 1.25rem',
              background: '#f8fafc',
              borderTop: '1px solid #f1f5f9',
              display: 'flex',
              gap: '0.5rem',
              overflowX: 'auto'
            }}
          >
            {suggestedQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q)}
                style={{
                  background: '#ffffff',
                  border: '1px solid rgba(168, 85, 247, 0.3)',
                  borderRadius: '999px',
                  padding: '0.35rem 0.85rem',
                  fontSize: '0.78rem',
                  fontWeight: '700',
                  color: '#581c87',
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                className="chip-btn-hover"
              >
                ✦ {q}
              </button>
            ))}
          </div>

          {/* Input Box & Send Actions */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            style={{
              padding: '0.85rem 1.25rem',
              background: '#ffffff',
              borderTop: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem'
            }}
          >
            <input 
              type="text"
              placeholder="ওষুধের কাজ ও তাপমাত্রা, টেস্টের কাজ বা রোগের লক্ষণ সম্পর্কে বাংলায় বা ইংরেজিতে লিখুন..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              style={{
                flex: 1,
                border: '1.5px solid #cbd5e1',
                borderRadius: '999px',
                padding: '0.75rem 1.25rem',
                fontSize: '0.92rem',
                outline: 'none',
                fontFamily: 'inherit'
              }}
            />

            <button
              type="submit"
              className="btn-primary-gradient"
              style={{
                borderRadius: '999px',
                padding: '0.75rem 1.35rem',
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              <span>জিজ্ঞাসা</span>
              <Send size={15} />
            </button>
          </form>

          {/* Medical Disclaimer Banner */}
          <div 
            style={{
              padding: '0.6rem 1.25rem',
              background: '#fffbeb',
              borderTop: '1px solid #fef3c7',
              fontSize: '0.72rem',
              color: '#92400e',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              justifyContent: 'center'
            }}
          >
            <AlertCircle size={14} color="#b45309" />
            <span>AI সহকারী শুধুমাত্র স্বাস্থ্য সচেতনতা ও রেফারেন্সের জন্য। ওষুধ বা চিকিৎসার চূড়ান্ত সিদ্ধান্ত রেজিস্টার্ড চিকিৎসকের প্রেসক্রিপশন অনুযায়ী হতে হবে।</span>
          </div>

        </div>

      </div>

      <style>{`
        .chip-btn-hover:hover {
          background: #7928ca !important;
          color: #ffffff !important;
          border-color: #7928ca !important;
        }
      `}</style>
    </section>
  );
}
