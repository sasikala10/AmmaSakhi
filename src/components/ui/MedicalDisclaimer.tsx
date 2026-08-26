'use client';

import React from 'react';
import { ShieldCheck, Stethoscope } from 'lucide-react';

interface MedicalDisclaimerProps {
  compact?: boolean;
  className?: string;
}

export function MedicalDisclaimer({ compact = false, className = '' }: MedicalDisclaimerProps) {
  if (compact) {
    return (
      <div className={`inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium ${className}`}>
        <Stethoscope className="w-4 h-4 text-purple-600 shrink-0" />
        <span><strong>AI ASSISTS — DOCTORS DECIDE:</strong> Educational & decision support only.</span>
      </div>
    );
  }

  return (
    <div className={`p-4 rounded-2xl bg-amber-50/90 border border-amber-200 text-amber-950 text-xs sm:text-sm font-medium flex items-start gap-3 shadow-sm ${className}`}>
      <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
      <div>
        <strong className="font-bold text-amber-900 block mb-0.5">Medical Safety Disclaimer & Principle:</strong>
        AmmaSakhi provides educational and decision-support information. It does not diagnose medical conditions, prescribe treatment, or replace professional medical advice.
      </div>
    </div>
  );
}
