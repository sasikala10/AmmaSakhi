'use client';

import React, { useState } from 'react';
import { useMaternalStore } from '@/lib/store/maternalStore';
import { useLanguage } from '@/lib/i18n';
import { calculateGestationalInfo } from '@/lib/utils/gestational';
import { 
  Baby, 
  Calendar, 
  CheckSquare, 
  Heart, 
  Sparkles, 
  Apple, 
  ShieldCheck, 
  Activity,
  Clock,
  BookOpen,
  Info
} from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { MedicalDisclaimer } from '@/components/ui/MedicalDisclaimer';

export default function TrackerPage() {
  const { t } = useLanguage();
  const { profile, pregnancy, isDemoMode } = useMaternalStore();

  const gestCalc = calculateGestationalInfo(
    pregnancy.expectedDeliveryDate,
    pregnancy.manualWeek
  );

  const [activeStage, setActiveStage] = useState<'PREGNANCY' | 'DELIVERY' | 'POSTPARTUM' | 'BREASTFEEDING' | 'RECOVERY'>(
    (pregnancy.status as any) || 'PREGNANCY'
  );

  // Baby size comparison lookup
  const getBabySizeInfo = (week: number) => {
    if (week <= 8) return { fruit: "Raspberry 🍓", weight: "1 gram", length: "1.6 cm", desc: "Baby's heart is beating and early brain structures form." };
    if (week <= 14) return { fruit: "Lemon 🍋", weight: "45 grams", length: "8.7 cm", desc: "Fingerprints form and baby makes subtle facial movements." };
    if (week <= 20) return { fruit: "Banana 🍌", weight: "300 grams", length: "25 cm", desc: "Gentle fetal movements (quickening) felt by mother!" };
    if (week <= 28) return { fruit: "Cantaloupe Melon 🍈", weight: "750 grams", length: "35 cm", desc: "Baby opens eyes and responds to external sounds and voices." };
    if (week <= 36) return { fruit: "Pineapple 🍍", weight: "2.3 kg", length: "46 cm", desc: "Lungs mature and baby accumulates healthy fat layers." };
    return { fruit: "Watermelon 🍉", weight: "3.2 kg", length: "50 cm", desc: "Full term! Baby prepares for labor & birth." };
  };

  const babyInfo = getBabySizeInfo(gestCalc.estimatedWeek);

  const educationalMilestones = [
    {
      trimester: "1st Trimester (Weeks 1 - 13)",
      badge: "Early Development",
      items: [
        "Fetal neural tube closes and heart rhythm begins.",
        "Maternal hormonal shifts; morning nausea may occur.",
        "Routine early ultrasound screening & baseline blood test."
      ]
    },
    {
      trimester: "2nd Trimester (Weeks 14 - 27)",
      badge: "Growth & Movement",
      items: [
        "First noticeable fetal kicks felt around weeks 18–22.",
        "Mid-pregnancy anomaly ultrasound scan around week 20.",
        "Increased blood volume; iron intake supports maternal energy."
      ]
    },
    {
      trimester: "3rd Trimester (Weeks 28 - 40)",
      badge: "Preparation & Labor",
      items: [
        "Rapid fetal brain & lung maturation.",
        "Regular monitoring of blood pressure & kick counts.",
        "Packing hospital admission bag & birth plan discussions."
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-rose-100 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold mb-2">
            <Baby className="w-4 h-4 text-rose-600" />
            <span>Maternal Stage Tracker</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900">Pregnancy & Milestone Journey</h1>
          <p className="text-slate-600 text-sm mt-1">Tracking {profile.name}'s pregnancy progress.</p>
        </div>

        {/* Stage Selector Pills */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 text-xs font-bold">
          {(['PREGNANCY', 'DELIVERY', 'POSTPARTUM', 'BREASTFEEDING', 'RECOVERY'] as const).map((stg) => (
            <button
              key={stg}
              onClick={() => setActiveStage(stg)}
              className={`px-3.5 py-2 rounded-xl transition-all ${
                activeStage === stg
                  ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              {t.stages[stg]}
            </button>
          ))}
        </div>
      </div>

      <MedicalDisclaimer />

      {/* Main Pregnancy Progress Component */}
      <div className="p-8 rounded-3xl bg-gradient-to-br from-rose-500 via-pink-600 to-purple-600 text-white shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-rose-200">Estimated Pregnancy Progress</span>
            <h2 className="text-3xl sm:text-4xl font-black mt-1">Week {gestCalc.estimatedWeek} / 40</h2>
            <p className="text-rose-100 text-sm mt-0.5">{gestCalc.trimester}</p>
          </div>
          
          <div className="px-5 py-3 rounded-2xl bg-white/20 backdrop-blur-md border border-white/20 flex items-center gap-3">
            <Apple className="w-8 h-8 text-amber-300 animate-bounce shrink-0" />
            <div>
              <div className="text-xs text-rose-100 font-semibold">{t.tracker.babySize}</div>
              <div className="text-lg font-black text-white">{babyInfo.fruit}</div>
            </div>
          </div>
        </div>

        {/* Visual Progress Bar Component */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold text-rose-200">
            <span>Week 1</span>
            <span>{gestCalc.progressPercent}% Completed</span>
            <span>Week 40</span>
          </div>

          <div className="w-full h-4 bg-white/25 rounded-full overflow-hidden p-0.5 border border-white/20">
            <div
              className="h-full bg-gradient-to-r from-amber-300 via-amber-200 to-white rounded-full transition-all duration-500"
              style={{ width: `${gestCalc.progressPercent}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs text-rose-100 border-t border-white/20">
          <div>
            <strong className="block text-white">Expected Due Date:</strong>
            {gestCalc.formattedDueDate ? gestCalc.formattedDueDate : 'Not provided in profile'}
          </div>
          <div>
            <strong className="block text-white">Approximate Days Remaining:</strong>
            {gestCalc.daysRemaining !== null ? `${gestCalc.daysRemaining} Days` : 'N/A'}
          </div>
          <div>
            <strong className="block text-white">Fetal Size Stats:</strong>
            ~{babyInfo.weight}, length ~{babyInfo.length}
          </div>
        </div>
      </div>

      {/* Educational Milestone Timeline Section */}
      <Card className="space-y-6">
        <CardHeader
          title="Educational Pregnancy Milestones"
          subtitle="General guide across pregnancy trimesters (Educational — Not clinical diagnosis)"
          action={<BookOpen className="w-5 h-5 text-rose-500" />}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {educationalMilestones.map((ms, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-rose-50/50 border border-rose-100 space-y-3"
            >
              <Badge variant={idx === 1 ? 'rose' : 'slate'}>{ms.badge}</Badge>
              <h3 className="font-bold text-slate-900 text-base">{ms.trimester}</h3>
              <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
                {ms.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>

    </div>
  );
}
