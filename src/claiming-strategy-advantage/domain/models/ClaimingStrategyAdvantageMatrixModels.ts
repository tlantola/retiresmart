import type { Age } from '../../../retirement-analysis-matrix/domain/models/RetirementBenefitModels';

export type BenefitDifferenceAmount = number;

export interface ClaimingStrategyAdvantageMatrix {
  projectionAges: Age[];
  claimingAges: Age[];
  values: BenefitDifferenceAmount[][];
}

export interface ClaimingStrategyBreakEvenTransition {
  claimingAge: Age;
  projectionAge: Age;
}

export interface ClaimingStrategyAdvantagePosition {
  claimingAge: Age;
  projectionAge: Age;
}

export interface LargestLifetimeAdvantage {
  advantageAmount: BenefitDifferenceAmount;
  positions: ClaimingStrategyAdvantagePosition[];
}

export interface BestStrategiesAtLifeExpectancy {
  claimingAges: Age[];
  advantageAmount: BenefitDifferenceAmount;
}

export interface ClaimingStrategyAdvantageInsights {
  breakEvenTransitions: ClaimingStrategyBreakEvenTransition[];
  largestLifetimeAdvantage: LargestLifetimeAdvantage | null;
  bestStrategiesAtLifeExpectancy: BestStrategiesAtLifeExpectancy;
}
