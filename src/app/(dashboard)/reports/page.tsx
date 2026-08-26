'use client';

import React, { useState } from 'react';
import { useMaternalStore } from '@/lib/store/maternalStore';
import { useLanguage } from '@/lib/i18n';
import { ExtractedReportData } from '@/lib/ai/aiService';
import { 
  FileText, 
  Upload, 
  Sparkles, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  Stethoscope, 
  FileCheck,
  RefreshCw,
  X,
  Edit3,
  Save,
  Info,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { MedicalDisclaimer } from '@/components/ui/MedicalDisclaimer';

export default function ReportsPage() {
  const { t, language } = useLanguage();
  const { isDemoMode, addMedicalReport, confirmMedicalReport } = useMaternalStore();

  // Workflow step state: UPLOAD -> ANALYZING -> REVIEW -> CONFIRMED
  const [step, setStep] = useState<'UPLOAD' | 'ANALYZING' | 'REVIEW' | 'CONFIRMED'>('UPLOAD');
  const [loadingStage, setLoadingStage] = useState<string>('');
  
  const [fileInput, setFileInput] = useState<File | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [currentReportId, setCurrentReportId] = useState<string | null>(null);

  // Extracted data state (editable before user confirmation)
  const [extractedData, setExtractedData] = useState<ExtractedReportData | null>(null);
  const [editableBpSys, setEditableBpSys] = useState<string>('');
  const [editableBpDia, setEditableBpDia] = useState<string>('');
  const [editableHb, setEditableHb] = useState<string>('');
  const [editableGlucose, setEditableGlucose] = useState<string>('');
  const [editableWeight, setEditableWeight] = useState<string>('');
  const [editableDate, setEditableDate] = useState<string>('');

  const [confirmSuccess, setConfirmSuccess] = useState(false);

  // File selection validation
  const handleFileSelect = (file: File | null) => {
    setErrorMsg('');
    if (!file) return;

    const allowedTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg'];
    if (!allowedTypes.includes(file.type)) {
      setErrorMsg('Unsupported file type. Please upload a PDF, PNG, JPG, or JPEG document.');
      setFileInput(null);
      return;
    }

    const MAX_SIZE = 5 * 1024 * 1024; // 5MB
    if (file.size > MAX_SIZE) {
      setErrorMsg('File size exceeds the 5MB maximum limit. Please upload a smaller file.');
      setFileInput(null);
      return;
    }

    setFileInput(file);
  };

  // Analyze report API caller with visual loading stages
  const handleAnalyzeReport = async (sampleType?: string) => {
    setErrorMsg('');
    setConfirmSuccess(false);
    setStep('ANALYZING');

    setLoadingStage('Upload received...');
    await new Promise((r) => setTimeout(r, 400));
    setLoadingStage('Reading document...');
    await new Promise((r) => setTimeout(r, 400));
    setLoadingStage('Extracting health information...');

    try {
      let payload: any = { language };
      let fileName = 'Uploaded Medical Report';

      if (sampleType) {
        payload.sampleType = sampleType;
        fileName = sampleType === 'anemia_report' ? 'anemia_cbc_report.pdf' : 'bp_scan_report.jpg';
      } else if (fileInput) {
        fileName = fileInput.name;
        const reader = new FileReader();
        const base64Promise = new Promise<string>((resolve) => {
          reader.onload = (e) => resolve(e.target?.result as string);
          reader.readAsDataURL(fileInput);
        });
        const base64 = await base64Promise;
        payload.fileData = base64;
        payload.fileName = fileInput.name;
      } else {
        payload.sampleType = 'anemia_report';
        fileName = 'sample_cbc_report.pdf';
      }

      setLoadingStage('Preparing simple explanation...');

      const res = await fetch('/api/ai/extract-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Extraction failed');
      }

      const data: ExtractedReportData = await res.json();
      setLoadingStage('Ready for review!');
      await new Promise((r) => setTimeout(r, 300));

      setExtractedData(data);
      setEditableBpSys(data.bloodPressure.systolic?.toString() || '');
      setEditableBpDia(data.bloodPressure.diastolic?.toString() || '');
      setEditableHb(data.hemoglobin.value?.toString() || '');
      setEditableGlucose(data.bloodGlucose.value?.toString() || '');
      setEditableWeight(data.weight.value?.toString() || '');
      setEditableDate(data.reportDate || new Date().toISOString().split('T')[0]);

      // Save report in store as PENDING_REVIEW
      const rptId = addMedicalReport({
        filename: fileName,
        reportType: data.reportType,
        uploadDate: new Date().toISOString().split('T')[0],
        reportDate: data.reportDate,
        status: 'PENDING_REVIEW',
        extractedData: data,
      });

      setCurrentReportId(rptId);
      setStep('REVIEW');

    } catch (err: any) {
      console.error("Report Analysis Error:", err);
      setErrorMsg(err.message || 'AmmaSakhi AI was unable to process this document. Please try again.');
      setStep('UPLOAD');
    }
  };

  // Mother confirms extracted values and saves to permanent Health Record
  const handleConfirmAndSave = () => {
    if (!currentReportId) return;

    const sys = editableBpSys ? parseInt(editableBpSys) : null;
    const dia = editableBpDia ? parseInt(editableBpDia) : null;
    const hb = editableHb ? parseFloat(editableHb) : null;
    const glucose = editableGlucose ? parseFloat(editableGlucose) : null;
    const weight = editableWeight ? parseFloat(editableWeight) : null;

    confirmMedicalReport(currentReportId, {
      systolicBp: sys,
      diastolicBp: dia,
      hemoglobin: hb,
      bloodGlucose: glucose,
      weightKg: weight,
      reportDate: editableDate,
    });

    setConfirmSuccess(true);
    setStep('CONFIRMED');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="border-b border-rose-100 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold mb-2">
          <Sparkles className="w-4 h-4 text-rose-600 animate-pulse" />
          <span>Multimodal Document Understanding</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900">Understand Your Medical Report</h1>
        <p className="text-slate-600 text-sm mt-1">Upload a medical report and AmmaSakhi will help organize and explain the information in simple language.</p>
      </div>

      <MedicalDisclaimer />

      {/* Visual Workflow Flow Indicator */}
      <div className="flex items-center justify-between max-w-3xl mx-auto bg-white p-3 rounded-2xl border border-rose-100 shadow-sm text-xs font-bold">
        {[
          { key: 'UPLOAD', label: '1. Upload Report' },
          { key: 'ANALYZING', label: '2. AI Reading' },
          { key: 'REVIEW', label: '3. Review & Edit' },
          { key: 'CONFIRMED', label: '4. Confirmed & Saved' },
        ].map((s, idx) => (
          <div key={s.key} className="flex items-center gap-2">
            <span className={`px-3 py-1.5 rounded-xl ${step === s.key ? 'bg-rose-600 text-white shadow-sm' : 'bg-slate-100 text-slate-500'}`}>
              {s.label}
            </span>
            {idx < 3 && <span className="text-slate-300">→</span>}
          </div>
        ))}
      </div>

      {/* Error Alert */}
      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-sm font-semibold flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            <span>{errorMsg}</span>
          </div>
          <button onClick={() => setErrorMsg('')} className="text-rose-700 font-bold hover:underline text-xs">Dismiss</button>
        </div>
      )}

      {/* STEP 1: Upload Card & Fictional Demo Loader */}
      {step === 'UPLOAD' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* File Upload Box */}
          <Card className="space-y-6 flex flex-col justify-between">
            <div>
              <CardHeader title="Upload PDF or Image" subtitle="Max 5MB (PDF, PNG, JPG, JPEG)" />

              <div className="border-2 border-dashed border-rose-200 rounded-2xl p-6 text-center hover:bg-rose-50/50 transition-colors relative">
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/jpg,application/pdf"
                  onChange={(e) => handleFileSelect(e.target.files?.[0] || null)}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <Upload className="w-10 h-10 text-rose-400 mx-auto mb-2" />
                <span className="text-xs font-semibold text-slate-700 block">
                  {fileInput ? fileInput.name : "Click or drag & drop medical document"}
                </span>
                {fileInput && (
                  <div className="mt-2 flex items-center justify-center gap-2 text-[11px] text-slate-500">
                    <span>({(fileInput.size / (1024 * 1024)).toFixed(2)} MB)</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); setFileInput(null); }}
                      className="text-rose-600 font-bold hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
            </div>

            <Button
              onClick={() => handleAnalyzeReport()}
              disabled={!fileInput}
              variant="primary"
              size="lg"
              className="w-full"
              icon={<Sparkles className="w-4 h-4" />}
            >
              <span>Analyze Medical Report</span>
            </Button>
          </Card>

          {/* Fictional Demo Report Card for Hackathon Demo */}
          <div className="lg:col-span-2 p-8 rounded-3xl bg-slate-900 text-white shadow-xl space-y-6 flex flex-col justify-between">
            <div>
              <Badge variant="amber" className="bg-amber-900/60 text-amber-300 border-amber-700">
                DEMO DATA — FICTIONAL
              </Badge>
              <h3 className="text-2xl font-bold mt-2 mb-1">Test Pre-built Demo Reports (Anitha)</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                Evaluate Gemini multimodal report extraction instantly using fictional sample data for Anitha.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => handleAnalyzeReport('anemia_report')}
                  className="p-5 rounded-2xl bg-slate-800 border border-slate-700 hover:border-rose-500 text-left transition-all hover:-translate-y-0.5 group"
                >
                  <div className="w-8 h-8 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center mb-2 group-hover:bg-rose-500 group-hover:text-white transition-colors">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="font-bold text-sm text-white mb-1">Demo Report 1: Anemia CBC</div>
                  <div className="text-xs text-slate-400">Fictional Hemoglobin 10.8 g/dL result</div>
                </button>

                <button
                  onClick={() => handleAnalyzeReport('bp_scan')}
                  className="p-5 rounded-2xl bg-slate-800 border border-slate-700 hover:border-purple-500 text-left transition-all hover:-translate-y-0.5 group"
                >
                  <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center mb-2 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="font-bold text-sm text-white mb-1">Demo Report 2: Growth Scan & BP</div>
                  <div className="text-xs text-slate-400">Fictional 138/88 mmHg BP scan</div>
                </button>
              </div>
            </div>

            <div className="text-xs text-slate-400 flex items-center gap-2 pt-4 border-t border-slate-800">
              <Stethoscope className="w-4 h-4 text-rose-400" />
              <span>AI extraction is for organizing and explaining information. It is not a medical diagnosis.</span>
            </div>
          </div>

        </div>
      )}

      {/* STEP 2: Analyzing Loading State */}
      {step === 'ANALYZING' && (
        <Card className="p-12 text-center space-y-4 max-w-lg mx-auto">
          <RefreshCw className="w-10 h-10 text-rose-600 animate-spin mx-auto" />
          <h3 className="text-xl font-bold text-slate-900">AmmaSakhi is carefully reading your report...</h3>
          <p className="text-xs font-semibold text-rose-600 animate-pulse">{loadingStage}</p>
        </Card>
      )}

      {/* STEP 3 & 4: Review Extracted Data & User Verification */}
      {(step === 'REVIEW' || step === 'CONFIRMED') && extractedData && (
        <div className="space-y-8 animate-fade-in">
          
          {/* Header Card */}
          <Card className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-600">Extracted Document Metadata</span>
                <h2 className="text-2xl font-bold text-slate-900">{extractedData.reportType}</h2>
              </div>

              <div className="flex items-center gap-2">
                {step === 'CONFIRMED' ? (
                  <Badge variant="emerald">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Confirmed & Saved to Records
                  </Badge>
                ) : (
                  <Badge variant="amber">
                    <Clock className="w-3.5 h-3.5" /> Pending User Verification
                  </Badge>
                )}
              </div>
            </div>

            {step === 'REVIEW' && (
              <div className="p-4 rounded-2xl bg-rose-50/80 border border-rose-100 text-xs sm:text-sm text-slate-800 font-semibold flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Edit3 className="w-4 h-4 text-rose-600 shrink-0" />
                  <span><strong>Review Extracted Information:</strong> You can edit any value below before saving.</span>
                </div>
              </div>
            )}
          </Card>

          {/* Editable Extracted Vitals Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* BP Card */}
            <Card className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase">Blood Pressure</span>
                {extractedData.bloodPressure.uncertain && <Badge variant="amber">Uncertain</Badge>}
              </div>

              {step === 'REVIEW' ? (
                <div className="grid grid-cols-2 gap-2">
                  <Input label="Systolic" value={editableBpSys} onChange={(e) => setEditableBpSys(e.target.value)} placeholder="120" />
                  <Input label="Diastolic" value={editableBpDia} onChange={(e) => setEditableBpDia(e.target.value)} placeholder="80" />
                </div>
              ) : (
                <div className="text-xl font-bold text-slate-900">
                  {editableBpSys && editableBpDia ? `${editableBpSys}/${editableBpDia} mmHg` : 'Not recorded'}
                </div>
              )}
            </Card>

            {/* Hemoglobin Card */}
            <Card className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase">Hemoglobin</span>
                {extractedData.hemoglobin.uncertain && <Badge variant="amber">Uncertain</Badge>}
              </div>

              {step === 'REVIEW' ? (
                <Input label="Value (g/dL)" type="number" step="0.1" value={editableHb} onChange={(e) => setEditableHb(e.target.value)} placeholder="11.2" />
              ) : (
                <div className="text-xl font-bold text-slate-900">
                  {editableHb ? `${editableHb} g/dL` : 'Not recorded'}
                </div>
              )}
            </Card>

            {/* Blood Glucose Card */}
            <Card className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase">Blood Glucose</span>
                {extractedData.bloodGlucose.uncertain && <Badge variant="amber">Uncertain</Badge>}
              </div>

              {step === 'REVIEW' ? (
                <Input label="Value (mg/dL)" type="number" value={editableGlucose} onChange={(e) => setEditableGlucose(e.target.value)} placeholder="90" />
              ) : (
                <div className="text-xl font-bold text-slate-900">
                  {editableGlucose ? `${editableGlucose} mg/dL` : 'Not recorded'}
                </div>
              )}
            </Card>

            {/* Weight Card */}
            <Card className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase">Weight</span>
                {extractedData.weight.uncertain && <Badge variant="amber">Uncertain</Badge>}
              </div>

              {step === 'REVIEW' ? (
                <Input label="Value (kg)" type="number" step="0.1" value={editableWeight} onChange={(e) => setEditableWeight(e.target.value)} placeholder="64.0" />
              ) : (
                <div className="text-xl font-bold text-slate-900">
                  {editableWeight ? `${editableWeight} kg` : 'Not recorded'}
                </div>
              )}
            </Card>

          </div>

          {/* Other Extracted Laboratory Tests */}
          {extractedData.otherTests.length > 0 && (
            <Card className="space-y-4">
              <CardHeader title="Other Extracted Laboratory Indicators" subtitle="Extracted directly from document text" />
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-600 uppercase text-[11px] tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="p-3">Test Name</th>
                      <th className="p-3">Observed Value</th>
                      <th className="p-3">Reference Range</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {extractedData.otherTests.map((tst, idx) => (
                      <tr key={idx}>
                        <td className="p-3 font-semibold text-slate-900">{tst.name}</td>
                        <td className="p-3 font-bold text-slate-800">{tst.value} {tst.unit}</td>
                        <td className="p-3 text-slate-500">
                          {tst.referenceRange ? tst.referenceRange : 'Reference range not provided in the uploaded report.'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {/* AI Explanation & Items for Professional Review */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <Card className="space-y-3 bg-rose-50/60 border-rose-100">
              <h3 className="font-bold text-rose-950 text-base flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-rose-600" />
                <span>Simple Educational Explanation</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {extractedData.summary}
              </p>
              <div className="text-[11px] text-slate-500 pt-2 border-t border-rose-100">
                Your uploaded report should be discussed with your healthcare professional, especially if you have concerns or symptoms.
              </div>
            </Card>

            <Card className="space-y-3 bg-amber-50/70 border-amber-200">
              <h3 className="font-bold text-amber-950 text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <span>Items to Discuss with Healthcare Professional</span>
              </h3>
              <ul className="list-disc list-inside text-xs sm:text-sm text-amber-900 space-y-1">
                {extractedData.itemsForProfessionalReview.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </Card>

          </div>

          {/* Action Buttons: Confirm & Save */}
          {step === 'REVIEW' && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200">
              <Button onClick={() => setStep('UPLOAD')} variant="outline" size="md">
                <span>Cancel & Start Over</span>
              </Button>

              <Button
                onClick={handleConfirmAndSave}
                variant="primary"
                size="lg"
                icon={<CheckCircle2 className="w-5 h-5" />}
              >
                <span>Confirm & Save to Health Records</span>
              </Button>
            </div>
          )}

          {step === 'CONFIRMED' && (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h3 className="text-lg font-bold text-emerald-950">Report Verified & Saved to Health Records!</h3>
              <p className="text-xs text-emerald-800">
                Extracted values have been added to your permanent health records under source <strong>"Medical report"</strong> and updated in your Health Timeline & Recharts trends.
              </p>

              <div className="pt-2">
                <Button onClick={() => setStep('UPLOAD')} variant="outline" size="sm">
                  <span>Upload Another Report</span>
                </Button>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
