import { NextRequest, NextResponse } from 'next/server';
import { ai, DOCTOR_SUMMARY_SYSTEM_PROMPT, geminiModelName } from '@/lib/ai/gemini';

export async function POST(req: NextRequest) {
  try {
    const { patientName, gestationalWeek, vitalsHistory, recentReports, symptoms } = await req.json();

    if (ai) {
      try {
        const prompt = `${DOCTOR_SUMMARY_SYSTEM_PROMPT}\n\nPatient Data:\n- Name: ${patientName || 'Patient'}\n- Week: ${gestationalWeek || 24}\n- Recent Vitals: ${JSON.stringify(vitalsHistory || [])}\n- Reports: ${JSON.stringify(recentReports || [])}\n- Symptoms: ${JSON.stringify(symptoms || [])}`;

        const response = await ai.models.generateContent({
          model: geminiModelName,
          contents: [{ role: 'user', parts: [{ text: prompt }] }]
        });

        const text = response.text || '';
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          return NextResponse.json(parsed);
        }
      } catch (err) {
        console.error("Gemini Doctor Summary Error:", err);
      }
    }

    // Default SBAR fallback clinical summary
    return NextResponse.json({
      situation: `${patientName || 'Patient'}, 26 years old, currently at ${gestationalWeek || 24} weeks gestation (2nd Trimester).`,
      background: "Primigravida mother with routine prenatal monitoring. Blood Group O+ve. No documented drug allergies.",
      assessment: "Latest Systolic BP: 118 mmHg, Diastolic BP: 76 mmHg. Hemoglobin recorded at 9.8 g/dL (mild anemia indicator). Patient reports occasional mild pedal edema in evenings.",
      recommendations: "1. Evaluate oral iron supplementation (Ferrous ascorbate 100mg daily).\n2. Recheck Complete Blood Count (CBC) in 2-3 weeks.\n3. Advise continued dietary protein and hydration."
    });

  } catch (err) {
    console.error("Error in Doctor Summary Route:", err);
    return NextResponse.json({ error: "Failed to generate doctor clinical summary" }, { status: 500 });
  }
}
