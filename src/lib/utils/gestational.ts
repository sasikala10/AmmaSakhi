/**
 * Gestational Calculation Utility
 * Calculates estimated pregnancy week, trimester, days remaining, and progress.
 */

export interface GestationalInfo {
  estimatedWeek: number;
  trimester: '1st Trimester' | '2nd Trimester' | '3rd Trimester';
  daysRemaining: number | null;
  progressPercent: number;
  formattedDueDate: string | null;
  isValid: boolean;
}

export function calculateGestationalInfo(
  expectedDeliveryDate?: string | Date | null,
  manualWeek?: number | null
): GestationalInfo {
  let week = manualWeek && manualWeek > 0 && manualWeek <= 42 ? manualWeek : 24; // Default sensible fallback
  let daysRemaining: number | null = null;
  let formattedDueDate: string | null = null;
  let isValid = false;

  if (expectedDeliveryDate) {
    try {
      const due = new Date(expectedDeliveryDate);
      if (!isNaN(due.getTime())) {
        formattedDueDate = due.toISOString().split('T')[0];
        const today = new Date();
        const diffMs = due.getTime() - today.getTime();
        const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

        daysRemaining = Math.max(0, diffDays);

        // Standard gestational period is 280 days (40 weeks)
        const daysElapsed = 280 - diffDays;
        const calculatedWeek = Math.floor(daysElapsed / 7);

        // Ensure week is within safe range (1 to 42)
        if (calculatedWeek >= 1 && calculatedWeek <= 42) {
          week = calculatedWeek;
          isValid = true;
        }
      }
    } catch (err) {
      console.error("Invalid due date calculation", err);
    }
  }

  // Determine Trimester
  let trimester: '1st Trimester' | '2nd Trimester' | '3rd Trimester' = '2nd Trimester';
  if (week <= 13) {
    trimester = '1st Trimester';
  } else if (week <= 27) {
    trimester = '2nd Trimester';
  } else {
    trimester = '3rd Trimester';
  }

  // Progress percentage (bounded 0 - 100%)
  const progressPercent = Math.min(100, Math.max(0, Math.round((week / 40) * 100)));

  return {
    estimatedWeek: week,
    trimester,
    daysRemaining,
    progressPercent,
    formattedDueDate,
    isValid
  };
}

/**
 * Health Flag Checker
 * Checks for values requiring professional review without diagnosing conditions.
 */
export interface HealthFlag {
  field: string;
  message: string;
  severity: 'WARNING' | 'INFO';
}

export function checkHealthFlags(vitals: {
  systolicBp?: number | null;
  diastolicBp?: number | null;
  hemoglobin?: number | null;
  bloodGlucose?: number | null;
  weightKg?: number | null;
}): HealthFlag[] {
  const flags: HealthFlag[] = [];

  if (vitals.systolicBp && vitals.systolicBp >= 140) {
    flags.push({
      field: 'Blood Pressure',
      message: `Systolic BP of ${vitals.systolicBp} mmHg may require review by a qualified healthcare professional.`,
      severity: 'WARNING'
    });
  }

  if (vitals.diastolicBp && vitals.diastolicBp >= 90) {
    flags.push({
      field: 'Blood Pressure',
      message: `Diastolic BP of ${vitals.diastolicBp} mmHg may require review by a qualified healthcare professional.`,
      severity: 'WARNING'
    });
  }

  if (vitals.hemoglobin && vitals.hemoglobin < 11.0) {
    flags.push({
      field: 'Hemoglobin',
      message: `Hemoglobin reading of ${vitals.hemoglobin} g/dL is below target and may require review by a qualified healthcare professional.`,
      severity: 'WARNING'
    });
  }

  if (vitals.bloodGlucose && vitals.bloodGlucose > 140) {
    flags.push({
      field: 'Blood Glucose',
      message: `Blood glucose reading of ${vitals.bloodGlucose} mg/dL may require review by a qualified healthcare professional.`,
      severity: 'WARNING'
    });
  }

  return flags;
}
