import React, { useState } from 'react';
import { Sparkles, ArrowRight, Check } from 'lucide-react';
import { JOURNEY_STEPS } from '../data/mockData';

export default function HealthcareJourney() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="section-wrapper" style={{ background: 'rgba(255, 255, 255, 0.4)' }}>
      <div className="app-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Sparkles size={15} color="#7928ca" />
            <span>STEP-BY-STEP PATIENT FLOW</span>
          </div>
          <h2 className="section-title">
            আপনার <span className="gradient-text-hero">স্বাস্থ্যসেবার যাত্রা</span>
          </h2>
          <p className="section-desc">
            ডাক্তার খোঁজা থেকে শুরু করে টেস্ট, রিপোর্ট, প্রেসক্রিপশন ও ওষুধ প্রাপ্তির নিরবচ্ছিন্ন অভিজ্ঞতা।
          </p>
        </div>

        {/* 9-Step Timeline Track */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem',
            position: 'relative'
          }}
        >
          {JOURNEY_STEPS.map((step, idx) => {
            const isCurrent = activeStep === idx;
            const isPast = activeStep > idx;

            return (
              <div
                key={step.num}
                onClick={() => setActiveStep(idx)}
                style={{
                  background: isCurrent ? '#ffffff' : 'rgba(255, 255, 255, 0.75)',
                  border: isCurrent ? '2px solid #7928ca' : '1px solid rgba(226, 232, 240, 0.8)',
                  borderRadius: '20px',
                  padding: '1.5rem 1.25rem',
                  boxShadow: isCurrent ? '0 15px 30px -8px rgba(121, 40, 202, 0.25)' : '0 4px 10px rgba(0,0,0,0.02)',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                className="journey-step-box"
              >
                {/* Step Number Top Bar */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div 
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      background: isCurrent 
                        ? 'linear-gradient(135deg, #7928ca, #ec4899)' 
                        : isPast ? '#d1fae5' : '#f1edfa',
                      color: isCurrent ? '#ffffff' : isPast ? '#065f46' : '#7928ca',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '800',
                      fontSize: '0.85rem',
                      fontFamily: 'var(--font-display)'
                    }}
                  >
                    {isPast ? <Check size={18} /> : step.num}
                  </div>

                  <span 
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: '700',
                      color: isCurrent ? '#7928ca' : '#94a3b8',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em'
                    }}
                  >
                    STEP {step.num}
                  </span>
                </div>

                {/* Title and Description */}
                <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: isCurrent ? '#7928ca' : '#1e1b4b', marginBottom: '0.4rem' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#64748b', lineHeight: 1.5 }}>
                  {step.desc}
                </p>

                {/* Active Indicator Bar */}
                {isCurrent && (
                  <div 
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: '4px',
                      background: 'linear-gradient(90deg, #7928ca, #ec4899)'
                    }} 
                  />
                )}
              </div>
            );
          })}
        </div>

      </div>

      <style>{`
        .journey-step-box:hover {
          transform: translateY(-4px);
          border-color: #a855f7;
        }
      `}</style>
    </section>
  );
}
