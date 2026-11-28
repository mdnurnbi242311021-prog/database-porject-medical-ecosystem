// ==========================================================================
// TEST PRICING HELPER - Diagnostic Center Portal
// Resolves price from catalog, assigns room, generates token
// ==========================================================================

export function resolveTestPrice(testName = '', testCatalog = []) {
  const query = (testName || '').toLowerCase().trim();
  if (Array.isArray(testCatalog) && testCatalog.length > 0) {
    const exact = testCatalog.find(t => (t.name || '').toLowerCase().trim() === query);
    if (exact && exact.price) return parseFloat(exact.price) || 0;
    const contains = testCatalog.find(t => query.includes((t.name || '').toLowerCase().trim()) || (t.name || '').toLowerCase().trim().includes(query));
    if (contains && contains.price) return parseFloat(contains.price) || 0;
  }

  // Realistic default pricing fallback
  if (query.includes('cbc') || query.includes('blood count') || query.includes('hemoglobin') || query.includes('রক্ত')) return 400;
  if (query.includes('lipid') || query.includes('cholesterol') || query.includes('লিপিড')) return 950;
  if (query.includes('glucose') || query.includes('sugar') || query.includes('গ্লুকোজ')) return 200;
  if (query.includes('hba1c')) return 800;
  if (query.includes('creatinine') || query.includes('kidney') || query.includes('kft') || query.includes('ক্রিয়েটিনিন')) return 450;
  if (query.includes('liver') || query.includes('lft') || query.includes('bilirubin') || query.includes('sgpt')) return 900;
  if (query.includes('thyroid') || query.includes('tsh') || query.includes('থাইরয়েড')) return 1200;
  if (query.includes('urine') || query.includes('r/m/e') || query.includes('ইউরিন') || query.includes('প্রস্রাব')) return 250;
  if (query.includes('x-ray') || query.includes('xray') || query.includes('এক্স-রে')) return 650;
  if (query.includes('ecg') || query.includes('ইসিজি')) return 500;
  if (query.includes('usg') || query.includes('ultrasound') || query.includes('আল্ট্রাসনোগ্রাম')) return 1500;
  if (query.includes('electrolytes') || query.includes('ইলেক্ট্রোলাইট')) return 750;

  return 500;
}

export function resolveTestCategory(testName = '', testCatalog = []) {
  const query = (testName || '').toLowerCase().trim();
  if (Array.isArray(testCatalog) && testCatalog.length > 0) {
    const match = testCatalog.find(t =>
      (t.name || '').toLowerCase().trim() === query ||
      query.includes((t.name || '').toLowerCase().trim()) ||
      (t.name || '').toLowerCase().trim().includes(query)
    );
    if (match?.category) return match.category;
  }

  if (query.includes('x-ray') || query.includes('usg') || query.includes('ultrasound')) return 'Radiology';
  if (query.includes('ecg')) return 'Cardiology';
  if (query.includes('urine')) return 'Clinical Pathology';
  if (query.includes('thyroid') || query.includes('tsh')) return 'Immunology';
  if (query.includes('cbc') || query.includes('blood count')) return 'Hematology';
  return 'Biochemistry';
}

export function assignRoom(testName = '', testCategory = '') {
  const name = (testName || '').toLowerCase();
  const cat = (testCategory || '').toLowerCase();
  
  if (cat.includes('radiology') || name.includes('x-ray') || name.includes('xray')) {
    return 'রুম নং ১০৮ (ডিজিটাল এক্স-রে রুম - ১ম তলা)';
  }
  if (name.includes('usg') || name.includes('ultrasound') || name.includes('আল্ট্রাসনোগ্রাম')) {
    return 'রুম নং ১১২ (আল্ট্রাসনোগ্রাম সুইট - ১ম তলা)';
  }
  if (cat.includes('cardiology') || name.includes('ecg') || name.includes('ইসিজি')) {
    return 'রুম নং ১১০ (ইসিজি ও কার্ডিয়াক কেয়ার - ১ম তলা)';
  }
  if (cat.includes('microbiology') || name.includes('urine') || name.includes('r/m/e') || name.includes('ইউরিন')) {
    return 'রুম নং ১০৬ (ইউরিন কালেকশন জোন - ১ম তলা)';
  }
  if (cat.includes('endocrinology') || name.includes('thyroid') || name.includes('tsh')) {
    return 'রুম নং ২০৬ (ইমিউনোলজি ও হরমোন ল্যাব - ২য় তলা)';
  }
  if (name.includes('sugar') || name.includes('glucose') || name.includes('hba1c')) {
    return 'রুম নং ২০২ (বায়োকেমিস্ট্রি ল্যাব - ২য় তলা)';
  }
  
  return 'রুম নং ২০৪ (প্যাথলজি স্যাম্পল কালেকশন বুথ - ২য় তলা)';
}

export function generateToken() {
  const today = new Date();
  const dateStr = today.toISOString().slice(2, 10).replace(/-/g, '');
  const storageKey = `me_daily_token_${dateStr}`;
  try {
    const last = parseInt(localStorage.getItem(storageKey) || '0', 10);
    const next = last + 1;
    localStorage.setItem(storageKey, String(next));
    return `TKN-${String(next).padStart(3, '0')}`;
  } catch {
    return `TKN-${Math.floor(100 + Math.random() * 900)}`;
  }
}

export function buildQRPayload(testRequestId, centerId, patientHealthcareId) {
  return JSON.stringify({
    rid: testRequestId,
    cid: centerId,
    pid: patientHealthcareId,
    ts: Date.now()
  });
}
