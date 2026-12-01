import type {
  BenefitDifferenceAmount,
  ClaimingStrategyDifferenceMatrix,
} from '../models/ClaimingStrategyComparisonMatrixModels';

import type {
  Age,
  RetirementBenefitMatrix,
} from '../../../retirement-analysis-matrix/domain/models/RetirementBenefitModels';

export function calculateClaimingStrategyComparisonMatrix(
  retirementBenefitMatrix: RetirementBenefitMatrix,
  baselineClaimingAge: Age,
  comparisonClaimingAges: Age[],
): ClaimingStrategyDifferenceMatrix {
  const projectionAges = getProjectionAges(retirementBenefitMatrix);

  const values: BenefitDifferenceAmount[][] = [];

  for (const projectionAge of projectionAges) {
    const row: BenefitDifferenceAmount[] = [];

    const baselineBenefitAmount =
      retirementBenefitMatrix.claimingAgeBenefits[baselineClaimingAge]
        ?.cumulativeBenefitAmountByAge[projectionAge] ?? 0;

    for (const claimingAge of comparisonClaimingAges) {
      const currentBenefitAmount =
        retirementBenefitMatrix.claimingAgeBenefits[claimingAge]
          ?.cumulativeBenefitAmountByAge[projectionAge] ?? 0;

      row.push(currentBenefitAmount - baselineBenefitAmount);
    }

    values.push(row);
  }

  return {
    projectionAges,
    claimingAges: [...comparisonClaimingAges],
    values,
  };
}

function getProjectionAges(
  retirementBenefitMatrix: RetirementBenefitMatrix,
): Age[] {
  const ages = new Set<Age>();

  for (const claimingAgeBenefit of Object.values(
    retirementBenefitMatrix.claimingAgeBenefits,
  )) {
    for (const age of Object.keys(
      claimingAgeBenefit.cumulativeBenefitAmountByAge,
    )) {
      ages.add(Number(age));
    }
  }

  return Array.from(ages).sort((a, b) => a - b);
}
