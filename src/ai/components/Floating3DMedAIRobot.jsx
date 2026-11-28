import React, { useState } from 'react';
import { 
  Bot, 
  Sparkles, 
  X, 
  Mic, 
  Activity, 
  ShieldAlert, 
  CheckCircle2, 
  Maximize2 
} from 'lucide-react';

export default function Floating3DMedAIRobot({
  state = 'idle', // 'idle', 'thinking', 'listening', 'speaking', 'alert', 'success'
  role = 'universal',
  onOpenChat,
  onOpenDashboard
}) {
  const [isHovered, setIsHovered] = useState(false);

  // Dynamic Aura & Border Colors based on state
  const stateColors = {
    idle: { bg: 'linear-gradient(135deg, #7928ca 0%, #d946ef 100%)', glow: 'rgba(121, 40, 202, 0.45)', border: '#d8b4fe' },
    thinking: { bg: 'linear-gradient(135deg, #0284c7 0%, #06b6d4 100%)', glow: 'rgba(6, 182, 212, 0.55)', border: '#7dd3fc' },
    listening: { bg: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)', glow: 'rgba(244, 63, 94, 0.55)', border: '#fda4af' },
    speaking: { bg: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)', glow: 'rgba(168, 85, 247, 0.55)', border: '#c084fc' },
    alert: { bg: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', glow: 'rgba(239, 68, 68, 0.65)', border: '#fca5a5' },
    success: { bg: 'linear-gradient(135deg, #059669 0%, #10b981 100%)', glow: 'rgba(16, 185, 129, 0.55)', border: '#86efac' }
  };

  const currentTheme = stateColors[state] || stateColors.idle;

  return (
    <div 
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '0.5rem'
      }}
    >
      {/* Tooltip / Status Bubble */}
      {isHovered && (
        <div 
          style={{
            background: 'rgba(30, 27, 75, 0.95)',
            backdropFilter: 'blur(12px)',
            color: '#ffffff',
            padding: '0.45rem 0.9rem',
            borderRadius: '12px',
            fontSize: '0.78rem',
            fontWeight: '800',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            animation: 'fadeIn 0.2s ease-out',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            whiteSpace: 'nowrap'
          }}
        >
          <Sparkles size={13} color="#34d399" />
          <span>Medical Ecosystem AI (MedAI)</span>
        </div>
      )}

      {/* 3D AI Robot Avatar Button */}
      <button
        onClick={onOpenChat}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          width: '64px',
          height: '64px',
          borderRadius: '22px',
          background: currentTheme.bg,
          border: `2px solid ${currentTheme.border}`,
          boxShadow: `0 10px 30px ${currentTheme.glow}, inset 0 2px 4px rgba(255, 255, 255, 0.4)`,
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
          transform: isHovered ? 'scale(1.08) translateY(-4px)' : 'scale(1)'
        }}
        className="floating-ai-robot-btn"
      >
        {/* Animated Robot Face with Glowing Eyes */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '3px' }}>
          <div 
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: '#ffffff',
              boxShadow: '0 0 8px #ffffff'
            }}
          />
          <div 
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: '#ffffff',
              boxShadow: '0 0 8px #ffffff'
            }}
          />
        </div>

        {/* Chest Medical Symbol */}
        <div style={{ fontSize: '0.65rem', fontWeight: '900', color: '#ffffff', letterSpacing: '0.5px' }}>
          ✚ MedAI
        </div>

        {/* Live State Pulse Indicator */}
        <span 
          style={{
            position: 'absolute',
            top: '-3px',
            right: '-3px',
            width: '14px',
            height: '14px',
            borderRadius: '50%',
            background: state === 'alert' ? '#ef4444' : state === 'listening' ? '#ec4899' : '#10b981',
            border: '2px solid #ffffff',
            boxShadow: '0 0 10px rgba(0,0,0,0.2)'
          }}
        />
      </button>
    </div>
  );
}
