'use client';

import React from 'react';
import { useMaternalStore } from '@/lib/store/maternalStore';
import { Sparkles, RefreshCw, Eye } from 'lucide-react';
import { Button } from './Button';

export function DemoBanner() {
  const { isDemoMode, toggleDemoMode } = useMaternalStore();

  if (!isDemoMode) {
    return (
      <div className="bg-slate-100 border-b border-slate-200 py-1.5 px-4 text-xs flex items-center justify-between text-slate-600 font-medium">
        <span>Clean Data Mode — Custom Entry</span>
        <button
          onClick={toggleDemoMode}
          className="text-rose-600 font-bold hover:underline flex items-center gap-1 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Load Fictional Demo Mode (Anitha)</span>
        </button>
      </div>
    );
  }

  return (
    <div className="bg-amber-100/90 border-b border-amber-300 py-2 px-4 text-amber-950 text-xs font-semibold flex flex-col sm:flex-row items-center justify-between gap-2 shadow-inner">
      <div className="flex items-center gap-2">
        <span className="px-2 py-0.5 rounded bg-amber-600 text-white text-[10px] font-black uppercase tracking-wider">
          Demo Mode — Fictional Data
        </span>
        <span>Viewing sample profile for <strong>Anitha</strong> (26 yrs, 28 weeks gestation).</span>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={toggleDemoMode}
          className="text-rose-800 hover:text-rose-950 underline text-xs font-bold flex items-center gap-1 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Remove / Switch to Custom Data</span>
        </button>
      </div>
    </div>
  );
}
