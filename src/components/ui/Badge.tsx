'use client';

import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'rose' | 'emerald' | 'amber' | 'purple' | 'slate';
  pulse?: boolean;
  className?: string;
}

export function Badge({ children, variant = 'rose', pulse = false, className = '' }: BadgeProps) {
  const variants = {
    rose: "bg-rose-100 text-rose-800 border-rose-200",
    emerald: "bg-emerald-100 text-emerald-800 border-emerald-200",
    amber: "bg-amber-100 text-amber-800 border-amber-200",
    purple: "bg-purple-100 text-purple-900 border-purple-200",
    slate: "bg-slate-100 text-slate-800 border-slate-200",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${
        variants[variant]
      } ${pulse ? 'animate-pulse' : ''} ${className}`}
    >
      {children}
    </span>
  );
}
