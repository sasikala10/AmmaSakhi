'use client';

import React, { createContext, useContext, useState } from 'react';

export interface MotherProfileState {
  name: string;
  age: number | null;
  heightCm: number | null;
  weightKg: number | null;
  bloodGroup: string;
  dietaryPreference: string;
  allergies: string;
  existingConditions: string;
  previousPregnanciesCount: number;
}

export interface PregnancyState {
  status: 'PREGNANT' | 'DELIVERED' | 'POSTPARTUM';
  expectedDeliveryDate: string;
  manualWeek: number | null;
  notes: string;
}

export interface HealthRecordItem {
  id: string;
  date: string;
  gestationalWeek: number;
  systolicBp: number | null;
  diastolicBp: number | null;
  weightKg: number | null;
  hemoglobin: number | null;
  bloodGlucose: number | null;
  source: 'Mother entered' | 'Doctor' | 'Laboratory' | 'Medical report';
  notes: string;
}

export interface SymptomRecordItem {
  id: string;
  symptomName: string;
  severity: 'MILD' | 'MODERATE' | 'SEVERE';
  date: string;
  notes: string;
}

export interface MedicalReportStoreItem {
  id: string;
  filename: string;
  reportType: string;
  uploadDate: string;
  reportDate: string;
  status: 'PENDING_REVIEW' | 'CONFIRMED' | 'REJECTED';
  extractedData: any;
}

// Fictional Demo Data for "Anitha"
export const DEMO_PROFILE: MotherProfileState = {
  name: 'Anitha (Demo Mode — Fictional)',
  age: 26,
  heightCm: 162,
  weightKg: 64.5,
  bloodGroup: 'B+',
  dietaryPreference: 'Vegetarian',
  allergies: 'None reported',
  existingConditions: 'Mild thyroid history',
  previousPregnanciesCount: 0,
};

export const DEMO_PREGNANCY: PregnancyState = {
  status: 'PREGNANT',
  expectedDeliveryDate: new Date(Date.now() + 84 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // ~12 weeks out
  manualWeek: 28,
  notes: 'Routine 2nd trimester care',
};

export const DEMO_HEALTH_RECORDS: HealthRecordItem[] = [
  { id: 'h1', date: '2026-07-01', gestationalWeek: 20, systolicBp: 116, diastolicBp: 76, weightKg: 61.0, hemoglobin: 11.8, bloodGlucose: 86, source: 'Laboratory', notes: 'Routine blood screening' },
  { id: 'h2', date: '2026-07-20', gestationalWeek: 23, systolicBp: 118, diastolicBp: 78, weightKg: 62.5, hemoglobin: 11.2, bloodGlucose: 90, source: 'Doctor', notes: 'Regular clinic checkup' },
  { id: 'h3', date: '2026-08-10', gestationalWeek: 26, systolicBp: 122, diastolicBp: 80, weightKg: 63.8, hemoglobin: 10.4, bloodGlucose: 94, source: 'Mother entered', notes: 'Logged home vitals' },
  { id: 'h4', date: '2026-08-25', gestationalWeek: 28, systolicBp: 124, diastolicBp: 82, weightKg: 64.5, hemoglobin: 10.8, bloodGlucose: 92, source: 'Mother entered', notes: 'Latest check' },
];

export const DEMO_SYMPTOMS: SymptomRecordItem[] = [
  { id: 's1', symptomName: 'Nausea', severity: 'MILD', date: '2026-06-15', notes: 'Morning light sickness' },
  { id: 's2', symptomName: 'Swelling', severity: 'MILD', date: '2026-08-20', notes: 'Mild ankle edema in evenings' },
  { id: 's3', symptomName: 'Fatigue', severity: 'MODERATE', date: '2026-08-24', notes: 'Felt tired after walking' },
];

export const DEMO_MEDICAL_REPORTS: MedicalReportStoreItem[] = [
  {
    id: 'mr1',
    filename: 'anemia_cbc_report.pdf',
    reportType: 'Complete Blood Count (CBC)',
    uploadDate: '2026-08-20',
    reportDate: '2026-08-20',
    status: 'CONFIRMED',
    extractedData: {
      reportType: 'Complete Blood Count (CBC)',
      reportDate: '2026-08-20',
      bloodPressure: { systolic: 122, diastolic: 80, uncertain: false },
      hemoglobin: { value: 10.8, unit: 'g/dL', uncertain: false },
      bloodGlucose: { value: 88, unit: 'mg/dL', uncertain: false },
      weight: { value: 63.5, unit: 'kg', uncertain: false },
      otherTests: [
        { name: 'Red Blood Cell Count (RBC)', value: '3.9', unit: 'M/µL', referenceRange: '4.0 - 5.2 M/µL', uncertain: false }
      ],
      summary: 'Hemoglobin level is recorded at 10.8 g/dL. Lower hemoglobin values can sometimes be associated with anemia, but only a qualified healthcare professional can interpret your result in clinical context.',
      itemsForProfessionalReview: [
        'Hemoglobin level (10.8 g/dL) is below typical pregnancy reference target (11.0 g/dL) and may require review by a qualified healthcare professional.'
      ]
    }
  }
];

interface MaternalContextType {
  isDemoMode: boolean;
  toggleDemoMode: () => void;
  profile: MotherProfileState;
  updateProfile: (data: Partial<MotherProfileState>) => void;
  pregnancy: PregnancyState;
  updatePregnancy: (data: Partial<PregnancyState>) => void;
  healthRecords: HealthRecordItem[];
  addHealthRecord: (record: Omit<HealthRecordItem, 'id'>) => void;
  symptomRecords: SymptomRecordItem[];
  addSymptomRecord: (symptom: Omit<SymptomRecordItem, 'id'>) => void;
  medicalReports: MedicalReportStoreItem[];
  addMedicalReport: (report: Omit<MedicalReportStoreItem, 'id'>) => string;
  confirmMedicalReport: (reportId: string, confirmedValues: {
    systolicBp?: number | null;
    diastolicBp?: number | null;
    hemoglobin?: number | null;
    bloodGlucose?: number | null;
    weightKg?: number | null;
    reportDate?: string;
    gestationalWeek?: number;
  }) => boolean;
  resetAllData: () => void;
}

const DEFAULT_PROFILE: MotherProfileState = {
  name: 'Ananya Sharma',
  age: 25,
  heightCm: null,
  weightKg: null,
  bloodGroup: '',
  dietaryPreference: '',
  allergies: '',
  existingConditions: '',
  previousPregnanciesCount: 0,
};

const DEFAULT_PREGNANCY: PregnancyState = {
  status: 'PREGNANT',
  expectedDeliveryDate: '',
  manualWeek: 24,
  notes: '',
};

const MaternalContext = createContext<MaternalContextType | undefined>(undefined);

export function MaternalProvider({ children }: { children: React.ReactNode }) {
  const [isDemoMode, setIsDemoMode] = useState<boolean>(true);
  const [profile, setProfile] = useState<MotherProfileState>(DEMO_PROFILE);
  const [pregnancy, setPregnancy] = useState<PregnancyState>(DEMO_PREGNANCY);
  const [healthRecords, setHealthRecords] = useState<HealthRecordItem[]>(DEMO_HEALTH_RECORDS);
  const [symptomRecords, setSymptomRecords] = useState<SymptomRecordItem[]>(DEMO_SYMPTOMS);
  const [medicalReports, setMedicalReports] = useState<MedicalReportStoreItem[]>(DEMO_MEDICAL_REPORTS);

  const toggleDemoMode = () => {
    if (!isDemoMode) {
      setIsDemoMode(true);
      setProfile(DEMO_PROFILE);
      setPregnancy(DEMO_PREGNANCY);
      setHealthRecords(DEMO_HEALTH_RECORDS);
      setSymptomRecords(DEMO_SYMPTOMS);
      setMedicalReports(DEMO_MEDICAL_REPORTS);
    } else {
      setIsDemoMode(false);
      setProfile(DEFAULT_PROFILE);
      setPregnancy(DEFAULT_PREGNANCY);
      setHealthRecords([]);
      setSymptomRecords([]);
      setMedicalReports([]);
    }
  };

  const updateProfile = (data: Partial<MotherProfileState>) => {
    setProfile((prev) => ({ ...prev, ...data }));
  };

  const updatePregnancy = (data: Partial<PregnancyState>) => {
    setPregnancy((prev) => ({ ...prev, ...data }));
  };

  const addHealthRecord = (record: Omit<HealthRecordItem, 'id'>) => {
    const newRecord: HealthRecordItem = {
      ...record,
      id: 'hr_' + Date.now(),
    };
    setHealthRecords((prev) => [...prev, newRecord]);
  };

  const addSymptomRecord = (symptom: Omit<SymptomRecordItem, 'id'>) => {
    const newSymptom: SymptomRecordItem = {
      ...symptom,
      id: 'sym_' + Date.now(),
    };
    setSymptomRecords((prev) => [...prev, newSymptom]);
  };

  const addMedicalReport = (report: Omit<MedicalReportStoreItem, 'id'>) => {
    const id = 'mr_' + Date.now();
    const newReport: MedicalReportStoreItem = {
      ...report,
      id,
    };
    setMedicalReports((prev) => [newReport, ...prev]);
    return id;
  };

  const confirmMedicalReport = (reportId: string, confirmedValues: {
    systolicBp?: number | null;
    diastolicBp?: number | null;
    hemoglobin?: number | null;
    bloodGlucose?: number | null;
    weightKg?: number | null;
    reportDate?: string;
    gestationalWeek?: number;
  }) => {
    // Check if duplicate record for exact date & vitals already exists
    const recDate = confirmedValues.reportDate || new Date().toISOString().split('T')[0];
    const isDuplicate = healthRecords.some(
      (r) => r.date === recDate && r.source === 'Medical report' && r.hemoglobin === confirmedValues.hemoglobin
    );

    if (isDuplicate) {
      console.warn("Potential duplicate report record detected.");
    }

    // Add new HealthRecord with source set as "Medical report"
    addHealthRecord({
      date: recDate,
      gestationalWeek: confirmedValues.gestationalWeek || 28,
      systolicBp: confirmedValues.systolicBp || null,
      diastolicBp: confirmedValues.diastolicBp || null,
      weightKg: confirmedValues.weightKg || null,
      hemoglobin: confirmedValues.hemoglobin || null,
      bloodGlucose: confirmedValues.bloodGlucose || null,
      source: 'Medical report',
      notes: `Extracted from medical report (${recDate})`,
    });

    // Update status to CONFIRMED
    setMedicalReports((prev) =>
      prev.map((rpt) => (rpt.id === reportId ? { ...rpt, status: 'CONFIRMED' } : rpt))
    );

    return true;
  };

  const resetAllData = () => {
    setIsDemoMode(false);
    setProfile(DEFAULT_PROFILE);
    setPregnancy(DEFAULT_PREGNANCY);
    setHealthRecords([]);
    setSymptomRecords([]);
    setMedicalReports([]);
  };

  return (
    <MaternalContext.Provider
      value={{
        isDemoMode,
        toggleDemoMode,
        profile,
        updateProfile,
        pregnancy,
        updatePregnancy,
        healthRecords,
        addHealthRecord,
        symptomRecords,
        addSymptomRecord,
        medicalReports,
        addMedicalReport,
        confirmMedicalReport,
        resetAllData,
      }}
    >
      {children}
    </MaternalContext.Provider>
  );
}

export function useMaternalStore() {
  const context = useContext(MaternalContext);
  if (!context) {
    throw new Error('useMaternalStore must be used within MaternalProvider');
  }
  return context;
}
