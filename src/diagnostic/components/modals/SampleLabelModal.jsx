import React from 'react';
import { X, Printer, QrCode } from 'lucide-react';
import { useEcosystem } from '../../../context/EcosystemContext';

export default function SampleLabelModal({ sample, isOpen, onClose }) {
  const { diagnosticCenter } = useEcosystem();

  if (!isOpen || !sample) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.6)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '1rem'
      }}
    >
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          padding: '2rem',
          maxWidth: '420px',
          width: '100%',
          boxShadow: '0 20px 45px rgba(0,0,0,0.2)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#1e1b4b' }}>
            Tube Barcode Label (টিউব লেবেল)
          </h3>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer' }}>
            <X size={18} />
          </button>
        </div>

        {/* Realistic Medical Sample Barcode Sticker */}
        <div 
          style={{
            background: '#ffffff',
            border: '2px dashed #0891b2',
            borderRadius: '12px',
            padding: '1.25rem',
            marginBottom: '1.5rem',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            fontFamily: 'monospace'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #000', paddingBottom: '0.35rem', marginBottom: '0.5rem', fontSize: '0.7rem', fontWeight: '900' }}>
            <span>MEDILAB BD • {sample.sampleType}</span>
            <span>{sample.sampleId}</span>
          </div>

          <div style={{ fontSize: '0.9rem', fontWeight: '900', color: '#000', marginBottom: '0.2rem' }}>
            {sample.patientName}
          </div>

          <div style={{ fontSize: '0.75rem', color: '#000', marginBottom: '0.5rem' }}>
            ID: <strong>{sample.healthcareId}</strong> • {sample.testName}
          </div>

          {/* SVG Generated 1D Barcode Simulator */}
          <div style={{ background: '#000', height: '36px', width: '100%', marginBottom: '0.4rem', display: 'flex', alignItems: 'stretch' }}>
            {Array.from({ length: 48 }).map((_, i) => (
              <div 
                key={i} 
                style={{ 
                  flex: (i % 3 === 0 || i % 7 === 0) ? 2 : 1, 
                  background: (i % 2 === 0 || i % 5 === 0) ? '#000000' : '#ffffff' 
                }} 
              />
            ))}
          </div>

          <div style={{ textAlign: 'center', fontSize: '0.78rem', fontWeight: '900', letterSpacing: '0.15em' }}>
            *{sample.barcode || '890147290344'}*
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.62rem', marginTop: '0.4rem', borderTop: '1px solid #e2e8f0', paddingTop: '0.3rem' }}>
            <span>Col: {sample.collectedAt || 'TODAY'}</span>
            <span>By: {sample.collectorName?.split(' ')[0]}</span>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
          <button
            onClick={() => window.print()}
            className="btn-primary-gradient"
            style={{ padding: '0.65rem 1.6rem', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <Printer size={16} />
            <span>থার্মাল লেবেল প্রিন্ট করুন</span>
          </button>
        </div>
      </div>
    </div>
  );
}
