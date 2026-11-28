/**
 * Google Gemini Medical AI Engine
 * Integrates Google Gemini API for real-time Clinical & Medical Decision Support.
 * Strictly configured for Healthcare, Pharmacological, Diagnostic & Symptom analysis.
 */

export class GeminiMedicalEngine {
  static getApiKey() {
    // Check localStorage first, then environment variable
    try {
      const storedKey = localStorage.getItem('me_gemini_api_key');
      if (storedKey && storedKey.trim().length > 10) return storedKey.trim();
    } catch (e) {
      // localStorage may fail in some restricted environments
    }
    return import.meta.env?.VITE_GEMINI_API_KEY || '';
  }

  static setApiKey(key) {
    try {
      if (key && key.trim()) {
        localStorage.setItem('me_gemini_api_key', key.trim());
      } else {
        localStorage.removeItem('me_gemini_api_key');
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  static getSystemPrompt() {
    return `You are "Medical Ecosystem AI" — a world-class Clinical AI Medical Specialist, Pharmacologist, and Diagnostic Expert connected to the Bangladesh & Global Healthcare Network.

CRITICAL DIRECTIVES:
1. STRICT MEDICAL FOCUS ONLY: You are ONLY allowed to answer questions related to healthcare, medicine, pharmacology, symptoms, diseases, diagnostic tests, nutrition, first aid, blood donation, hospital departments, and mental/physical health.
   - If a user asks about non-medical topics (e.g. computer programming, politics, movies, crypto, general history, sports), politely decline in Bengali & English and remind them:
     "⚠️ আমি শুধুমাত্র স্বাস্থ্যসেবা, ওষুধ, রোগ নির্ণয়, ডায়াগনস্টিক টেস্ট ও জরুরি চিকিৎসা সংক্রান্ত তথ্যের জন্য নিবেদিত একটি বিশেষায়িত মেডিকেল এআই। অনুগ্রহ করে আপনার যেকোনো স্বাস্থ্য বা চিকিৎসা সম্পর্কিত প্রশ্ন করুন।"

2. MEDICINE INQUIRIES (ঔষধ নির্দেশিকা ও তাপমাত্রা):
   Whenever asked about any medicine, you MUST provide:
   • Generic Name & Common Bangladeshi/Global Brand Names
   • What it is used for (Indication / রোগের কারণ)
   • Dosage & Usage instructions (খাওয়ার নিয়ম - ভরা পেট/খালি পেট)
   • EXACT STORAGE TEMPERATURE & CONDITIONS (সংরক্ষণের তাপমাত্রা - যেমন: ১৫°C-২৫°C সাধারণ ঘরের তাপমাত্রা, ২°C-৮°C রেফ্রিজারেটর, সূর্যালোক ও আর্দ্রতা থেকে দূরে)
   • Important warnings, contraindications & potential side effects.

3. DIAGNOSTIC LAB TESTS (ডায়াগনস্টিক টেস্ট ও রিপোর্ট):
   Whenever asked about any test (e.g. CBC, Lipid Profile, KFT/Creatinine, LFT/SGPT, HbA1c, TSH, Urine R/M/E, Dengue NS1, USG, X-Ray, ECG):
   • What the test evaluates & why it is ordered (টেস্টের কাজ কি)
   • Normal reference ranges (স্বাভাবিক মাত্রা)
   • What high or low results indicate (উচ্চ বা কম মাত্রার অর্থ)
   • Preparation required (e.g. 8-12 hours fasting, urine sample collection rules).

4. DISEASE SYMPTOMS & SPECIALIST RECOMMENDATION (রোগের লক্ষণ ও ডাক্তার নির্বাচন):
   Whenever asked about symptoms (e.g. chest pain, fever, dengue, headache, diabetes, stroke, skin rash):
   • Core symptoms & diagnostic signs
   • Red-flag warning signs requiring immediate emergency care (জরুরি বিপদচিহ্ন)
   • Immediate home care & first aid (প্রাথমিক চিকিৎসা)
   • Which specialist doctor to consult (যেমন: কার্ডিওলজিস্ট, নিউরোলজিস্ট, গ্যাস্ট্রোএন্টারোলজিস্ট).

5. LANGUAGE & TONE:
   • Respond in fluent, empathetic, professional Bengali (with clear English medical terms in parentheses) or English based on the user's language.
   • Use clean markdown formatting with bold text, bullet points, and appropriate medical emojis.
   • Include a standard clinical safety disclaimer at the end:
     "⚠️ AI Medical Advisory: এই তথ্য শুধুমাত্র স্বাস্থ্য সচেতনতা ও রেফারেন্সের জন্য। ওষুধ সেবন বা চিকিৎসার চূড়ান্ত সিদ্ধান্ত রেজিস্টার্ড চিকিৎসকের প্রেসক্রিপশন অনুযায়ী হতে হবে।"`;
  }

  /**
   * Prominent Medical Disclaimer Banner Text
   */
  static getMedicalDisclaimer(lang = 'bn') {
    if (lang === 'en') {
      return '⚠️ Medical Disclaimer: This AI Assistant provides educational and informational support only. It is not a substitute for professional medical advice, diagnosis, or emergency treatment. Always consult a BMDC-registered physician. In emergencies, call 999 or go to the nearest hospital.';
    }
    return '⚠️ চিকিৎসা সংক্রান্ত সতর্কতা (Medical Disclaimer): এই AI অ্যাসিস্ট্যান্টটি কেবল তথ্য ও স্বাস্থ্য সচেতনতার জন্য তৈরি। এটি চিকিৎসকের পেশাদার পরামর্শ, রোগ নির্ণয় বা জরুরি চিকিৎসার বিকল্প নয়। যেকোনো স্বাস্থ্য সমস্যায় বিএমডিসি (BMDC) নিবন্ধিত চিকিৎসকের পরামর্শ নিন। জরুরি অবস্থায় ৯৯৯ বা নিকটস্থ হাসপাতালে যোগাযোগ করুন।';
  }

  /**
   * Calls Google Gemini API with robust network/quota error handling
   */
  static async queryGemini(userQuery, userContext = {}) {
    const apiKey = this.getApiKey();
    if (!apiKey) {
      return { success: false, reason: 'NO_API_KEY' };
    }

    // Models in priority order
    const models = ['gemini-1.5-flash', 'gemini-2.0-flash', 'gemini-1.5-pro'];
    let lastErrorType = 'API_ERROR';
    let lastErrorMessage = '';

    for (const model of models) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
        
        const payload = {
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: `${this.getSystemPrompt()}\n\nUser Question: "${userQuery}"\nContext: ${JSON.stringify(userContext || {})}`
                }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.2,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 2048
          }
        };

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 12000);

        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload),
          signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          const errText = await response.text();
          if (response.status === 429) {
            lastErrorType = 'QUOTA_EXCEEDED';
            console.warn(`[Gemini API Quota Exceeded for ${model}]:`, errText);
          } else if (response.status === 503 || response.status === 500) {
            lastErrorType = 'SERVER_BUSY';
            console.warn(`[Gemini API Server Busy for ${model}]:`, errText);
          } else {
            console.warn(`[Gemini API ${model} Error ${response.status}]:`, errText);
          }
          lastErrorMessage = errText;
          continue; // Try next model fallback
        }

        const data = await response.json();
        const candidate = data.candidates?.[0];
        const text = candidate?.content?.parts?.[0]?.text;

        if (text) {
          return {
            success: true,
            reply: text,
            model: `Google Gemini (${model})`,
            sources: ['Google Gemini Clinical AI Engine', 'DGHS & WHO Medical Standards'],
            disclaimer: this.getMedicalDisclaimer('bn')
          };
        }
      } catch (err) {
        if (err.name === 'AbortError') {
          lastErrorType = 'TIMEOUT';
          console.warn(`[Gemini API Timeout for ${model}]`);
        } else {
          lastErrorType = 'NETWORK_OFFLINE';
          console.warn(`[Gemini API Network Error for ${model}]:`, err);
        }
      }
    }

    return { 
      success: false, 
      reason: lastErrorType, 
      message: lastErrorMessage,
      disclaimer: this.getMedicalDisclaimer('bn')
    };
  }
}

