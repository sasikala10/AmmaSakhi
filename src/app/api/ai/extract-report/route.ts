import { NextRequest, NextResponse } from 'next/server';
import { extractMedicalReportData } from '@/lib/ai/aiService';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fileData, fileName, sampleType, language = 'en' } = body;

    // If sampleType is provided (Demo mode / Pre-built sample report)
    if (sampleType) {
      const extracted = await extractMedicalReportData(undefined, undefined, language, sampleType);
      return NextResponse.json(extracted);
    }

    // Server-side validation for uploaded file
    if (!fileData || typeof fileData !== 'string') {
      return NextResponse.json(
        { error: 'No file data provided. Please upload a valid medical report image or PDF.' },
        { status: 400 }
      );
    }

    // Check base64 file size (approximate: string length * 3/4)
    const approximateSizeBytes = (fileData.length * 3) / 4;
    const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB limit

    if (approximateSizeBytes > MAX_SIZE_BYTES) {
      return NextResponse.json(
        { error: 'File size exceeds the 5MB maximum limit. Please upload a smaller image or PDF.' },
        { status: 400 }
      );
    }

    // Determine mime type
    let mimeType = 'image/png';
    if (fileData.startsWith('data:application/pdf')) {
      mimeType = 'application/pdf';
    } else if (fileData.startsWith('data:image/jpeg') || fileData.startsWith('data:image/jpg')) {
      mimeType = 'image/jpeg';
    } else if (fileData.startsWith('data:image/png')) {
      mimeType = 'image/png';
    } else if (!fileData.startsWith('data:')) {
      // Raw base64 string
      mimeType = fileName?.endsWith('.pdf') ? 'application/pdf' : 'image/jpeg';
    } else {
      return NextResponse.json(
        { error: 'Unsupported file type. Please upload a PDF, PNG, JPG, or JPEG document.' },
        { status: 400 }
      );
    }

    // Call server-side extraction service
    const extractedData = await extractMedicalReportData(fileData, mimeType, language);

    return NextResponse.json(extractedData);

  } catch (err) {
    console.error("Error in Extract Report Route:", err);
    return NextResponse.json(
      { error: 'AmmaSakhi AI was unable to process this document. Please try again with a clearer image or PDF.' },
      { status: 500 }
    );
  }
}
