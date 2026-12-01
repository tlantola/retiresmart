import type { Age } from '../../../retirement-analysis-matrix/domain/models/RetirementBenefitModels';

export type BenefitDifferenceAmount = number;

export interface ClaimingStrategyDifferenceMatrix {
  projectionAges: Age[];
  claimingAges: Age[];
  values: BenefitDifferenceAmount[][];
}
