import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Heart, 
  Bot, 
  Sparkles, 
  Calendar, 
  Droplet,
  CheckCircle2,
  Radio
} from 'lucide-react';

export default function Hero3DVisual({ onOpenReport, onOpenID, onOpenBooking, onOpenAIModal }) {
  const [pulseBeat, setPulseBeat] = useState(72);

  // Subtle heart rate fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseBeat(prev => 70 + Math.floor(Math.random() * 5));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      style={{
        position: 'relative',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        perspective: '1200px'
      }}
      className="hero-3d-visual-root"
    >
      <style>{`
        @keyframes floatGentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulseGlowRing {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.15); opacity: 1; }
        }
        .hero-float-anim {
          animation: floatGentle 5s ease-in-out infinite;
        }
        .hero-float-delay {
          animation: floatGentle 6s ease-in-out infinite;
          animation-delay: -2.5s;
        }
      `}</style>

      {/* Ambient Radial Glow Behind 3D Image */}
      <div 
        style={{
          position: 'absolute',
          width: '540px',
          height: '540px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.28) 0%, rgba(236, 72, 153, 0.12) 50%, transparent 75%)',
          filter: 'blur(65px)',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />
      <div 
        style={{
          position: 'absolute',
          bottom: '5%',
          right: '5%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.22) 0%, transparent 70%)',
          filter: 'blur(55px)',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />

      {/* =========================================================================
          MAIN 3D ARTWORK CONTAINER (LARGE & PROMINENT)
          ========================================================================= */}
      <div 
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '640px',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        className="hero-float-anim hero-3d-wrapper"
      >
        <div
          style={{
            position: 'relative',
            borderRadius: '34px',
            padding: '8px',
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.96) 0%, rgba(243, 232, 255, 0.9) 100%)',
            boxShadow: '0 25px 65px -12px rgba(109, 40, 217, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.9) inset',
            backdropFilter: 'blur(20px)',
            overflow: 'hidden',
            width: '100%'
          }}
          className="hero-3d-img-card"
        >
          {/* Main 3D Artwork Image */}
          <img 
            src="/images/medical_ecosystem_3d.jpg" 
            alt="Medical Ecosystem Connected Healthcare 3D Visual"
            style={{
              width: '100%',
              height: 'auto',
              maxHeight: '490px',
              objectFit: 'cover',
              borderRadius: '28px',
              display: 'block',
              filter: 'contrast(1.03) saturate(1.05)'
            }}
            className="hero-3d-main-img"
          />

          {/* Bottom Live Connected Banner Badge on Base */}
          <div 
            style={{
              position: 'absolute',
              bottom: '18px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.92) 0%, rgba(88, 28, 135, 0.92) 100%)',
              backdropFilter: 'blur(14px)',
              padding: '0.48rem 1.35rem',
              borderRadius: '999px',
              color: '#ffffff',
              fontSize: '0.82rem',
              fontWeight: '800',
              letterSpacing: '0.03em',
              display: 'flex',
              alignItems: 'center',
              gap: '0.55rem',
              whiteSpace: 'nowrap',
              boxShadow: '0 6px 22px rgba(121, 40, 202, 0.38)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              zIndex: 5
            }}
            className="hero-badge-live-bottom"
          >
            <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }} className="animate-radar" />
            <span className="hero-live-text">🌐 ৬৪ জেলায় লাইভ সংযুক্ত ইকোসিস্টেম (64 Districts Connected)</span>
          </div>
        </div>
      </div>

      {/* =========================================================================
          INTERACTIVE HOLOGRAPHIC FLOATING STATUS CARDS (LARGER SIZES)
          ========================================================================= */}

      {/* 1. HEALTHCARE ID CARD (Top-Left Hotspot) */}
      <div 
        onClick={onOpenID}
        style={{
          position: 'absolute',
          top: '-15px',
          left: '-20px',
          zIndex: 10,
          cursor: 'pointer',
          transform: 'rotate(-2deg)'
        }}
        className="glass-card glass-card-interactive hero-float-delay hero-float-card hero-badge-top-left"
        title="স্মার্ট হেলথ আইডি কার্ড খুলুন"
      >
        <div 
          style={{
            padding: '0.85rem 1.35rem',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.98), rgba(243,232,255,0.96))',
            borderRadius: '20px',
            border: '1.5px solid rgba(255,255,255,0.95)',
            boxShadow: '0 16px 36px -5px rgba(121, 40, 202, 0.26)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.85rem'
          }}
          className="hero-badge-inner"
        >
          <span style={{ fontSize: '0.78rem', padding: '0.22rem 0.6rem', background: '#d1fae5', color: '#065f46', borderRadius: '8px', fontWeight: '800' }} className="hero-badge-tag">
            ✓ Verified
          </span>
          <div>
            <div style={{ fontSize: '0.92rem', fontWeight: '900', color: '#1e1b4b' }} className="hero-badge-title">Smart Health ID</div>
            <div style={{ fontSize: '0.78rem', color: '#7928ca', fontWeight: '800' }} className="hero-badge-sub">ME-BD-472901</div>
          </div>
        </div>
      </div>

      {/* 2. REAL-TIME HEART RATE ECG (Middle-Left) */}
      <div 
        style={{
          position: 'absolute',
          bottom: '70px',
          left: '-30px',
          zIndex: 10
        }}
        className="glass-card hero-float-anim hero-float-card hero-badge-mid-left"
      >
        <div 
          style={{
            padding: '0.85rem 1.35rem',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.98), rgba(253,242,248,0.96))',
            borderRadius: '20px',
            border: '1.5px solid rgba(255,255,255,0.95)',
            boxShadow: '0 16px 36px -5px rgba(236, 72, 153, 0.25)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.85rem'
          }}
          className="hero-badge-inner"
        >
          <div 
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #ec4899, #f43f5e)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 14px rgba(244,63,94,0.45)'
            }}
            className="animate-pulse-glow hero-icon-wrap"
          >
            <Heart size={20} color="#ffffff" fill="#ffffff" className="hero-icon-svg" />
          </div>

          <div>
            <div style={{ fontSize: '0.74rem', fontWeight: '800', color: '#9d174d', letterSpacing: '0.04em' }} className="hero-badge-label">HEART RATE</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem' }}>
              <span style={{ fontSize: '1.35rem', fontWeight: '900', color: '#1e1b4b', lineHeight: 1 }} className="hero-badge-val">{pulseBeat}</span>
              <span style={{ fontSize: '0.78rem', color: '#ec4899', fontWeight: '800' }} className="hero-badge-unit">bpm</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. APPOINTMENT CARD (Top-Right) */}
      <div 
        onClick={onOpenBooking}
        style={{
          position: 'absolute',
          top: '15px',
          right: '-20px',
          zIndex: 10,
          cursor: 'pointer',
          transform: 'rotate(2deg)'
        }}
        className="glass-card glass-card-interactive hero-float-delay hero-float-card hero-badge-top-right"
        title="অ্যাপয়েন্টমেন্ট বুকিং"
      >
        <div 
          style={{
            padding: '0.85rem 1.35rem',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.98), rgba(254,242,242,0.96))',
            borderRadius: '20px',
            border: '1.5px solid rgba(255,255,255,0.95)',
            boxShadow: '0 16px 36px -5px rgba(239, 68, 68, 0.22)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}
          className="hero-badge-inner"
        >
          <Calendar size={20} color="#dc2626" className="hero-icon-svg" />
          <div>
            <div style={{ fontSize: '0.92rem', fontWeight: '900', color: '#1e1b4b' }} className="hero-badge-title">Appointment</div>
            <div style={{ fontSize: '0.78rem', color: '#059669', fontWeight: '800' }} className="hero-badge-sub">✓ স্লট নিশ্চিত</div>
          </div>
        </div>
      </div>

      {/* 4. AI ROBOT SPEECH BUBBLE (Bottom-Right) */}
      <div 
        onClick={onOpenAIModal}
        style={{
          position: 'absolute',
          bottom: '20px',
          right: '-30px',
          zIndex: 12,
          cursor: 'pointer'
        }}
        className="hero-float-delay hero-float-card hero-badge-bot-right"
        title="AI স্বাস্থ্য সহকারী ওপেন করুন"
      >
        <div 
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.98), rgba(245,243,255,0.96))',
            border: '1.5px solid rgba(168,85,247,0.38)',
            borderRadius: '18px 18px 4px 18px',
            padding: '0.75rem 1.25rem',
            boxShadow: '0 12px 30px rgba(121,40,202,0.24)',
            maxWidth: '220px',
            fontSize: '0.88rem',
            fontWeight: '800',
            color: '#4c1d95',
            lineHeight: 1.35,
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem'
          }}
          className="hero-ai-bubble-inner"
        >
          <Bot size={20} color="#7928ca" className="hero-icon-svg" />
          <span className="hero-ai-text">AI সহকারী সহায়তা ✦</span>
        </div>
      </div>

    </div>
  );
}

