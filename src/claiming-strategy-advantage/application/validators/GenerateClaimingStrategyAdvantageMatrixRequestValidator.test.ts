import { describe, expect, it } from 'vitest';

import { validateGenerateClaimingStrategyAdvantageMatrixRequest } from './GenerateClaimingStrategyAdvantageMatrixRequestValidator';
import type { GenerateClaimingStrategyAdvantageMatrixRequest } from '../models/GenerateClaimingStrategyAdvantageMatrixModels';

function createRequest(
  overrides: Partial<GenerateClaimingStrategyAdvantageMatrixRequest> = {},
): GenerateClaimingStrategyAdvantageMatrixRequest {
  return {
    expectedLifeExpectancyAge: 90,
    estimates: Array.from({ length: 9 }, (_, index) => ({
      age: 62 + index,
      monthlyBenefitAmount: 1500 + index * 100,
    })),
    baselineClaimingAge: 62,
    advantageClaimingAges: [62, 67, 70],
    ...overrides,
  };
}

describe('GenerateClaimingStrategyAdvantageMatrixRequestValidator', () => {
  it('accepts a complete request with valid claiming ages', () => {
    const result =
      validateGenerateClaimingStrategyAdvantageMatrixRequest(createRequest());

    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it('rejects an invalid baseline claiming age', () => {
    const result = validateGenerateClaimingStrategyAdvantageMatrixRequest(
      createRequest({ baselineClaimingAge: 71 }),
    );

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain(
      'Baseline claiming age must be between 62 and 70.',
    );
  });

  it('rejects empty or repeated advantage claiming ages', () => {
    const emptyResult = validateGenerateClaimingStrategyAdvantageMatrixRequest(
      createRequest({ advantageClaimingAges: [] }),
    );
    const repeatedResult =
      validateGenerateClaimingStrategyAdvantageMatrixRequest(
        createRequest({ advantageClaimingAges: [62, 62] }),
      );

    expect(emptyResult.errors).toContain(
      'At least one advantage claiming age must be provided.',
    );
    expect(repeatedResult.errors).toContain(
      'advantage claiming age 62 must not be repeated.',
    );
  });
});
