'use client';

import React, { useState } from 'react';
import { useMaternalStore, HealthRecordItem, SymptomRecordItem } from '@/lib/store/maternalStore';
import { useLanguage } from '@/lib/i18n';
import { checkHealthFlags, HealthFlag } from '@/lib/utils/gestational';
import { 
  LineChart as LineChartIcon, 
  PlusCircle, 
  Activity, 
  Heart, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  Save, 
  Thermometer, 
  Tag, 
  FileText,
  Filter
} from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { EmptyState } from '@/components/ui/EmptyState';
import { MedicalDisclaimer } from '@/components/ui/MedicalDisclaimer';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  ReferenceLine
} from 'recharts';

export default function TimelinePage() {
  const { t } = useLanguage();
  const { healthRecords, addHealthRecord, symptomRecords, addSymptomRecord, isDemoMode } = useMaternalStore();

  const [activeTab, setActiveTab] = useState<'records' | 'symptoms' | 'timeline' | 'trends'>('records');
  const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
  const [isSymptomModalOpen, setIsSymptomModalOpen] = useState(false);

  // New Health Record Form
  const [recDate, setRecDate] = useState(new Date().toISOString().split('T')[0]);
  const [recWeek, setRecWeek] = useState('28');
  const [recSystolic, setRecSystolic] = useState('');
  const [recDiastolic, setRecDiastolic] = useState('');
  const [recWeight, setRecWeight] = useState('');
  const [recHb, setRecHb] = useState('');
  const [recGlucose, setRecGlucose] = useState('');
  const [recSource, setRecSource] = useState<'Mother entered' | 'Doctor' | 'Laboratory' | 'Medical report'>('Mother entered');
  const [recNotes, setRecNotes] = useState('');

  // New Symptom Form
  const [symName, setSymName] = useState('Headache');
  const [symSeverity, setSymSeverity] = useState<'MILD' | 'MODERATE' | 'SEVERE'>('MILD');
  const [symDate, setSymDate] = useState(new Date().toISOString().split('T')[0]);
  const [symNotes, setSymNotes] = useState('');

  const [activeFlags, setActiveFlags] = useState<HealthFlag[]>([]);

  const handleSaveHealthRecord = (e: React.FormEvent) => {
    e.preventDefault();
    const sys = recSystolic ? parseInt(recSystolic) : null;
    const dia = recDiastolic ? parseInt(recDiastolic) : null;
    const hb = recHb ? parseFloat(recHb) : null;
    const glucose = recGlucose ? parseFloat(recGlucose) : null;
    const weight = recWeight ? parseFloat(recWeight) : null;

    // Check simple health flags
    const flags = checkHealthFlags({ systolicBp: sys, diastolicBp: dia, hemoglobin: hb, bloodGlucose: glucose });
    setActiveFlags(flags);

    addHealthRecord({
      date: recDate,
      gestationalWeek: parseInt(recWeek) || 28,
      systolicBp: sys,
      diastolicBp: dia,
      weightKg: weight,
      hemoglobin: hb,
      bloodGlucose: glucose,
      source: recSource,
      notes: recNotes,
    });

    setIsRecordModalOpen(false);
  };

  const handleSaveSymptom = (e: React.FormEvent) => {
    e.preventDefault();
    addSymptomRecord({
      symptomName: symName,
      severity: symSeverity,
      date: symDate,
      notes: symNotes,
    });
    setIsSymptomModalOpen(false);
  };

  // Combine records into chronological timeline
  const combinedTimeline = [
    ...healthRecords.map((r) => ({ type: 'record', date: r.date, data: r })),
    ...symptomRecords.map((s) => ({ type: 'symptom', date: s.date, data: s })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-rose-100 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold mb-2">
            <LineChartIcon className="w-4 h-4 text-rose-600" />
            <span>Health Records & Chronological Timeline</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900">Health Records & Symptom Log</h1>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={() => setIsSymptomModalOpen(true)}
            variant="outline"
            size="md"
            icon={<Thermometer className="w-4 h-4 text-purple-600" />}
          >
            <span>Log Symptom</span>
          </Button>

          <Button
            onClick={() => setIsRecordModalOpen(true)}
            variant="primary"
            size="md"
            icon={<PlusCircle className="w-4 h-4" />}
          >
            <span>Add Health Entry</span>
          </Button>
        </div>
      </div>

      <MedicalDisclaimer />

      {/* Simple Health Flags Alert Banner */}
      {activeFlags.length > 0 && (
        <div className="space-y-2">
          {activeFlags.map((flag, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm font-semibold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{flag.message}</span>
            </div>
          ))}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-bold">
        {[
          { key: 'records', label: `Health Records (${healthRecords.length})` },
          { key: 'symptoms', label: `Symptom Log (${symptomRecords.length})` },
          { key: 'timeline', label: `Unified Timeline (${combinedTimeline.length})` },
          { key: 'trends', label: 'Recharts Visual Trends' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`px-4 py-2.5 rounded-xl transition-all ${
              activeTab === tab.key
                ? 'bg-rose-500 text-white shadow-md'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Health Records List */}
      {activeTab === 'records' && (
        <Card className="space-y-4">
          <CardHeader title="Logged Health Metrics" subtitle="Blood Pressure, Weight, Hemoglobin, and Glucose" />

          {healthRecords.length === 0 ? (
            <EmptyState
              title="No health records available yet."
              description="Click 'Add Health Entry' to log blood pressure, weight, or hemoglobin."
              action={
                <Button onClick={() => setIsRecordModalOpen(true)} variant="primary" size="sm">
                  Add First Record
                </Button>
              }
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600 uppercase text-[11px] tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-3">Date</th>
                    <th className="p-3">Week</th>
                    <th className="p-3">Blood Pressure</th>
                    <th className="p-3">Hemoglobin</th>
                    <th className="p-3">Blood Glucose</th>
                    <th className="p-3">Weight</th>
                    <th className="p-3">Source</th>
                    <th className="p-3">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                  {healthRecords.map((rec) => (
                    <tr key={rec.id} className="hover:bg-rose-50/40">
                      <td className="p-3 text-slate-600">{rec.date}</td>
                      <td className="p-3 font-bold">Week {rec.gestationalWeek}</td>
                      <td className="p-3">
                        {rec.systolicBp && rec.diastolicBp ? `${rec.systolicBp}/${rec.diastolicBp} mmHg` : 'Not recorded'}
                      </td>
                      <td className="p-3">{rec.hemoglobin ? `${rec.hemoglobin} g/dL` : 'Not recorded'}</td>
                      <td className="p-3">{rec.bloodGlucose ? `${rec.bloodGlucose} mg/dL` : 'Not recorded'}</td>
                      <td className="p-3">{rec.weightKg ? `${rec.weightKg} kg` : 'Not recorded'}</td>
                      <td className="p-3">
                        <Badge variant="purple">{rec.source}</Badge>
                      </td>
                      <td className="p-3 text-xs text-slate-500">{rec.notes || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      )}

      {/* TAB 2: Symptoms Log */}
      {activeTab === 'symptoms' && (
        <Card className="space-y-4">
          <CardHeader title="Logged Symptoms" subtitle="Headache, Swelling, Fatigue, etc." />

          {symptomRecords.length === 0 ? (
            <EmptyState
              title="No symptoms recorded yet."
              description="Click 'Log Symptom' to record any maternal discomfort."
              action={
                <Button onClick={() => setIsSymptomModalOpen(true)} variant="outline" size="sm">
                  Log First Symptom
                </Button>
              }
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {symptomRecords.map((sym) => (
                <div key={sym.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">{sym.symptomName}</span>
                    <Badge variant={sym.severity === 'SEVERE' ? 'rose' : sym.severity === 'MODERATE' ? 'amber' : 'emerald'}>
                      {sym.severity}
                    </Badge>
                  </div>
                  <div className="text-xs text-slate-500">Date: {sym.date}</div>
                  {sym.notes && <p className="text-xs text-slate-600 bg-white p-2.5 rounded-xl border border-slate-100">{sym.notes}</p>}
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {/* TAB 3: Chronological Unified Timeline */}
      {activeTab === 'timeline' && (
        <Card className="space-y-6">
          <CardHeader title="Chronological Health Timeline" subtitle="Unified timeline of vitals and symptoms" />

          {combinedTimeline.length === 0 ? (
            <EmptyState title="No entries available yet." description="Add health records or symptoms to build your timeline." />
          ) : (
            <div className="relative pl-6 space-y-6 border-l-2 border-rose-200">
              {combinedTimeline.map((item, idx) => (
                <div key={idx} className="relative space-y-1">
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-rose-500 border-4 border-white shadow-sm" />
                  
                  <div className="text-xs font-bold text-rose-600">{item.date}</div>
                  
                  {item.type === 'record' ? (
                    <div className="p-4 rounded-2xl bg-white border border-rose-100 shadow-sm space-y-1">
                      <div className="font-bold text-sm text-slate-900">
                        Health Record Entry (Week {(item.data as HealthRecordItem).gestationalWeek})
                      </div>
                      <div className="text-xs text-slate-600">
                        Source: {(item.data as HealthRecordItem).source} | BP: {(item.data as HealthRecordItem).systolicBp || '-'}/{(item.data as HealthRecordItem).diastolicBp || '-'} mmHg | Hb: {(item.data as HealthRecordItem).hemoglobin || '-'} g/dL
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100 shadow-sm space-y-1">
                      <div className="font-bold text-sm text-purple-950">
                        Symptom Logged: {(item.data as SymptomRecordItem).symptomName} ({(item.data as SymptomRecordItem).severity})
                      </div>
                      {(item.data as SymptomRecordItem).notes && (
                        <p className="text-xs text-slate-600">{(item.data as SymptomRecordItem).notes}</p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {/* TAB 4: Recharts Visual Trends */}
      {activeTab === 'trends' && (
        <div className="space-y-8">
          {healthRecords.length === 0 ? (
            <EmptyState title="No health records available yet." description="Enter blood pressure or weight entries to view trend charts." />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* BP Chart */}
              <Card className="space-y-4">
                <CardHeader title="Blood Pressure Trend (mmHg)" subtitle="Systolic & Diastolic over Gestational Weeks" />
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={healthRecords}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="gestationalWeek" label={{ value: 'Week', position: 'insideBottom', offset: -5 }} />
                      <YAxis domain={[60, 160]} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="systolicBp" name="Systolic BP" stroke="#f43f5e" strokeWidth={3} />
                      <Line type="monotone" dataKey="diastolicBp" name="Diastolic BP" stroke="#8b5cf6" strokeWidth={3} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              {/* Hemoglobin Chart */}
              <Card className="space-y-4">
                <CardHeader title="Hemoglobin Trend (g/dL)" subtitle="Target >= 11.0 g/dL" />
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={healthRecords}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="gestationalWeek" />
                      <YAxis domain={[8, 15]} />
                      <Tooltip />
                      <Line type="monotone" dataKey="hemoglobin" name="Hemoglobin" stroke="#0d9488" strokeWidth={3} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </Card>

            </div>
          )}
        </div>
      )}

      {/* Modal 1: Add Health Entry */}
      <Modal isOpen={isRecordModalOpen} onClose={() => setIsRecordModalOpen(false)} title="Add Health Record Entry">
        <form onSubmit={handleSaveHealthRecord} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Input label="Date *" type="date" value={recDate} onChange={(e) => setRecDate(e.target.value)} required />
            <Input label="Gestational Week *" type="number" min={1} max={42} value={recWeek} onChange={(e) => setRecWeek(e.target.value)} required />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input label="Systolic BP (mmHg)" type="number" placeholder="120" value={recSystolic} onChange={(e) => setRecSystolic(e.target.value)} />
            <Input label="Diastolic BP (mmHg)" type="number" placeholder="80" value={recDiastolic} onChange={(e) => setRecDiastolic(e.target.value)} />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <Input label="Hemoglobin (g/dL)" type="number" step="0.1" placeholder="11.5" value={recHb} onChange={(e) => setRecHb(e.target.value)} />
            <Input label="Blood Glucose (mg/dL)" type="number" placeholder="90" value={recGlucose} onChange={(e) => setRecGlucose(e.target.value)} />
            <Input label="Weight (kg)" type="number" step="0.1" placeholder="64.0" value={recWeight} onChange={(e) => setRecWeight(e.target.value)} />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Source *</label>
            <select
              value={recSource}
              onChange={(e) => setRecSource(e.target.value as any)}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm bg-white text-slate-900 focus:ring-2 focus:ring-rose-500 focus:outline-none"
            >
              <option value="Mother entered">Mother entered</option>
              <option value="Doctor">Doctor</option>
              <option value="Laboratory">Laboratory</option>
              <option value="Medical report">Medical report</option>
            </select>
          </div>

          <Input label="Notes (Optional)" placeholder="Any notes regarding this measurement..." value={recNotes} onChange={(e) => setRecNotes(e.target.value)} />

          <Button type="submit" variant="primary" size="lg" className="w-full">
            <span>Save Health Record</span>
          </Button>
        </form>
      </Modal>

      {/* Modal 2: Log Symptom */}
      <Modal isOpen={isSymptomModalOpen} onClose={() => setIsSymptomModalOpen(false)} title="Log Symptom">
        <form onSubmit={handleSaveSymptom} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Symptom *</label>
            <select
              value={symName}
              onChange={(e) => setSymName(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm bg-white text-slate-900 focus:ring-2 focus:ring-rose-500 focus:outline-none"
            >
              <option value="Headache">Headache</option>
              <option value="Dizziness">Dizziness</option>
              <option value="Nausea">Nausea</option>
              <option value="Swelling">Swelling</option>
              <option value="Fever">Fever</option>
              <option value="Fatigue">Fatigue</option>
              <option value="Abdominal discomfort">Abdominal discomfort</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Severity *</label>
              <select
                value={symSeverity}
                onChange={(e) => setSymSeverity(e.target.value as any)}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm bg-white text-slate-900 focus:ring-2 focus:ring-rose-500 focus:outline-none"
              >
                <option value="MILD">Mild</option>
                <option value="MODERATE">Moderate</option>
                <option value="SEVERE">Severe</option>
              </select>
            </div>

            <Input label="Date *" type="date" value={symDate} onChange={(e) => setSymDate(e.target.value)} required />
          </div>

          <Input label="Notes (Optional)" placeholder="Describe symptoms..." value={symNotes} onChange={(e) => setSymNotes(e.target.value)} />

          <Button type="submit" variant="primary" size="lg" className="w-full">
            <span>Save Symptom Log</span>
          </Button>
        </form>
      </Modal>

    </div>
  );
}
