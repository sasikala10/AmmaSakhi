'use client';

import React from 'react';
import Link from 'next/link';
import { useMaternalStore } from '@/lib/store/maternalStore';
import { useLanguage } from '@/lib/i18n';
import { calculateGestationalInfo, checkHealthFlags } from '@/lib/utils/gestational';
import { 
  Baby, 
  Activity, 
  Sparkles, 
  Calendar, 
  ArrowRight, 
  Heart, 
  FileText, 
  LineChart, 
  AlertTriangle,
  User,
  PlusCircle,
  Thermometer
} from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { MedicalDisclaimer } from '@/components/ui/MedicalDisclaimer';

export default function DashboardShellPage() {
  const { t } = useLanguage();
  const { profile, pregnancy, healthRecords, isDemoMode } = useMaternalStore();

  const gestCalc = calculateGestationalInfo(
    pregnancy.expectedDeliveryDate,
    pregnancy.manualWeek
  );

  // Latest health record entry
  const latestRecord = healthRecords.length > 0 ? healthRecords[healthRecords.length - 1] : null;

  // Simple health awareness flags
  const healthFlags = latestRecord ? checkHealthFlags({
    systolicBp: latestRecord.systolicBp,
    diastolicBp: latestRecord.diastolicBp,
    hemoglobin: latestRecord.hemoglobin,
    bloodGlucose: latestRecord.bloodGlucose,
  }) : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Welcome Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-rose-500 via-pink-600 to-purple-600 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <Badge variant="purple" className="bg-white/20 text-white border-white/30">
            {isDemoMode ? 'Demo Mode — Fictional Profile (Anitha)' : 'Mother Care Portal'}
          </Badge>
          <h1 className="text-3xl font-black tracking-tight">Welcome back, {profile.name}!</h1>
          <p className="text-rose-100 text-sm">
            Current Stage: <strong className="text-white font-bold">{gestCalc.trimester} (Week {gestCalc.estimatedWeek} of 40)</strong>.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/tracker">
            <Button variant="outline" size="md" className="bg-white/10 hover:bg-white/20 text-white border-white/30">
              <span>View Week Details</span>
            </Button>
          </Link>
          <Link href="/profile">
            <Button variant="secondary" size="md" icon={<User className="w-4 h-4 text-rose-300" />}>
              <span>Edit Profile</span>
            </Button>
          </Link>
        </div>
      </div>

      <MedicalDisclaimer />

      {/* Simple Data Awareness Flags Alert */}
      {healthFlags.length > 0 && (
        <div className="space-y-2">
          {healthFlags.map((flag, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs sm:text-sm font-semibold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{flag.message}</span>
            </div>
          ))}
        </div>
      )}

      {/* Grid of Actual Saved Data Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Card 1: Pregnancy Status */}
        <Card hoverable className="space-y-4">
          <CardHeader
            title="Pregnancy Status"
            subtitle={`Week ${gestCalc.estimatedWeek} of 40`}
            action={<Badge variant="rose">{gestCalc.trimester}</Badge>}
          />
          <div className="space-y-3 text-sm text-slate-700">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <span className="text-xs text-slate-500">Expected Delivery Date:</span>
              <span className="font-bold text-slate-900">
                {gestCalc.formattedDueDate ? gestCalc.formattedDueDate : 'Not recorded'}
              </span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <span className="text-xs text-slate-500">Estimated Progress:</span>
              <span className="font-bold text-rose-600">{gestCalc.progressPercent}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-500">Approx. Days Remaining:</span>
              <span className="font-bold text-slate-900">
                {gestCalc.daysRemaining !== null ? `${gestCalc.daysRemaining} Days` : 'Not recorded'}
              </span>
            </div>
          </div>
          <Link href="/tracker" className="block pt-2 text-xs font-bold text-rose-600 hover:underline flex items-center gap-1">
            <span>Open Stage Tracker</span> <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </Card>

        {/* Card 2: Health Overview */}
        <Card hoverable className="space-y-4">
          <CardHeader
            title="Health Overview"
            subtitle="Latest available logged vitals"
            action={<Badge variant={latestRecord ? 'emerald' : 'slate'}>{latestRecord ? 'Recorded' : 'No Data'}</Badge>}
          />
          <div className="space-y-3 text-sm text-slate-700">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <span className="text-xs text-slate-500">Blood Pressure:</span>
              <span className="font-bold text-slate-900">
                {latestRecord?.systolicBp && latestRecord?.diastolicBp
                  ? `${latestRecord.systolicBp}/${latestRecord.diastolicBp} mmHg`
                  : 'Not recorded'}
              </span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <span className="text-xs text-slate-500">Hemoglobin (Hb):</span>
              <span className="font-bold text-slate-900">
                {latestRecord?.hemoglobin ? `${latestRecord.hemoglobin} g/dL` : 'Not recorded'}
              </span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <span className="text-xs text-slate-500">Blood Glucose:</span>
              <span className="font-bold text-slate-900">
                {latestRecord?.bloodGlucose ? `${latestRecord.bloodGlucose} mg/dL` : 'Not recorded'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-500">Weight:</span>
              <span className="font-bold text-slate-900">
                {latestRecord?.weightKg ? `${latestRecord.weightKg} kg` : 'Not recorded'}
              </span>
            </div>
          </div>
          <Link href="/timeline" className="block pt-2 text-xs font-bold text-rose-600 hover:underline flex items-center gap-1">
            <span>View Timeline & Recharts Trends</span> <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </Card>

        {/* Card 3: Maternal Profile Summary */}
        <Card hoverable className="space-y-4">
          <CardHeader title="Maternal Profile Baseline" subtitle="Saved profile settings" />
          <div className="space-y-2 text-xs text-slate-700">
            <div className="flex justify-between border-b border-slate-100 pb-1.5">
              <span className="text-slate-500">Age:</span>
              <span className="font-bold">{profile.age ? `${profile.age} years` : 'Not recorded'}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-1.5">
              <span className="text-slate-500">Blood Group:</span>
              <span className="font-bold">{profile.bloodGroup || 'Not recorded'}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-1.5">
              <span className="text-slate-500">Dietary Preference:</span>
              <span className="font-bold">{profile.dietaryPreference || 'Not recorded'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Allergies / Conditions:</span>
              <span className="font-bold">{profile.allergies || profile.existingConditions || 'None reported'}</span>
            </div>
          </div>
          <Link href="/profile" className="block pt-2 text-xs font-bold text-rose-600 hover:underline flex items-center gap-1">
            <span>Edit Maternal Profile</span> <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </Card>

        {/* Card 4: Quick Care Actions */}
        <Card className="space-y-4 md:col-span-2 lg:col-span-3">
          <CardHeader title="Quick Actions" subtitle="Record vitals or manage maternal care" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Link href="/timeline" className="p-4 rounded-2xl bg-slate-50 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 text-center transition-all group">
              <PlusCircle className="w-6 h-6 text-rose-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold text-slate-800 block">Add Health Entry</span>
            </Link>
            <Link href="/timeline" className="p-4 rounded-2xl bg-slate-50 hover:bg-purple-50 border border-slate-200 hover:border-purple-200 text-center transition-all group">
              <Thermometer className="w-6 h-6 text-purple-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold text-slate-800 block">Log Symptoms</span>
            </Link>
            <Link href="/tracker" className="p-4 rounded-2xl bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-200 text-center transition-all group">
              <Baby className="w-6 h-6 text-teal-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold text-slate-800 block">Pregnancy Tracker</span>
            </Link>
            <Link href="/profile" className="p-4 rounded-2xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-200 text-center transition-all group">
              <User className="w-6 h-6 text-emerald-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold text-slate-800 block">Update Profile</span>
            </Link>
          </div>
        </Card>

      </div>

    </div>
  );
}
