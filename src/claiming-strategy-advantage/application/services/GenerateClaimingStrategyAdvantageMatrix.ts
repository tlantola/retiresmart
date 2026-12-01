import { calculateClaimingStrategyAdvantageMatrix } from '../../domain/services/ClaimingStrategyAdvantageMatrixCalculator';
import { calculateClaimingStrategyAdvantageInsights } from '../../domain/services/ClaimingStrategyAdvantageInsightsCalculator';
import { calculateRetirementBenefitMatrix } from '../../../retirement-analysis-matrix/domain/services/RetirementBenefitMatrixCalculator';

import type {
  GenerateClaimingStrategyAdvantageMatrixRequest,
  GenerateClaimingStrategyAdvantageMatrixResponse,
} from '../models/GenerateClaimingStrategyAdvantageMatrixModels';
import { validateGenerateClaimingStrategyAdvantageMatrixRequest } from '../validators/GenerateClaimingStrategyAdvantageMatrixRequestValidator';

export function generateClaimingStrategyAdvantageMatrix(
  request: GenerateClaimingStrategyAdvantageMatrixRequest,
): GenerateClaimingStrategyAdvantageMatrixResponse {
  const validationResult =
    validateGenerateClaimingStrategyAdvantageMatrixRequest(request);

  if (!validationResult.isValid) {
    return {
      isSuccessful: false,
      validationErrors: validationResult.errors,
    };
  }

  const retirementBenefitMatrix = calculateRetirementBenefitMatrix(
    request.estimates,
    request.expectedLifeExpectancyAge,
  );
  const claimingStrategyAdvantageMatrix =
    calculateClaimingStrategyAdvantageMatrix(
      retirementBenefitMatrix,
      request.baselineClaimingAge,
      request.advantageClaimingAges,
    );
  const insights = calculateClaimingStrategyAdvantageInsights(
    claimingStrategyAdvantageMatrix,
    request.baselineClaimingAge,
    request.expectedLifeExpectancyAge,
  );

  return {
    isSuccessful: true,
    retirementBenefitMatrix,
    claimingStrategyAdvantageMatrix,
    insights,
  };
}
