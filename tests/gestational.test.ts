import { describe, it, expect } from 'vitest';
import { checkHealthFlags } from '../src/lib/utils/gestational';

describe('checkHealthFlags', () => {

  it('returns no flags for normal vitals', () => {
    const result = checkHealthFlags({
      systolicBp: 120,
      diastolicBp: 80,
      hemoglobin: 12,
      bloodGlucose: 100,
    });

    expect(result).toHaveLength(0);
  });

  it('flags high systolic blood pressure', () => {
    const result = checkHealthFlags({
      systolicBp: 140,
    });

    expect(result).toHaveLength(1);
    expect(result[0].field).toBe('Blood Pressure');
    expect(result[0].severity).toBe('WARNING');
  });

  it('flags high diastolic blood pressure', () => {
    const result = checkHealthFlags({
      diastolicBp: 90,
    });

    expect(result).toHaveLength(1);
    expect(result[0].field).toBe('Blood Pressure');
  });

  it('flags low hemoglobin', () => {
    const result = checkHealthFlags({
      hemoglobin: 10.5,
    });

    expect(result).toHaveLength(1);
    expect(result[0].field).toBe('Hemoglobin');
    expect(result[0].severity).toBe('WARNING');
  });

  it('flags high blood glucose', () => {
    const result = checkHealthFlags({
      bloodGlucose: 150,
    });

    expect(result).toHaveLength(1);
    expect(result[0].field).toBe('Blood Glucose');
  });

  it('can return multiple health flags', () => {
    const result = checkHealthFlags({
      systolicBp: 150,
      diastolicBp: 95,
      hemoglobin: 10,
      bloodGlucose: 160,
    });

    expect(result).toHaveLength(4);
  });

});