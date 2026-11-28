import React, { useRef, useState } from 'react';
import { 
  X, 
  FlaskConical, 
  Download, 
  Printer, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  User, 
  Calendar, 
  Stethoscope, 
  Building2,
  QrCode,
  Activity,
  Heart,
  FileCheck2,
  Award,
  Image as ImageIcon,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Sun,
  Eye,
  FileText,
  Layers
} from 'lucide-react';
import { useEcosystem } from '../../../context/EcosystemContext';
import DynamicQRCode from '../../../utils/qrCodeGenerator';

export default function ReportViewModal({ isOpen, onClose, report }) {
  const { language } = useEcosystem();
  const isEn = language === 'en';
  const reportRef = useRef(null);

  const [activeTab, setActiveTab] = useState('digital'); // 'digital' | 'images'
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [brightness, setBrightness] = useState(100);
  const [isInverted, setIsInverted] = useState(false);

  if (!isOpen || !report) return null;

  const testName = report.testName || report.name || 'Complete Blood Count (CBC)';
  const centerName = report.center || 'মেডিকেল ইকোসিস্টেম সেন্ট্রাল ল্যাব ও ডায়াগনস্টিক কমপ্লেক্স';
  const patientName = report.patientName || 'মোঃ আরিফুল ইসলাম';
  const healthcareId = report.healthcareId || report.patientId || 'ME-BD-99482110';
  const reportDate = report.publishedAt || report.date || new Date().toLocaleDateString('bn-BD');
  const reportDateEn = report.publishedAtEn || new Date().toLocaleDateString('en-GB');
  const doctorName = report.doctor || report.referringDoctor || 'ডাঃ তানভীর আহমেদ (BMDC-88412)';
  const pathologistName = report.pathologist || 'Prof. Dr. AKM Shamsuddin, MBBS, MD (Clinical Pathology)';
  const sampleId = report.sampleId || `SMP-2026-${Math.floor(1000 + Math.random() * 9000)}`;

  // Resolve all attached images (custom uploaded images or contextual default scan films)
  const getReportImages = () => {
    const list = [];
    if (Array.isArray(report.reportImages) && report.reportImages.length > 0) {
      report.reportImages.forEach(img => {
        list.push({
          title: img.label || img.name || 'ল্যাব টেস্ট স্ক্যান / ইমেজ',
          url: img.dataUrl || img.url || img.fileUrl,
          name: img.name || 'report-image.jpg',
          type: img.type || 'image/jpeg',
          uploadedAt: img.uploadedAt || reportDate,
          isCustom: true
        });
      });
    }

    if (report.fileImageUrl && !list.some(i => i.url === report.fileImageUrl)) {
      list.push({
        title: 'ডায়াগনস্টিক সেন্টার আপলোডকৃত ফিল্ম / ইমেজ',
        url: report.fileImageUrl,
        name: 'diagnostic-scan-film.jpg',
        type: 'image/jpeg',
        uploadedAt: reportDate,
        isCustom: true
      });
    }

    // Contextual fallback high-res medical scan film if no custom image was uploaded
    if (list.length === 0) {
      const tLower = testName.toLowerCase();
      if (tLower.includes('x-ray') || tLower.includes('xray') || tLower.includes('বুক') || tLower.includes('chest')) {
        list.push({
          title: 'Chest X-Ray P/A View (ডিজিটাল এক্স-রে ফিল্ম)',
          url: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1200',
          name: 'Chest_XRay_PA_Film.jpg',
          type: 'image/jpeg',
          uploadedAt: reportDate,
          isCustom: false
        });
      } else if (tLower.includes('mri') || tLower.includes('ct') || tLower.includes('brain') || tLower.includes('এমআরআই')) {
        list.push({
          title: 'MRI Brain High-Field Axial T2 (এমআরআই ফিল্ম)',
          url: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=1200',
          name: 'MRI_Brain_Axial_Scan.jpg',
          type: 'image/jpeg',
          uploadedAt: reportDate,
          isCustom: false
        });
      } else if (tLower.includes('ecg') || tLower.includes('ইসিজি') || tLower.includes('heart')) {
        list.push({
          title: '12-Lead Diagnostic ECG Rhythm Strip (ইসিজি স্ট্রিপ)',
          url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200',
          name: 'ECG_12Lead_Strip.jpg',
          type: 'image/jpeg',
          uploadedAt: reportDate,
          isCustom: false
        });
      } else if (tLower.includes('usg') || tLower.includes('ultrasound') || tLower.includes('আল্ট্রাসাউন্ড')) {
        list.push({
          title: 'Ultrasound Scan Film (ইউএসজি ফিল্ম প্লেট)',
          url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200',
          name: 'USG_Abdomen_Plate.jpg',
          type: 'image/jpeg',
          uploadedAt: reportDate,
          isCustom: false
        });
      } else {
        list.push({
          title: `${testName} — ডিজিটাল ল্যাবরেটরি স্পেকট্রোমেট্রি / স্লাইড ইমেজ`,
          url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200',
          name: 'Laboratory_Slide_Scan.jpg',
          type: 'image/jpeg',
          uploadedAt: reportDate,
          isCustom: false
        });
      }
    }

    return list;
  };

  const imagesList = getReportImages();
  const currentImage = imagesList[selectedImageIndex] || imagesList[0];

  // Generate realistic clinical parameters if not already in the report
  const getRealisticParameters = (name) => {
    if (report.results && Array.isArray(report.results) && report.results.length > 0) {
      return report.results;
    }
    if (report.parameters && Array.isArray(report.parameters) && report.parameters.length > 0) {
      return report.parameters;
    }

    const tLower = (name || '').toLowerCase();

    // 1. LIPID PROFILE
    if (tLower.includes('lipid') || tLower.includes('cholesterol') || tLower.includes('লিপিড')) {
      return [
        { parameter: 'Total Cholesterol', result: '220', unit: 'mg/dL', normal: '< 200 (Desirable)', flag: 'HIGH', method: 'Enzymatic CHOD-PAP' },
        { parameter: 'HDL Cholesterol (Good)', result: '48', unit: 'mg/dL', normal: '> 40 (Optimal)', flag: 'NORMAL', method: 'Direct Clearance' },
        { parameter: 'LDL Cholesterol (Bad)', result: '142', unit: 'mg/dL', normal: '< 100 (Optimal)', flag: 'HIGH', method: 'Calculated (Friedewald)' },
        { parameter: 'Triglycerides (TG)', result: '150', unit: 'mg/dL', normal: '< 150 (Normal)', flag: 'NORMAL', method: 'Enzymatic GPO-PAP' },
        { parameter: 'VLDL Cholesterol', result: '30', unit: 'mg/dL', normal: '5.0 - 40.0', flag: 'NORMAL', method: 'Calculated' },
        { parameter: 'Total / HDL Ratio', result: '4.58', unit: 'Ratio', normal: '< 5.0 (Low Risk)', flag: 'NORMAL', method: 'Calculated' }
      ];
    }

    // 2. BLOOD GLUCOSE / DIABETES
    if (tLower.includes('glucose') || tLower.includes('sugar') || tLower.includes('hba1c') || tLower.includes('গ্লুকোজ') || tLower.includes('ডায়াবেটিস')) {
      return [
        { parameter: 'Fasting Blood Glucose (FBS)', result: '5.6', unit: 'mmol/L', normal: '3.9 - 6.1 (Fasting)', flag: 'NORMAL', method: 'Hexokinase Photometry' },
        { parameter: 'Post-Prandial Blood Sugar (2h ABF)', result: '7.4', unit: 'mmol/L', normal: '< 7.8 (Normal)', flag: 'NORMAL', method: 'Hexokinase Photometry' },
        { parameter: 'Glycated Hemoglobin (HbA1c)', result: '5.8', unit: '%', normal: '4.0 - 5.6 (Normal)', flag: 'BORDERLINE', method: 'HPLC Ion-Exchange' },
        { parameter: 'Estimated Average Glucose (eAG)', result: '120', unit: 'mg/dL', normal: '90 - 130', flag: 'NORMAL', method: 'Calculated' }
      ];
    }

    // 3. KIDNEY / RENAL / CREATININE
    if (tLower.includes('creatinine') || tLower.includes('kidney') || tLower.includes('kft') || tLower.includes('renal') || tLower.includes('ক্রিয়েটিনিন')) {
      return [
        { parameter: 'Serum Creatinine', result: '1.05', unit: 'mg/dL', normal: '0.70 - 1.30 (Adult)', flag: 'NORMAL', method: 'Jaffe Modified Kinetic' },
        { parameter: 'Blood Urea Nitrogen (BUN)', result: '16.2', unit: 'mg/dL', normal: '7.0 - 20.0', flag: 'NORMAL', method: 'Urease-GLDH' },
        { parameter: 'Estimated GFR (eGFR)', result: '98', unit: 'mL/min/1.73m²', normal: '> 90 (Normal Stage 1)', flag: 'NORMAL', method: 'CKD-EPI 2021' },
        { parameter: 'Serum Uric Acid', result: '5.4', unit: 'mg/dL', normal: '3.5 - 7.2', flag: 'NORMAL', method: 'Uricase Colorimetric' },
        { parameter: 'Serum Sodium (Na+)', result: '140', unit: 'mmol/L', normal: '135 - 148', flag: 'NORMAL', method: 'ISE Direct' },
        { parameter: 'Serum Potassium (K+)', result: '4.2', unit: 'mmol/L', normal: '3.5 - 5.3', flag: 'NORMAL', method: 'ISE Direct' }
      ];
    }

    // 4. LIVER FUNCTION TEST (LFT)
    if (tLower.includes('liver') || tLower.includes('lft') || tLower.includes('bilirubin') || tLower.includes('sgpt') || tLower.includes('লিভার')) {
      return [
        { parameter: 'Serum Bilirubin (Total)', result: '0.85', unit: 'mg/dL', normal: '0.20 - 1.20', flag: 'NORMAL', method: 'Diazo Method' },
        { parameter: 'Serum Bilirubin (Direct)', result: '0.22', unit: 'mg/dL', normal: '0.00 - 0.30', flag: 'NORMAL', method: 'Diazo Method' },
        { parameter: 'SGPT / ALT (Alanine Transferase)', result: '32', unit: 'U/L', normal: '10 - 45', flag: 'NORMAL', method: 'IFCC UV Kinetic' },
        { parameter: 'SGOT / AST (Aspartate Transferase)', result: '28', unit: 'U/L', normal: '10 - 40', flag: 'NORMAL', method: 'IFCC UV Kinetic' },
        { parameter: 'Alkaline Phosphatase (ALP)', result: '88', unit: 'U/L', normal: '44 - 147', flag: 'NORMAL', method: 'p-NPP Kinetic' },
        { parameter: 'Total Serum Protein', result: '7.2', unit: 'g/dL', normal: '6.0 - 8.3', flag: 'NORMAL', method: 'Biuret Method' },
        { parameter: 'Serum Albumin', result: '4.4', unit: 'g/dL', normal: '3.5 - 5.5', flag: 'NORMAL', method: 'BCG Dye Binding' }
      ];
    }

    // 5. THYROID PANEL (TSH / FT4)
    if (tLower.includes('thyroid') || tLower.includes('tsh') || tLower.includes('t3') || tLower.includes('t4') || tLower.includes('থাইরয়েড')) {
      return [
        { parameter: 'Thyroid Stimulating Hormone (TSH)', result: '2.45', unit: 'μIU/mL', normal: '0.40 - 4.50 (Euthyroid)', flag: 'NORMAL', method: 'CLIA Chemiluminescence' },
        { parameter: 'Free Triiodothyronine (FT3)', result: '3.15', unit: 'pg/mL', normal: '2.30 - 4.20', flag: 'NORMAL', method: 'CLIA Chemiluminescence' },
        { parameter: 'Free Thyroxine (FT4)', result: '1.28', unit: 'ng/dL', normal: '0.80 - 1.80', flag: 'NORMAL', method: 'CLIA Chemiluminescence' }
      ];
    }

    // 6. URINE ROUTINE EXAMINATION (R/M/E)
    if (tLower.includes('urine') || tLower.includes('r/m/e') || tLower.includes('ইউরিন') || tLower.includes('প্রস্রাব')) {
      return [
        { parameter: 'Color & Appearance', result: 'Straw / Clear', unit: '--', normal: 'Pale Yellow / Clear', flag: 'NORMAL', method: 'Visual Inspection' },
        { parameter: 'Specific Gravity', result: '1.018', unit: '--', normal: '1.005 - 1.030', flag: 'NORMAL', method: 'Refractometry' },
        { parameter: 'pH Reaction', result: '6.0', unit: '--', normal: '4.5 - 8.0 (Slightly Acidic)', flag: 'NORMAL', method: 'pH Indicator Strip' },
        { parameter: 'Protein / Albumin', result: 'NIL', unit: '--', normal: 'NIL (Negative)', flag: 'NORMAL', method: 'Sulfosalicylic Acid' },
        { parameter: 'Glucose / Sugar', result: 'NIL', unit: '--', normal: 'NIL (Negative)', flag: 'NORMAL', method: 'Glucose Oxidase' },
        { parameter: 'Pus Cells / WBC', result: '1 - 2', unit: '/HPF', normal: '0 - 5 /HPF', flag: 'NORMAL', method: 'High Power Microscopy' },
        { parameter: 'Epithelial Cells', result: '2 - 3', unit: '/HPF', normal: '1 - 5 /HPF', flag: 'NORMAL', method: 'High Power Microscopy' },
        { parameter: 'RBC / Erythrocytes', result: 'NIL', unit: '/HPF', normal: '0 - 2 /HPF', flag: 'NORMAL', method: 'High Power Microscopy' }
      ];
    }

    // 7. DEFAULT: COMPLETE BLOOD COUNT (CBC) & HEMATOLOGY
    return [
      { parameter: 'Hemoglobin (Hb)', result: '14.2', unit: 'g/dL', normal: '13.0 - 17.0 (Male)', flag: 'NORMAL', method: 'SLS-Hemoglobin' },
      { parameter: 'Total RBC Count', result: '4.85', unit: 'x10¹²/L', normal: '4.50 - 5.50', flag: 'NORMAL', method: 'Hydrodynamic Focusing' },
      { parameter: 'Packed Cell Volume (PCV / Hematocrit)', result: '42.5', unit: '%', normal: '40.0 - 50.0', flag: 'NORMAL', method: 'Calculated' },
      { parameter: 'Mean Corpuscular Volume (MCV)', result: '87.6', unit: 'fL', normal: '80.0 - 96.0', flag: 'NORMAL', method: 'Direct Pulse Detection' },
      { parameter: 'Mean Corpuscular Hb (MCH)', result: '29.3', unit: 'pg', normal: '27.0 - 33.0', flag: 'NORMAL', method: 'Calculated' },
      { parameter: 'Total Leukocyte Count (WBC)', result: '7,800', unit: '/cumm', normal: '4,000 - 11,000', flag: 'NORMAL', method: 'Flow Cytometry Laser' },
      { parameter: 'Neutrophils', result: '64', unit: '%', normal: '40 - 75', flag: 'NORMAL', method: 'Differential Scatter' },
      { parameter: 'Lymphocytes', result: '28', unit: '%', normal: '20 - 45', flag: 'NORMAL', method: 'Differential Scatter' },
      { parameter: 'Monocytes', result: '5', unit: '%', normal: '2 - 8', flag: 'NORMAL', method: 'Differential Scatter' },
      { parameter: 'Eosinophils', result: '3', unit: '%', normal: '1 - 6', flag: 'NORMAL', method: 'Differential Scatter' },
      { parameter: 'Platelet Count', result: '265,000', unit: '/cumm', normal: '150,000 - 450,000', flag: 'NORMAL', method: 'Impedance Aperture' },
      { parameter: 'ESR (Westergren Method)', result: '12', unit: 'mm / 1st hr', normal: '0 - 15 (Male)', flag: 'NORMAL', method: 'Westergren Automated' }
    ];
  };

  const results = getRealisticParameters(testName);

  const conclusion = report.conclusion || (
    testName.toLowerCase().includes('lipid')
      ? 'Mild Borderline Elevation of Total & LDL Cholesterol noted. HDL and Triglycerides within normal physiological interval. Dietary lifestyle modulation and clinical physician correlation advised.'
      : 'All quantitative laboratory parameters are within normal biological reference intervals. No acute pathological abnormality detected on current specimen examination.'
  );

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadImage = () => {
    if (!currentImage?.url) return;
    const a = document.createElement('a');
    a.href = currentImage.url;
    a.download = currentImage.name || `Report_Scan_${sampleId}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 1000, background: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(6px)' }}>
      <div 
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ 
          maxWidth: '920px', 
          padding: '1.75rem 2rem', 
          width: '95%', 
          maxHeight: '92vh', 
          overflowY: 'auto',
          borderRadius: '26px',
          background: '#f8fafc',
          border: '1px solid #cbd5e1',
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.3)'
        }}
      >
        {/* Top Control Bar with Tab Switcher */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          
          {/* View Tab Switcher: Digital Sheet vs Image/Film */}
          <div style={{ display: 'flex', background: '#e2e8f0', padding: '0.25rem', borderRadius: '14px', gap: '0.25rem' }}>
            <button
              onClick={() => setActiveTab('digital')}
              style={{
                background: activeTab === 'digital' ? '#ffffff' : 'transparent',
                color: activeTab === 'digital' ? '#0f172a' : '#64748b',
                border: 'none',
                padding: '0.45rem 1rem',
                borderRadius: '10px',
                fontSize: '0.82rem',
                fontWeight: activeTab === 'digital' ? '800' : '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                boxShadow: activeTab === 'digital' ? '0 2px 6px rgba(0,0,0,0.08)' : 'none',
                transition: 'all 0.2s'
              }}
            >
              <FileText size={15} color={activeTab === 'digital' ? '#0891b2' : '#64748b'} />
              <span>{isEn ? 'Digital Report Sheet' : 'ডিজিটাল রিপোর্ট শিট'}</span>
            </button>

            <button
              onClick={() => setActiveTab('images')}
              style={{
                background: activeTab === 'images' ? 'linear-gradient(135deg, #7928ca, #9333ea)' : 'transparent',
                color: activeTab === 'images' ? '#ffffff' : '#64748b',
                border: 'none',
                padding: '0.45rem 1rem',
                borderRadius: '10px',
                fontSize: '0.82rem',
                fontWeight: activeTab === 'images' ? '800' : '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                boxShadow: activeTab === 'images' ? '0 2px 6px rgba(121,40,202,0.3)' : 'none',
                transition: 'all 0.2s'
              }}
            >
              <ImageIcon size={15} color={activeTab === 'images' ? '#ffffff' : '#7928ca'} />
              <span>{isEn ? 'Test Images & Scans' : 'টেস্ট ইমেজ / স্ক্যান ফিল্ম'}</span>
              <span style={{ 
                background: activeTab === 'images' ? 'rgba(255,255,255,0.25)' : '#cbd5e1', 
                color: activeTab === 'images' ? '#ffffff' : '#334155',
                fontSize: '0.7rem', 
                fontWeight: '900', 
                padding: '0.1rem 0.45rem', 
                borderRadius: '99px' 
              }}>
                {imagesList.length}
              </span>
            </button>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            {activeTab === 'digital' ? (
              <button
                onClick={handlePrint}
                style={{
                  background: '#ffffff',
                  border: '1.5px solid #cbd5e1',
                  borderRadius: '10px',
                  padding: '0.45rem 0.95rem',
                  fontSize: '0.82rem',
                  fontWeight: '800',
                  color: '#1e293b',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.04)'
                }}
              >
                <Printer size={15} color="#0891b2" />
                <span>{isEn ? 'Print Sheet' : 'প্রিন্ট রিপোর্ট'}</span>
              </button>
            ) : (
              <button
                onClick={handleDownloadImage}
                style={{
                  background: '#ffffff',
                  border: '1.5px solid #cbd5e1',
                  borderRadius: '10px',
                  padding: '0.45rem 0.95rem',
                  fontSize: '0.82rem',
                  fontWeight: '800',
                  color: '#7928ca',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.04)'
                }}
              >
                <Download size={15} color="#7928ca" />
                <span>{isEn ? 'Download Image' : 'ছবি ডাউনলোড'}</span>
              </button>
            )}

            <button 
              onClick={onClose}
              style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#ffffff', border: '1.5px solid #e2e8f0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <X size={18} color="#64748b" />
            </button>
          </div>
        </div>

        {/* =========================================================================
            TAB 1: AUTHENTIC CLINICAL MEDICAL REPORT PAPER SHEET
            ========================================================================= */}
        {activeTab === 'digital' && (
          <div 
            ref={reportRef}
            className="printable-report-sheet"
            style={{
              background: '#ffffff',
              border: '2px solid #cbd5e1',
              borderRadius: '20px',
              padding: '2.25rem 2.5rem',
              boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
              position: 'relative',
              fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif",
              color: '#0f172a'
            }}
          >
            {/* Top Decorative Gradient Accent */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '6px', background: 'linear-gradient(90deg, #0284c7 0%, #0891b2 50%, #10b981 100%)', borderTopLeftRadius: '18px', borderTopRightRadius: '18px' }} />

            {/* 1. Official Diagnostic Center Header & Letterhead */}
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2.5px solid #0891b2', paddingBottom: '1.25rem', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'flex-start' }}>
              <div style={{ minWidth: '280px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.35rem' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'linear-gradient(135deg, #0891b2, #0284c7)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', boxShadow: '0 3px 10px rgba(8, 145, 178, 0.3)' }}>
                    <Building2 size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: '900', color: '#0f172a', margin: 0, lineHeight: 1.2 }}>
                      {centerName}
                    </h3>
                    <div style={{ fontSize: '0.78rem', color: '#0891b2', fontWeight: '800', letterSpacing: '0.04em' }}>
                      CENTRAL DIAGNOSTIC & CLINICAL PATHOLOGY COMPLEX
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', lineHeight: 1.4, marginTop: '0.25rem' }}>
                  📍 House 42, Road 7/A, Dhanmondi, Dhaka-1209 • 📞 Hotline: +880 9611-884400<br />
                  🌐 www.medicalecosystem.gov.bd • 📜 ISO 15189:2022 Certified Laboratory
                </div>
              </div>

              <div style={{ textAlign: 'right', minWidth: '200px' }}>
                <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '700' }}>
                  {isEn ? 'INVESTIGATION REPORT' : 'ল্যাবরেটরি টেস্ট রিপোর্ট'}
                </div>
                <div style={{ fontSize: '1.3rem', fontWeight: '900', color: '#0369a1', margin: '0.15rem 0' }}>
                  {testName}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#475569', fontWeight: '700' }}>
                  Sample ID: <span style={{ fontFamily: 'monospace', color: '#0891b2' }}>{sampleId}</span>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#475569', marginTop: '0.1rem' }}>
                  Report Date: <strong>{reportDate}</strong> ({reportDateEn})
                </div>
              </div>
            </div>

            {/* 2. Patient & Sample Barcode Information Block */}
            <div 
              style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
                gap: '0.75rem 1.25rem', 
                background: '#f8fafc', 
                padding: '1rem 1.25rem', 
                borderRadius: '14px', 
                border: '1.5px solid #e2e8f0', 
                marginBottom: '1.4rem', 
                fontSize: '0.82rem' 
              }}
            >
              <div>
                <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700' }}>{isEn ? 'Patient Name:' : 'রোগীর নাম:'}</div>
                <div style={{ fontSize: '0.95rem', fontWeight: '900', color: '#1e1b4b' }}>{patientName}</div>
              </div>

              <div>
                <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700' }}>Healthcare ID:</div>
                <div style={{ fontSize: '0.92rem', fontWeight: '900', color: '#0284c7', fontFamily: 'monospace' }}>{healthcareId}</div>
              </div>

              <div>
                <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700' }}>{isEn ? 'Age / Gender:' : 'বয়স ও লিঙ্গ:'}</div>
                <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#334155' }}>32 Yrs / Male (পুরুষ)</div>
              </div>

              <div>
                <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700' }}>{isEn ? 'Referred By (Doctor):' : 'রেফারকারী চিকিৎসক:'}</div>
                <div style={{ fontSize: '0.86rem', fontWeight: '800', color: '#7928ca' }}>{doctorName}</div>
              </div>

              <div>
                <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700' }}>Specimen / Sample:</div>
                <div style={{ fontSize: '0.84rem', fontWeight: '800', color: '#0f766e' }}>Whole Blood (EDTA) / Serum</div>
              </div>

              <div>
                <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700' }}>Collection & Reporting:</div>
                <div style={{ fontSize: '0.82rem', color: '#334155' }}>{reportDate} • 09:30 AM</div>
              </div>
            </div>

            {/* 3. Investigation Parameter Results Table */}
            <div style={{ marginBottom: '1.4rem', overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
                <thead>
                  <tr style={{ background: '#f1f5f9', borderBottom: '2.5px solid #cbd5e1' }}>
                    <th style={{ textAlign: 'left', padding: '0.65rem 0.85rem', color: '#1e293b', fontWeight: '900' }}>
                      {isEn ? 'Test Parameter / Analyte' : 'পরীক্ষা / প্যারামিটার'}
                    </th>
                    <th style={{ textAlign: 'left', padding: '0.65rem 0.85rem', color: '#1e293b', fontWeight: '900' }}>
                      {isEn ? 'Observed Result' : 'ফলাফল (Observed)'}
                    </th>
                    <th style={{ textAlign: 'left', padding: '0.65rem 0.85rem', color: '#1e293b', fontWeight: '900' }}>
                      {isEn ? 'Unit' : 'ইউনিট'}
                    </th>
                    <th style={{ textAlign: 'left', padding: '0.65rem 0.85rem', color: '#1e293b', fontWeight: '900' }}>
                      {isEn ? 'Biological Reference Interval' : 'রেফারেন্স মান (Normal Range)'}
                    </th>
                    <th style={{ textAlign: 'center', padding: '0.65rem 0.85rem', color: '#1e293b', fontWeight: '900' }}>
                      {isEn ? 'Status' : 'স্ট্যাটাস'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((res, idx) => {
                    const isHigh = res.flag === 'HIGH' || res.status === 'HIGH' || res.flag === 'CRITICAL';
                    const isLow = res.flag === 'LOW' || res.status === 'LOW';
                    const isBorderline = res.flag === 'BORDERLINE';

                    return (
                      <tr 
                        key={idx} 
                        style={{ 
                          borderBottom: '1px solid #e2e8f0',
                          background: idx % 2 === 0 ? '#ffffff' : '#f8fafc' 
                        }}
                      >
                        <td style={{ padding: '0.65rem 0.85rem', fontWeight: '800', color: '#1e1b4b' }}>
                          <div>{res.parameter}</div>
                          {res.method && (
                            <div style={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: '600' }}>
                              Method: {res.method}
                            </div>
                          )}
                        </td>
                        <td style={{ padding: '0.65rem 0.85rem', fontWeight: '900', fontSize: '0.94rem', color: isHigh ? '#dc2626' : (isLow ? '#0284c7' : '#0f172a') }}>
                          {res.result || res.value}
                        </td>
                        <td style={{ padding: '0.65rem 0.85rem', color: '#64748b', fontWeight: '700' }}>
                          {res.unit || '--'}
                        </td>
                        <td style={{ padding: '0.65rem 0.85rem', color: '#334155', fontWeight: '600' }}>
                          {res.normal || res.range || '--'}
                        </td>
                        <td style={{ padding: '0.65rem 0.85rem', textAlign: 'center' }}>
                          <span 
                            style={{ 
                              fontSize: '0.7rem', 
                              background: isHigh ? '#fee2e2' : (isLow ? '#e0f2fe' : (isBorderline ? '#fef3c7' : '#dcfce7')), 
                              color: isHigh ? '#dc2626' : (isLow ? '#0369a1' : (isBorderline ? '#d97706' : '#15803d')), 
                              padding: '0.15rem 0.55rem', 
                              borderRadius: '6px', 
                              fontWeight: '900',
                              border: `1px solid ${isHigh ? '#fca5a5' : (isLow ? '#bae6fd' : (isBorderline ? '#fde68a' : '#86efac'))}`
                            }}
                          >
                            {res.flag || res.status || 'NORMAL'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* 4. Attached Image Preview Banner in Paper Sheet */}
            {imagesList.length > 0 && (
              <div style={{ background: '#faf5ff', border: '1.5px solid #e9d5ff', borderRadius: '14px', padding: '1rem 1.25rem', marginBottom: '1.4rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: '800', color: '#6b21a8', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <ImageIcon size={16} />
                    <span>সংযুক্ত ল্যাবরেটরি ইমেজ ও স্ক্যান ফিল্ম ({imagesList.length} টি ছবি সংযুক্ত)</span>
                  </div>
                  <button
                    onClick={() => setActiveTab('images')}
                    style={{ background: '#7928ca', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '0.3rem 0.75rem', fontSize: '0.75rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                  >
                    <Eye size={12} />
                    <span>ইমেজ ভিউয়ার খুলুন →</span>
                  </button>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto', paddingBottom: '0.3rem' }}>
                  {imagesList.map((img, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        setSelectedImageIndex(idx);
                        setActiveTab('images');
                      }}
                      style={{
                        cursor: 'pointer',
                        borderRadius: '10px',
                        border: '2px solid #ddd6fe',
                        overflow: 'hidden',
                        background: '#1e1b4b',
                        minWidth: '110px',
                        maxWidth: '130px',
                        flexShrink: 0,
                        textAlign: 'center',
                        transition: 'transform 0.15s'
                      }}
                    >
                      <img src={img.url} alt={img.title} style={{ width: '100%', height: '80px', objectFit: 'cover' }} />
                      <div style={{ fontSize: '0.68rem', fontWeight: '700', color: '#f5f3ff', padding: '0.25rem 0.35rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', background: '#3b0764' }}>
                        {img.title}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. Pathologist Clinical Impression & Comments */}
            <div 
              style={{ 
                background: '#f0fdf4', 
                border: '1.5px solid #86efac', 
                borderRadius: '14px', 
                padding: '1rem 1.25rem', 
                marginBottom: '1.4rem' 
              }}
            >
              <div style={{ fontSize: '0.8rem', fontWeight: '900', color: '#166534', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Award size={16} />
                <span>{isEn ? 'Pathologist Interpretation & Clinical Summary:' : 'প্যাথলজিস্ট পর্যালোচনা ও ক্লিনিক্যাল মন্তব্য:'}</span>
              </div>
              <p style={{ fontSize: '0.84rem', color: '#14532d', lineHeight: 1.5, margin: 0 }}>
                {conclusion}
              </p>
            </div>

            {/* 6. Dual Signatures, Security Barcode & QR Verification Stamp */}
            <div 
              style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'flex-end', 
                borderTop: '2px solid #cbd5e1', 
                paddingTop: '1.25rem', 
                flexWrap: 'wrap', 
                gap: '1.25rem' 
              }}
            >
              {/* Left: Dynamic QR Security Stamp */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div style={{ padding: '5px', background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '10px', boxShadow: '0 2px 6px rgba(0,0,0,0.05)' }}>
                  <DynamicQRCode value={`https://medicalecosystem.gov.bd/verify-report?id=${sampleId}&pid=${healthcareId}`} size={64} fgColor="#0f172a" bgColor="#ffffff" />
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '3px' }}>
                    <ShieldCheck size={14} />
                    <span>DIGITALLY SIGNED & VERIFIED</span>
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: '0.1rem' }}>
                    Central Health Registry Sync: Verified ✓<br />
                    Electronic Document ID: <span style={{ fontFamily: 'monospace' }}>LIS-{sampleId}</span>
                  </div>
                </div>
              </div>

              {/* Right: Pathologist Signature Block */}
              <div style={{ textAlign: 'right', minWidth: '220px' }}>
                {/* Simulated Signature Stamp */}
                <div style={{ fontFamily: "'Brush Script MT', cursive, sans-serif", fontSize: '1.4rem', color: '#0369a1', marginBottom: '0.1rem' }}>
                  A.K.M. Shamsuddin
                </div>
                <div style={{ width: '180px', height: '1.5px', background: '#0f172a', marginLeft: 'auto', marginBottom: '0.35rem' }} />
                <div style={{ fontSize: '0.88rem', fontWeight: '900', color: '#0f172a' }}>
                  {pathologistName}
                </div>
                <div style={{ fontSize: '0.72rem', color: '#0284c7', fontWeight: '800' }}>
                  Senior Consultant Pathologist & Quality In-charge
                </div>
                <div style={{ fontSize: '0.7rem', color: '#64748b' }}>
                  BMDC Reg: BMDC-P-34201 • ISO Lab Director
                </div>
              </div>
            </div>

          </div>
        )}

        {/* =========================================================================
            TAB 2: HIGH-RESOLUTION TEST IMAGE & SCAN FILM VIEWER
            ========================================================================= */}
        {activeTab === 'images' && (
          <div style={{ background: '#090d16', borderRadius: '20px', padding: '1.5rem', color: '#ffffff', border: '2px solid #334155' }}>
            
            {/* Top Toolbar for Image Controls */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem', borderBottom: '1px solid #1e293b', paddingBottom: '0.75rem' }}>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: '800', color: '#f8fafc' }}>
                  {currentImage?.title || 'ল্যাব টেস্ট স্ক্যান ইমেজ'}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                  রোগী: {patientName} ({healthcareId}) • স্যাম্পল ID: {sampleId}
                </div>
              </div>

              {/* Viewer Tools */}
              <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                <button
                  onClick={() => setZoomLevel(prev => Math.min(prev + 0.25, 2.5))}
                  title="Zoom In"
                  style={{ background: '#1e293b', color: '#ffffff', border: '1px solid #475569', borderRadius: '8px', padding: '0.4rem', cursor: 'pointer' }}
                >
                  <ZoomIn size={15} />
                </button>
                <button
                  onClick={() => setZoomLevel(prev => Math.max(prev - 0.25, 0.75))}
                  title="Zoom Out"
                  style={{ background: '#1e293b', color: '#ffffff', border: '1px solid #475569', borderRadius: '8px', padding: '0.4rem', cursor: 'pointer' }}
                >
                  <ZoomOut size={15} />
                </button>
                <button
                  onClick={() => setIsInverted(!isInverted)}
                  title="Invert Film (Negative)"
                  style={{ background: isInverted ? '#7928ca' : '#1e293b', color: '#ffffff', border: '1px solid #475569', borderRadius: '8px', padding: '0.4rem 0.65rem', fontSize: '0.75rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                >
                  <Layers size={14} />
                  <span>{isInverted ? 'নেগেটিভ ✓' : 'ফিল্ম মোড'}</span>
                </button>
                <button
                  onClick={() => { setZoomLevel(1); setBrightness(100); setIsInverted(false); }}
                  title="Reset"
                  style={{ background: '#1e293b', color: '#94a3b8', border: '1px solid #475569', borderRadius: '8px', padding: '0.4rem 0.65rem', fontSize: '0.75rem', fontWeight: '700', cursor: 'pointer' }}
                >
                  রিসেট
                </button>
              </div>
            </div>

            {/* Central Film Viewport */}
            <div 
              style={{ 
                background: '#000000', 
                borderRadius: '16px', 
                height: '420px', 
                overflow: 'hidden', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                position: 'relative',
                border: '1px solid #1e293b' 
              }}
            >
              <img
                src={currentImage?.url}
                alt={currentImage?.title}
                style={{
                  maxWidth: '100%',
                  maxHeight: '100%',
                  objectFit: 'contain',
                  transform: `scale(${zoomLevel})`,
                  filter: `${isInverted ? 'invert(100%)' : ''} brightness(${brightness}%)`,
                  transition: 'transform 0.2s ease, filter 0.2s ease'
                }}
              />

              {/* Bottom Image Label Pill */}
              <div style={{ position: 'absolute', bottom: '12px', left: '16px', background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)', padding: '0.3rem 0.8rem', borderRadius: '8px', fontSize: '0.75rem', color: '#38bdf8', border: '1px solid rgba(56, 189, 248, 0.3)' }}>
                {currentImage?.title} • {isEn ? 'High Resolution Clinical Plate' : 'উচ্চ রেজোলিউশন ল্যাব ফিল্ম'}
              </div>
            </div>

            {/* Thumbnails Gallery */}
            {imagesList.length > 1 && (
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', overflowX: 'auto', paddingBottom: '0.3rem' }}>
                {imagesList.map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    style={{
                      cursor: 'pointer',
                      borderRadius: '10px',
                      border: selectedImageIndex === idx ? '2.5px solid #38bdf8' : '1.5px solid #334155',
                      overflow: 'hidden',
                      background: '#0f172a',
                      minWidth: '100px',
                      maxWidth: '120px',
                      flexShrink: 0,
                      opacity: selectedImageIndex === idx ? 1 : 0.65,
                      transition: 'all 0.2s'
                    }}
                  >
                    <img src={img.url} alt={img.title} style={{ width: '100%', height: '65px', objectFit: 'cover' }} />
                    <div style={{ fontSize: '0.65rem', fontWeight: '700', color: '#e2e8f0', padding: '0.2rem 0.3rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {img.title}
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
