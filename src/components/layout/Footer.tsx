'use client';

import React from 'react';
import { useLanguage } from '@/lib/i18n';
import { Heart, ShieldCheck, Stethoscope } from 'lucide-react';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 text-sm mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-rose-500 flex items-center justify-center text-white">
                <Heart className="w-5 h-5 fill-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">{t.appName}</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              {t.tagline}. AmmaSakhi brings AI-assisted maternal tracking, report extractions, and clinical summaries together to support mothers and healthcare providers.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-rose-950/80 border border-rose-800/60 text-rose-300 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-rose-400" />
              <span>{t.motto}</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Maternal Journey</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>{t.journey.pregnancy}</li>
              <li>{t.journey.delivery}</li>
              <li>{t.journey.postpartum}</li>
              <li>{t.journey.breastfeeding}</li>
              <li>{t.journey.nutrition}</li>
              <li>{t.journey.recovery}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Hackathon Platform</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>AI Multimodal Report Extractor</li>
              <li>AmmaSakhi AI Chatbot</li>
              <li>Multilingual (EN, TE, TA)</li>
              <li>Recharts Health Visualizer</li>
              <li>Doctor Clinical Dashboard</li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} AmmaSakhi. Built for Maternal & Neonatal Health.</p>
          <div className="flex flex-wrap items-center gap-4 text-slate-400 text-xs">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Medical Disclaimer</span>
            <span className="hover:text-white cursor-pointer">About AmmaSakhi</span>
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <Stethoscope className="w-4 h-4 text-rose-400" />
            <span>AI ASSISTS — DOCTORS DECIDE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
