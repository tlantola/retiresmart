import { describe, expect, it } from 'vitest';

import { validateGenerateRetirementBenefitMatrixRequest } from './GenerateRetirementBenefitMatrixRequestValidator';

import {
  MINIMUM_BENEFIT_AMOUNT,
  MAX_REASONABLE_BENEFIT_AMOUNT,
  MINIMUM_CLAIMING_AGE,
} from '../../domain/rules/BenefitRules';

import type { GenerateRetirementBenefitMatrixRequest } from '../models/GenerateRetirementBenefitMatrixModels';
import { createCompleteEstimateSet } from '../testFixtures/GenerateRetirementBenefitMatrixTestFixtures';

describe('GenerateRetirementBenefitMatrixRequestValidator', () => {
  it('rejects estimates when a later claiming age has a lower monthly benefit amount', () => {
    const request: GenerateRetirementBenefitMatrixRequest = {
      expectedLifeExpectancyAge: 90,
      estimates: createCompleteEstimateSet([
        2000, 1900, 2200, 2300, 2400, 2500, 2600, 2700, 2800,
      ]),
    };

    const result = validateGenerateRetirementBenefitMatrixRequest(request);

    expect(result.isValid).toBe(false);

    expect(result.errors).toContain(
      'Age 63 monthly benefit amount must be greater than or equal to age 62.',
    );
  });

  it('accepts estimates when monthly benefit amounts increase with claiming age', () => {
    const request: GenerateRetirementBenefitMatrixRequest = {
      expectedLifeExpectancyAge: 90,
      estimates: createCompleteEstimateSet(),
    };

    const result = validateGenerateRetirementBenefitMatrixRequest(request);

    expect(result.isValid).toBe(true);
  });

  it('accepts estimates when adjacent claiming ages have equal monthly benefit amounts', () => {
    const request: GenerateRetirementBenefitMatrixRequest = {
      expectedLifeExpectancyAge: 90,
      estimates: createCompleteEstimateSet([
        2000, 2000, 2000, 2000, 2000, 2000, 2000, 2000, 2000,
      ]),
    };

    const result = validateGenerateRetirementBenefitMatrixRequest(request);

    expect(result.isValid).toBe(true);
  });

  it('rejects benefit amounts below the minimum allowed amount', () => {
    const request: GenerateRetirementBenefitMatrixRequest = {
      expectedLifeExpectancyAge: 90,
      estimates: createCompleteEstimateSet([
        MINIMUM_BENEFIT_AMOUNT - 0.01,
        2100,
        2200,
        2300,
        2400,
        2500,
        2600,
        2700,
        2800,
      ]),
    };

    const result = validateGenerateRetirementBenefitMatrixRequest(request);

    expect(result.isValid).toBe(false);

    expect(result.errors).toContain(
      `Age 62 monthly benefit amount must be between ${MINIMUM_BENEFIT_AMOUNT} and ${MAX_REASONABLE_BENEFIT_AMOUNT}.`,
    );
  });

  it('rejects benefit amounts above the maximum allowed amount', () => {
    const request: GenerateRetirementBenefitMatrixRequest = {
      expectedLifeExpectancyAge: 90,
      estimates: createCompleteEstimateSet([
        MAX_REASONABLE_BENEFIT_AMOUNT + 0.01,
        2100,
        2200,
        2300,
        2400,
        2500,
        2600,
        2700,
        2800,
      ]),
    };

    const result = validateGenerateRetirementBenefitMatrixRequest(request);

    expect(result.isValid).toBe(false);

    expect(result.errors).toContain(
      `Age 62 monthly benefit amount must be between ${MINIMUM_BENEFIT_AMOUNT} and ${MAX_REASONABLE_BENEFIT_AMOUNT}.`,
    );
  });

  it('rejects projection end ages below the minimum claiming age', () => {
    const request: GenerateRetirementBenefitMatrixRequest = {
      expectedLifeExpectancyAge: MINIMUM_CLAIMING_AGE - 1,
      estimates: createCompleteEstimateSet(),
    };

    const result = validateGenerateRetirementBenefitMatrixRequest(request);

    expect(result.isValid).toBe(false);

    expect(result.errors).toContain(
      `Projection end age must be at least ${MINIMUM_CLAIMING_AGE}.`,
    );
  });

  it('rejects projection end ages below later claiming ages in a complete estimate set', () => {
    const request: GenerateRetirementBenefitMatrixRequest = {
      expectedLifeExpectancyAge: MINIMUM_CLAIMING_AGE,
      estimates: createCompleteEstimateSet(),
    };

    const result = validateGenerateRetirementBenefitMatrixRequest(request);

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain(
      'Projection end age must be greater than or equal to claiming age 63.',
    );
  });

  it('rejects benefit amounts when they are zero', () => {
    const request: GenerateRetirementBenefitMatrixRequest = {
      expectedLifeExpectancyAge: 80,
      estimates: createCompleteEstimateSet([
        0, 2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800,
      ]),
    };

    const result = validateGenerateRetirementBenefitMatrixRequest(request);

    expect(result.isValid).toBe(false);
  });

  it('returns an error when claiming ages are not sequential', () => {
    const request = {
      expectedLifeExpectancyAge: 90,
      estimates: createCompleteEstimateSet(),
    };

    request.estimates[2].age = 65;

    const result = validateGenerateRetirementBenefitMatrixRequest(request);

    expect(result.errors).toContain('Expected claiming age 64 but found 65.');
  });

  it('returns an error when life expectancy is before a claiming age', () => {
    const request = {
      expectedLifeExpectancyAge: 65,
      estimates: createCompleteEstimateSet(),
    };

    const result = validateGenerateRetirementBenefitMatrixRequest(request);

    expect(result.errors).toContain(
      'Projection end age must be greater than or equal to claiming age 66.',
    );
  });

  it('throws when an incomplete estimate set is provided', () => {
    expect(() => createCompleteEstimateSet([2000, 2100])).toThrow(
      'A complete claiming age estimate set requires 9 estimates.',
    );
  });
});
