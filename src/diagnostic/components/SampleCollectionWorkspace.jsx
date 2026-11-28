import React, { useState } from 'react';
import { 
  Droplet, 
  Printer, 
  XCircle, 
  CheckCircle2, 
  Plus, 
  QrCode, 
  RefreshCw, 
  AlertTriangle,
  FileText,
  User,
  FlaskConical,
  Clock,
  ArrowRight
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export default function SampleCollectionWorkspace({ onPrintLabel = () => {}, onOpenRejectModal = () => {} }) {
  const { 
    samples = [], 
    collectSample, 
    collectSampleForTest, 
    testRequests = [], 
    patient, 
    language, 
    t 
  } = useEcosystem();

  const isEn = language === 'en';

  const [filter, setFilter] = useState('all');
  const [showCollectForm, setShowCollectForm] = useState(false);
  const [selectedReqToCollect, setSelectedReqToCollect] = useState(null);

  const [newSample, setNewSample] = useState({
    testRequestId: '',
    patientName: patient?.name || 'নিবন্ধিত নাগরিক',
    healthcareId: patient?.healthcareId || 'ME-BD-XXXXXX',
    testName: 'Complete Blood Count (CBC)',
    sampleType: 'Whole Blood (EDTA)',
    collectorName: 'মোঃ রফিকুল ইসলাম (Phlebotomist)',
    priority: 'Routine',
    notes: 'নমুনা সঠিকভাবে সংগৃহীত'
  });

  const sampleTypes = [
    'Whole Blood (EDTA)',
    'Serum / Clot Activator',
    'Plasma (Sodium Citrate)',
    'Midstream Urine',
    'Nasopharyngeal Swab',
    'Saliva',
    'Stool Sample',
    'Other Body Fluid'
  ];

  // Filter accepted tests awaiting sample collection
  const acceptedAwaitingSample = (testRequests || []).filter(tr => 
    tr.status === 'ACCEPTED' || tr.status === 'BILLED'
  );

  const handleSelectReqForCollection = (req) => {
    setSelectedReqToCollect(req);
    setNewSample({
      testRequestId: req.id,
      patientName: req.patientName,
      healthcareId: req.patientId || req.healthcareId,
      testName: req.name || req.testName,
      sampleType: req.name?.toLowerCase().includes('urine') ? 'Midstream Urine' : (req.name?.toLowerCase().includes('swab') ? 'Nasopharyngeal Swab' : 'Whole Blood (EDTA)'),
      collectorName: 'ল্যাবরেটরি ফ্লেবোটমিস্ট',
      priority: req.priority || 'Routine',
      notes: 'নমুনা নির্ধারিত টিউবে সংগৃহীত'
    });
    setShowCollectForm(true);
  };

  const handleAddSample = (e) => {
    e.preventDefault();
    if (newSample.testRequestId && collectSampleForTest) {
      collectSampleForTest(newSample.testRequestId, newSample);
    } else {
      collectSample(newSample);
    }
    setShowCollectForm(false);
    setSelectedReqToCollect(null);
  };

  const filteredSamples = samples.filter(s => {
    if (filter === 'all') return true;
    return s.status === filter;
  });

  return (
    <div style={{ marginBottom: '1.75rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ fontSize: '0.78rem', fontWeight: '800', color: '#dc2626', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {isEn ? 'PHLEBOTOMY & SPECIMEN HANDLING' : 'ফ্লেবোটমি ও নমুনা সংগ্রহ হাব'}
          </div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '900', color: '#1e1b4b', margin: '0.2rem 0 0 0' }}>
            {isEn ? 'Sample Collection Workspace' : 'Sample Collection Workspace (নমুনা সংগ্রহ)'}
          </h2>
          <p style={{ fontSize: '0.88rem', color: '#64748b', margin: 0 }}>
            {isEn 
              ? 'Collect patient specimens, generate unique barcode tube labels, and route to lab analyzers.'
              : 'রোগীর নমুনা সংগ্রহ, বারকোড টিউব লেবেল প্রিন্টিং এবং রিজেকশন ট্র্যাকিং হাব।'
            }
          </p>
        </div>

        <button
          onClick={() => { setSelectedReqToCollect(null); setShowCollectForm(!showCollectForm); }}
          style={{
            background: 'linear-gradient(135deg, #dc2626, #ef4444)',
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
            boxShadow: '0 4px 14px rgba(220, 38, 38, 0.35)'
          }}
        >
          <Plus size={16} />
          <span>{isEn ? '+ Record New Sample' : '+ নতুন নমুনা রেকর্ড করুন'}</span>
        </button>
      </div>

      {/* Accepted Requests Awaiting Specimen Banner */}
      {acceptedAwaitingSample.length > 0 && (
        <div 
          style={{
            background: 'linear-gradient(135deg, #fff1f2 0%, #ffe4e6 100%)',
            border: '1.5px solid #fecdd3',
            borderRadius: '20px',
            padding: '1.25rem 1.5rem',
            marginBottom: '1.5rem',
            boxShadow: '0 4px 15px rgba(225, 29, 72, 0.06)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Droplet size={20} color="#e11d48" />
              <div style={{ fontSize: '0.98rem', fontWeight: '800', color: '#9f1239' }}>
                {isEn ? 'Accepted Orders Awaiting Sample Collection' : 'গৃহীত টেস্ট রিকোয়েস্ট (নমুনা সংগ্রহের অপেক্ষায়)'} ({acceptedAwaitingSample.length})
              </div>
            </div>
            <span style={{ fontSize: '0.75rem', color: '#be123c', fontWeight: '700' }}>
              {isEn ? 'Click any card to collect specimen' : 'নমুনা নিতে কার্ডে ক্লিক করুন'}
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
            {acceptedAwaitingSample.map((req) => (
              <div
                key={req.id}
                onClick={() => handleSelectReqForCollection(req)}
                style={{
                  background: '#ffffff',
                  border: '1.5px solid #fda4af',
                  borderRadius: '14px',
                  padding: '0.85rem 1rem',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'all 0.2s',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.03)'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#1e1b4b' }}>{req.name || req.testName}</div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '0.15rem' }}>
                    {req.patientName} • <span style={{ fontFamily: 'monospace' }}>{req.patientId || req.healthcareId}</span>
                  </div>
                </div>

                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ArrowRight size={16} color="#e11d48" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Collect Sample Form Modal */}
      {showCollectForm && (
        <div 
          className="glass-card"
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '1.75rem',
            border: '1.5px solid #fecaca',
            marginBottom: '1.5rem',
            boxShadow: '0 8px 24px rgba(239, 68, 68, 0.08)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>
              {isEn ? 'Specimen Collection Form' : 'নমুনা সংগ্রহ ফর্ম (Specimen Collection Form)'}
            </h3>
            {selectedReqToCollect && (
              <span style={{ fontSize: '0.78rem', background: '#fee2e2', color: '#991b1b', padding: '0.2rem 0.65rem', borderRadius: '999px', fontWeight: '800' }}>
                Linked Request: {selectedReqToCollect.id}
              </span>
            )}
          </div>

          <form onSubmit={handleAddSample} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>
                {isEn ? 'Patient Name:' : 'রোগীর নাম:'}
              </label>
              <input type="text" value={newSample.patientName} onChange={(e) => setNewSample({ ...newSample, patientName: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>
                {isEn ? 'Healthcare ID:' : 'Healthcare ID:'}
              </label>
              <input type="text" value={newSample.healthcareId} onChange={(e) => setNewSample({ ...newSample, healthcareId: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontFamily: 'monospace' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>
                {isEn ? 'Test Name:' : 'টেস্টের নাম:'}
              </label>
              <input type="text" value={newSample.testName} onChange={(e) => setNewSample({ ...newSample, testName: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>
                {isEn ? 'Sample Type:' : 'নমুনার ধরন (Sample Type):'}
              </label>
              <select value={newSample.sampleType} onChange={(e) => setNewSample({ ...newSample, sampleType: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#ffffff' }}>
                {sampleTypes.map((st, idx) => (
                  <option key={idx} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>
                {isEn ? 'Phlebotomist Name:' : 'নমুনা সংগ্রহকারী (Phlebotomist):'}
              </label>
              <input type="text" value={newSample.collectorName} onChange={(e) => setNewSample({ ...newSample, collectorName: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>
                {isEn ? 'Priority:' : 'অগ্রাধিকার (Priority):'}
              </label>
              <select value={newSample.priority} onChange={(e) => setNewSample({ ...newSample, priority: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#ffffff' }}>
                <option value="Routine">Routine (রুটিন)</option>
                <option value="Urgent">Urgent (জরুরি)</option>
                <option value="STAT">STAT / Critical (অতি জরুরি)</option>
              </select>
            </div>

            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
              <button type="submit" className="btn-primary-gradient" style={{ padding: '0.7rem 1.75rem', background: 'linear-gradient(135deg, #dc2626, #ef4444)', border: 'none', borderRadius: '12px', color: '#ffffff', fontWeight: '800', cursor: 'pointer' }}>
                {isEn ? 'Save Specimen & Generate Barcode ID' : 'নমুনা সংরক্ষণ ও বারকোড জেনারেট করুন'}
              </button>
              <button type="button" onClick={() => { setShowCollectForm(false); setSelectedReqToCollect(null); }} style={{ background: '#f1f5f9', border: 'none', borderRadius: '12px', padding: '0.7rem 1.25rem', fontWeight: '700', cursor: 'pointer', color: '#64748b' }}>
                {isEn ? 'Cancel' : 'বাতিল'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1.25rem', overflowX: 'auto', paddingBottom: '4px' }}>
        {[
          { id: 'all', label: isEn ? 'All Samples' : 'All Samples (সব)' },
          { id: 'COLLECTED', label: isEn ? 'Collected' : 'Collected' },
          { id: 'IN_LAB', label: isEn ? 'In Lab Analysis' : 'In Lab Analysis' },
          { id: 'REJECTED', label: isEn ? 'Rejected' : 'Rejected' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            style={{
              padding: '0.4rem 0.85rem',
              borderRadius: '10px',
              border: filter === tab.id ? '1.5px solid #dc2626' : '1px solid #e2e8f0',
              background: filter === tab.id ? '#fee2e2' : '#ffffff',
              color: filter === tab.id ? '#dc2626' : '#475569',
              fontSize: '0.8rem',
              fontWeight: filter === tab.id ? '800' : '600',
              cursor: 'pointer'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Samples Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1rem' }}>
        {filteredSamples.map((smp) => (
          <div
            key={smp.id}
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              border: smp.status === 'REJECTED' ? '1.5px solid #ef4444' : '1px solid #e2e8f0',
              padding: '1.4rem',
              boxShadow: '0 4px 12px rgba(0,0,0,0.02)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1rem'
            }}
            className="sample-card-hover"
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div 
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      background: smp.status === 'REJECTED' ? '#fee2e2' : '#fee2e2',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Droplet size={18} color="#dc2626" />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1e1b4b' }}>
                      {smp.sampleId}
                    </h4>
                    <div style={{ fontSize: '0.72rem', color: '#64748b', fontFamily: 'monospace' }}>
                      Barcode: {smp.barcode}
                    </div>
                  </div>
                </div>

                <span 
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: '800',
                    padding: '0.15rem 0.5rem',
                    borderRadius: '6px',
                    background: smp.status === 'REJECTED' ? '#fee2e2' : '#d1fae5',
                    color: smp.status === 'REJECTED' ? '#dc2626' : '#065f46'
                  }}
                >
                  {smp.status}
                </span>
              </div>

              <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#1e1b4b', marginBottom: '0.2rem' }}>
                {smp.testName}
              </div>

              <div style={{ fontSize: '0.82rem', color: '#475569', marginBottom: '0.6rem' }}>
                রোগী: <strong>{smp.patientName}</strong> ({smp.healthcareId})
              </div>

              <div style={{ background: '#f8fafc', padding: '0.75rem', borderRadius: '12px', fontSize: '0.75rem', color: '#64748b', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                <div>নমুনার ধরন: <strong>{smp.sampleType}</strong></div>
                <div>সংগ্রহের সময়: {smp.collectedAt} ({smp.collectorName})</div>
                {smp.rejectionReason && (
                  <div style={{ color: '#dc2626', fontWeight: '700', marginTop: '0.2rem' }}>
                    রিজেকশন কারণ: {smp.rejectionReason}
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button
                onClick={() => onPrintLabel(smp)}
                style={{
                  background: '#f8fafc',
                  border: '1px solid #cbd5e1',
                  borderRadius: '8px',
                  padding: '0.4rem 0.8rem',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  color: '#334155',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}
              >
                <Printer size={13} />
                <span>Print Barcode Label</span>
              </button>

              {smp.status !== 'REJECTED' ? (
                <button
                  onClick={() => onOpenRejectModal(smp)}
                  style={{
                    background: '#fef2f2',
                    border: '1px solid #fecaca',
                    borderRadius: '8px',
                    padding: '0.4rem 0.75rem',
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    color: '#dc2626',
                    cursor: 'pointer'
                  }}
                >
                  Mark Rejected
                </button>
              ) : (
                <button
                  onClick={() => alert(`নমুনা ${smp.sampleId} পুনঃসংগ্রহ অনুরোধ রেজিস্ট্রি করা হয়েছে।`)}
                  style={{
                    background: '#ecfdf5',
                    border: '1px solid #a7f3d0',
                    borderRadius: '8px',
                    padding: '0.4rem 0.75rem',
                    fontSize: '0.75rem',
                    fontWeight: '800',
                    color: '#065f46',
                    cursor: 'pointer'
                  }}
                >
                  Recollect Sample
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .sample-card-hover:hover {
          border-color: #f87171;
          box-shadow: 0 8px 20px rgba(220, 38, 38, 0.08);
        }
      `}</style>
    </div>
  );
}
