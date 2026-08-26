'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/lib/i18n';
import { 
  LayoutDashboard, 
  Baby, 
  Activity, 
  FileText, 
  LineChart, 
  Sparkles, 
  Apple, 
  Heart, 
  ShieldCheck, 
  Calendar, 
  User, 
  Stethoscope, 
  Users, 
  ClipboardCheck, 
  TrendingUp, 
  FileSpreadsheet, 
  FileSignature,
  Menu,
  X
} from 'lucide-react';

export function Sidebar({ role = 'MOTHER' }: { role?: 'MOTHER' | 'DOCTOR' }) {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const motherNav = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Pregnancy Status', href: '/tracker', icon: Baby },
    { name: 'Health Tracking', href: '/timeline', icon: Activity },
    { name: 'Medical Reports', href: '/reports', icon: FileText },
    { name: 'Health Timeline', href: '/timeline', icon: LineChart },
    { name: 'AmmaSakhi AI', href: '/assistant', icon: Sparkles },
    { name: 'Nutrition', href: '/education', icon: Apple },
    { name: 'Breastfeeding', href: '/education', icon: Heart },
    { name: 'Postpartum Care', href: '/education', icon: Heart },
    { name: 'Exercise & Recovery', href: '/education', icon: ShieldCheck },
    { name: 'Appointments', href: '/dashboard', icon: Calendar },
    { name: 'Maternal Profile', href: '/profile', icon: User },
  ];

  const doctorNav = [
    { name: 'Dashboard', href: '/doctor', icon: LayoutDashboard },
    { name: 'Mothers Roster', href: '/doctor', icon: Users },
    { name: 'Medical Reports', href: '/reports', icon: ClipboardCheck },
    { name: 'Health Trends', href: '/timeline', icon: TrendingUp },
    { name: 'AI Summaries', href: '/doctor', icon: FileSpreadsheet },
    { name: 'Professional Notes', href: '/doctor', icon: FileSignature },
  ];

  const navItems = role === 'DOCTOR' ? doctorNav : motherNav;

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="md:hidden fixed bottom-5 right-5 z-50 w-12 h-12 rounded-full bg-rose-600 text-white shadow-xl flex items-center justify-center focus:outline-none"
        aria-label="Toggle navigation menu"
      >
        {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar Container */}
      <aside
        className={`fixed md:sticky top-16 left-0 z-40 w-64 bg-white border-r border-rose-100 h-[calc(100vh-4rem)] overflow-y-auto transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-4 space-y-6">
          
          <div className="px-3 py-2 bg-rose-50/80 rounded-2xl border border-rose-100">
            <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider block">Active Portal</span>
            <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5 mt-0.5">
              {role === 'DOCTOR' ? (
                <>
                  <Stethoscope className="w-4 h-4 text-purple-600" /> Doctor Review Portal
                </>
              ) : (
                <>
                  <Baby className="w-4 h-4 text-rose-500" /> Mother Care Portal
                </>
              )}
            </span>
          </div>

          <nav className="space-y-1">
            {navItems.map((item, idx) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={idx}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-xs transition-colors ${
                    isActive
                      ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold shadow-md shadow-rose-200'
                      : 'text-slate-600 hover:text-rose-600 hover:bg-rose-50/50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

        </div>
      </aside>
    </>
  );
}
