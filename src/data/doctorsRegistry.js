/**
 * Central Doctors Registry & Search Engine
 * Strict Real Data Policy: Zero hardcoded fake doctors.
 * Only queries real registered doctor accounts from the database.
 */

export const SPECIALTIES_LIST = [
  { id: 'all', labelEn: 'All Specialties', labelBn: 'সকল বিশেষজ্ঞ', keywords: [] },
  { id: 'cardiology', labelEn: 'Cardiology', labelBn: 'কার্ডিওলজি (হৃদরোগ)', keywords: ['cardio', 'cardiology', 'হৃদরোগ', 'হার্ট', 'কার্ডিওলজিস্ট', 'cardiovascular'] },
  { id: 'neurology', labelEn: 'Neurology & Neurosurgery', labelBn: 'নিউরোলজি (মস্তিষ্ক ও স্নায়ু)', keywords: ['neuro', 'neurology', 'neurosurgery', 'নিউরোলজি', 'নিউরোসার্জন', 'স্নায়ু', 'brain', 'spine'] },
  { id: 'medicine', labelEn: 'Internal Medicine', labelBn: 'মেডিসিন বিশেষজ্ঞ', keywords: ['medicine', 'মেডিসিন', 'internal medicine', 'ফিজিশিয়ান', 'physician', 'general physician'] },
  { id: 'orthopedics', labelEn: 'Orthopedics & Trauma', labelBn: 'অর্থোপেডিক (হাড় ও জোড়া)', keywords: ['ortho', 'orthopedic', 'orthopedics', 'অর্থোপেডিক', 'হাড়', 'জোড়া', 'fracture', 'trauma'] },
  { id: 'pediatrics', labelEn: 'Pediatrics & Child Care', labelBn: 'শিশু ও নবজাতক রোগ', keywords: ['pediatric', 'pediatrics', 'pediatrician', 'শিশু', 'নবজাতক', 'child'] },
  { id: 'gynecology', labelEn: 'Gynecology & Obstetrics', labelBn: 'গাইনি ও প্রসূতি বিশেষজ্ঞ', keywords: ['gynae', 'gynecology', 'obstetrics', 'obs', 'গাইনি', 'প্রসূতি', 'women'] },
  { id: 'dermatology', labelEn: 'Dermatology & Venereology', labelBn: 'চর্ম ও যৌন রোগ', keywords: ['derma', 'dermatology', 'skin', 'চর্ম', 'যৌন', 'dermatologist'] },
  { id: 'ent', labelEn: 'ENT / Otolaryngology', labelBn: 'ইএনটি (নাক, কান ও গলা)', keywords: ['ent', 'otolaryngology', 'নাক', 'কান', 'গলা', 'ear', 'nose', 'throat'] },
  { id: 'ophthalmology', labelEn: 'Ophthalmology (Eye Care)', labelBn: 'চক্ষু রোগ বিশেষজ্ঞ', keywords: ['eye', 'ophthalmology', 'চক্ষু', 'চোখ', 'ophthalmologist'] },
  { id: 'gastroenterology', labelEn: 'Gastroenterology & Hepatology', labelBn: 'গ্যাস্ট্রোএন্টারোলজি ও লিভার', keywords: ['gastro', 'gastroenterology', 'hepatology', 'লিভার', 'গ্যাস্ট্রিক', 'পেট'] },
  { id: 'nephrology', labelEn: 'Nephrology & Urology', labelBn: 'কিডনি ও ইউরোলজি', keywords: ['nephro', 'nephrology', 'urology', 'কিডনি', 'ইউরোলজি', 'kidney'] },
  { id: 'general_surgery', labelEn: 'General Surgery', labelBn: 'জেনারেল সার্জারি', keywords: ['surgery', 'surgeon', 'সার্জারি', 'সার্জন', 'general surgery'] },
  { id: 'psychiatry', labelEn: 'Psychiatry & Mental Health', labelBn: 'মানসিক রোগ বিশেষজ্ঞ', keywords: ['psychiatry', 'mental', 'মানসিক', 'psychiatrist'] }
];

// No fake preloaded doctors. Only real registered accounts are used.
export const INITIAL_VERIFIED_DOCTORS = [];

/**
 * Normalizes text for case-insensitive and transliteration-friendly matching
 */
export const normalizeText = (text) => {
  if (!text) return '';
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[,\(\)\-–—\.]/g, ' ')
    .replace(/\s+/g, ' ');
};

/**
 * Checks if a doctor matches a specialty query
 */
export const matchesSpecialty = (doctor, selectedSpecialty) => {
  if (!selectedSpecialty || selectedSpecialty === 'all') return true;

  const targetSpecialty = SPECIALTIES_LIST.find(s => s.id === selectedSpecialty);
  if (!targetSpecialty) return true;

  const docSpecialty = normalizeText(doctor.specialty);
  const docSpecialtyKey = normalizeText(doctor.specialtyKey);
  const docDegree = normalizeText(doctor.degree);

  // Exact key match
  if (docSpecialtyKey === targetSpecialty.id) return true;

  // Keyword match
  const matchWords = [
    targetSpecialty.id,
    targetSpecialty.labelEn.toLowerCase(),
    targetSpecialty.labelBn.toLowerCase(),
    ...targetSpecialty.keywords
  ];

  return matchWords.some(keyword => {
    const k = normalizeText(keyword);
    return docSpecialty.includes(k) || docDegree.includes(k) || docSpecialtyKey.includes(k);
  });
};

/**
 * Checks if a doctor matches location criteria
 */
export const matchesLocation = (doctor, { division = '', district = '', areaQuery = '' } = {}) => {
  // 1. Division Check
  if (division && division !== 'all') {
    const docDiv = normalizeText(doctor.division);
    const filterDiv = normalizeText(division);
    if (docDiv && !docDiv.includes(filterDiv) && !filterDiv.includes(docDiv)) {
      return false;
    }
  }

  // 2. District Check
  if (district && district !== 'all') {
    const filterDist = normalizeText(district);
    const docDist = normalizeText(doctor.district);
    const docChamber = normalizeText(doctor.chamber);
    const docAddr = normalizeText(doctor.address);
    const docLoc = normalizeText(doctor.location);
    const docHosp = normalizeText(doctor.hospital);

    // Extract core words
    const distWords = filterDist.split(' ').filter(w => w.length > 2);
    const matchesAnyDistWord = distWords.some(w => 
      docDist.includes(w) || 
      docChamber.includes(w) || 
      docAddr.includes(w) || 
      docLoc.includes(w) || 
      docHosp.includes(w)
    );

    if (!matchesAnyDistWord) return false;
  }

  // 3. Area / Upazila / Chamber search query
  if (areaQuery && areaQuery.trim()) {
    const q = normalizeText(areaQuery);
    const docUpazila = normalizeText(doctor.upazila);
    const docAddr = normalizeText(doctor.address);
    const docLoc = normalizeText(doctor.location);
    const docChamber = normalizeText(doctor.chamber);
    const docHosp = normalizeText(doctor.hospital);

    const matchesArea = docUpazila.includes(q) || 
                        docAddr.includes(q) || 
                        docLoc.includes(q) || 
                        docChamber.includes(q) || 
                        docHosp.includes(q);
    if (!matchesArea) return false;
  }

  return true;
};

/**
 * Checks if a doctor's name matches text query
 */
export const matchesDoctorName = (doctor, nameQuery) => {
  if (!nameQuery || !nameQuery.trim()) return true;
  const q = normalizeText(nameQuery);
  const nameBn = normalizeText(doctor.name);
  const nameEn = normalizeText(doctor.nameEn);
  const bmdc = normalizeText(doctor.bmdcReg);
  const degree = normalizeText(doctor.degree);

  return nameBn.includes(q) || nameEn.includes(q) || bmdc.includes(q) || degree.includes(q);
};

/**
 * Executes a comprehensive multi-criteria doctor query across real registered doctors only
 */
export const queryDoctors = (allDoctorSources = [], { name = '', division = '', district = '', specialty = 'all', areaQuery = '' } = {}) => {
  return allDoctorSources.filter(doc => {
    // 1. Role must be doctor
    if (doc.role && doc.role !== 'doctor') return false;

    // 2. Name match
    if (!matchesDoctorName(doc, name)) return false;

    // 3. Location match (Division + District + Area)
    if (!matchesLocation(doc, { division, district, areaQuery })) return false;

    // 4. Specialty match
    if (!matchesSpecialty(doc, specialty)) return false;

    return true;
  });
};
