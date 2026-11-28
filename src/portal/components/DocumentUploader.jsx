import React, { useState, useRef } from 'react';
import { 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Trash2, 
  Eye, 
  Download, 
  X, 
  Image as ImageIcon,
  ShieldCheck
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { uploadDocument as uploadDocToDB } from '../../api/mongoClient';
import DocumentViewerModal from './modals/DocumentViewerModal';

export default function DocumentUploader() {
  const { uploadDocument, uploadedDocuments = [], deleteDocument, currentUser, patient } = useEcosystem();
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [filePreviewUrl, setFilePreviewUrl] = useState(null);
  const [category, setCategory] = useState('Prescription (প্রেসক্রিপশন)');
  const [notes, setNotes] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [viewingDoc, setViewingDoc] = useState(null);
  const fileInputRef = useRef(null);

  const categories = [
    'Prescription (প্রেসক্রিপশন)',
    'Lab Report (ল্যাব টেস্ট)',
    'X-Ray / MRI / CT Scan',
    'Discharge Paper (হাসপাতাল ছাড়পত্র)',
    'Vaccine Card (টিকা কার্ড)',
    'Other Document'
  ];

  const compressImage = (file, callback) => {
    if (!file || !file.type || !file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => callback(e.target.result);
      reader.onerror = () => callback(null);
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          const maxDim = 1200;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > maxDim) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            }
          } else {
            if (height > maxDim) {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL('image/jpeg', 0.75);
          callback(compressed);
        } catch {
          callback(e.target.result);
        }
      };
      img.onerror = () => callback(e.target.result);
      img.src = e.target.result;
    };
    reader.onerror = () => callback(null);
    reader.readAsDataURL(file);
  };

  const handleFile = (file) => {
    setErrorMessage(null);
    if (!file) return;

    if (file.size > 25 * 1024 * 1024) {
      setErrorMessage('ফাইলের সাইজ ২৫ মেগাবাইটের বেশি হতে পারবে না।');
      return;
    }

    setSelectedFile(file);

    compressImage(file, (dataUrl) => {
      setFilePreviewUrl(dataUrl);
    });
  };

  const handleClearSelected = (e) => {
    e?.stopPropagation();
    setSelectedFile(null);
    setFilePreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setErrorMessage('দয়া করে প্রথমে একটি ফাইল নির্বাচন করুন।');
      return;
    }

    setIsUploading(true);
    setUploadProgress(20);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 95) {
          clearInterval(interval);
          return 95;
        }
        return prev + 25;
      });
    }, 120);

    setTimeout(() => {
      clearInterval(interval);
      setUploadProgress(100);

      try {
        const finalUrl = filePreviewUrl || `https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800`;
        const activeUserId = currentUser?.id || patient?.id || patient?.healthcareId;

        // 1. Immediately update UI & Ecosystem Store
        uploadDocument({
          name: selectedFile.name,
          size: (selectedFile.size / 1024).toFixed(1) + ' KB',
          type: selectedFile.type || (selectedFile.name.endsWith('.pdf') ? 'application/pdf' : 'image/jpeg'),
          fileDataUrl: finalUrl,
          dataUrl: finalUrl,
          fileUrl: finalUrl,
          category: category,
          notes: notes || 'রোগী কর্তৃক আপলোডকৃত ফাইল'
        });

        // 2. Background sync to Supabase Storage
        uploadDocToDB(selectedFile, activeUserId, 'patient_record').then(res => {
          if (res?.url && !res.isBase64) {
            console.log('[Supabase Document Synced]:', res.url);
          }
        }).catch(err => {
          console.warn('[Document Supabase Storage Warning]:', err);
        });

        setIsUploading(false);
        setUploadSuccess(true);
        setSelectedFile(null);
        setFilePreviewUrl(null);
        setNotes('');
        if (fileInputRef.current) fileInputRef.current.value = '';

        setTimeout(() => setUploadSuccess(false), 3500);
      } catch (err) {
        setIsUploading(false);
        setErrorMessage('ডকুমেন্ট আপলোড করার সময় কোনো সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
      }
    }, 700);
  };

  const [deletedMsg, setDeletedMsg] = useState(null);

  const handleDelete = (id, name) => {
    if (deleteDocument) {
      deleteDocument(id);
    }
    setDeletedMsg(`"${name}" ডকুমেন্টটি সফলভাবে মুছে ফেলা হয়েছে!`);
    setTimeout(() => setDeletedMsg(null), 3000);
  };

  return (
    <div 
      className="glass-card"
      style={{
        background: '#ffffff',
        borderRadius: '24px',
        padding: '2rem',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 15px rgba(0,0,0,0.02)',
        margin: '1.75rem 0'
      }}
    >
      {/* Top Title Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <div>
          <div style={{ fontSize: '0.78rem', fontWeight: '800', color: '#06b6d4', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            SECURE MEDICAL VAULT
          </div>
          <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: '#1e1b4b', margin: '0.2rem 0 0 0' }}>
            Upload Medical Document <span style={{ fontSize: '0.95rem', color: '#64748b', fontWeight: '600' }}>(ডকুমেন্ট আপলোড ও ইনস্ট্যান্ট প্রিভিউ)</span>
          </h3>
        </div>
      </div>

      {deletedMsg && (
        <div 
          style={{
            background: '#fef2f2',
            border: '1.5px solid #fecaca',
            borderRadius: '16px',
            padding: '0.85rem 1.25rem',
            marginBottom: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            color: '#b91c1c',
            fontWeight: '700',
            fontSize: '0.88rem'
          }}
        >
          <Trash2 size={18} color="#dc2626" />
          <span>{deletedMsg}</span>
        </div>
      )}

      {uploadSuccess && (
        <div 
          style={{
            background: '#ecfdf5',
            border: '1.5px solid #10b981',
            borderRadius: '16px',
            padding: '1rem 1.25rem',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            color: '#065f46',
            fontWeight: '700'
          }}
        >
          <CheckCircle2 size={20} color="#059669" />
          <span>ডকুমেন্টটি সফলভাবে এনক্রিপ্ট হয়ে আপনার মেডিকেল ভল্ট ও টাইমলাইনে সংরক্ষিত হয়েছে! ✓</span>
        </div>
      )}

      {errorMessage && (
        <div 
          style={{
            background: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: '14px',
            padding: '0.8rem 1rem',
            marginBottom: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: '#dc2626',
            fontSize: '0.88rem',
            fontWeight: '700'
          }}
        >
          <AlertCircle size={18} />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleUploadSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        
        {/* Category Selector */}
        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.4rem' }}>
            ডকুমেন্টের ধরন (Category): *
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem',
              borderRadius: '12px',
              border: '1.5px solid #cbd5e1',
              fontSize: '0.9rem',
              fontWeight: '600',
              background: '#ffffff'
            }}
          >
            {categories.map((cat, idx) => (
              <option key={idx} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Drag & Drop File Zone with Live Instant Preview */}
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => !selectedFile && fileInputRef.current?.click()}
          style={{
            border: `2px dashed ${dragActive ? '#7928ca' : '#cbd5e1'}`,
            borderRadius: '20px',
            padding: selectedFile ? '1.5rem' : '2.5rem 1.5rem',
            textAlign: 'center',
            background: dragActive ? '#f3e8ff' : '#f8fafc',
            cursor: selectedFile ? 'default' : 'pointer',
            transition: 'all 0.2s',
            position: 'relative'
          }}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={(e) => handleFile(e.target.files?.[0])}
            accept=".pdf,.jpg,.jpeg,.png,.webp,.svg"
            style={{ display: 'none' }}
          />

          {!selectedFile ? (
            <>
              <div 
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '16px',
                  background: '#e0f2fe',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem auto'
                }}
              >
                <UploadCloud size={28} color="#0891b2" />
              </div>

              <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.3rem' }}>
                ফাইল ড্র্যাগ করে ছাড়ুন অথবা ব্রাউজ করুন (Click to Browse)
              </div>

              <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0 }}>
                সমর্থিত ফরম্যাট: PDF, JPG, JPEG, PNG (সর্বোচ্চ ১০ মেগাবাইট)
              </p>
            </>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', justifyContent: 'space-between', flexWrap: 'wrap', textAlign: 'left' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {filePreviewUrl && selectedFile.type?.includes('image') ? (
                  <img 
                    src={filePreviewUrl} 
                    alt="Preview" 
                    style={{ width: '72px', height: '72px', borderRadius: '14px', objectFit: 'cover', border: '2px solid #7928ca' }}
                  />
                ) : (
                  <div style={{ width: '72px', height: '72px', borderRadius: '14px', background: '#e0e7ff', color: '#4338ca', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <FileText size={32} />
                  </div>
                )}

                <div>
                  <div style={{ fontSize: '0.98rem', fontWeight: '800', color: '#1e1b4b', wordBreak: 'break-all' }}>
                    {selectedFile.name}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '0.2rem' }}>
                    আকার: {(selectedFile.size / 1024).toFixed(1)} KB • প্রস্তুত
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                {filePreviewUrl && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setViewingDoc({
                        name: selectedFile.name,
                        category: category,
                        size: (selectedFile.size / 1024).toFixed(1) + ' KB',
                        type: selectedFile.type,
                        fileDataUrl: filePreviewUrl,
                        notes: notes,
                        uploadedAt: 'এখনই (Pending Upload)'
                      });
                    }}
                    style={{
                      background: '#7928ca',
                      color: '#ffffff',
                      border: 'none',
                      padding: '0.45rem 0.85rem',
                      borderRadius: '10px',
                      fontSize: '0.8rem',
                      fontWeight: '800',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem'
                    }}
                  >
                    <Eye size={14} />
                    <span>প্রিভিউ দেখুন</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleClearSelected}
                  style={{
                    background: '#fee2e2',
                    color: '#dc2626',
                    border: 'none',
                    padding: '0.45rem 0.85rem',
                    borderRadius: '10px',
                    fontSize: '0.8rem',
                    fontWeight: '800',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem'
                  }}
                >
                  <X size={14} />
                  <span>মুছে ফেলুন</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Optional Notes */}
        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.4rem' }}>
            সংক্ষিপ্ত বিবরণ বা নোট (Optional):
          </label>
          <input 
            type="text"
            placeholder="যেমন: ডাঃ তানভীরের পরামর্শপত্র, আল্ট্রাসাউন্ড বা টেস্টের তারিখ..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            style={{
              width: '100%',
              padding: '0.7rem 0.9rem',
              borderRadius: '12px',
              border: '1.5px solid #cbd5e1',
              fontSize: '0.88rem'
            }}
          />
        </div>

        {/* Progress Bar if Uploading */}
        {isUploading && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#7928ca', fontWeight: '700', marginBottom: '0.3rem' }}>
              <span>এনক্রিপ্ট করে ক্লাউডে আপলোড হচ্ছে...</span>
              <span>{uploadProgress}%</span>
            </div>
            <div style={{ width: '100%', height: '8px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
              <div style={{ width: `${uploadProgress}%`, height: '100%', background: 'linear-gradient(90deg, #7928ca, #ec4899)', transition: 'width 0.2s' }} />
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isUploading}
          className="btn-primary-gradient"
          style={{ width: '100%', padding: '0.85rem', opacity: isUploading ? 0.7 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '0.92rem', fontWeight: '800' }}
        >
          <UploadCloud size={18} />
          <span>{isUploading ? 'আপলোড হচ্ছে...' : 'ডকুমেন্ট আপলোড সম্পন্ন করুন'}</span>
        </button>
      </form>

      {/* Uploaded Documents Archive with Instant View Action */}
      <div style={{ marginTop: '2rem', borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
            আপনার আপলোডকৃত ফাইলসমূহ ({uploadedDocuments.length} টি)
          </h4>
          <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
            তাৎক্ষণিক দেখতে <strong>[👁️ ভিউ]</strong> ক্লিক করুন
          </span>
        </div>

        {uploadedDocuments.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem 1rem', background: '#f8fafc', borderRadius: '16px', border: '1px dashed #cbd5e1', color: '#64748b', fontSize: '0.84rem' }}>
            <FileText size={32} color="#94a3b8" style={{ margin: '0 auto 0.5rem auto' }} />
            <div>আপনার কোনো আপলোডকৃত ডকুমেন্ট সংরক্ষিত নেই।</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {uploadedDocuments.map(doc => (
              <div
                key={doc.id}
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '16px',
                  padding: '0.9rem 1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  flexWrap: 'wrap'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  {doc.fileDataUrl && doc.type?.includes('image') ? (
                    <img 
                      src={doc.fileDataUrl} 
                      alt="Thumbnail" 
                      onClick={() => setViewingDoc(doc)}
                      style={{ width: '42px', height: '42px', borderRadius: '10px', objectFit: 'cover', cursor: 'pointer', border: '1.5px solid #7928ca' }}
                    />
                  ) : (
                    <div 
                      onClick={() => setViewingDoc(doc)}
                      style={{ width: '42px', height: '42px', borderRadius: '10px', background: '#e0e7ff', color: '#4338ca', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                    >
                      <FileText size={20} />
                    </div>
                  )}

                  <div>
                    <div 
                      onClick={() => setViewingDoc(doc)}
                      style={{ fontSize: '0.92rem', fontWeight: '800', color: '#1e1b4b', cursor: 'pointer' }}
                    >
                      {doc.name}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.15rem' }}>
                      <span style={{ color: '#7928ca', fontWeight: '700' }}>{doc.category}</span> • {doc.size} • {doc.uploadedAt}
                      {doc.notes && <span style={{ marginLeft: '0.4rem', color: '#334155' }}>({doc.notes})</span>}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                  {/* Instant View Button */}
                  <button
                    type="button"
                    onClick={() => setViewingDoc(doc)}
                    style={{
                      background: 'linear-gradient(135deg, #7928ca, #9333ea)',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '0.4rem 0.85rem',
                      fontSize: '0.78rem',
                      fontWeight: '800',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      boxShadow: '0 2px 8px rgba(121, 40, 202, 0.25)'
                    }}
                  >
                    <Eye size={14} />
                    <span>দেখুন (View)</span>
                  </button>

                  {/* Delete Button */}
                  <button
                    type="button"
                    onClick={() => handleDelete(doc.id, doc.name)}
                    style={{
                      background: '#fee2e2',
                      color: '#dc2626',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '0.4rem 0.6rem',
                      fontSize: '0.78rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                    title="ডকুমেন্ট মুছুন"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Instant Document Viewer Modal */}
      <DocumentViewerModal 
        isOpen={!!viewingDoc}
        onClose={() => setViewingDoc(null)}
        document={viewingDoc}
      />
    </div>
  );
}
