import React, { useState } from 'react';
import { 
  Columns, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Droplet, 
  FlaskConical, 
  FileText, 
  ArrowRight, 
  ArrowLeft,
  User,
  Plus
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function TestKanbanBoard() {
  const { testRequests = [], updateTestStatus, diagnosticCenter, language, t } = useEcosystem();
  const isEn = language === 'en';

  const stages = [
    { id: 'PENDING_CENTER_RESPONSE', label: isEn ? '1. Pending Response' : '১. অনুরোধ প্রাপ্ত', labelEn: 'PENDING', color: '#f59e0b', bg: '#fef3c7' },
    { id: 'ACCEPTED', label: isEn ? '2. Order Accepted' : '২. বিলিং / গৃহীত', labelEn: 'ACCEPTED', color: '#0369a1', bg: '#e0f2fe' },
    { id: 'SAMPLE_COLLECTED', label: isEn ? '3. Sample Collected' : '৩. নমুনা সংগৃহীত', labelEn: 'SAMPLE COLLECTED', color: '#dc2626', bg: '#fee2e2' },
    { id: 'PROCESSING', label: isEn ? '4. Analyzer Processing' : '৪. ল্যাব প্রসেসিং', labelEn: 'PROCESSING', color: '#7928ca', bg: '#f3e8ff' },
    { id: 'AWAITING_VERIFICATION', label: isEn ? '5. Review & Sign' : '৫. রিভিউ ও সাইন', labelEn: 'REVIEW READY', color: '#d97706', bg: '#fef3c7' },
    { id: 'REPORT_PUBLISHED', label: isEn ? '6. Published & Synced' : '৬. প্রকাশিত ও সিঙ্কড', labelEn: 'PUBLISHED', color: '#059669', bg: '#d1fae5' }
  ];

  // Map real initiated test requests only
  const cards = (testRequests || [])
    .filter(t => t.status !== 'AVAILABLE_FOR_TEST')
    .map(t => {
      let stage = t.status || 'PENDING_CENTER_RESPONSE';
      if (stage === 'PENDING') stage = 'PENDING_CENTER_RESPONSE';
      if (stage === 'BILLED') stage = 'ACCEPTED';
      if (stage === 'COMPLETED') stage = 'REPORT_PUBLISHED';

      return {
        id: t.id,
        patientName: t.patientName || 'নিবন্ধিত নাগরিক',
        patientId: t.patientId || t.healthcareId || 'ME-BD-XXXXXX',
        testName: t.name || t.testName || 'ল্যাব টেস্ট',
        time: t.date || t.publishedAt || 'আজ',
        priority: t.priority || 'Routine',
        technician: t.pathologist || 'ল্যাব টিম',
        stage: stage
      };
    });

  const moveCard = (cardId, direction) => {
    const stageOrder = ['PENDING_CENTER_RESPONSE', 'ACCEPTED', 'SAMPLE_COLLECTED', 'PROCESSING', 'AWAITING_VERIFICATION', 'REPORT_PUBLISHED'];
    const currentCard = cards.find(c => c.id === cardId);
    if (!currentCard) return;

    const currentIdx = stageOrder.indexOf(currentCard.stage);
    const newIdx = direction === 'next' ? Math.min(stageOrder.length - 1, currentIdx + 1) : Math.max(0, currentIdx - 1);
    const nextStage = stageOrder[newIdx];
    
    updateTestStatus(cardId, nextStage);
  };

  return (
    <div style={{ marginBottom: '1.75rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ fontSize: '0.78rem', fontWeight: '800', color: '#0891b2', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            REAL-TIME PIPELINE MONITORING
          </div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.2rem' }}>
            Laboratory Workflow Kanban Board
          </h2>
          <p style={{ fontSize: '0.88rem', color: '#64748b' }}>
            নমুনা সংগ্রহ থেকে রিপোর্ট প্রকাশনা পর্যন্ত প্রতিটি টেস্টের সরাসরি পর্যায়ক্রমিক অগ্রগতি।
          </p>
        </div>
      </div>

      {/* Kanban Columns Grid */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, minmax(230px, 1fr))',
          gap: '1rem',
          overflowX: 'auto',
          paddingBottom: '1rem',
          alignItems: 'flex-start'
        }}
      >
        {stages.map((st) => {
          const stageCards = cards.filter(c => c.stage === st.id);
          return (
            <div
              key={st.id}
              style={{
                background: '#ffffff',
                borderRadius: '20px',
                border: '1px solid #e2e8f0',
                padding: '1rem',
                minHeight: '450px',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 4px 12px rgba(0,0,0,0.02)'
              }}
            >
              {/* Column Header */}
              <div 
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: '0.75rem',
                  marginBottom: '0.85rem',
                  borderBottom: `2px solid ${st.color}`
                }}
              >
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#1e1b4b' }}>{st.label}</div>
                  <div style={{ fontSize: '0.65rem', color: st.color, fontWeight: '700' }}>{st.labelEn}</div>
                </div>

                <span 
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: '800',
                    background: st.bg,
                    color: st.color,
                    padding: '0.15rem 0.5rem',
                    borderRadius: '999px'
                  }}
                >
                  {stageCards.length}
                </span>
              </div>

              {/* Cards in Stage */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1 }}>
                {stageCards.map((card) => (
                  <div
                    key={card.id}
                    style={{
                      background: '#f8fafc',
                      border: card.priority === 'STAT' ? '1.5px solid #ef4444' : '1px solid #e2e8f0',
                      borderRadius: '14px',
                      padding: '0.9rem',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.02)'
                    }}
                    className="kanban-item-hover"
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.35rem' }}>
                      <span style={{ fontSize: '0.68rem', fontWeight: '800', color: '#0891b2', fontFamily: 'monospace' }}>
                        {card.patientId}
                      </span>
                      {card.priority === 'STAT' && (
                        <span style={{ fontSize: '0.62rem', background: '#fee2e2', color: '#dc2626', padding: '0.05rem 0.35rem', borderRadius: '4px', fontWeight: '900' }}>
                          🔴 STAT
                        </span>
                      )}
                    </div>

                    <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#1e1b4b', lineHeight: 1.2, marginBottom: '0.2rem' }}>
                      {card.testName}
                    </div>

                    <div style={{ fontSize: '0.78rem', color: '#475569', marginBottom: '0.5rem' }}>
                      রোগী: <strong>{card.patientName}</strong>
                    </div>

                    <div style={{ fontSize: '0.7rem', color: '#64748b', marginBottom: '0.6rem', background: '#ffffff', padding: '0.3rem 0.5rem', borderRadius: '6px', border: '1px solid #f1f5f9' }}>
                      টেকনিশিয়ান: {card.technician} • {card.time}
                    </div>

                    {/* Move Stage Actions */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.35rem', borderTop: '1px solid #e2e8f0', paddingTop: '0.4rem' }}>
                      <button
                        onClick={() => moveCard(card.id, 'prev')}
                        disabled={card.stage === 'REQUESTED'}
                        style={{
                          background: '#ffffff',
                          border: '1px solid #cbd5e1',
                          borderRadius: '6px',
                          padding: '0.25rem 0.5rem',
                          fontSize: '0.7rem',
                          fontWeight: '700',
                          cursor: card.stage === 'REQUESTED' ? 'not-allowed' : 'pointer',
                          opacity: card.stage === 'REQUESTED' ? 0.4 : 1
                        }}
                      >
                        ←
                      </button>

                      <button
                        onClick={() => moveCard(card.id, 'next')}
                        disabled={card.stage === 'PUBLISHED'}
                        style={{
                          background: card.stage === 'REPORT_READY' ? '#059669' : '#0891b2',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '6px',
                          padding: '0.25rem 0.65rem',
                          fontSize: '0.72rem',
                          fontWeight: '800',
                          cursor: card.stage === 'PUBLISHED' ? 'not-allowed' : 'pointer',
                          opacity: card.stage === 'PUBLISHED' ? 0.4 : 1,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.2rem'
                        }}
                      >
                        <span>{card.stage === 'REPORT_READY' ? 'Publish ✓' : 'Next →'}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .kanban-item-hover:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 14px rgba(0,0,0,0.06);
        }
      `}</style>
    </div>
  );
}
