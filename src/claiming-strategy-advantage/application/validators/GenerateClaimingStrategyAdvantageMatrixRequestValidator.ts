import {
  CLAIMING_AGES,
  MINIMUM_CLAIMING_AGE,
  MAXIMUM_CLAIMING_AGE,
} from '../../../retirement-analysis-matrix/domain/rules/BenefitRules';
import { validateGenerateRetirementBenefitMatrixRequest } from '../../../retirement-analysis-matrix/application/validators/GenerateRetirementBenefitMatrixRequestValidator';
import type { ValidationResult } from '../../../retirement-analysis-matrix/application/models/ValidationResult';
import type { GenerateClaimingStrategyAdvantageMatrixRequest } from '../models/GenerateClaimingStrategyAdvantageMatrixModels';

export function validateGenerateClaimingStrategyAdvantageMatrixRequest(
  request: GenerateClaimingStrategyAdvantageMatrixRequest,
): ValidationResult {
  const retirementBenefitMatrixValidation =
    validateGenerateRetirementBenefitMatrixRequest({
      expectedLifeExpectancyAge: request.expectedLifeExpectancyAge,
      estimates: request.estimates,
    });
  const errors = [...retirementBenefitMatrixValidation.errors];

  if (!CLAIMING_AGES.includes(request.baselineClaimingAge)) {
    errors.push(
      `Baseline claiming age must be between ${MINIMUM_CLAIMING_AGE} and ${MAXIMUM_CLAIMING_AGE}.`,
    );
  }

  if (request.advantageClaimingAges.length === 0) {
    errors.push('At least one advantage claiming age must be provided.');
  }

  const seenClaimingAges = new Set<number>();

  for (const claimingAge of request.advantageClaimingAges) {
    if (!CLAIMING_AGES.includes(claimingAge)) {
      errors.push(
        `advantage claiming age ${claimingAge} must be between ${MINIMUM_CLAIMING_AGE} and ${MAXIMUM_CLAIMING_AGE}.`,
      );
    }

    if (seenClaimingAges.has(claimingAge)) {
      errors.push(
        `advantage claiming age ${claimingAge} must not be repeated.`,
      );
    }

    seenClaimingAges.add(claimingAge);
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
