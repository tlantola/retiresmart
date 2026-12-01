import { describe, expect, it } from 'vitest';

import type { ClaimingStrategyAdvantageMatrix } from '../models/ClaimingStrategyAdvantageMatrixModels';
import { calculateClaimingStrategyAdvantageInsights } from './ClaimingStrategyAdvantageInsightsCalculator';

describe('ClaimingStrategyAdvantageInsightsCalculator', () => {
  it('finds the first positive cell after prior negative values for each strategy', () => {
    const matrix: ClaimingStrategyAdvantageMatrix = {
      projectionAges: [75, 76, 77, 78],
      claimingAges: [62, 67, 70],
      values: [
        [0, -500, 200],
        [0, 0, 300],
        [0, 400, 500],
        [0, 800, 800],
      ],
    };

    const insights = calculateClaimingStrategyAdvantageInsights(matrix, 62, 77);

    expect(insights.breakEvenTransitions).toEqual([
      { claimingAge: 67, projectionAge: 77 },
    ]);
  });

  it('returns the maximum across the entire matrix with all tied positions', () => {
    const matrix: ClaimingStrategyAdvantageMatrix = {
      projectionAges: [75, 76, 77, 78],
      claimingAges: [62, 67, 70],
      values: [
        [0, -500, 200],
        [0, 0, 300],
        [0, 400, 500],
        [0, 800, 800],
      ],
    };

    const insights = calculateClaimingStrategyAdvantageInsights(matrix, 62, 77);

    expect(insights.largestLifetimeAdvantage).toEqual({
      advantageAmount: 800,
      positions: [
        { claimingAge: 67, projectionAge: 78 },
        { claimingAge: 70, projectionAge: 78 },
      ],
    });
  });

  it('returns all tied optimal strategies, including the baseline when applicable', () => {
    const matrix: ClaimingStrategyAdvantageMatrix = {
      projectionAges: [80, 81],
      claimingAges: [68, 70],
      values: [
        [-10, -5],
        [500, 500],
      ],
    };

    const insights = calculateClaimingStrategyAdvantageInsights(matrix, 67, 81);

    expect(insights.bestStrategiesAtLifeExpectancy).toEqual({
      claimingAges: [68, 70],
      advantageAmount: 500,
    });
  });

  it('reports no positive advantage and selects baseline when all strategies trail it', () => {
    const matrix: ClaimingStrategyAdvantageMatrix = {
      projectionAges: [75, 76],
      claimingAges: [65, 70],
      values: [
        [-300, -100],
        [-500, -200],
      ],
    };

    const insights = calculateClaimingStrategyAdvantageInsights(matrix, 68, 76);

    expect(insights.largestLifetimeAdvantage).toBeNull();
    expect(insights.bestStrategiesAtLifeExpectancy).toEqual({
      claimingAges: [68],
      advantageAmount: 0,
    });
  });

  it('includes the baseline among tied zero-advantage strategies only once', () => {
    const matrix: ClaimingStrategyAdvantageMatrix = {
      projectionAges: [81],
      claimingAges: [62, 70],
      values: [[0, 0]],
    };

    const insights = calculateClaimingStrategyAdvantageInsights(matrix, 62, 81);

    expect(insights.bestStrategiesAtLifeExpectancy).toEqual({
      claimingAges: [62, 70],
      advantageAmount: 0,
    });
  });

  it('rejects a life expectancy age missing from the matrix', () => {
    const matrix: ClaimingStrategyAdvantageMatrix = {
      projectionAges: [75],
      claimingAges: [67],
      values: [[0]],
    };

    expect(() =>
      calculateClaimingStrategyAdvantageInsights(matrix, 62, 76),
    ).toThrow(
      'Projection age 76 is not present in the claiming strategy advantage matrix.',
    );
  });
});
