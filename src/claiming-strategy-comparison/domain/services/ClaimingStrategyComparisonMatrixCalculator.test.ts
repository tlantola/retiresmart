import { describe, it, expect } from 'vitest';

import { calculateClaimingStrategyComparisonMatrix } from './ClaimingStrategyComparisonMatrixCalculator';

describe('ClaimingStrategyComparisonMatrixCalculator', () => {
  it('calculates benefit differences relative to a baseline claiming age', () => {
    const retirementBenefitMatrix = {
      claimingAgeBenefits: {
        62: {
          claimingAge: 62,
          cumulativeBenefitAmountByAge: {
            62: 34068,
            63: 68136,
            64: 102204,
          },
        },
        63: {
          claimingAge: 63,
          cumulativeBenefitAmountByAge: {
            63: 36456,
            64: 72912,
          },
        },
      },
    };

    const matrix = calculateClaimingStrategyComparisonMatrix(
      retirementBenefitMatrix,
      62,
      [62, 63],
    );

    expect(matrix.projectionAges).toEqual([62, 63, 64]);

    expect(matrix.claimingAges).toEqual([62, 63]);

    expect(matrix.values).toEqual([
      [0, -34068],
      [0, -31680],
      [0, -29292],
    ]);
  });

  it('returns zero for the baseline claiming age column', () => {
    const retirementBenefitMatrix = {
      claimingAgeBenefits: {
        62: {
          claimingAge: 62,
          cumulativeBenefitAmountByAge: {
            62: 34068,
            63: 68136,
            64: 102204,
          },
        },
        63: {
          claimingAge: 63,
          cumulativeBenefitAmountByAge: {
            63: 36456,
            64: 72912,
          },
        },
      },
    };

    const matrix = calculateClaimingStrategyComparisonMatrix(
      retirementBenefitMatrix,
      62,
      [62, 63],
    );

    expect(matrix.values[0][0]).toBe(0);
    expect(matrix.values[1][0]).toBe(0);
    expect(matrix.values[2][0]).toBe(0);
  });

  it('supports arbitrary comparison claiming age ranges', () => {
    const retirementBenefitMatrix = {
      claimingAgeBenefits: {
        64: {
          claimingAge: 64,
          cumulativeBenefitAmountByAge: {
            64: 1000,
            65: 2000,
          },
        },
        65: {
          claimingAge: 65,
          cumulativeBenefitAmountByAge: {
            65: 800,
          },
        },
        66: {
          claimingAge: 66,
          cumulativeBenefitAmountByAge: {
            66: 500,
          },
        },
        67: {
          claimingAge: 67,
          cumulativeBenefitAmountByAge: {
            67: 250,
          },
        },
        68: {
          claimingAge: 68,
          cumulativeBenefitAmountByAge: {
            68: 100,
          },
        },
      },
    };

    const matrix = calculateClaimingStrategyComparisonMatrix(
      retirementBenefitMatrix,
      64,
      [64, 65, 66, 67, 68],
    );

    expect(matrix.claimingAges).toEqual([64, 65, 66, 67, 68]);

    expect(matrix.values[0]).toHaveLength(5);
    expect(matrix.values[1]).toHaveLength(5);
  });
});
