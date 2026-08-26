'use client';

import React, { useState } from 'react';
import { useMaternalStore } from '@/lib/store/maternalStore';
import { useLanguage } from '@/lib/i18n';
import { calculateGestationalInfo } from '@/lib/utils/gestational';
import { 
  User, 
  Heart, 
  Calendar, 
  Save, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles,
  Baby,
  RefreshCw,
  Info
} from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { MedicalDisclaimer } from '@/components/ui/MedicalDisclaimer';

export default function ProfilePage() {
  const { t } = useLanguage();
  const { profile, updateProfile, pregnancy, updatePregnancy, isDemoMode } = useMaternalStore();

  // Local state for editing form
  const [formData, setFormData] = useState({
    name: profile.name,
    age: profile.age?.toString() || '',
    heightCm: profile.heightCm?.toString() || '',
    weightKg: profile.weightKg?.toString() || '',
    bloodGroup: profile.bloodGroup || '',
    dietaryPreference: profile.dietaryPreference || '',
    allergies: profile.allergies || '',
    existingConditions: profile.existingConditions || '',
    previousPregnanciesCount: profile.previousPregnanciesCount?.toString() || '0',
    status: pregnancy.status,
    expectedDeliveryDate: pregnancy.expectedDeliveryDate || '',
    manualWeek: pregnancy.manualWeek?.toString() || '24',
    notes: pregnancy.notes || '',
  });

  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Calculate live gestational week preview if due date is provided
  const gestCalc = calculateGestationalInfo(
    formData.expectedDeliveryDate,
    formData.manualWeek ? parseInt(formData.manualWeek) : null
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      // Validate age range if provided
      if (formData.age && (parseInt(formData.age) < 14 || parseInt(formData.age) > 60)) {
        setErrorMessage('Please enter a realistic age (14–60 years).');
        setSaving(false);
        return;
      }

      updateProfile({
        name: formData.name,
        age: formData.age ? parseInt(formData.age) : null,
        heightCm: formData.heightCm ? parseFloat(formData.heightCm) : null,
        weightKg: formData.weightKg ? parseFloat(formData.weightKg) : null,
        bloodGroup: formData.bloodGroup,
        dietaryPreference: formData.dietaryPreference,
        allergies: formData.allergies,
        existingConditions: formData.existingConditions,
        previousPregnanciesCount: parseInt(formData.previousPregnanciesCount) || 0,
      });

      updatePregnancy({
        status: formData.status as any,
        expectedDeliveryDate: formData.expectedDeliveryDate,
        manualWeek: gestCalc.estimatedWeek,
        notes: formData.notes,
      });

      setSuccessMessage('Profile and pregnancy details saved successfully!');
    } catch (err) {
      setErrorMessage('Failed to save profile. Please check your inputs.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-rose-100 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold mb-2">
            <User className="w-4 h-4 text-rose-600" />
            <span>Mother Profile Management</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900">Maternal Profile & Health Baseline</h1>
          <p className="text-slate-600 text-sm mt-1">Keep your profile updated so your care overview and gestational tracker stay accurate.</p>
        </div>

        {isDemoMode && (
          <Badge variant="amber">
            <Sparkles className="w-3.5 h-3.5" /> Demo Mode Active
          </Badge>
        )}
      </div>

      <MedicalDisclaimer />

      {/* Success / Error Messages */}
      {successMessage && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-sm font-semibold flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Section 1: Basic Identity */}
        <Card className="space-y-6">
          <CardHeader title="1. Personal Information" subtitle="Basic maternal details" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Full Name *"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <Input
              label="Age (Years) (Optional)"
              type="number"
              placeholder="e.g. 26"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              helperText="Optional — leave blank if unknown"
            />
          </div>
        </Card>

        {/* Section 2: Pregnancy Status & Calculation */}
        <Card className="space-y-6">
          <CardHeader
            title="2. Current Pregnancy & Milestone Settings"
            subtitle="Est. gestational week updates automatically if Due Date is provided"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Maternal Status *
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm bg-white text-slate-900 focus:ring-2 focus:ring-rose-500 focus:outline-none"
              >
                <option value="PREGNANT">Currently Pregnant</option>
                <option value="DELIVERED">Delivered (Postpartum)</option>
                <option value="POSTPARTUM">Postpartum Healing</option>
              </select>
            </div>

            <Input
              label="Expected Delivery Date (EDD) (Optional)"
              type="date"
              value={formData.expectedDeliveryDate}
              onChange={(e) => setFormData({ ...formData, expectedDeliveryDate: e.target.value })}
              helperText="Calculates week automatically"
            />

            <Input
              label="Manual Pregnancy Week (Optional)"
              type="number"
              min={1}
              max={42}
              value={formData.manualWeek}
              onChange={(e) => setFormData({ ...formData, manualWeek: e.target.value })}
              helperText="e.g. Week 24"
            />
          </div>

          {/* Live Gestational Calculation Card */}
          <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-100 flex items-center justify-between text-xs sm:text-sm text-slate-800">
            <div className="flex items-center gap-2">
              <Baby className="w-5 h-5 text-rose-600" />
              <span>
                <strong>Calculated Stage:</strong> {gestCalc.trimester} (Week {gestCalc.estimatedWeek} of 40)
              </span>
            </div>
            {gestCalc.daysRemaining !== null && (
              <Badge variant="rose">
                ~{gestCalc.daysRemaining} Days Remaining
              </Badge>
            )}
          </div>
        </Card>

        {/* Section 3: Physical & Clinical History (Optional) */}
        <Card className="space-y-6">
          <CardHeader
            title="3. Health Baseline & History"
            subtitle="All fields in this section are optional"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              label="Height (cm) (Optional)"
              type="number"
              placeholder="e.g. 162"
              value={formData.heightCm}
              onChange={(e) => setFormData({ ...formData, heightCm: e.target.value })}
            />

            <Input
              label="Pre-pregnancy / Base Weight (kg) (Optional)"
              type="number"
              step="0.1"
              placeholder="e.g. 62.0"
              value={formData.weightKg}
              onChange={(e) => setFormData({ ...formData, weightKg: e.target.value })}
            />

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Blood Group (Optional)
              </label>
              <select
                value={formData.bloodGroup}
                onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm bg-white text-slate-900 focus:ring-2 focus:ring-rose-500 focus:outline-none"
              >
                <option value="">Not Specified / Unknown</option>
                <option value="A+">A +ve</option>
                <option value="A-">A -ve</option>
                <option value="B+">B +ve</option>
                <option value="B-">B -ve</option>
                <option value="O+">O +ve</option>
                <option value="O-">O -ve</option>
                <option value="AB+">AB +ve</option>
                <option value="AB-">AB -ve</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Dietary Preference (Optional)
              </label>
              <select
                value={formData.dietaryPreference}
                onChange={(e) => setFormData({ ...formData, dietaryPreference: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm bg-white text-slate-900 focus:ring-2 focus:ring-rose-500 focus:outline-none"
              >
                <option value="">Not Specified</option>
                <option value="Vegetarian">Vegetarian</option>
                <option value="Non-Vegetarian">Non-Vegetarian</option>
                <option value="Eggetarian">Eggetarian</option>
                <option value="Vegan">Vegan</option>
              </select>
            </div>

            <Input
              label="Allergies (Optional)"
              placeholder="e.g. Penicillin, Peanuts, None"
              value={formData.allergies}
              onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
            />

            <Input
              label="Existing Health Conditions (Optional)"
              placeholder="e.g. Thyroid, Diabetes, None"
              value={formData.existingConditions}
              onChange={(e) => setFormData({ ...formData, existingConditions: e.target.value })}
            />
          </div>

          <Input
            label="Previous Pregnancies Count (Optional)"
            type="number"
            min={0}
            value={formData.previousPregnanciesCount}
            onChange={(e) => setFormData({ ...formData, previousPregnanciesCount: e.target.value })}
            helperText="Number of prior pregnancies"
          />
        </Card>

        {/* Submit Button */}
        <div className="flex justify-end pt-4">
          <Button
            type="submit"
            disabled={saving}
            variant="primary"
            size="lg"
            icon={saving ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
          >
            <span>{saving ? 'Saving Profile...' : 'Save Profile Settings'}</span>
          </Button>
        </div>

      </form>

    </div>
  );
}
