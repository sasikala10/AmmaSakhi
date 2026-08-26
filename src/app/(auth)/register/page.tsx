'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/i18n';
import { Heart, UserCheck, Stethoscope, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { MedicalDisclaimer } from '@/components/ui/MedicalDisclaimer';

export default function RegisterPage() {
  const { t } = useLanguage();
  const router = useRouter();

  const [role, setRole] = useState<'MOTHER' | 'DOCTOR'>('MOTHER');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [stage, setStage] = useState('PREGNANCY');
  const [preferredLang, setPreferredLang] = useState('en');
  const [medicalRegNumber, setMedicalRegNumber] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (role === 'DOCTOR') {
      router.push('/doctor');
    } else {
      router.push('/dashboard');
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4 py-12 bg-gradient-to-b from-rose-50/50 via-white to-slate-50">
      <div className="w-full max-w-lg space-y-6">
        
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-rose-200">
            <Heart className="w-7 h-7 fill-white" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Join {t.appName}</h1>
          <p className="text-slate-600 text-sm">Create your maternal care or professional doctor account</p>
        </div>

        <Card className="shadow-xl space-y-6">
          
          {/* Role Selection Tabs */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Account Type:
            </label>
            <div className="grid grid-cols-2 gap-3">
              
              <button
                type="button"
                onClick={() => setRole('MOTHER')}
                className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                  role === 'MOTHER'
                    ? 'bg-rose-50 border-rose-500 shadow-md ring-2 ring-rose-400/20'
                    : 'bg-white border-slate-200 hover:border-rose-200'
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-rose-500 text-white flex items-center justify-center mb-2">
                  <UserCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-sm text-slate-900">Mother / Patient</div>
                  <div className="text-[11px] text-slate-500">Track pregnancy, vitals, & AI guidance</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setRole('DOCTOR')}
                className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                  role === 'DOCTOR'
                    ? 'bg-purple-50 border-purple-500 shadow-md ring-2 ring-purple-400/20'
                    : 'bg-white border-slate-200 hover:border-purple-200'
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center mb-2">
                  <Stethoscope className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-sm text-slate-900">Healthcare Professional</div>
                  <div className="text-[11px] text-slate-500">Review SBAR summaries & patient logs</div>
                </div>
              </button>

            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            <Input
              label="Full Name"
              type="text"
              placeholder={role === 'DOCTOR' ? 'Dr. Sunitha Reddy' : 'Ananya Sharma'}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              label="Password"
              type="password"
              placeholder="Create a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {role === 'MOTHER' ? (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Current Stage
                  </label>
                  <select
                    value={stage}
                    onChange={(e) => setStage(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm bg-white text-slate-900 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  >
                    <option value="PREGNANCY">Pregnancy</option>
                    <option value="DELIVERY">Delivery Prep</option>
                    <option value="POSTPARTUM">Postpartum</option>
                    <option value="BREASTFEEDING">Breastfeeding</option>
                    <option value="RECOVERY">Recovery</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Language
                  </label>
                  <select
                    value={preferredLang}
                    onChange={(e) => setPreferredLang(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm bg-white text-slate-900 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  >
                    <option value="en">English</option>
                    <option value="te">తెలుగు (Telugu)</option>
                    <option value="ta">தமிழ் (Tamil)</option>
                  </select>
                </div>
              </div>
            ) : (
              <Input
                label="Medical License / Registration No."
                type="text"
                placeholder="e.g. MCI-123456"
                value={medicalRegNumber}
                onChange={(e) => setMedicalRegNumber(e.target.value)}
                required
              />
            )}

            <Button type="submit" variant="primary" size="lg" className="w-full pt-2">
              <span>Complete Registration</span>
              <ArrowRight className="w-4 h-4" />
            </Button>

          </form>

          <div className="pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
            Already registered?{' '}
            <Link href="/login" className="font-bold text-rose-600 hover:underline">
              Sign In
            </Link>
          </div>
        </Card>

        <MedicalDisclaimer compact className="justify-center" />

      </div>
    </div>
  );
}
