import { describe, expect, it } from 'vitest';

import type {
  GenerateClaimingStrategyAdvantageMatrixRequest,
  GenerateClaimingStrategyAdvantageMatrixResponse,
} from '../models/GenerateClaimingStrategyAdvantageMatrixModels';
import { generateClaimingStrategyAdvantageMatrix } from './GenerateClaimingStrategyAdvantageMatrix';

function expectSuccess(
  response: GenerateClaimingStrategyAdvantageMatrixResponse,
) {
  expect(response.isSuccessful).toBe(true);

  if (!response.isSuccessful) {
    throw new Error('Expected successful response');
  }

  return response;
}

function createRequest(
  overrides: Partial<GenerateClaimingStrategyAdvantageMatrixRequest> = {},
): GenerateClaimingStrategyAdvantageMatrixRequest {
  return {
    expectedLifeExpectancyAge: 70,
    estimates: Array.from({ length: 9 }, (_, index) => ({
      age: 62 + index,
      monthlyBenefitAmount: 1500 + index * 100,
    })),
    baselineClaimingAge: 62,
    advantageClaimingAges: [62, 67, 70],
    ...overrides,
  };
}

describe('GenerateClaimingStrategyAdvantageMatrix', () => {
  it('returns the retirement benefit matrix and advantage matrix', () => {
    const response = expectSuccess(
      generateClaimingStrategyAdvantageMatrix(createRequest()),
    );

    expect(
      response.retirementBenefitMatrix.claimingAgeBenefits[62],
    ).toBeDefined();
    expect(response.claimingStrategyAdvantageMatrix.claimingAges).toEqual([
      62, 67, 70,
    ]);
    expect(response.claimingStrategyAdvantageMatrix.projectionAges).toContain(
      70,
    );
    expect(response.insights.bestStrategiesAtLifeExpectancy).toEqual({
      claimingAges: [62],
      advantageAmount: 0,
    });
  });

  it('returns validation errors without generating the matrices', () => {
    const response = generateClaimingStrategyAdvantageMatrix(
      createRequest({ advantageClaimingAges: [71] }),
    );

    expect(response.isSuccessful).toBe(false);

    if (response.isSuccessful) {
      throw new Error('Expected validation failure');
    }

    expect(response.validationErrors).toContain(
      'advantage claiming age 71 must be between 62 and 70.',
    );
  });
});
