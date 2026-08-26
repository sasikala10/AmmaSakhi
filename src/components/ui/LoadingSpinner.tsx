'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';

export function LoadingSpinner({ label = "Loading...", size = "md" }: { label?: string; size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-10 h-10"
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 gap-3 text-slate-500">
      <Loader2 className={`${sizes[size]} text-rose-500 animate-spin`} />
      {label && <span className="text-xs font-semibold text-slate-600">{label}</span>}
    </div>
  );
}
