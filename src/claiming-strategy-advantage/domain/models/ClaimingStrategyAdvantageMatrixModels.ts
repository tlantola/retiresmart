import type { Age } from '../../../retirement-analysis-matrix/domain/models/RetirementBenefitModels';

export type BenefitDifferenceAmount = number;

export interface ClaimingStrategyAdvantageMatrix {
  projectionAges: Age[];
  claimingAges: Age[];
  values: BenefitDifferenceAmount[][];
}
