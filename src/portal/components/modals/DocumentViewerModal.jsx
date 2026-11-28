import React, { useState } from 'react';
import { 
  X, 
  Download, 
  Printer, 
  FileText, 
  ZoomIn, 
  ZoomOut, 
  RotateCw, 
  ShieldCheck, 
  Calendar, 
  HardDrive, 
  Tag, 
  ExternalLink,
  Eye
} from 'lucide-react';

export default function DocumentViewerModal({ isOpen, onClose, document: doc }) {
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);

  if (!isOpen || !doc) return null;

  const isImage = doc.type?.includes('image') || 
                  doc.name?.match(/\.(jpeg|jpg|png|gif|webp|svg)$/i) || 
                  (doc.fileDataUrl && doc.fileDataUrl.startsWith('data:image/'));

  const isPdf = doc.type?.includes('pdf') || 
                doc.name?.match(/\.pdf$/i) || 
                (doc.fileDataUrl && doc.fileDataUrl.startsWith('data:application/pdf'));

  const handleDownload = () => {
    if (doc.fileDataUrl) {
      const a = window.document.createElement('a');
      a.href = doc.fileDataUrl;
      a.download = doc.name || 'medical-document';
      window.document.body.appendChild(a);
      a.click();
      window.document.body.removeChild(a);
    } else {
      alert('ডকুমেন্টটি ডাউনলোড করা হচ্ছে...');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 1400 }}>
      <div 
        className="modal-content glass-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '900px',
          width: '95%',
          maxHeight: '92vh',
          background: '#ffffff',
          borderRadius: '24px',
          padding: '1.75rem 2rem',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 60px -15px rgba(0,0,0,0.3)',
          overflow: 'hidden'
        }}
      >
        {/* Top Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div 
              style={{ 
                width: '44px', 
                height: '44px', 
                borderRadius: '14px', 
                background: 'linear-gradient(135deg, #7928ca 0%, #9333ea 100%)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                color: '#ffffff',
                boxShadow: '0 4px 12px rgba(121, 40, 202, 0.25)' 
              }}
            >
              <FileText size={22} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span style={{ background: '#f3e8ff', color: '#7928ca', fontSize: '0.72rem', fontWeight: '800', padding: '0.15rem 0.55rem', borderRadius: '6px' }}>
                  {doc.category || 'মেডিকেল ডকুমেন্ট'}
                </span>
                <span style={{ background: '#ecfdf5', color: '#059669', fontSize: '0.72rem', fontWeight: '800', padding: '0.15rem 0.55rem', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <ShieldCheck size={12} /> এন্ড-টু-এন্ড এনক্রিপ্টেড
                </span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1e1b4b', margin: '0.2rem 0 0 0', wordBreak: 'break-all' }}>
                {doc.name}
              </h3>
            </div>
          </div>

          {/* Action Toolbar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {isImage && (
              <>
                <button
                  type="button"
                  onClick={() => setZoom(prev => Math.min(prev + 0.25, 2.5))}
                  title="Zoom In"
                  style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '10px', padding: '0.45rem', cursor: 'pointer', color: '#334155', display: 'flex', alignItems: 'center' }}
                >
                  <ZoomIn size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(prev => Math.max(prev - 0.25, 0.5))}
                  title="Zoom Out"
                  style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '10px', padding: '0.45rem', cursor: 'pointer', color: '#334155', display: 'flex', alignItems: 'center' }}
                >
                  <ZoomOut size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setRotation(prev => (prev + 90) % 360)}
                  title="Rotate"
                  style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '10px', padding: '0.45rem', cursor: 'pointer', color: '#334155', display: 'flex', alignItems: 'center' }}
                >
                  <RotateCw size={16} />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={handlePrint}
              style={{
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                borderRadius: '10px',
                padding: '0.45rem 0.85rem',
                fontSize: '0.8rem',
                fontWeight: '700',
                color: '#334155',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <Printer size={15} />
              <span>প্রিন্ট</span>
            </button>

            <button
              type="button"
              onClick={handleDownload}
              style={{
                background: 'linear-gradient(135deg, #7928ca, #9333ea)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '10px',
                padding: '0.45rem 0.95rem',
                fontSize: '0.8rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                boxShadow: '0 3px 10px rgba(121, 40, 202, 0.25)'
              }}
            >
              <Download size={15} />
              <span>ডাউনলোড</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: '#f1f5f9',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#64748b',
                marginLeft: '0.25rem'
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Metadata Details Strip */}
        <div style={{ display: 'flex', gap: '1.25rem', background: '#f8fafc', padding: '0.65rem 1rem', borderRadius: '12px', marginBottom: '1.25rem', fontSize: '0.78rem', color: '#475569', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Calendar size={14} color="#7928ca" />
            <span>আপলোড তারিখ: <strong>{doc.uploadedAt || 'আজ'}</strong></span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <HardDrive size={14} color="#0891b2" />
            <span>ফাইলের আকার: <strong>{doc.size || 'N/A'}</strong></span>
          </div>
          {doc.notes && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#1e1b4b' }}>
              <Tag size={14} color="#059669" />
              <span>নোট: <em>{doc.notes}</em></span>
            </div>
          )}
        </div>

        {/* Main Document Viewer Canvas */}
        <div 
          style={{ 
            flex: 1, 
            overflowY: 'auto', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            background: '#0f172a', 
            borderRadius: '18px', 
            padding: '1.5rem', 
            minHeight: '360px',
            position: 'relative'
          }}
        >
          {isImage ? (
            <div style={{ overflow: 'auto', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img 
                src={doc.fileDataUrl || `https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=900`}
                alt={doc.name}
                style={{
                  maxWidth: '100%',
                  maxHeight: '65vh',
                  objectFit: 'contain',
                  transform: `scale(${zoom}) rotate(${rotation}deg)`,
                  transition: 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                  borderRadius: '8px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                }}
              />
            </div>
          ) : isPdf ? (
            <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              {doc.fileDataUrl ? (
                <iframe 
                  src={doc.fileDataUrl} 
                  title={doc.name}
                  style={{ width: '100%', height: '62vh', border: 'none', borderRadius: '12px', background: '#ffffff' }}
                />
              ) : (
                <div style={{ textAlign: 'center', color: '#ffffff', padding: '2rem' }}>
                  <FileText size={56} color="#38bdf8" style={{ margin: '0 auto 1rem auto' }} />
                  <h4 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '0.5rem' }}>{doc.name}</h4>
                  <p style={{ color: '#94a3b8', fontSize: '0.85rem', maxWidth: '400px', margin: '0 auto 1.25rem auto' }}>
                    নিরাপদ PDF প্রিভিউ। সম্পূর্ণ ডকুমেন্ট দেখতে ব্রাউজারে খুলুন বা ডাউনলোড করুন।
                  </p>
                  <button
                    type="button"
                    onClick={handleDownload}
                    style={{
                      background: '#0284c7',
                      color: '#ffffff',
                      border: 'none',
                      padding: '0.65rem 1.4rem',
                      borderRadius: '12px',
                      fontWeight: '800',
                      fontSize: '0.88rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem'
                    }}
                  >
                    <Download size={16} />
                    <span>PDF ডাউনলোড ও ওপেন করুন</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div style={{ textAlign: 'center', color: '#ffffff', padding: '2.5rem 1.5rem' }}>
              <div 
                style={{ 
                  width: '64px', 
                  height: '64px', 
                  borderRadius: '20px', 
                  background: 'rgba(255,255,255,0.1)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  margin: '0 auto 1rem auto' 
                }}
              >
                <FileText size={32} color="#a855f7" />
              </div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '0.4rem' }}>{doc.name}</h4>
              <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
                এনক্রিপ্টেড ডিজিটাল মেডিকেল রেকর্ড • আকার: {doc.size}
              </p>
              <button
                type="button"
                onClick={handleDownload}
                style={{
                  background: 'linear-gradient(135deg, #7928ca, #9333ea)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '0.65rem 1.4rem',
                  borderRadius: '12px',
                  fontWeight: '800',
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}
              >
                <Download size={16} />
                <span>ফাইলটি ডাউনলোড করুন</span>
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid #f1f5f9' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
            🔒 DGHS হেলথ ডেটা পলিসি অনুযায়ী এই ফাইলটি শুধুমাত্র আপনার অনুমোদনেই শেয়ারযোগ্য।
          </div>

          <button
            type="button"
            onClick={onClose}
            style={{
              padding: '0.55rem 1.25rem',
              borderRadius: '10px',
              border: '1.5px solid #cbd5e1',
              background: '#ffffff',
              color: '#475569',
              fontWeight: '700',
              fontSize: '0.85rem',
              cursor: 'pointer'
            }}
          >
            বন্ধ করুন (Close)
          </button>
        </div>

      </div>
    </div>
  );
}
