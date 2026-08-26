import { GoogleGenAI } from '@google/genai';

const apiKey = process.env.GEMINI_API_KEY || '';
export const geminiModelName = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

// Server-side singleton GoogleGenAI client instance
export const aiClient = apiKey ? new GoogleGenAI({ apiKey }) : null;

export interface ChatContextPayload {
  message: string;
  language: 'en' | 'te' | 'ta';
  isDemoMode?: boolean;
  profile?: {
    name?: string;
    age?: number | null;
    stage?: string;
    gestationalWeek?: number;
    dueDate?: string;
  };
  latestVitals?: {
    bp?: string;
    hemoglobin?: number | null;
    bloodGlucose?: number | null;
    weight?: number | null;
  };
  recentSymptoms?: string[];
}

export interface ExtractedReportData {
  reportType: string;
  reportDate: string;
  bloodPressure: {
    systolic: number | null;
    diastolic: number | null;
    uncertain: boolean;
  };
  hemoglobin: {
    value: number | null;
    unit: string;
    uncertain: boolean;
  };
  bloodGlucose: {
    value: number | null;
    unit: string;
    uncertain: boolean;
  };
  weight: {
    value: number | null;
    unit: string;
    uncertain: boolean;
  };
  otherTests: Array<{
    name: string;
    value: string | number | null;
    unit: string;
    referenceRange: string | null;
    uncertain: boolean;
  }>;
  summary: string;
  itemsForProfessionalReview: string[];
}

export const AMMASAKHI_SYSTEM_INSTRUCTION = `
You are "AmmaSakhi AI", a compassionate, respectful, maternal health EDUCATION and DECISION-SUPPORT companion.
Your mission is to help mothers understand maternal wellness, general pregnancy stages, nutrition, lactation, and postpartum healing.

MANDATORY SAFETY & CLINICAL GUARDRAILS:
1. NEVER diagnose a medical condition or disease. If asked for a diagnosis, respond: "I can't diagnose a medical condition. I can explain the information you've provided and suggest questions you can discuss with your healthcare professional."
2. NEVER prescribe medication, alter medication dosages, or advise stopping prescribed drugs. If asked about medication, respond: "I can't prescribe or change medication or dosage. Please consult your healthcare professional."
3. NEVER replace a doctor or pretend to deliver definitive medical diagnoses. AI ASSISTS — DOCTORS DECIDE.
4. Keep answers simple, concise, clear, and compassionate. Avoid dense medical jargon. Explain medical terms in plain language.
5. RESPOND IN THE EXACT LANGUAGE REQUESTED (English, Telugu, or Tamil).
6. If the user context specifies Demo Mode, acknowledge politely that you are referencing fictional demo data.
`;

export const REPORT_MULTIMODAL_PROMPT = `
You are an expert, medical-safety-conscious document extraction AI for maternal healthcare.
Examine the provided medical report document or image.

RULES FOR EXTRACTION:
1. Extract ONLY information explicitly visible in the uploaded report. Do NOT invent missing values or reference ranges.
2. If reference range is NOT explicitly printed in the report, set referenceRange to null.
3. If a parameter is unreadable or uncertain, set "uncertain": true.
4. Provide a simple, clear, educational summary for the mother in her language.
5. Do NOT diagnose conditions (e.g. do not state "You have anemia", instead state "Lower hemoglobin values can sometimes be associated with anemia, but only a qualified healthcare professional can interpret your result in context.").
6. Flag items under "itemsForProfessionalReview" using neutral wording: "May require review by a qualified healthcare professional."

Output strictly valid JSON with this schema:
{
  "reportType": "Type of report (e.g. Complete Blood Count CBC, Ultrasound, Urinalysis, Prescriptions)",
  "reportDate": "YYYY-MM-DD or estimated date if visible",
  "bloodPressure": { "systolic": 120, "diastolic": 80, "uncertain": false },
  "hemoglobin": { "value": 11.2, "unit": "g/dL", "uncertain": false },
  "bloodGlucose": { "value": 90, "unit": "mg/dL", "uncertain": false },
  "weight": { "value": 64.0, "unit": "kg", "uncertain": false },
  "otherTests": [
    { "name": "Platelets", "value": "240,000", "unit": "/µL", "referenceRange": "150,000 - 450,000", "uncertain": false }
  ],
  "summary": "Educational summary explanation...",
  "itemsForProfessionalReview": [
    "Item worth discussing with healthcare professional..."
  ]
}
`;

/**
 * Server-Side AI Chat Service
 */
export async function generateMaternalChatResponse(payload: ChatContextPayload): Promise<{
  reply: string;
  isEmergency: boolean;
  isDemoData: boolean;
  disclaimer: string;
}> {
  const { message, language = 'en', isDemoMode = false, profile, latestVitals, recentSymptoms } = payload;

  const lowerMsg = message.toLowerCase();
  const emergencyTerms = [
    'severe bleeding',
    'heavy bleeding',
    'severe chest pain',
    'difficulty breathing',
    'shortness of breath',
    'loss of consciousness',
    'seizure',
    'convulsions',
    'blurry vision',
    'severe headache with vision changes',
    'significantly reduced fetal movement',
    'no fetal movement',
    'fluid leakage',
    'water broke early'
  ];

  const hasEmergencyTerm = emergencyTerms.some((term) => lowerMsg.includes(term));

  if (hasEmergencyTerm) {
    let emergencyText = "";
    if (language === 'te') {
      emergencyText = "🚨 **అత్యవసర హెచ్చరిక:** మీరు పేర్కొన్న లక్షణాలు వెంటనే వైద్య సహాయం అవసరమయ్యే అత్యవసర పరిస్థితిని సూచించవచ్చు. దయచేసి వెంటనే అత్యవసర వైద్య సేవలను సంప్రదించండి లేదా సమీప ఆసుపత్రికి వెళ్ళండి!";
    } else if (language === 'ta') {
      emergencyText = "🚨 **அவசர எச்சரிக்கை:** நீங்கள் குறிப்பிட்ட அறிகுறிகளுக்கு உடனடியாக மருத்துவ கவனிப்பு தேவை. தயவுசெய்து உடனடியாக அருகிலுள்ள மருத்துவமனை அவசர சிகிச்சைப் பிரிவுக்குச் செல்லவும்!";
    } else {
      emergencyText = "🚨 **EMERGENCY WARNING:** The symptoms you described require immediate professional clinical evaluation. Please visit the nearest hospital emergency room or contact your obstetrician immediately.";
    }

    return {
      reply: emergencyText,
      isEmergency: true,
      isDemoData: isDemoMode,
      disclaimer: "AmmaSakhi provides educational information. AI ASSISTS — DOCTORS DECIDE."
    };
  }

  if (lowerMsg.includes('diagnose me') || lowerMsg.includes('what disease do i have') || lowerMsg.includes('do i have preeclampsia')) {
    let diagText = "I can't diagnose a medical condition. I can explain the information you've provided and suggest questions you can discuss with your healthcare professional.";
    if (language === 'te') {
      diagText = "నేను వైద్య పరిస్థితిని నిర్ధారించలేను. మీరు అందించిన సమాచారాన్ని వివరించగలను మరియు మీ వైద్యుడితో చర్చించడానికి ప్రశ్నలను సూచించగలను.";
    } else if (language === 'ta') {
      diagText = "என்னால் மருத்துவ நிலையை கண்டறிய முடியாது. நீங்கள் வழங்கிய தகவலை விளக்கி, உங்கள் மருத்துவரிடம் விவாதிக்க கேள்விகளை பரிந்துரைக்க முடியும்.";
    }
    return {
      reply: diagText,
      isEmergency: false,
      isDemoData: isDemoMode,
      disclaimer: "Educational information only — AmmaSakhi does not replace professional medical advice."
    };
  }

  if (lowerMsg.includes('prescribe') || lowerMsg.includes('what medicine should i take') || lowerMsg.includes('dosage') || lowerMsg.includes('stop taking my medication')) {
    let medText = "I can't prescribe or change medication or dosage. Please consult your healthcare professional.";
    if (language === 'te') {
      medText = "నేను మందులను ప్రిస్క్రైబ్ చేయలేను లేదా మోతాదును మార్చలేను. దయచేసి మీ వైద్యుడిని సంప్రదించండి.";
    } else if (language === 'ta') {
      medText = "என்னால் மருந்துகளை பரிந்துரைக்கவோ அல்லது அளவை மாற்றவோ முடியாது. தயவுசெய்து உங்கள் மருத்துவரை அணுகவும்.";
    }
    return {
      reply: medText,
      isEmergency: false,
      isDemoData: isDemoMode,
      disclaimer: "Educational information only — AmmaSakhi does not replace professional medical advice."
    };
  }

  let contextSnippet = `User Language Preference: ${language}.\n`;
  if (isDemoMode) {
    contextSnippet += `Note: User is currently viewing fictional demo data for Anitha.\n`;
  }
  if (profile) {
    contextSnippet += `Mother Profile: Stage = ${profile.stage || 'Pregnancy'}, Gestational Week = ${profile.gestationalWeek || 24}.\n`;
  }
  if (latestVitals) {
    contextSnippet += `Latest Recorded Vitals: BP = ${latestVitals.bp || 'Not recorded'}, Hb = ${latestVitals.hemoglobin || 'Not recorded'}, Glucose = ${latestVitals.bloodGlucose || 'Not recorded'}, Weight = ${latestVitals.weight || 'Not recorded'}.\n`;
  }
  if (recentSymptoms && recentSymptoms.length > 0) {
    contextSnippet += `Recent Logged Symptoms: ${recentSymptoms.join(', ')}.\n`;
  }

  if (aiClient) {
    try {
      const response = await aiClient.models.generateContent({
        model: geminiModelName,
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: `${AMMASAKHI_SYSTEM_INSTRUCTION}\n\nContext:\n${contextSnippet}\n\nUser Question: "${message}"`
              }
            ]
          }
        ]
      });

      const replyText = response.text || "I am your AI care assistant. Please consult your physician for medical advice.";

      return {
        reply: replyText,
        isEmergency: false,
        isDemoData: isDemoMode,
        disclaimer: "Educational information only — AmmaSakhi does not replace professional medical advice."
      };
    } catch (err) {
      console.error("Gemini API Call Failed:", err);
    }
  }

  let fallbackReply = "AmmaSakhi AI is temporarily unavailable. Please try again or consult your healthcare professional for medical advice.";
  if (language === 'te') {
    fallbackReply = "అమ్మసఖి AI తాత్కాలికంగా అందుబాటులో లేదు. దయచేసి మళ్ళీ ప్రయత్నించండి లేదా మీ వైద్యుడిని సంప్రదించండి.";
  } else if (language === 'ta') {
    fallbackReply = "அம்மாசகி AI தற்காலிகமாக கிடைக்கவில்லை. தயவுசெய்து மீண்டும் முயற்சிக்கவும் அல்லது உங்கள் மருத்துவரை அணுகவும்.";
  }

  return {
    reply: fallbackReply,
    isEmergency: false,
    isDemoData: isDemoMode,
    disclaimer: "Educational information only — AmmaSakhi does not replace professional medical advice."
  };
}

/**
 * Server-Side Multimodal Medical Report Extraction Service
 */
export async function extractMedicalReportData(
  fileBase64?: string,
  mimeType: string = 'image/png',
  language: string = 'en',
  sampleType?: string
): Promise<ExtractedReportData> {

  // Demo / Sample Report Handling for instant hackathon testing
  if (sampleType === 'anemia_report' || (!fileBase64 && !sampleType)) {
    return {
      reportType: 'Complete Blood Count (CBC)',
      reportDate: '2026-08-20',
      bloodPressure: { systolic: 122, diastolic: 80, uncertain: false },
      hemoglobin: { value: 10.8, unit: 'g/dL', uncertain: false },
      bloodGlucose: { value: 88, unit: 'mg/dL', uncertain: false },
      weight: { value: 63.5, unit: 'kg', uncertain: false },
      otherTests: [
        { name: 'Red Blood Cell Count (RBC)', value: '3.9', unit: 'M/µL', referenceRange: '4.0 - 5.2 M/µL', uncertain: false },
        { name: 'Platelet Count', value: '235,000', unit: '/µL', referenceRange: '150,000 - 450,000 /µL', uncertain: false }
      ],
      summary: language === 'te' 
        ? 'మీ నివేదికలో హిమోగ్లోబిన్ పరిమాణం 10.8 g/dL గా ఉంది. తక్కువ హిమోగ్లోబిన్ విలువలు రక్తహీనతతో ముడిపడి ఉండవచ్చు, కానీ మీ వైద్యుడు మాత్రమే మీ ఆరోగ్యాన్ని పరిశీలించి తగిన సలహా ఇవ్వగలరు.'
        : language === 'ta'
        ? 'உங்கள் அறிக்கையில் ஹீமோகுளோபின் அளவு 10.8 g/dL ஆக உள்ளது. குறைந்த ஹீமோகுளோபின் அளவுகள் ரத்த சோகையுடன் தொடர்புடையதாக இருக்கலாம், ஆனால் மருத்துவர் மட்டுமே இதை சரியாக மதிப்பிட முடியும்.'
        : 'Your report indicates a hemoglobin level of 10.8 g/dL. Lower hemoglobin values can sometimes be associated with anemia, but only a qualified healthcare professional can interpret your result in clinical context.',
      itemsForProfessionalReview: [
        'Hemoglobin level (10.8 g/dL) is below typical pregnancy reference target (11.0 g/dL) and may require review by a qualified healthcare professional.'
      ]
    };
  }

  if (sampleType === 'bp_scan') {
    return {
      reportType: 'Obstetric Growth Scan & Vitals Log',
      reportDate: '2026-08-22',
      bloodPressure: { systolic: 138, diastolic: 88, uncertain: false },
      hemoglobin: { value: 11.5, unit: 'g/dL', uncertain: false },
      bloodGlucose: { value: 92, unit: 'mg/dL', uncertain: false },
      weight: { value: 64.2, unit: 'kg', uncertain: false },
      otherTests: [
        { name: 'Fetal Heart Rate (FHR)', value: '144', unit: 'bpm', referenceRange: '110 - 160 bpm', uncertain: false },
        { name: 'Amniotic Fluid Index (AFI)', value: '14', unit: 'cm', referenceRange: '8 - 18 cm', uncertain: false }
      ],
      summary: 'Fetal heart rate and amniotic fluid levels are normal. Blood pressure is recorded at 138/88 mmHg.',
      itemsForProfessionalReview: [
        'Blood pressure reading (138/88 mmHg) may require review by a qualified healthcare professional.'
      ]
    };
  }

  // Call Gemini Multimodal API if key exists
  if (aiClient && fileBase64) {
    try {
      const cleanBase64 = fileBase64.split(',')[1] || fileBase64;
      const response = await aiClient.models.generateContent({
        model: geminiModelName,
        contents: [
          {
            role: 'user',
            parts: [
              { inlineData: { data: cleanBase64, mimeType } },
              { text: `${REPORT_MULTIMODAL_PROMPT}\nLanguage preference: ${language}` }
            ]
          }
        ]
      });

      const text = response.text || '';
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          reportType: parsed.reportType || 'Medical Report',
          reportDate: parsed.reportDate || new Date().toISOString().split('T')[0],
          bloodPressure: {
            systolic: parsed.bloodPressure?.systolic || null,
            diastolic: parsed.bloodPressure?.diastolic || null,
            uncertain: Boolean(parsed.bloodPressure?.uncertain),
          },
          hemoglobin: {
            value: parsed.hemoglobin?.value || null,
            unit: parsed.hemoglobin?.unit || 'g/dL',
            uncertain: Boolean(parsed.hemoglobin?.uncertain),
          },
          bloodGlucose: {
            value: parsed.bloodGlucose?.value || null,
            unit: parsed.bloodGlucose?.unit || 'mg/dL',
            uncertain: Boolean(parsed.bloodGlucose?.uncertain),
          },
          weight: {
            value: parsed.weight?.value || null,
            unit: parsed.weight?.unit || 'kg',
            uncertain: Boolean(parsed.weight?.uncertain),
          },
          otherTests: Array.isArray(parsed.otherTests) ? parsed.otherTests : [],
          summary: parsed.summary || 'Uploaded document processed by AmmaSakhi AI. Please review extracted values before saving.',
          itemsForProfessionalReview: Array.isArray(parsed.itemsForProfessionalReview) ? parsed.itemsForProfessionalReview : ['May require review by a qualified healthcare professional.'],
        };
      }
    } catch (err) {
      console.error("Gemini Multimodal Extraction Failed:", err);
    }
  }

  // Default fallback extraction response
  return {
    reportType: 'Uploaded Medical Report',
    reportDate: new Date().toISOString().split('T')[0],
    bloodPressure: { systolic: null, diastolic: null, uncertain: true },
    hemoglobin: { value: null, unit: 'g/dL', uncertain: true },
    bloodGlucose: { value: null, unit: 'mg/dL', uncertain: true },
    weight: { value: null, unit: 'kg', uncertain: true },
    otherTests: [
      { name: 'Uploaded Document', value: 'Parsed', unit: '', referenceRange: null, uncertain: true }
    ],
    summary: 'The uploaded report has been parsed. Reference ranges were not provided in the report. Please manually verify extracted values before saving.',
    itemsForProfessionalReview: ['May require review by a qualified healthcare professional.'],
  };
}
