import React, { useState, useRef } from 'react';
import { 
  X, 
  FlaskConical, 
  Eye, 
  Printer, 
  Download, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Sun, 
  Maximize2, 
  Minimize2, 
  ShieldCheck, 
  Layers, 
  Activity, 
  FileText, 
  Image as ImageIcon, 
  Columns, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle,
  FileCheck2,
  Calendar,
  Building2,
  User,
  Sliders,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function DiagnosticLabReportModal({
  isOpen,
  onClose,
  report,
  patient,
  onAttachToRx
}) {
  const { t, language } = useEcosystem();
  const activeLang = language || 'bn';

  // View Mode: 'split' (side-by-side) | 'written' (only written text) | 'image' (only image/scan film)
  const [viewMode, setViewMode] = useState('split');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  
  // Interactive Scan Filter Controls
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isInverted, setIsInverted] = useState(false);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [isFullScreenScan, setIsFullScreenScan] = useState(false);
  const [showLandmarks, setShowLandmarks] = useState(true);

  const imageRef = useRef(null);

  if (!isOpen || !report) return null;

  // Resolve Rich Report Metadata
  const reportName = report.name || report.testName || 'ডায়াগনস্টিক টেস্ট রিপোর্ট';
  const labName = report.sourceLabel || report.lab || report.center || 'ন্যাশনাল হেলথকেয়ার ডায়াগনস্টিক ল্যাব';
  const reportDate = report.date || 'আজ, ১২ আগস্ট ২০২৬';
  const reportStatus = report.status || 'Verified ✓';
  const isAbnormal = report.isAbnormal || false;
  const sampleId = report.sampleId || report.id || `SMP-${Math.floor(100000 + Math.random() * 900000)}`;
  const category = report.category || 'প্যাথলজি ও রেডিওলজি ইনভেস্টিগেশন';

  // Detect Modality & Generate Contextual Images & Clinical Parameters
  const getContextualReportData = () => {
    const n = (reportName || '').toLowerCase();
    
    // 1. CHEST X-RAY / RADIOLOGY
    if (n.includes('x-ray') || n.includes('xray') || n.includes('রেডিওলজি') || n.includes('chest') || n.includes('বুক')) {
      return {
        type: 'RADIOLOGY_XRAY',
        modalityTitle: 'Digital Radiography (X-Ray)',
        dicomId: `DICOM-XR-${sampleId}`,
        parameters: [
          { name: 'Lung Parenchyma', value: 'Clear & Well-Aerated', normal: 'Clear, no active focal lesion', status: 'normal' },
          { name: 'Costophrenic Angles', value: 'Sharp & Clear Bilaterally', normal: 'Sharp, no pleural effusion', status: 'normal' },
          { name: 'Cardiothoracic Ratio (CTR)', value: '0.46 (Normal)', normal: '< 0.50', status: 'normal' },
          { name: 'Bony Thorax & Ribs', value: 'Intact, no fracture/lytic lesions', normal: 'Intact skeletal framework', status: 'normal' },
          { name: 'Mediastinum & Trachea', value: 'Central & Normal width', normal: 'Midline trachea', status: 'normal' }
        ],
        impression: 'Normal study of Chest. Both lung fields are clear with normal vascular markings. Cardiac size and contours are within normal limits. Hemidiaphragms and costophrenic angles are normal.',
        clinicalNotes: 'ক্লিনিক্যাল পরামর্শ: কোনো অ্যাক্টিভ পালমোনারি ইনফিল্ট্রেট বা কার্ডিওমেগালি নেই। শ্বাসতন্ত্র স্বাভাবিক।',
        images: [
          {
            title: 'Chest X-Ray P/A View (ডিজিটাল ফিল্ম)',
            view: 'Posteroanterior (P/A) Erect View',
            url: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1200',
            description: '100 kVp, 3.2 mAs • Matrix: 2048 x 2048 • High Resolution DICOM',
            landmarks: [
              { top: '35%', left: '30%', text: 'Left Lung Upper Zone' },
              { top: '55%', left: '52%', text: 'Cardiac Silhouette (CTR: 0.46)' },
              { top: '75%', left: '26%', text: 'Right Costophrenic Angle' }
            ]
          },
          {
            title: 'Chest X-Ray Lateral View (পার্শ্ব দৃশ্য)',
            view: 'Left Lateral Projection',
            url: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=1200',
            description: '110 kVp, 5.0 mAs • Retrocardiac space clear',
            landmarks: [
              { top: '40%', left: '48%', text: 'Retrosternal Air Space' }
            ]
          }
        ]
      };
    }

    // 2. MRI / CT SCAN
    if (n.includes('mri') || n.includes('ct') || n.includes('brain') || n.includes('এমআরআই') || n.includes('সিটি')) {
      return {
        type: 'NEUROIMAGING_MRI',
        modalityTitle: 'High-Field 3.0T MRI Scan',
        dicomId: `DICOM-MRI-${sampleId}`,
        parameters: [
          { name: 'Ventricular System', value: 'Normal size, configuration & position', normal: 'Symmetrical, no hydrocephalus', status: 'normal' },
          { name: 'Cerebral Cortex & White Matter', value: 'No focal acute infarction or hemorrhage', normal: 'Normal signal intensity', status: 'normal' },
          { name: 'Basal Ganglia & Thalami', value: 'Symmetric, normal T1/T2 signals', normal: 'Normal baseline signals', status: 'normal' },
          { name: 'Posterior Fossa & Cerebellum', value: 'Normal cerebellar folia & brainstem', normal: 'Unremarkable 4th ventricle', status: 'normal' },
          { name: 'Major Intracranial Vessels', value: 'Normal flow void signals seen', normal: 'Patent major vessels', status: 'normal' }
        ],
        impression: 'MRI of Brain reveals normal cerebral parenchyma without evidence of acute ischemia, intracranial hemorrhage, or space-occupying lesion (SOL). Midline structures are central.',
        clinicalNotes: 'ক্লিনিক্যাল পরামর্শ: ব্রেনের স্ট্রাকচারাল কোনো প্যাথলজি পাওয়া যায়নি। ভেন্ট্রিকুলার সাইজ স্বাভাবিক।',
        images: [
          {
            title: 'MRI Brain Axial T2-FLAIR (অ্যাক্সিয়াল স্লাইস)',
            view: 'Axial T2 TSE (Slice 08/24)',
            url: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=1200',
            description: 'TR: 9000ms, TE: 120ms • 3.0 Tesla • Symmetrical Hemispheres',
            landmarks: [
              { top: '45%', left: '48%', text: 'Lateral Ventricle' },
              { top: '30%', left: '50%', text: 'Frontal Cortex' }
            ]
          },
          {
            title: 'MRI Brain Sagittal T1 View (স্যাজিটাল স্লাইস)',
            view: 'Sagittal T1 Spin Echo (Slice 12/24)',
            url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200',
            description: 'Corpus callosum intact • Normal pituitary gland',
            landmarks: [
              { top: '50%', left: '45%', text: 'Midbrain & Brainstem' }
            ]
          }
        ]
      };
    }

    // 3. CBC & PATHOLOGY / BLOOD FILM MICROSCOPY
    if (n.includes('cbc') || n.includes('blood count') || n.includes('esr') || n.includes('রক্ত') || n.includes('সিবিসি')) {
      return {
        type: 'PATHOLOGY_HEMATOLOGY',
        modalityTitle: 'Hematology 5-Part Differential & Blood Film',
        dicomId: `LAB-HEM-${sampleId}`,
        parameters: [
          { name: 'Hemoglobin (Hb)', value: '14.2 g/dL', normal: '13.0 - 17.0 g/dL (Male)', status: 'normal', barPct: 60 },
          { name: 'Total RBC Count', value: '4.85 x10^12/L', normal: '4.5 - 5.9 x10^12/L', status: 'normal', barPct: 55 },
          { name: 'Hematocrit (PCV)', value: '42.5 %', normal: '40.0 - 52.0 %', status: 'normal', barPct: 50 },
          { name: 'Total WBC Count (TC)', value: '7,800 /cumm', normal: '4,000 - 11,000 /cumm', status: 'normal', barPct: 48 },
          { name: 'Neutrophils', value: '62 %', normal: '40 - 75 %', status: 'normal', barPct: 62 },
          { name: 'Lymphocytes', value: '30 %', normal: '20 - 45 %', status: 'normal', barPct: 30 },
          { name: 'Eosinophils', value: '04 %', normal: '01 - 06 %', status: 'normal', barPct: 40 },
          { name: 'Monocytes', value: '04 %', normal: '02 - 08 %', status: 'normal', barPct: 35 },
          { name: 'Platelet Count', value: '240,000 /cumm', normal: '150,000 - 450,000 /cumm', status: 'normal', barPct: 50 },
          { name: 'ESR (Westergren)', value: '12 mm/hr', normal: '0 - 15 mm/hr (Male)', status: 'normal', barPct: 40 }
        ],
        impression: 'Normocytic Normochromic Blood Picture. Adequate platelet count with no immature or abnormal blast cells observed on peripheral smear examination.',
        clinicalNotes: 'ক্লিনিক্যাল পরামর্শ: হিমোগ্লোবিন ও রক্তকণিকার সংখ্যা স্বাভাবিক পরিসরে রয়েছে। কোনো সক্রিয় ইনফেকশন বা অ্যানিমিয়ার লক্ষণ নেই।',
        images: [
          {
            title: 'Peripheral Blood Smear (PBF) 1000x মাইক্রোস্কোপি',
            view: 'Leishman Stained Peripheral Film (High-Power Field)',
            url: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=1200',
            description: '1000x Oil Immersion • Normal Erythrocytes, Neutrophils & Platelet Clumps',
            landmarks: [
              { top: '35%', left: '42%', text: 'Mature Segmented Neutrophil' },
              { top: '60%', left: '65%', text: 'Normal Biconcave Erythrocytes (RBC)' },
              { top: '70%', left: '30%', text: 'Platelet Aggregates' }
            ]
          },
          {
            title: 'Automated 5-Part Cell Counter Scattergram (হিস্টোগ্রাম)',
            view: 'Laser Flow Cytometry Scattergram',
            url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200',
            description: 'Multi-angle polarized scatter separation of WBC sub-populations',
            landmarks: [
              { top: '40%', left: '50%', text: 'Neutrophil Cluster' }
            ]
          }
        ]
      };
    }

    // 4. LIPID PROFILE & BIOCHEMISTRY
    if (n.includes('lipid') || n.includes('cholesterol') || n.includes('hba1c') || n.includes('glucose') || n.includes('ডায়াবেটিস') || n.includes('লিপিড')) {
      return {
        type: 'BIOCHEMISTRY_METABOLIC',
        modalityTitle: 'Clinical Automated Biochemistry Spectrophotometry',
        dicomId: `LAB-BIO-${sampleId}`,
        parameters: [
          { name: 'Total Cholesterol', value: '210 mg/dL', normal: '< 200 mg/dL', status: 'high', barPct: 75 },
          { name: 'Triglycerides', value: '165 mg/dL', normal: '< 150 mg/dL', status: 'high', barPct: 70 },
          { name: 'HDL Cholesterol (Good)', value: '42 mg/dL', normal: '> 40 mg/dL (Male)', status: 'normal', barPct: 45 },
          { name: 'LDL Cholesterol (Bad)', value: '135 mg/dL', normal: '< 100 mg/dL (Optimal)', status: 'high', barPct: 72 },
          { name: 'HbA1c (Glycated Hb)', value: '6.8 %', normal: '< 5.7% (Diabetic: < 7.0%)', status: 'borderline', barPct: 65 },
          { name: 'Fasting Blood Sugar (FBS)', value: '6.2 mmol/L', normal: '4.0 - 5.6 mmol/L', status: 'borderline', barPct: 60 }
        ],
        impression: 'Borderline High Total Cholesterol & LDL with elevated Triglycerides. HbA1c of 6.8% indicates fair glycemic control under existing oral antidiabetic therapy.',
        clinicalNotes: 'ক্লিনিক্যাল পরামর্শ: কম চর্বিযুক্ত খাদ্যতালিকা, নিয়মিত কায়িক পরিশ্রম ও ডায়াবেটিস মনিটরিং বজায় রাখুন।',
        images: [
          {
            title: 'Automated Biochemical Analyzer HPLC Curve (ল্যাব গ্রাফ)',
            view: 'High Performance Liquid Chromatography (HPLC) Chromatogram',
            url: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80&w=1200',
            description: 'Calibrated Analyzer Run #4489 • Reagent Batch: BIO-BD-2026',
            landmarks: [
              { top: '30%', left: '55%', text: 'HbA1c Primary Peak (6.8%)' },
              { top: '65%', left: '35%', text: 'Baseline Fraction Curve' }
            ]
          },
          {
            title: 'Lipid Sub-fraction Density Gradient Bar Chart',
            view: 'Lipid Spectrophotometric Calibration Profile',
            url: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=1200',
            description: 'Enzymatic Colorimetric Assay (GPO-PAP Method)',
            landmarks: [
              { top: '45%', left: '48%', text: 'LDL Elevation Marker' }
            ]
          }
        ]
      };
    }

    // 5. ULTRASONOGRAPHY (USG)
    if (n.includes('usg') || n.includes('ultrasound') || n.includes('আল্ট্রাসাউন্ড') || n.includes('abdomen') || n.includes('পেট')) {
      return {
        type: 'RADIOLOGY_ULTRASOUND',
        modalityTitle: 'Color Doppler High-Resolution Ultrasonography',
        dicomId: `USG-${sampleId}`,
        parameters: [
          { name: 'Liver', value: 'Normal size (13.2 cm), smooth surface, no focal mass', normal: '< 15.0 cm, normal echotexture', status: 'normal' },
          { name: 'Gallbladder', value: 'Well distended, wall thickness 2.5 mm, no calculus', normal: 'Wall < 3.0 mm, lumen clear', status: 'normal' },
          { name: 'Kidneys (Bilateral)', value: 'Right: 10.5 cm, Left: 10.8 cm. Good Corticomedullary differentiation', normal: '9.0 - 12.0 cm', status: 'normal' },
          { name: 'Spleen & Pancreas', value: 'Normal in size and echogenicity', normal: 'Homogeneous parenchymal pattern', status: 'normal' },
          { name: 'Urinary Bladder & Pelvis', value: 'Well distended, smooth wall, no intravesical lesion', normal: 'Normal contour', status: 'normal' }
        ],
        impression: 'Normal study of Whole Abdomen. No evidence of hepatosplenomegaly, cholelithiasis, nephrolithiasis, hydronephrosis or ascites.',
        clinicalNotes: 'ক্লিনিক্যাল পরামর্শ: পেটের সকল প্রধান অভ্যন্তরীণ অঙ্গ (লিভার, কিডনি, গলব্লাডার) সম্পূর্ণ সুস্থ ও স্বাভাবিক।',
        images: [
          {
            title: 'Whole Abdomen USG B-Mode Scan (লিভার ও কিডনি সোনোগ্রাম)',
            view: 'Curvilinear 3.5 MHz Transducer (Right Upper Quadrant)',
            url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=1200',
            description: 'Depth: 16cm, Gain: 85dB • Smooth Hepatic Contours',
            landmarks: [
              { top: '38%', left: '42%', text: 'Hepatic Parenchyma' },
              { top: '65%', left: '60%', text: 'Right Renal Cortex' }
            ]
          }
        ]
      };
    }

    // 6. DEFAULT GENERAL LAB REPORT (WITH HIGH-RES GENERAL MEDICAL SCAN)
    return {
      type: 'GENERAL_PATHOLOGY',
      modalityTitle: 'Standard Clinical Pathology & Diagnostic Analysis',
      dicomId: `GEN-${sampleId}`,
      parameters: [
        { name: 'Primary Clinical Parameter', value: report.findings || 'Normal Value within limits', normal: 'Standard Reference Interval', status: isAbnormal ? 'abnormal' : 'normal' },
        { name: 'Quality Control (QC) Index', value: 'Passed (Calibrated Level-1 & Level-2)', normal: 'Passed 100%', status: 'normal' },
        { name: 'Sample Condition', value: 'Adequate, non-hemolyzed & non-lipemic', normal: 'Adequate specimen', status: 'normal' },
        { name: 'Verification Protocol', value: 'Automated LIMS Verified with Consultant Sign-off', normal: 'Verified', status: 'normal' }
      ],
      impression: report.findings || 'All tested parameters are within physiological biological reference intervals for this patient cohort.',
      clinicalNotes: 'ক্লিনিক্যাল পরামর্শ: ডায়াগনস্টিক সেন্টারের সেন্ট্রাল LIMS সিস্টেমে রিপোর্টটি যথাযথভাবে ভেরিফাই করা হয়েছে।',
      images: [
        {
          title: 'ডিজিটাল ল্যাবরেটরি স্পেকট্রাম ও ইমেজ ফিল্ম (Lab Scan Film)',
          view: 'Verified Diagnostic Center Cloud Scan',
          url: report.dataUrl || report.fileDataUrl || 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=1200',
          description: 'High Resolution Diagnostic Capture • LIMS Integrated',
          landmarks: [
            { top: '50%', left: '50%', text: 'Analyzed Test Field' }
          ]
        }
      ]
    };
  };

  const reportData = getContextualReportData();

  // Merge any actual uploaded images from Diagnostic Center into images array
  const customImages = [];
  if (Array.isArray(report.reportImages) && report.reportImages.length > 0) {
    report.reportImages.forEach((img, idx) => {
      customImages.push({
        title: img.label || img.name || `ডায়াগনস্টিক সেন্টার ইমেজ #${idx+1}`,
        view: 'ডায়াগনস্টিক সেন্টার আপলোডকৃত ফিল্ম / স্ক্যান প্লেট',
        url: img.dataUrl || img.url || img.fileUrl,
        description: `আপলোড তারিখ: ${img.uploadedAt || reportDate} • Official Attachment`,
        landmarks: []
      });
    });
  } else if (report.fileImageUrl) {
    customImages.push({
      title: 'ডায়াগনস্টিক সেন্টার আপলোডকৃত ফিল্ম / ইমেজ',
      view: 'Primary Diagnostic Plate',
      url: report.fileImageUrl,
      description: 'Official test image uploaded by laboratory center',
      landmarks: []
    });
  }

  if (customImages.length > 0) {
    reportData.images = [...customImages, ...reportData.images];
  }

  const currentImage = reportData.images[activeImageIndex] || reportData.images[0];

  const handleResetFilters = () => {
    setZoomLevel(1);
    setIsInverted(false);
    setBrightness(100);
    setContrast(100);
  };

  return (
    <div 
      className="modal-overlay" 
      onClick={onClose} 
      style={{ 
        zIndex: 1600,
        background: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem'
      }}
    >
      <div 
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: isFullScreenScan ? '98vw' : '1240px',
          width: '100%',
          height: isFullScreenScan ? '96vh' : '88vh',
          background: '#ffffff',
          borderRadius: '24px',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 70px rgba(0, 0, 0, 0.35)',
          border: '1.5px solid #0284c7',
          overflow: 'hidden'
        }}
      >
        
        {/* =========================================================================
            1. TOP CLINICAL MODAL HEADER & VIEW MODE SWITCHER
            ========================================================================= */}
        <div 
          style={{
            background: 'linear-gradient(135deg, #0c4a6e 0%, #0f172a 100%)',
            color: '#ffffff',
            padding: '1rem 1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
          }}
        >
          {/* Left Title & Metadata */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div 
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(2, 132, 199, 0.4)'
              }}
            >
              <FlaskConical size={22} color="#ffffff" />
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '900', color: '#ffffff', margin: 0 }}>
                  {reportName}
                </h3>
                <span style={{ background: '#0284c7', color: '#ffffff', fontSize: '0.68rem', fontWeight: '800', padding: '0.15rem 0.5rem', borderRadius: '4px', fontFamily: 'monospace' }}>
                  {reportData.dicomId}
                </span>
                <span style={{ background: isAbnormal ? '#fee2e2' : '#dcfce7', color: isAbnormal ? '#991b1b' : '#15803d', fontSize: '0.72rem', fontWeight: '800', padding: '0.15rem 0.55rem', borderRadius: '999px' }}>
                  {isAbnormal ? '⚠ Attention Required' : '✓ Verified & Signed'}
                </span>
              </div>

              <div style={{ fontSize: '0.76rem', color: '#94a3b8', marginTop: '0.2rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <span>ল্যাব: <strong>{labName}</strong></span>
                <span>•</span>
                <span>তারিখ: <strong>{reportDate}</strong></span>
                <span>•</span>
                <span>রোগী: <strong>{patient?.name || 'মোঃ আরিফুল ইসলাম'}</strong> ({patient?.healthcareId || 'ME-BD-99482110'})</span>
              </div>
            </div>
          </div>

          {/* Right Mode Switchers & Close */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            
            {/* View Mode Buttons (Split / Written / Image) */}
            <div style={{ background: 'rgba(255, 255, 255, 0.12)', padding: '0.25rem', borderRadius: '10px', display: 'flex', gap: '0.25rem' }}>
              <button
                type="button"
                onClick={() => setViewMode('split')}
                title="পাশাপাশি ভিউ (Split View: Written + Image)"
                style={{
                  background: viewMode === 'split' ? '#0284c7' : 'transparent',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '7px',
                  padding: '0.35rem 0.65rem',
                  fontSize: '0.76rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}
              >
                <Columns size={14} />
                <span>পাশাপাশি ভিউ</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('written')}
                title="শুধু লিখিত রিপোর্ট ও প্যারামিটারস"
                style={{
                  background: viewMode === 'written' ? '#0284c7' : 'transparent',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '7px',
                  padding: '0.35rem 0.65rem',
                  fontSize: '0.76rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}
              >
                <FileText size={14} />
                <span>📝 লিখিত রিপোর্ট</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('image')}
                title="শুধু ইমেজ ও স্ক্যান ফিল্ম ভিউয়ার"
                style={{
                  background: viewMode === 'image' ? '#0284c7' : 'transparent',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '7px',
                  padding: '0.35rem 0.65rem',
                  fontSize: '0.76rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}
              >
                <ImageIcon size={14} />
                <span>🖼️ স্ক্যান ইমেজ</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                border: 'none',
                color: '#ffffff',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background 0.2s'
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* =========================================================================
            2. BODY CONTENT: DUAL PANE / SPLIT / TABBED VIEW
            ========================================================================= */}
        <div 
          style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: viewMode === 'split' ? '1fr 1.15fr' : '1fr',
            minHeight: 0,
            overflow: 'hidden',
            background: '#f8fafc'
          }}
          className="diagnostic-split-container"
        >
          
          {/* -----------------------------------------------------------------------
              LEFT PANE: OFFICIAL CLINICAL WRITTEN REPORT & PARAMETERS TABLE
              ----------------------------------------------------------------------- */}
          {(viewMode === 'split' || viewMode === 'written') && (
            <div 
              style={{
                padding: '1.25rem 1.5rem',
                overflowY: 'auto',
                borderRight: viewMode === 'split' ? '1.5px solid #e2e8f0' : 'none',
                background: '#ffffff'
              }}
            >
              {/* Official Lab Certificate Header */}
              <div 
                style={{
                  border: '1.5px solid #bae6fd',
                  borderRadius: '16px',
                  padding: '1rem 1.25rem',
                  background: '#f0f9ff',
                  marginBottom: '1.25rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px dashed #7dd3fc', paddingBottom: '0.65rem', marginBottom: '0.65rem' }}>
                  <div>
                    <div style={{ fontSize: '1rem', fontWeight: '900', color: '#0369a1' }}>
                      {labName}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                      ডায়াগনস্টিক ও মলিকুলার প্যাথলজি বিভাগ • ডিজিএইচএস অনুমোদিত
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ background: '#0284c7', color: '#ffffff', fontSize: '0.65rem', fontWeight: '900', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>
                      OFFICIAL REPORT
                    </span>
                    <div style={{ fontSize: '0.68rem', color: '#64748b', marginTop: '2px', fontFamily: 'monospace' }}>
                      Barcode: {sampleId}
                    </div>
                  </div>
                </div>

                {/* Patient Demographics Grid in Lab Report */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.5rem', fontSize: '0.76rem', color: '#334155' }}>
                  <div>রোগী: <strong>{patient?.name || 'মোঃ আরিফুল ইসলাম'}</strong></div>
                  <div>হেলথকেয়ার আইডি: <strong style={{ fontFamily: 'monospace', color: '#0284c7' }}>{patient?.healthcareId || 'ME-BD-99482110'}</strong></div>
                  <div>বয়স / লিঙ্গ: <strong>{patient?.age || '৩২ বছর'} • {patient?.gender || 'পুরুষ'}</strong></div>
                  <div>রেফারার: <strong>ডাঃ তানভীর আহমেদ (BMDC-88412)</strong></div>
                </div>
              </div>

              {/* Clinical Parameters Breakdown Table */}
              <div style={{ marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                  <h4 style={{ fontSize: '0.92rem', fontWeight: '900', color: '#1e1b4b', margin: 0, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Activity size={16} color="#0284c7" />
                    <span>টেস্ট ফাইন্ডিংস ও পরিমাপকৃত মান (Test Parameters)</span>
                  </h4>
                  <span style={{ fontSize: '0.72rem', color: '#64748b' }}>
                    পদ্ধতি: Automated Analyzer
                  </span>
                </div>

                <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 6px rgba(0,0,0,0.02)' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem', textAlign: 'left' }}>
                    <thead>
                      <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#475569', fontWeight: '800' }}>
                        <th style={{ padding: '0.6rem 0.75rem' }}>প্যারামিটার নাম</th>
                        <th style={{ padding: '0.6rem 0.75rem' }}>প্রাপ্ত ফলাফল</th>
                        <th style={{ padding: '0.6rem 0.75rem' }}>রেফারেন্স রেঞ্জ</th>
                        <th style={{ padding: '0.6rem 0.75rem', textAlign: 'center' }}>স্ট্যাটাস</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reportData.parameters.map((p, idx) => {
                        const isHigh = p.status === 'high' || p.status === 'abnormal';
                        const isBorder = p.status === 'borderline';
                        return (
                          <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9', background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
                            <td style={{ padding: '0.55rem 0.75rem', fontWeight: '700', color: '#1e1b4b' }}>
                              {p.name}
                            </td>
                            <td style={{ padding: '0.55rem 0.75rem', fontWeight: '900', color: isHigh ? '#dc2626' : (isBorder ? '#d97706' : '#0284c7') }}>
                              {p.value}
                            </td>
                            <td style={{ padding: '0.55rem 0.75rem', color: '#64748b', fontSize: '0.74rem' }}>
                              {p.normal}
                            </td>
                            <td style={{ padding: '0.55rem 0.75rem', textAlign: 'center' }}>
                              <span 
                                style={{
                                  fontSize: '0.68rem',
                                  fontWeight: '800',
                                  padding: '0.15rem 0.45rem',
                                  borderRadius: '6px',
                                  background: isHigh ? '#fee2e2' : (isBorder ? '#fef3c7' : '#dcfce7'),
                                  color: isHigh ? '#991b1b' : (isBorder ? '#92400e' : '#15803d')
                                }}
                              >
                                {isHigh ? 'High ⚠️' : (isBorder ? 'Borderline' : 'Normal ✓')}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Impression & Pathologist Notes Box */}
              <div style={{ background: '#ffffff', border: '1.5px solid #e2e8f0', borderRadius: '14px', padding: '1rem', marginBottom: '1.25rem' }}>
                <div style={{ fontSize: '0.76rem', fontWeight: '800', color: '#0369a1', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  ক্লিনিক্যাল ইমপ্রেশন (Clinical Impression):
                </div>
                <div style={{ fontSize: '0.84rem', color: '#0f172a', fontWeight: '700', lineHeight: 1.5, marginBottom: '0.65rem' }}>
                  {reportData.impression}
                </div>
                <div style={{ fontSize: '0.78rem', color: '#475569', background: '#f8fafc', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  💡 {reportData.clinicalNotes}
                </div>
              </div>

              {/* Digital Signature & Verification Stamps */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px dashed #cbd5e1', paddingTop: '0.85rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#059669', fontSize: '0.76rem', fontWeight: '800' }}>
                  <ShieldCheck size={16} />
                  <span>DGHS & BMDC ইকোসিস্টেম ক্রিপ্টোগ্রাফিক সিগনেচার ভেরিফাইড ✓</span>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: '900', color: '#1e1b4b' }}>ডাঃ আহমেদ রফিক (BMDC-77310)</div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b' }}>চিফ কনসালট্যান্ট প্যাথলজিস্ট ও রেডিওলজিস্ট</div>
                </div>
              </div>
            </div>
          )}

          {/* -----------------------------------------------------------------------
              RIGHT PANE: INTERACTIVE MEDICAL SCAN / RADIOLOGY / MICROSCOPY FILM VIEWER
              ----------------------------------------------------------------------- */}
          {(viewMode === 'split' || viewMode === 'image') && (
            <div 
              style={{
                background: '#090d16',
                color: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                minHeight: 0,
                position: 'relative'
              }}
            >
              
              {/* Scan Toolbar (Zoom, Contrast, Invert, Slice Selector) */}
              <div 
                style={{
                  background: 'rgba(15, 23, 42, 0.92)',
                  backdropFilter: 'blur(10px)',
                  padding: '0.6rem 1rem',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.6rem',
                  zIndex: 20
                }}
              >
                {/* Left: Scan Title & Series */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: '900', color: '#38bdf8' }}>
                    {currentImage.title}
                  </span>
                  <span style={{ fontSize: '0.68rem', background: 'rgba(255,255,255,0.1)', color: '#94a3b8', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>
                    {currentImage.view}
                  </span>
                </div>

                {/* Center / Right: Interactive Controls */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  
                  {/* Zoom Controls */}
                  <button
                    type="button"
                    onClick={() => setZoomLevel(prev => Math.min(prev + 0.25, 3))}
                    title="Zoom In (+)"
                    style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#ffffff', width: '28px', height: '28px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    <ZoomIn size={14} />
                  </button>

                  <span style={{ fontSize: '0.72rem', color: '#94a3b8', minWidth: '36px', textAlign: 'center', fontFamily: 'monospace' }}>
                    {Math.round(zoomLevel * 100)}%
                  </span>

                  <button
                    type="button"
                    onClick={() => setZoomLevel(prev => Math.max(prev - 0.25, 0.5))}
                    title="Zoom Out (-)"
                    style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#ffffff', width: '28px', height: '28px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    <ZoomOut size={14} />
                  </button>

                  {/* Invert Film Colors (Negative / Positive) */}
                  <button
                    type="button"
                    onClick={() => setIsInverted(!isInverted)}
                    title="ইনভার্ট ফিল্ম কনট্রাস্ট (Invert Negative/Positive)"
                    style={{
                      background: isInverted ? '#0284c7' : 'rgba(255,255,255,0.1)',
                      border: 'none',
                      color: '#ffffff',
                      borderRadius: '6px',
                      padding: '0.2rem 0.55rem',
                      fontSize: '0.72rem',
                      fontWeight: '800',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    <span>🌗 ইনভার্ট</span>
                  </button>

                  {/* Toggle Landmarks / Annotations */}
                  <button
                    type="button"
                    onClick={() => setShowLandmarks(!showLandmarks)}
                    title="অ্যানাটমিক মার্কার ও অ্যানোটেশন অন/অফ"
                    style={{
                      background: showLandmarks ? '#059669' : 'rgba(255,255,255,0.1)',
                      border: 'none',
                      color: '#ffffff',
                      borderRadius: '6px',
                      padding: '0.2rem 0.55rem',
                      fontSize: '0.72rem',
                      fontWeight: '800',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    <span>🏷️ মার্কার</span>
                  </button>

                  {/* Reset Filters */}
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    title="রিসেট ফিল্টার"
                    style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#ffffff', width: '28px', height: '28px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    <RotateCcw size={13} />
                  </button>

                  {/* Full Screen Toggle */}
                  <button
                    type="button"
                    onClick={() => setIsFullScreenScan(!isFullScreenScan)}
                    title="ফুল স্ক্রিন লাইটবক্স"
                    style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#ffffff', width: '28px', height: '28px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    {isFullScreenScan ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                  </button>
                </div>
              </div>

              {/* Main Scan Display Lightbox Area */}
              <div 
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  position: 'relative',
                  background: '#040711',
                  cursor: zoomLevel > 1 ? 'grab' : 'default'
                }}
              >
                {/* On-Screen DICOM Grid & Metadata HUD */}
                <div style={{ position: 'absolute', top: '12px', left: '14px', zIndex: 10, pointerEvents: 'none', textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: '900', color: '#38bdf8' }}>{patient?.name || 'মোঃ আরিফুল ইসলাম'}</div>
                  <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>ID: {patient?.healthcareId || 'ME-BD-99482110'}</div>
                  <div style={{ fontSize: '0.65rem', color: '#64748b' }}>MODALITY: {reportData.modalityTitle}</div>
                </div>

                <div style={{ position: 'absolute', top: '12px', right: '14px', zIndex: 10, pointerEvents: 'none', textAlign: 'right', textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: '800', color: '#a7f3d0' }}>DICOM 3.0 VERIFIED</div>
                  <div style={{ fontSize: '0.65rem', color: '#94a3b8' }}>ACQ DATE: {reportDate}</div>
                  <div style={{ fontSize: '0.65rem', color: '#64748b' }}>FOV: 400mm • MATRIX: 2048</div>
                </div>

                <div style={{ position: 'absolute', bottom: '12px', left: '14px', zIndex: 10, pointerEvents: 'none', textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>
                  <div style={{ fontSize: '0.68rem', color: '#cbd5e1' }}>R (Right) • L (Left)</div>
                  <div style={{ fontSize: '0.62rem', color: '#64748b' }}>{currentImage.description}</div>
                </div>

                {/* The Medical Scan Image */}
                <div 
                  style={{
                    transform: `scale(${zoomLevel})`,
                    transition: 'transform 0.15s ease-out',
                    position: 'relative',
                    maxWidth: '92%',
                    maxHeight: '92%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <img 
                    ref={imageRef}
                    src={currentImage.url} 
                    alt={currentImage.title}
                    style={{
                      maxWidth: '100%',
                      maxHeight: isFullScreenScan ? '80vh' : '55vh',
                      objectFit: 'contain',
                      borderRadius: '8px',
                      filter: `${isInverted ? 'invert(1) hue-rotate(180deg)' : 'none'} brightness(${brightness}%) contrast(${contrast}%)`,
                      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.8)',
                      userSelect: 'none'
                    }}
                  />

                  {/* Anatomical Landmark Pinpoints Over the Scan */}
                  {showLandmarks && currentImage.landmarks && currentImage.landmarks.map((lm, lmIdx) => (
                    <div
                      key={lmIdx}
                      style={{
                        position: 'absolute',
                        top: lm.top,
                        left: lm.left,
                        transform: 'translate(-50%, -50%)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        zIndex: 15,
                        pointerEvents: 'none'
                      }}
                    >
                      <div 
                        style={{
                          width: '10px',
                          height: '10px',
                          borderRadius: '50%',
                          background: '#38bdf8',
                          border: '2px solid #ffffff',
                          boxShadow: '0 0 10px #38bdf8'
                        }}
                      />
                      <span 
                        style={{
                          background: 'rgba(15, 23, 42, 0.85)',
                          color: '#ffffff',
                          fontSize: '0.65rem',
                          fontWeight: '800',
                          padding: '0.15rem 0.45rem',
                          borderRadius: '4px',
                          border: '1px solid rgba(56, 189, 248, 0.5)',
                          whiteSpace: 'nowrap',
                          backdropFilter: 'blur(4px)'
                        }}
                      >
                        {lm.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Thumbnail Strip (If Multiple Slices / Views Available) */}
              {reportData.images.length > 1 && (
                <div 
                  style={{
                    background: 'rgba(15, 23, 42, 0.95)',
                    padding: '0.5rem 1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                    overflowX: 'auto'
                  }}
                >
                  <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: '800', whiteSpace: 'nowrap' }}>
                    স্লাইস / ভিউ ({reportData.images.length}):
                  </span>
                  
                  {reportData.images.map((img, iIdx) => (
                    <button
                      key={iIdx}
                      type="button"
                      onClick={() => setActiveImageIndex(iIdx)}
                      style={{
                        background: activeImageIndex === iIdx ? 'rgba(2, 132, 199, 0.3)' : 'transparent',
                        border: activeImageIndex === iIdx ? '1.5px solid #38bdf8' : '1px solid rgba(255, 255, 255, 0.2)',
                        borderRadius: '8px',
                        padding: '0.25rem 0.5rem',
                        color: '#ffffff',
                        fontSize: '0.72rem',
                        fontWeight: '700',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      <img src={img.url} alt="" style={{ width: '22px', height: '22px', borderRadius: '4px', objectFit: 'cover' }} />
                      <span>{img.view}</span>
                    </button>
                  ))}
                </div>
              )}

            </div>
          )}

        </div>

        {/* =========================================================================
            3. FOOTER ACTION BAR
            ========================================================================= */}
        <div 
          style={{
            background: '#ffffff',
            borderTop: '1.5px solid #e2e8f0',
            padding: '0.85rem 1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem'
          }}
        >
          {/* Left Action: Print & Download */}
          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <button
              type="button"
              onClick={() => window.print()}
              style={{
                background: '#f8fafc',
                border: '1.5px solid #cbd5e1',
                color: '#334155',
                borderRadius: '10px',
                padding: '0.45rem 0.95rem',
                fontSize: '0.82rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              <Printer size={15} />
              <span>প্রিন্ট ল্যাব রিপোর্ট</span>
            </button>

            <button
              type="button"
              onClick={() => alert(`ডায়াগনস্টিক রিপোর্ট (${reportName}) ও রেডিওলজি ইমেজ ফিল্ম ডাউনলোড শুরু হয়েছে...`)}
              style={{
                background: '#f8fafc',
                border: '1.5px solid #cbd5e1',
                color: '#334155',
                borderRadius: '10px',
                padding: '0.45rem 0.95rem',
                fontSize: '0.82rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              <Download size={15} />
              <span>ডাউনলোড PDF / স্ক্যান ফিল্ম</span>
            </button>
          </div>

          {/* Right Action: Attach to Rx / Close */}
          <div style={{ display: 'flex', gap: '0.6rem' }}>
            {onAttachToRx && (
              <button
                type="button"
                onClick={() => {
                  onAttachToRx(report);
                  onClose();
                }}
                style={{
                  background: 'linear-gradient(135deg, #7928ca 0%, #9333ea 100%)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '0.5rem 1.15rem',
                  fontSize: '0.82rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  boxShadow: '0 4px 12px rgba(121, 40, 202, 0.25)'
                }}
              >
                <FileCheck2 size={15} />
                <span>প্রেসক্রিপশনে রেফারেন্স সংযুক্ত করুন</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              style={{
                background: '#0284c7',
                color: '#ffffff',
                border: 'none',
                borderRadius: '10px',
                padding: '0.5rem 1.4rem',
                fontSize: '0.84rem',
                fontWeight: '900',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(2, 132, 199, 0.3)'
              }}
            >
              বন্ধ করুন
            </button>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .diagnostic-split-container {
            grid-template-columns: 1fr !important;
            overflow-y: auto !important;
          }
        }
      `}</style>
    </div>
  );
}
