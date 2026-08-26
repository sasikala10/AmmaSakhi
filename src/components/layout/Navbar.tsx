'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage, Language } from '@/lib/i18n';
import { DemoBanner } from '@/components/ui/DemoBanner';
import { Heart, Stethoscope, Sparkles, Languages, UserCheck, ShieldAlert, User } from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();

  const isDoctorRoute = pathname.startsWith('/doctor');

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-rose-100 shadow-sm transition-all">
      <DemoBanner />
      {/* Top Emergency Safety Banner */}
      <div className="bg-gradient-to-r from-rose-500 via-pink-600 to-purple-600 text-white text-xs py-1.5 px-4 text-center font-medium flex items-center justify-center gap-2">
        <ShieldAlert className="w-4 h-4 text-yellow-300 animate-pulse" />
        <span><strong>{t.motto}:</strong> {t.safetyDisclaimer}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Tagline */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center text-white shadow-md shadow-rose-200 group-hover:scale-105 transition-transform">
              <Heart className="w-6 h-6 fill-white" />
            </div>
            <div>
              <span className="text-xl font-extrabold bg-gradient-to-r from-rose-600 via-pink-600 to-purple-700 bg-clip-text text-transparent tracking-tight">
                {t.appName}
              </span>
              <span className="block text-[10px] font-semibold text-gray-500 tracking-wider uppercase">
                Maternal AI Care
              </span>
            </div>
          </Link>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-1 font-medium text-sm">
            <Link
              href="/"
              className={`px-3 py-2 rounded-lg transition-colors ${
                pathname === '/' ? 'text-rose-600 bg-rose-50 font-semibold' : 'text-gray-600 hover:text-rose-600 hover:bg-rose-50/50'
              }`}
            >
              {t.nav.home}
            </Link>

            <Link
              href="/tracker"
              className={`px-3 py-2 rounded-lg transition-colors ${
                pathname === '/tracker' ? 'text-rose-600 bg-rose-50 font-semibold' : 'text-gray-600 hover:text-rose-600 hover:bg-rose-50/50'
              }`}
            >
              {t.nav.tracker}
            </Link>

            <Link
              href="/timeline"
              className={`px-3 py-2 rounded-lg transition-colors ${
                pathname === '/timeline' ? 'text-rose-600 bg-rose-50 font-semibold' : 'text-gray-600 hover:text-rose-600 hover:bg-rose-50/50'
              }`}
            >
              {t.nav.records}
            </Link>

            <Link
              href="/reports"
              className={`px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                pathname === '/reports' ? 'text-rose-600 bg-rose-50 font-semibold' : 'text-gray-600 hover:text-rose-600 hover:bg-rose-50/50'
              }`}
            >
              <Sparkles className="w-4 h-4 text-rose-500 animate-spin-slow" />
              {t.nav.reports}
            </Link>

            <Link
              href="/assistant"
              className={`px-3 py-2 rounded-lg transition-colors ${
                pathname === '/assistant' ? 'text-rose-600 bg-rose-50 font-semibold' : 'text-gray-600 hover:text-rose-600 hover:bg-rose-50/50'
              }`}
            >
              {t.nav.assistant}
            </Link>

            <Link
              href="/education"
              className={`px-3 py-2 rounded-lg transition-colors ${
                pathname === '/education' ? 'text-rose-600 bg-rose-50 font-semibold' : 'text-gray-600 hover:text-rose-600 hover:bg-rose-50/50'
              }`}
            >
              {t.nav.education}
            </Link>

            <Link
              href="/profile"
              className={`px-3 py-2 rounded-lg transition-colors ${
                pathname === '/profile' ? 'text-rose-600 bg-rose-50 font-semibold' : 'text-gray-600 hover:text-rose-600 hover:bg-rose-50/50'
              }`}
            >
              Profile
            </Link>
          </nav>

          {/* Right Actions: Language Switcher & Role Buttons */}
          <div className="flex items-center gap-3">
            
            {/* Language Dropdown */}
            <div className="relative flex items-center gap-1.5 bg-rose-50/70 border border-rose-200/80 rounded-xl px-3 py-1.5 text-xs font-semibold text-rose-900">
              <Languages className="w-4 h-4 text-rose-600" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="bg-transparent focus:outline-none cursor-pointer pr-1"
              >
                <option value="en">English</option>
                <option value="te">తెలుగు (Telugu)</option>
                <option value="ta">தமிழ் (Tamil)</option>
              </select>
            </div>

            {/* Portal Switcher */}
            {isDoctorRoute ? (
              <Link
                href="/tracker"
                className="flex items-center gap-1.5 text-xs font-bold text-white bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 px-3.5 py-2 rounded-xl shadow-md shadow-rose-200 transition-all hover:scale-105"
              >
                <UserCheck className="w-4 h-4" />
                {t.nav.motherPortal}
              </Link>
            ) : (
              <Link
                href="/doctor"
                className="flex items-center gap-1.5 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 px-3.5 py-2 rounded-xl transition-all hover:scale-105"
              >
                <Stethoscope className="w-4 h-4 text-purple-600" />
                {t.nav.doctorPortal}
              </Link>
            )}

          </div>

        </div>
      </div>
    </header>
  );
}
