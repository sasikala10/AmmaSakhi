'use client';

import React, { useState } from 'react';
import { useMaternalStore } from '@/lib/store/maternalStore';
import { useLanguage } from '@/lib/i18n';
import { 
  Stethoscope, 
  Users, 
  AlertTriangle, 
  CheckCircle2, 
  FileText, 
  Sparkles, 
  Clock, 
  ShieldCheck,
  Activity,
  FileCheck,
  TrendingUp,
  HelpCircle,
  Award
} from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MedicalDisclaimer } from '@/components/ui/MedicalDisclaimer';

interface Patient {
  id: string;
  name: string;
  age: number;
  stage: string;
  gestationalWeek: number;
  riskLevel: 'LOW' | 'MODERATE' | 'HIGH';
  lastBp: string;
  lastHb: number;
  lastVisit: string;
  flaggedAlert?: string;
  isDemo?: boolean;
}

export default function DoctorDashboardPage() {
  const { t } = useLanguage();
  const { isDemoMode, healthRecords, symptomRecords, medicalReports } = useMaternalStore();

  const [patients] = useState<Patient[]>([
    {
      id: 'p1',
      name: 'Anitha (Demo Mode — Fictional)',
      age: 26,
      stage: 'PREGNANCY',
      gestationalWeek: 28,
      riskLevel: 'HIGH',
      lastBp: '124/82',
      lastHb: 10.8,
      lastVisit: '2026-08-25',
      flaggedAlert: 'Anemia Alert: Hb 10.8 g/dL below target 11.0 g/dL',
      isDemo: true
    },
    {
      id: 'p2',
      name: 'Ananya Sharma',
      age: 24,
      stage: 'PREGNANCY',
      gestationalWeek: 24,
      riskLevel: 'MODERATE',
      lastBp: '122/80',
      lastHb: 9.5,
      lastVisit: '2026-08-20',
      flaggedAlert: 'Anemia Alert: Hb 9.5 g/dL (Target >= 11.0 g/dL)'
    },
    {
      id: 'p3',
      name: 'Lakshmi Devi',
      age: 28,
      stage: 'PREGNANCY',
      gestationalWeek: 28,
      riskLevel: 'MODERATE',
      lastBp: '138/88',
      lastHb: 11.5,
      lastVisit: '2026-08-22',
      flaggedAlert: 'Elevated BP: 138/88 mmHg near preeclampsia threshold'
    },
    {
      id: 'p4',
      name: 'Kavitha Ramachandran',
      age: 31,
      stage: 'POSTPARTUM',
      gestationalWeek: 38,
      riskLevel: 'LOW',
      lastBp: '118/76',
      lastHb: 12.2,
      lastVisit: '2026-08-18',
    }
  ]);

  const [selectedPatient, setSelectedPatient] = useState<Patient>(patients[0]);
  const [sbarSummary, setSbarSummary] = useState<any>({
    situation: "Anitha, 26yo Primigravida at 28 weeks gestation (3rd Trimester).",
    background: "History of mild thyroid history. Mother confirmed medical report extraction on 2026-08-20.",
    assessment: "Hemoglobin recorded at 10.8 g/dL (mild anemia indicator). BP stable at 124/82 mmHg. Patient logged mild evening ankle edema.",
    recommendations: "Questions or considerations for the healthcare professional:\n1. Consider evaluating oral iron supplementation adjustment.\n2. Recheck CBC in 2-3 weeks.\n3. Advise continued hydration and dietary protein."
  });
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [doctorNotes, setDoctorNotes] = useState('');
  const [verificationStatus, setVerificationStatus] = useState<'PENDING' | 'VERIFIED' | 'NEEDS_CLARIFICATION'>('PENDING');

  const generateSbar = async (pt: Patient) => {
    setSelectedPatient(pt);
    setLoadingSummary(true);
    setVerificationStatus('PENDING');
    try {
      const res = await fetch('/api/ai/summarize-patient', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientName: pt.name,
          gestationalWeek: pt.gestationalWeek,
          vitalsHistory: [{ bp: pt.lastBp, hb: pt.lastHb }],
          symptoms: [pt.flaggedAlert || 'Routine Checkup']
        })
      });
      const data = await res.json();
      setSbarSummary(data);
    } catch (err) {
      console.error("Failed to generate SBAR", err);
    } finally {
      setLoadingSummary(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Purpose Banner */}
      <div className="p-4 rounded-2xl bg-purple-900 text-white text-xs sm:text-sm font-bold flex items-center justify-between gap-4 shadow-md">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400 shrink-0" />
          <span><strong>DOCTOR REVIEW PRINCIPLE:</strong> AI organizes information. Healthcare professionals make clinical decisions.</span>
        </div>
        {selectedPatient.isDemo && (
          <Badge variant="amber" className="bg-amber-500 text-slate-950 font-black">
            DEMO DATA — FICTIONAL
          </Badge>
        )}
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-purple-100 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-900 text-xs font-bold mb-2">
            <Stethoscope className="w-4 h-4 text-purple-600" />
            <span>Healthcare Professional Review Portal</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900">{t.doctor.title}</h1>
          <p className="text-slate-600 text-sm mt-1">{t.doctor.subtitle}</p>
        </div>

        <div className="flex items-center gap-3 bg-purple-50 border border-purple-200 px-4 py-3 rounded-2xl">
          <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold">
            DR
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900">Dr. Sunitha Reddy, MD</div>
            <div className="text-xs text-purple-700">Senior Obstetrician & Gynecologist</div>
          </div>
        </div>
      </div>

      <MedicalDisclaimer />

      {/* 4 Required Doctor Dashboard Shell Placeholder Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1: Mothers */}
        <Card hoverable className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Mothers Roster</span>
            <Users className="w-5 h-5 text-purple-600" />
          </div>
          <div className="text-3xl font-black text-slate-900">{patients.length}</div>
          <p className="text-xs text-slate-500">Active pregnant & postpartum patients</p>
        </Card>

        {/* Card 2: Pending Reviews */}
        <Card hoverable className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Pending Reviews</span>
            <Clock className="w-5 h-5 text-amber-500" />
          </div>
          <div className="text-3xl font-black text-amber-600">3</div>
          <p className="text-xs text-slate-500">Lab reports awaiting doctor approval</p>
        </Card>

        {/* Card 3: Recent Reports */}
        <Card hoverable className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Recent Reports</span>
            <FileText className="w-5 h-5 text-teal-600" />
          </div>
          <div className="text-3xl font-black text-slate-900">12</div>
          <p className="text-xs text-slate-500">Uploaded CBC, GTT & Scans this week</p>
        </Card>

        {/* Card 4: Flagged Patterns */}
        <Card hoverable className="space-y-2 bg-rose-50/50 border-rose-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-800">Flagged Patterns</span>
            <AlertTriangle className="w-5 h-5 text-rose-600" />
          </div>
          <div className="text-3xl font-black text-rose-600">2</div>
          <p className="text-xs text-rose-800 font-medium">Anemia (Hb &lt; 11) & Elevated BP flags</p>
        </Card>

      </div>

      {/* Roster Column & SBAR Synthesizer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Roster Column */}
        <div className="p-6 rounded-3xl bg-white border border-purple-100 shadow-md space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-600" />
              <span>{t.doctor.patientList}</span>
            </h3>
            <Badge variant="rose">
              {patients.filter(p => p.riskLevel !== 'LOW').length} High/Mod Risk
            </Badge>
          </div>

          <div className="space-y-3">
            {patients.map((pt) => {
              const isSelected = selectedPatient.id === pt.id;
              return (
                <div
                  key={pt.id}
                  onClick={() => generateSbar(pt)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-purple-50 border-purple-300 shadow-md'
                      : 'bg-white border-slate-200 hover:border-purple-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-900 text-sm">{pt.name} ({pt.age}y)</span>
                    {pt.isDemo && <Badge variant="amber">DEMO</Badge>}
                  </div>

                  <div className="text-xs text-slate-500 space-y-0.5">
                    <div>{pt.stage} • Week {pt.gestationalWeek}</div>
                    <div>Last BP: {pt.lastBp} | Hb: {pt.lastHb} g/dL</div>
                  </div>

                  {pt.flaggedAlert && (
                    <div className="mt-2 text-[11px] font-semibold text-rose-700 bg-rose-50 p-2 rounded-xl border border-rose-100 flex items-start gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{pt.flaggedAlert}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* AI SBAR Summary & Clinical Verification Column */}
        <div className="lg:col-span-2 p-8 rounded-3xl bg-white border border-purple-100 shadow-xl space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-purple-600">Selected Patient Review</span>
              <h2 className="text-2xl font-bold text-slate-900">{selectedPatient.name}</h2>
              <p className="text-xs text-slate-500 mt-1">Week {selectedPatient.gestationalWeek} Gestation | Last check-in: {selectedPatient.lastVisit}</p>
            </div>

            <div className="flex items-center gap-2">
              {verificationStatus === 'VERIFIED' && (
                <Badge variant="emerald">DOCTOR VERIFIED</Badge>
              )}
              {verificationStatus === 'NEEDS_CLARIFICATION' && (
                <Badge variant="amber">NEEDS CLARIFICATION</Badge>
              )}
              {verificationStatus === 'PENDING' && (
                <Badge variant="purple">PENDING REVIEW</Badge>
              )}

              <Button
                onClick={() => generateSbar(selectedPatient)}
                disabled={loadingSummary}
                variant="outline"
                size="sm"
                icon={<Sparkles className="w-4 h-4 text-purple-600" />}
              >
                <span>Regenerate SBAR</span>
              </Button>
            </div>
          </div>

          {/* Chronological Doctor Patient Timeline */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-purple-600" />
              <span>Chronological Patient Timeline View</span>
            </h4>
            <div className="text-xs text-slate-600 space-y-1.5 border-l-2 border-purple-200 pl-4">
              <div><strong>Profile & Stage:</strong> {selectedPatient.stage} (Week {selectedPatient.gestationalWeek})</div>
              <div><strong>Vitals:</strong> BP {selectedPatient.lastBp} mmHg, Hemoglobin {selectedPatient.lastHb} g/dL</div>
              <div><strong>Symptoms:</strong> {selectedPatient.flaggedAlert || 'No acute symptoms reported'}</div>
              <div><strong>Extracted Report Status:</strong> <Badge variant="purple">AI EXTRACTED</Badge> • <Badge variant="emerald">MOTHER CONFIRMED</Badge></div>
            </div>
          </div>

          {/* SBAR Sections */}
          {loadingSummary ? (
            <div className="p-12 text-center text-slate-500 text-sm space-y-3">
              <Sparkles className="w-8 h-8 text-purple-600 animate-spin mx-auto" />
              <p>Synthesizing clinical SBAR summary for {selectedPatient.name}...</p>
            </div>
          ) : sbarSummary ? (
            <div className="space-y-4">
              
              <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-100 space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-900">{t.doctor.situation}</span>
                <p className="text-sm text-slate-800 leading-relaxed font-medium">{sbarSummary.situation}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700">{t.doctor.background}</span>
                <p className="text-sm text-slate-700 leading-relaxed">{sbarSummary.background}</p>
              </div>

              <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-100 space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-900">Assessment / Observations</span>
                <p className="text-sm text-slate-800 leading-relaxed">{sbarSummary.assessment}</p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-900">Questions or Considerations for Healthcare Professional</span>
                <p className="text-sm text-amber-950 leading-relaxed font-medium whitespace-pre-line">{sbarSummary.recommendations}</p>
              </div>

            </div>
          ) : null}

          {/* Doctor Verification Actions */}
          <div className="pt-6 border-t border-slate-100 space-y-4">
            <h4 className="font-bold text-slate-900 text-sm">Doctor Clinical Decision & Notes</h4>

            <textarea
              value={doctorNotes}
              onChange={(e) => setDoctorNotes(e.target.value)}
              placeholder="Enter clinical advice, prescription updates, or follow-up instructions for the patient..."
              className="w-full p-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-purple-500 focus:outline-none text-sm h-28"
            />

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-500 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-purple-600" />
                <span>Verification preserves original report data while marking doctor review status.</span>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  onClick={() => setVerificationStatus('NEEDS_CLARIFICATION')}
                  variant="outline"
                  size="md"
                  icon={<HelpCircle className="w-4 h-4 text-amber-600" />}
                >
                  <span>Needs Clarification</span>
                </Button>

                <Button
                  onClick={() => setVerificationStatus('VERIFIED')}
                  variant="primary"
                  size="md"
                  icon={<CheckCircle2 className="w-4 h-4" />}
                >
                  <span>Mark Doctor Verified</span>
                </Button>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
