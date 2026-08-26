import { NextRequest, NextResponse } from 'next/server';
import { generateMaternalChatResponse } from '@/lib/ai/aiService';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, language = 'en', isDemoMode = false, profile, latestVitals, recentSymptoms } = body;

    // 1. Input Validation & Size Protection
    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return NextResponse.json(
        { error: 'Message content is required.' },
        { status: 400 }
      );
    }

    // Limit maximum message length to 1000 characters
    if (message.length > 1000) {
      return NextResponse.json(
        { error: 'Message length exceeds the maximum allowed limit (1000 characters).' },
        { status: 400 }
      );
    }

    // 2. Call Centralized AI Service
    const aiResult = await generateMaternalChatResponse({
      message: message.trim(),
      language: language === 'te' || language === 'ta' ? language : 'en',
      isDemoMode: Boolean(isDemoMode),
      profile: profile ? {
        name: profile.name,
        age: profile.age,
        stage: profile.stage,
        gestationalWeek: profile.gestationalWeek,
        dueDate: profile.dueDate,
      } : undefined,
      latestVitals: latestVitals ? {
        bp: latestVitals.bp,
        hemoglobin: latestVitals.hemoglobin,
        bloodGlucose: latestVitals.bloodGlucose,
        weight: latestVitals.weight,
      } : undefined,
      recentSymptoms: Array.isArray(recentSymptoms) ? recentSymptoms.slice(0, 5) : [],
    });

    return NextResponse.json(aiResult);

  } catch (err) {
    console.error("Error in AI Chat Route:", err);
    return NextResponse.json(
      {
        reply: "AmmaSakhi AI is temporarily unavailable. Please try again.",
        isEmergency: false,
        isDemoData: false,
        disclaimer: "Educational information only — AmmaSakhi does not replace professional medical advice."
      },
      { status: 500 }
    );
  }
}
