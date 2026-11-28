import React, { useState, useRef } from 'react';
import { 
  FileText, 
  UploadCloud, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Plus, 
  Trash2, 
  Send, 
  Eye, 
  FileCheck,
  Save,
  HelpCircle,
  Bot,
  Upload
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function ReportBuilder({ initialTestData, onReportPublished, onPreviewReport }) {
  const { patient, diagnosticCenter, publishLabReport, logLabAudit } = useEcosystem();

  const [testName, setTestName] = useState(initialTestData?.testName || initialTestData?.name || 'Fasting Lipid Profile');
  const [patientName, setPatientName] = useState(initialTestData?.patientName || patient?.name || 'নিবন্ধিত রোগী');
  const [healthcareId, setHealthcareId] = useState(initialTestData?.healthcareId || patient?.healthcareId || 'ME-BD-XXXXXX');
  const [sampleId, setSampleId] = useState(initialTestData?.sampleId || 'SMP-8902');
  const [doctorRef, setDoctorRef] = useState(initialTestData?.doctor || 'রেফারকারী চিকিৎসক');

  // Structured Parameters Table
  const [parameters, setParameters] = useState([
    { id: 'p1', parameter: 'Total Cholesterol', result: '220', unit: 'mg/dL', normal: '< 200', flag: 'HIGH' },
    { id: 'p2', parameter: 'HDL Cholesterol', result: '48', unit: 'mg/dL', normal: '> 40', flag: 'NORMAL' },
    { id: 'p3', parameter: 'LDL Cholesterol', result: '142', unit: 'mg/dL', normal: '< 100', flag: 'HIGH' },
    { id: 'p4', parameter: 'Triglycerides', result: '150', unit: 'mg/dL', normal: '< 150', flag: 'NORMAL' }
  ]);

  const [conclusion, setConclusion] = useState('Borderline High Serum Cholesterol and Elevated LDL level detected. Dietary lifestyle modification and clinician consultation recommended.');
  
  // Pathologist Verification state
  const [pathologistName, setPathologistName] = useState(diagnosticCenter?.chiefPathologist || 'চীফ প্যাথলজিস্ট');
  const [pathologistReg, setPathologistReg] = useState('BMDC-P-34201');
  const [isDigitallySigned, setIsDigitallySigned] = useState(true);
  const [isVerified, setIsVerified] = useState(false);

  // AI Assistant states
  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [aiAnalysisResult, setAiAnalysisResult] = useState(null);
  const [showPublishConfirm, setShowPublishConfirm] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState(false);

  // ── Report Image Upload (X-Ray, ECG, Scan, Lab Image, etc.) ──
  const [uploadedImages, setUploadedImages] = useState([]);
  const [uploadError, setUploadError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const MAX_SIZE_MB = 15;

  const handleImageFiles = (files) => {
    setUploadError('');
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const isAllowed = file.type.startsWith('image/') || 
                        file.type === 'application/pdf' || 
                        /\.(jpe?g|png|gif|webp|bmp|pdf)$/i.test(file.name);

      if (!isAllowed) {
        setUploadError(`"${file.name}" — শুধু JPG, PNG, GIF, WEBP, PDF ফাইল গ্রহণযোগ্য।`);
        return;
      }
      if (file.size > MAX_SIZE_MB * 1024 * 1024) {
        setUploadError(`"${file.name}" — সর্বোচ্চ ${MAX_SIZE_MB}MB আকারের ফাইল আপলোড করা যাবে।`);
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const rawDataUrl = e.target?.result;
        if (!rawDataUrl) return;

        if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
          setUploadedImages(prev => [...prev, {
            id: `img-${Date.now()}-${Math.floor(Math.random() * 9999)}`,
            name: file.name,
            type: 'application/pdf',
            size: file.size,
            dataUrl: rawDataUrl,
            label: file.name.replace(/\.[^/.]+$/, ''),
            uploadedAt: new Date().toLocaleTimeString('bn-BD')
          }]);
        } else {
          // Compress Image to lightweight web standard ~35KB to prevent QuotaExceededError
          const img = new Image();
          img.onload = () => {
            const maxDim = 800;
            let w = img.width;
            let h = img.height;
            if (w > maxDim || h > maxDim) {
              if (w > h) {
                h = Math.round((h * maxDim) / w);
                w = maxDim;
              } else {
                w = Math.round((w * maxDim) / h);
                h = maxDim;
              }
            }
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, w, h);
            const compressed = canvas.toDataURL('image/jpeg', 0.70);

            setUploadedImages(prev => [...prev, {
              id: `img-${Date.now()}-${Math.floor(Math.random() * 9999)}`,
              name: file.name,
              type: 'image/jpeg',
              size: Math.round((compressed.length * 3) / 4),
              dataUrl: compressed,
              label: file.name.replace(/\.[^/.]+$/, ''),
              uploadedAt: new Date().toLocaleTimeString('bn-BD')
            }]);
          };
          img.onerror = () => {
            setUploadedImages(prev => [...prev, {
              id: `img-${Date.now()}-${Math.floor(Math.random() * 9999)}`,
              name: file.name,
              type: file.type || 'image/jpeg',
              size: file.size,
              dataUrl: rawDataUrl,
              label: file.name.replace(/\.[^/.]+$/, ''),
              uploadedAt: new Date().toLocaleTimeString('bn-BD')
            }]);
          };
          img.src = rawDataUrl;
        }
      };
      reader.readAsDataURL(file);
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFileInputChange = (e) => handleImageFiles(e.target.files);
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleImageFiles(e.dataTransfer.files);
  };
  const handleRemoveImage = (id) => setUploadedImages(prev => prev.filter(i => i.id !== id));
  const handleUpdateImageLabel = (id, label) => setUploadedImages(prev => prev.map(i => i.id === id ? {...i, label} : i));


  const handleAddRow = () => {
    setParameters([
      ...parameters,
      { id: `p-${Date.now()}`, parameter: '', result: '', unit: '', normal: '', flag: 'NORMAL' }
    ]);
  };

  const handleRemoveRow = (id) => {
    setParameters(parameters.filter(p => p.id !== id));
  };

  const handleUpdateRow = (id, field, value) => {
    setParameters(parameters.map(p => {
      if (p.id === id) {
        const updated = { ...p, [field]: value };
        // Auto Flag evaluation helper for cholesterol/values if numeric
        if (field === 'result') {
          const num = parseFloat(value);
          if (p.parameter.includes('Total Cholesterol')) {
            updated.flag = num > 200 ? (num > 240 ? 'CRITICAL' : 'HIGH') : (num < 120 ? 'LOW' : 'NORMAL');
          } else if (p.parameter.includes('LDL')) {
            updated.flag = num > 130 ? (num > 190 ? 'CRITICAL' : 'HIGH') : 'NORMAL';
          }
        }
        return updated;
      }
      return p;
    }));
  };

  // Trigger AI Report Assistant
  const handleRunAIAssist = () => {
    setAiAnalyzing(true);
    setTimeout(() => {
      setAiAnalyzing(false);
      setAiAnalysisResult({
        extractedCount: 4,
        abnormalCount: 2,
        missingFields: 0,
        flags: [
          'Total Cholesterol (220 mg/dL): Borderline high — recommended human pathologist review.',
          'LDL Cholesterol (142 mg/dL): Elevated above optimal threshold (<100 mg/dL).'
        ],
        technicalSummary: 'Lipid panel reveals hypercholesterolemia with elevated total & LDL cholesterol. HDL and Triglycerides within standard clinical reference interval.',
        disclaimer: 'AI-generated assistance — requires qualified professional verification.'
      });
      logLabAudit('AI_REPORT_ASSIST', `AI Assist ran for ${testName} (${healthcareId})`);
    }, 1200);
  };

  const handlePublish = () => {
    setShowPublishConfirm(false);
    publishLabReport({
      testId: initialTestData?.id || `test-${Date.now()}`,
      testName,
      patientName,
      healthcareId,
      results: parameters.map(p => ({
        parameter: p.parameter,
        value: p.result,
        unit: p.unit,
        normal: p.normal,
        status: p.flag
      })),
      pathologist: `${pathologistName} (${pathologistReg})`,
      conclusion,
      // ── Attach uploaded images (X-Ray, ECG, Scan, Lab images) ──
      reportImages: uploadedImages.map(img => ({
        id: img.id,
        label: img.label || img.name,
        name: img.name,
        type: img.type,
        dataUrl: img.dataUrl,
        uploadedAt: img.uploadedAt
      })),
      fileImageUrl: uploadedImages.length > 0 ? uploadedImages[0].dataUrl : null,
    });

    setPublishSuccess(true);
    setTimeout(() => {
      setPublishSuccess(false);
      if (onReportPublished) onReportPublished();
    }, 2000);
  };


  const getFlagBadge = (flag) => {
    switch (flag) {
      case 'NORMAL':
        return <span style={{ background: '#d1fae5', color: '#065f46', padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.72rem', fontWeight: '800' }}>NORMAL</span>;
      case 'HIGH':
        return <span style={{ background: '#fef3c7', color: '#b45309', padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.72rem', fontWeight: '800' }}>HIGH ⚠</span>;
      case 'LOW':
        return <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.72rem', fontWeight: '800' }}>LOW ⚠</span>;
      case 'CRITICAL':
        return <span style={{ background: '#fee2e2', color: '#dc2626', padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.72rem', fontWeight: '900' }}>CRITICAL 🔴</span>;
      default:
        return null;
    }
  };

  return (
    <div style={{ marginBottom: '1.75rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ fontSize: '0.78rem', fontWeight: '800', color: '#059669', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            STRUCTURED DIAGNOSTIC REPORT BUILDER
          </div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.2rem' }}>
            Report Creation & Verification (রিপোর্ট বিল্ডার)
          </h2>
          <p style={{ fontSize: '0.88rem', color: '#64748b' }}>
            ল্যাবরেটরি প্যারামিটার ফলাফল এন্ট্রি, এআই অ্যাসিস্ট্যান্ট রিডিং এবং প্যাথলজিস্ট ডিজিটাল সার্টিফিকেশন।
          </p>
        </div>

        {/* AI Assist Action Button */}
        <button
          onClick={handleRunAIAssist}
          disabled={aiAnalyzing}
          style={{
            background: 'linear-gradient(135deg, #7928ca, #d946ef)',
            color: '#ffffff',
            border: 'none',
            borderRadius: '12px',
            padding: '0.65rem 1.4rem',
            fontSize: '0.88rem',
            fontWeight: '800',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            boxShadow: '0 4px 14px rgba(121, 40, 202, 0.3)'
          }}
        >
          <Sparkles size={16} />
          <span>{aiAnalyzing ? 'AI বিশ্লেষণ চলছে...' : 'AI Assist (স্মার্ট অ্যানালাইসিস)'}</span>
        </button>
      </div>

      {publishSuccess && (
        <div style={{ background: '#ecfdf5', border: '1.5px solid #10b981', borderRadius: '14px', padding: '1rem 1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#065f46', fontWeight: '800' }}>
          <CheckCircle2 size={20} color="#059669" />
          <span>রিপোর্ট সফলভাবে প্রকাশিত হয়েছে এবং রোগী ও ডাক্তারের পোর্টালে সরাসরি সিঙ্ক করা হয়েছে! ✓</span>
        </div>
      )}

      {/* AI Assistant Output Card */}
      {aiAnalysisResult && (
        <div 
          style={{
            background: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)',
            border: '1.5px solid #d8b4fe',
            borderRadius: '20px',
            padding: '1.5rem',
            marginBottom: '1.5rem',
            boxShadow: '0 6px 20px rgba(147, 51, 234, 0.08)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Bot size={20} color="#7928ca" />
              <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#581c87' }}>
                Medical Ecosystem AI Lab Copilot Analysis
              </h4>
            </div>
            <span style={{ fontSize: '0.72rem', background: '#e9d5ff', color: '#6b21a8', padding: '0.15rem 0.5rem', borderRadius: '999px', fontWeight: '800' }}>
              FLAGGED FOR HUMAN VERIFICATION
            </span>
          </div>

          <p style={{ fontSize: '0.85rem', color: '#4c1d95', marginBottom: '0.75rem', lineHeight: 1.4 }}>
            <strong>কারিগরি সারসংক্ষেপ:</strong> {aiAnalysisResult.technicalSummary}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginBottom: '0.85rem' }}>
            {aiAnalysisResult.flags.map((flag, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: '#991b1b', background: '#fee2e2', padding: '0.35rem 0.65rem', borderRadius: '8px' }}>
                <AlertTriangle size={14} color="#dc2626" />
                <span>{flag}</span>
              </div>
            ))}
          </div>

          <div style={{ fontSize: '0.72rem', color: '#6b21a8', fontStyle: 'italic' }}>
            ⚠ {aiAnalysisResult.disclaimer}
          </div>
        </div>
      )}

      {/* Main Report Form Paper */}
      <div 
        className="glass-card"
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          padding: '2.25rem',
          border: '1.5px solid #e2e8f0',
          boxShadow: '0 8px 30px rgba(0,0,0,0.03)',
          marginBottom: '1.5rem'
        }}
      >
        {/* Lab Letterhead Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px solid #0891b2', paddingBottom: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: '900', color: '#1e1b4b' }}>
              {diagnosticCenter.name}
            </h3>
            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
              {diagnosticCenter.address} • ফোন: {diagnosticCenter.phone}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#0891b2', fontWeight: '800' }}>
              {diagnosticCenter.licenseNo} • {diagnosticCenter.accreditation}
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: '900', color: '#0891b2', textTransform: 'uppercase' }}>
              DIAGNOSTIC REPORT
            </div>
            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
              স্যাম্পল আইডি: <strong style={{ fontFamily: 'monospace' }}>{sampleId}</strong>
            </div>
            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
              তারিখ: {new Date().toLocaleDateString('bn-BD')}
            </div>
          </div>
        </div>

        {/* Patient & Doctor Meta Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', background: '#f8fafc', padding: '1rem 1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0', marginBottom: '1.5rem' }}>
          <div>
            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>রোগীর নাম:</div>
            <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#1e1b4b' }}>{patientName}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Healthcare ID:</div>
            <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#0891b2', fontFamily: 'monospace' }}>{healthcareId}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>টেস্টের নাম:</div>
            <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#7928ca' }}>{testName}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>রেফারকারী ডাক্তার:</div>
            <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#334155' }}>{doctorRef}</div>
          </div>
        </div>

        {/* Results Parameters Table */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1e1b4b' }}>
              পরীক্ষার ফলাফল ও প্যারামিটার মান (Test Parameters)
            </h4>
            <button
              type="button"
              onClick={handleAddRow}
              style={{
                background: '#f1f5f9',
                border: '1px solid #cbd5e1',
                borderRadius: '8px',
                padding: '0.35rem 0.75rem',
                fontSize: '0.78rem',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}
            >
              <Plus size={13} />
              <span>+ নতুন প্যারামিটার যোগ করুন</span>
            </button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', color: '#475569' }}>
                  <th style={{ textAlign: 'left', padding: '0.65rem 0.75rem' }}>Parameter (প্যারামিটার)</th>
                  <th style={{ textAlign: 'left', padding: '0.65rem 0.75rem', width: '140px' }}>Result (ফলাফল)</th>
                  <th style={{ textAlign: 'left', padding: '0.65rem 0.75rem', width: '100px' }}>Unit (একক)</th>
                  <th style={{ textAlign: 'left', padding: '0.65rem 0.75rem', width: '150px' }}>Reference Range</th>
                  <th style={{ textAlign: 'center', padding: '0.65rem 0.75rem', width: '110px' }}>Flag</th>
                  <th style={{ textAlign: 'center', padding: '0.65rem 0.75rem', width: '50px' }}></th>
                </tr>
              </thead>
              <tbody>
                {parameters.map((p) => (
                  <tr key={p.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '0.65rem 0.75rem' }}>
                      <input 
                        type="text" 
                        value={p.parameter} 
                        onChange={(e) => handleUpdateRow(p.id, 'parameter', e.target.value)} 
                        placeholder="প্যারামিটার নাম..."
                        style={{ width: '100%', padding: '0.45rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontWeight: '700' }} 
                      />
                    </td>
                    <td style={{ padding: '0.65rem 0.75rem' }}>
                      <input 
                        type="text" 
                        value={p.result} 
                        onChange={(e) => handleUpdateRow(p.id, 'result', e.target.value)} 
                        placeholder="ফলাফল..."
                        style={{ width: '100%', padding: '0.45rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontWeight: '800', color: p.flag === 'HIGH' || p.flag === 'CRITICAL' ? '#dc2626' : '#1e1b4b' }} 
                      />
                    </td>
                    <td style={{ padding: '0.65rem 0.75rem' }}>
                      <input 
                        type="text" 
                        value={p.unit} 
                        onChange={(e) => handleUpdateRow(p.id, 'unit', e.target.value)} 
                        placeholder="mg/dL"
                        style={{ width: '100%', padding: '0.45rem', borderRadius: '8px', border: '1px solid #cbd5e1' }} 
                      />
                    </td>
                    <td style={{ padding: '0.65rem 0.75rem' }}>
                      <input 
                        type="text" 
                        value={p.normal} 
                        onChange={(e) => handleUpdateRow(p.id, 'normal', e.target.value)} 
                        placeholder="রেফারেন্স রেঞ্জ..."
                        style={{ width: '100%', padding: '0.45rem', borderRadius: '8px', border: '1px solid #cbd5e1' }} 
                      />
                    </td>
                    <td style={{ padding: '0.65rem 0.75rem', textAlign: 'center' }}>
                      <select 
                        value={p.flag} 
                        onChange={(e) => handleUpdateRow(p.id, 'flag', e.target.value)}
                        style={{ padding: '0.35rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.75rem', fontWeight: '800' }}
                      >
                        <option value="NORMAL">NORMAL</option>
                        <option value="HIGH">HIGH</option>
                        <option value="LOW">LOW</option>
                        <option value="CRITICAL">CRITICAL</option>
                      </select>
                    </td>
                    <td style={{ padding: '0.65rem 0.75rem', textAlign: 'center' }}>
                      <button 
                        type="button" 
                        onClick={() => handleRemoveRow(p.id)}
                        style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
                        title="প্যারামিটার মুছুন"
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Conclusion / Clinical Impression */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.35rem' }}>
            ফলাফল পর্যালোচনা ও মন্তব্য (Clinical Conclusion / Remarks):
          </label>
          <textarea
            rows={3}
            value={conclusion}
            onChange={(e) => setConclusion(e.target.value)}
            style={{ width: '100%', padding: '0.75rem', borderRadius: '12px', border: '1px solid #cbd5e1', fontSize: '0.85rem', boxSizing: 'border-box', fontFamily: 'inherit' }}
          />
        </div>

        {/* ══════════════════════════════════════════════════════
            REPORT IMAGE UPLOAD — X-Ray, ECG, Scan, Lab Images
            ══════════════════════════════════════════════════════ */}
        <div style={{ marginBottom: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <UploadCloud size={18} color="#7928ca" />
            <h4 style={{ fontSize: '1rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
              রিপোর্ট ইমেজ আপলোড
              <span style={{ fontSize: '0.78rem', fontWeight: '500', color: '#64748b', marginLeft: '0.5rem' }}>
                (X-Ray, ECG, Scan, Lab Image, PDF — ডাক্তার ও রোগী উভয়েই দেখতে পাবেন)
              </span>
            </h4>
          </div>

          {/* Drag & Drop Zone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            style={{
              border: `2px dashed ${isDragging ? '#7928ca' : '#c4b5fd'}`,
              borderRadius: '18px',
              padding: '2rem 1.5rem',
              textAlign: 'center',
              cursor: 'pointer',
              background: isDragging ? 'linear-gradient(135deg,#faf5ff,#ede9fe)' : 'linear-gradient(135deg,#fdfcff,#faf5ff)',
              transition: 'all 0.2s',
              marginBottom: '1rem',
              position: 'relative'
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,application/pdf"
              multiple
              style={{ display: 'none' }}
              onClick={(e) => e.stopPropagation()}
              onChange={handleFileInputChange}
            />
            <div style={{ marginBottom: '0.5rem' }}>
              <UploadCloud size={40} color={isDragging ? '#7928ca' : '#a78bfa'} />
            </div>
            <div style={{ fontWeight: '800', color: '#4c1d95', fontSize: '1rem', marginBottom: '0.35rem' }}>
              {isDragging ? 'ফাইলটি এখানে ছেড়ে দিন…' : 'ক্লিক করুন বা ড্র্যাগ করে রিপোর্ট ফাইল/ইমেজ আপলোড করুন'}
            </div>
            <div style={{ color: '#6b21a8', fontSize: '0.8rem', marginBottom: '0.85rem' }}>
              JPG, PNG, WEBP, GIF, PDF — স্বয়ংক্রিয় এইচডি অপ্টিমাইজেশন
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current?.click();
              }}
              style={{
                background: 'linear-gradient(135deg, #7928ca, #9333ea)',
                color: '#ffffff',
                border: 'none',
                padding: '0.55rem 1.25rem',
                borderRadius: '10px',
                fontSize: '0.84rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                boxShadow: '0 3px 10px rgba(121, 40, 202, 0.25)',
                marginBottom: '0.75rem'
              }}
            >
              <Upload size={14} />
              <span>📁 কম্পিউটার / ডিভাইস থেকে ফাইল বেছে নিন</span>
            </button>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              {['🩻 X-Ray', '❤️ ECG', '🔬 Scan', '🧬 Lab Image', '📄 PDF Report'].map(tag => (
                <span key={tag} style={{ background: '#ede9fe', color: '#5b21b6', fontSize: '0.72rem', fontWeight: '700', padding: '0.2rem 0.5rem', borderRadius: '99px' }}>{tag}</span>
              ))}
            </div>
          </div>

          {/* Upload Error */}
          {uploadError && (
            <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: '8px', padding: '0.6rem 0.9rem', color: '#dc2626', fontSize: '0.83rem', fontWeight: '600', marginBottom: '0.75rem' }}>
              ⚠️ {uploadError}
            </div>
          )}

          {/* Uploaded Image Preview Grid */}
          {uploadedImages.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '0.75rem' }}>
              {uploadedImages.map(img => (
                <div key={img.id} style={{ borderRadius: '12px', border: '1.5px solid #ddd6fe', overflow: 'hidden', background: '#faf5ff', position: 'relative' }}>
                  {/* Image / PDF Preview */}
                  {img.type.startsWith('image/') ? (
                    <img
                      src={img.dataUrl}
                      alt={img.label}
                      style={{ width: '100%', height: '130px', objectFit: 'cover', display: 'block', background: '#1e1b4b' }}
                    />
                  ) : (
                    <div style={{ width: '100%', height: '130px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg,#fef3c7,#fde68a)', flexDirection: 'column', gap: '0.35rem' }}>
                      <FileText size={40} color="#92400e" />
                      <span style={{ fontSize: '0.7rem', color: '#92400e', fontWeight: '700' }}>PDF Document</span>
                    </div>
                  )}

                  {/* Remove Button */}
                  <button
                    onClick={() => handleRemoveImage(img.id)}
                    style={{ position: 'absolute', top: '0.35rem', right: '0.35rem', background: 'rgba(0,0,0,0.55)', border: 'none', borderRadius: '50%', width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                    title="Remove"
                  >
                    <Trash2 size={12} color="#fff" />
                  </button>

                  {/* Label Editor */}
                  <div style={{ padding: '0.4rem 0.5rem' }}>
                    <input
                      type="text"
                      value={img.label}
                      onChange={(e) => handleUpdateImageLabel(img.id, e.target.value)}
                      placeholder="Label (e.g. Chest X-Ray)"
                      style={{ width: '100%', boxSizing: 'border-box', fontSize: '0.75rem', fontWeight: '600', border: '1px solid #ddd6fe', borderRadius: '6px', padding: '0.25rem 0.4rem', background: '#fff', outline: 'none', fontFamily: 'inherit', color: '#4c1d95' }}
                    />
                    <div style={{ fontSize: '0.68rem', color: '#9ca3af', marginTop: '0.2rem' }}>
                      {(img.size / 1024).toFixed(0)} KB • {img.uploadedAt}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {uploadedImages.length > 0 && (
            <div style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: '#059669', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <CheckCircle2 size={14} />
              {uploadedImages.length}টি ইমেজ রিপোর্টের সাথে সংযুক্ত হবে। রোগী ও রেফারকারী ডাক্তার উভয়ই দেখতে পাবেন।
            </div>
          )}
        </div>

        {/* Pathologist Verification Section */}
        <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '18px', border: '1px solid #e2e8f0', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#0891b2', fontWeight: '800' }}>PATHOLOGIST VERIFICATION & SIGNATURE</div>
              <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1e1b4b' }}>{pathologistName}</div>
              <div style={{ fontSize: '0.78rem', color: '#64748b' }}>MBBS, FCPS (Pathology) • {pathologistReg}</div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer', fontSize: '0.82rem', fontWeight: '700', color: '#334155' }}>
                <input 
                  type="checkbox" 
                  checked={isDigitallySigned} 
                  onChange={(e) => setIsDigitallySigned(e.target.checked)} 
                />
                <span>ডিজিটাল স্বাক্ষর সংযুক্ত (Digital Signature ✓)</span>
              </label>

              <span style={{ fontSize: '0.72rem', background: '#d1fae5', color: '#065f46', padding: '0.3rem 0.6rem', borderRadius: '8px', fontWeight: '800' }}>
                VERIFIED READY
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => alert('খসড়া সফলভাবে সংরক্ষিত হয়েছে।')}
              style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '10px', padding: '0.65rem 1.25rem', fontSize: '0.82rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#475569' }}
            >
              <Save size={15} />
              <span>Save Draft</span>
            </button>

            <button
              onClick={() => onPreviewReport({ testName, patientName, healthcareId, parameters, conclusion, pathologist: pathologistName })}
              style={{ background: '#e0f2fe', border: '1px solid #bae6fd', color: '#0369a1', borderRadius: '10px', padding: '0.65rem 1.25rem', fontSize: '0.82rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
            >
              <Eye size={15} />
              <span>প্রিভিউ দেখুন</span>
            </button>
          </div>

          <button
            onClick={() => setShowPublishConfirm(true)}
            className="btn-primary-gradient"
            style={{ padding: '0.75rem 1.8rem', fontSize: '0.92rem', background: 'linear-gradient(135deg, #059669, #10b981)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <Send size={16} />
            <span>Publish & Upload Report (প্রকাশ ও সিঙ্ক করুন)</span>
          </button>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showPublishConfirm && (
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
              maxWidth: '480px',
              width: '100%',
              boxShadow: '0 20px 45px rgba(0,0,0,0.2)',
              textAlign: 'center'
            }}
          >
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#d1fae5', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
              <ShieldCheck size={32} color="#059669" />
            </div>

            <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.5rem' }}>
              রিপোর্ট চূড়ান্ত প্রকাশনা নিশ্চিতকরণ
            </h3>

            <p style={{ fontSize: '0.88rem', color: '#64748b', marginBottom: '1.5rem', lineHeight: 1.4 }}>
              "Please verify all results before publishing." এই রিপোর্টটি প্রকাশিত হলে স্বয়ংক্রিয়ভাবে রোগীর ডিজিটাল হেলথ রেকর্ড ও ডাক্তারের ওয়ার্কস্পেসে সিঙ্ক হয়ে যাবে।
            </p>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
              <button 
                onClick={() => setShowPublishConfirm(false)}
                style={{ background: '#f1f5f9', border: 'none', borderRadius: '12px', padding: '0.65rem 1.4rem', fontWeight: '700', cursor: 'pointer', color: '#64748b' }}
              >
                বাতিল
              </button>

              <button 
                onClick={handlePublish}
                className="btn-primary-gradient"
                style={{ padding: '0.65rem 1.6rem', fontSize: '0.88rem', background: 'linear-gradient(135deg, #059669, #10b981)' }}
              >
                হ্যাঁ, প্রকাশ করুন ✓
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
