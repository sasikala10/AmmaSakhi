'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';
import { 
  Heart, 
  Sparkles, 
  Stethoscope, 
  FileText, 
  LineChart, 
  Globe2, 
  ShieldCheck, 
  ArrowRight, 
  Baby, 
  Activity, 
  CheckCircle2,
  Apple,
  Award,
  ChevronDown,
  Lock,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { MedicalDisclaimer } from '@/components/ui/MedicalDisclaimer';

export default function LandingPage() {
  const { t } = useLanguage();

  const journeySteps = [
    { title: "Pregnancy", desc: "Gestational tracking & fetal growth comparison", color: "from-rose-500 to-pink-500", icon: Baby },
    { title: "Delivery", desc: "Hospital bag checklist & labor preparedness", color: "from-pink-500 to-purple-500", icon: Activity },
    { title: "Postpartum", desc: "Healing milestones & mental wellness screening", color: "from-purple-500 to-indigo-500", icon: Heart },
    { title: "Breastfeeding", desc: "Latching guidance & lactation nutrition", color: "from-indigo-500 to-teal-500", icon: Sparkles },
    { title: "Nutrition", desc: "Trimester-specific Indian diet & iron plans", color: "from-teal-500 to-emerald-500", icon: Apple },
    { title: "Recovery", desc: "Safe pelvic floor & physical rehab routines", color: "from-emerald-500 to-rose-500", icon: ShieldCheck },
  ];

  const aiFeatures = [
    { title: "AI Medical Report Understanding", desc: "Upload blood tests, ultrasound scans, or prescriptions for instant OCR extraction & plain language breakdown.", icon: FileText, color: "text-rose-500" },
    { title: "Maternal Health Timeline", desc: "Organized chronological timeline of logged vitals, symptoms, visits, and milestones.", icon: LineChart, color: "text-purple-500" },
    { title: "Health Trend Monitoring", desc: "Interactive visual charts tracking Blood Pressure, Hemoglobin, Weight, and Blood Sugar over gestational weeks.", icon: Activity, color: "text-teal-500" },
    { title: "AI Maternal Assistant", desc: "24/7 compassionate care assistant with medical safety guardrails answering maternal wellness queries.", icon: Sparkles, color: "text-amber-500" },
    { title: "Nutrition Support", desc: "Trimester-specific meal planning, iron/folic acid foods, and hydration targets.", icon: Apple, color: "text-emerald-500" },
    { title: "Breastfeeding Education", desc: "Latching guidance, milk storage rules, colostrum education, and lactation troubleshooting.", icon: Heart, color: "text-pink-500" },
    { title: "Postpartum Recovery", desc: "Post-delivery healing milestones, pelvic floor rehabilitation, and postpartum blues screening.", icon: ShieldCheck, color: "text-indigo-500" },
    { title: "Multilingual Support", desc: "Full application interface and AI care assistance in English, Telugu (తెలుగు), and Tamil (தமிழ்).", icon: Globe2, color: "text-blue-500" },
  ];

  return (
    <div className="space-y-20 pb-16 overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 bg-gradient-to-b from-rose-50/80 via-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <Badge variant="rose" className="mb-6 shadow-sm">
            <Sparkles className="w-4 h-4 text-rose-600 animate-pulse" />
            <span>{t.tagline}</span>
          </Badge>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-slate-900 tracking-tight max-w-4xl mx-auto leading-tight mb-6">
            AmmaSakhi <br />
            <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
              AI-Powered Care for Every Stage of Motherhood
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
            Supporting mothers from pregnancy through postpartum recovery with intelligent health organization, educational support, and professional decision support.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-12">
            <Link href="/register" className="w-full sm:w-auto">
              <Button variant="primary" size="lg" className="w-full" icon={<ArrowRight className="w-5 h-5" />}>
                <span>Get Started</span>
              </Button>
            </Link>

            <Link href="/dashboard" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full">
                <span>Explore AmmaSakhi</span>
              </Button>
            </Link>
          </div>

          <MedicalDisclaimer compact className="justify-center" />

        </div>
      </section>

      {/* Maternal Journey Pipeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-rose-600">The Continuous Motherhood Care Continuum</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            Supported at Every Milestone
          </h2>
        </div>

        {/* Visually Attractive Journey Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 relative">
          {journeySteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white border border-rose-100/80 shadow-md text-center space-y-3 relative group hover:-translate-y-1 transition-all"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${step.color} text-white flex items-center justify-center mx-auto shadow-md`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-[10px] font-bold text-rose-600 uppercase tracking-wider">Step 0{idx + 1}</div>
                <h3 className="font-bold text-slate-900 text-base">{step.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
                {idx < journeySteps.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-rose-400 font-bold text-lg">
                    ↓
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* AI Features Grid (8 Cards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-purple-600">Comprehensive AI Capabilities</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            Everything You Need for Safe Maternal Wellness
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {aiFeatures.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white border border-rose-100 shadow-md hover:shadow-xl transition-all space-y-3"
              >
                <div className={`w-10 h-10 rounded-2xl bg-slate-100 ${feat.color} flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">{feat.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Human + AI Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white shadow-2xl space-y-6 text-center max-w-4xl mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-purple-500/20 text-purple-300 flex items-center justify-center mx-auto border border-purple-500/30">
            <Stethoscope className="w-7 h-7" />
          </div>

          <Badge variant="purple" className="bg-purple-900/60 text-purple-200 border-purple-700 mx-auto">
            Human + AI Safety Principle
          </Badge>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            AI ASSISTS — DOCTORS DECIDE
          </h2>

          <p className="text-slate-300 text-base leading-relaxed max-w-2xl mx-auto">
            AmmaSakhi supports mothers and healthcare professionals by organizing records, visualizing trends, and providing educational insights. <strong>AmmaSakhi never diagnoses medical conditions, alters prescriptions, or replaces qualified healthcare professionals.</strong>
          </p>

          <div className="pt-4 flex items-center justify-center gap-2 text-xs text-purple-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Built for Clinical Collaboration & Patient Empowerment</span>
          </div>
        </div>
      </section>

    </div>
  );
}
