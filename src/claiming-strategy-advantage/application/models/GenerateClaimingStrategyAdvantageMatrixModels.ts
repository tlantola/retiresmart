import type {
  Age,
  PersonalizedMonthlyRetirementBenefitEstimate,
  RetirementBenefitMatrix,
} from '../../../retirement-analysis-matrix/domain/models/RetirementBenefitModels';
import type { ClaimingStrategyAdvantageMatrix } from '../../domain/models/ClaimingStrategyAdvantageMatrixModels';

export interface GenerateClaimingStrategyAdvantageMatrixRequest {
  expectedLifeExpectancyAge: Age;
  estimates: PersonalizedMonthlyRetirementBenefitEstimate[];
  baselineClaimingAge: Age;
  advantageClaimingAges: Age[];
}

export interface GenerateClaimingStrategyAdvantageMatrixSuccess {
  isSuccessful: true;
  retirementBenefitMatrix: RetirementBenefitMatrix;
  claimingStrategyAdvantageMatrix: ClaimingStrategyAdvantageMatrix;
}

export interface GenerateClaimingStrategyAdvantageMatrixFailure {
  isSuccessful: false;
  validationErrors: string[];
}

export type GenerateClaimingStrategyAdvantageMatrixResponse =
  | GenerateClaimingStrategyAdvantageMatrixSuccess
  | GenerateClaimingStrategyAdvantageMatrixFailure;
