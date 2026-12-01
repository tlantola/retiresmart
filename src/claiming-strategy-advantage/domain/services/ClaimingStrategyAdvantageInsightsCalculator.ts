import type { Age } from '../../../retirement-analysis-matrix/domain/models/RetirementBenefitModels';
import type {
  BestStrategiesAtLifeExpectancy,
  ClaimingStrategyAdvantageInsights,
  ClaimingStrategyAdvantageMatrix,
  ClaimingStrategyAdvantagePosition,
  ClaimingStrategyBreakEvenTransition,
  LargestLifetimeAdvantage,
} from '../models/ClaimingStrategyAdvantageMatrixModels';

export function calculateClaimingStrategyAdvantageInsights(
  matrix: ClaimingStrategyAdvantageMatrix,
  baselineClaimingAge: Age,
  expectedLifeExpectancyAge: Age,
): ClaimingStrategyAdvantageInsights {
  const lifeExpectancyIndex = matrix.projectionAges.indexOf(
    expectedLifeExpectancyAge,
  );

  if (lifeExpectancyIndex === -1) {
    throw new Error(
      `Projection age ${expectedLifeExpectancyAge} is not present in the claiming strategy advantage matrix.`,
    );
  }

  return {
    breakEvenTransitions: calculateBreakEvenTransitions(matrix),
    largestLifetimeAdvantage: calculateLargestLifetimeAdvantage(matrix),
    bestStrategiesAtLifeExpectancy: calculateBestStrategiesAtLifeExpectancy(
      matrix,
      lifeExpectancyIndex,
      baselineClaimingAge,
    ),
  };
}

function calculateBreakEvenTransitions(
  matrix: ClaimingStrategyAdvantageMatrix,
): ClaimingStrategyBreakEvenTransition[] {
  const transitions: ClaimingStrategyBreakEvenTransition[] = [];

  for (
    let claimingIndex = 0;
    claimingIndex < matrix.claimingAges.length;
    claimingIndex += 1
  ) {
    let hasPriorNegativeValue = false;

    for (
      let projectionIndex = 0;
      projectionIndex < matrix.projectionAges.length;
      projectionIndex += 1
    ) {
      const value = matrix.values[projectionIndex][claimingIndex];

      if (value < 0) {
        hasPriorNegativeValue = true;
      } else if (value > 0 && hasPriorNegativeValue) {
        transitions.push({
          claimingAge: matrix.claimingAges[claimingIndex],
          projectionAge: matrix.projectionAges[projectionIndex],
        });
        break;
      }
    }
  }

  return transitions;
}

function calculateLargestLifetimeAdvantage(
  matrix: ClaimingStrategyAdvantageMatrix,
): LargestLifetimeAdvantage | null {
  let largestAmount = 0;
  const positions: ClaimingStrategyAdvantagePosition[] = [];

  for (
    let projectionIndex = 0;
    projectionIndex < matrix.projectionAges.length;
    projectionIndex += 1
  ) {
    for (
      let claimingIndex = 0;
      claimingIndex < matrix.claimingAges.length;
      claimingIndex += 1
    ) {
      const advantageAmount = matrix.values[projectionIndex][claimingIndex];

      if (advantageAmount > largestAmount) {
        largestAmount = advantageAmount;
        positions.length = 0;
      }

      if (advantageAmount > 0 && advantageAmount === largestAmount) {
        positions.push({
          claimingAge: matrix.claimingAges[claimingIndex],
          projectionAge: matrix.projectionAges[projectionIndex],
        });
      }
    }
  }

  return positions.length === 0
    ? null
    : {
        advantageAmount: largestAmount,
        positions,
      };
}

function calculateBestStrategiesAtLifeExpectancy(
  matrix: ClaimingStrategyAdvantageMatrix,
  lifeExpectancyIndex: number,
  baselineClaimingAge: Age,
): BestStrategiesAtLifeExpectancy {
  const candidates = [
    { claimingAge: baselineClaimingAge, advantageAmount: 0 },
    ...matrix.claimingAges.map((claimingAge, claimingIndex) => ({
      claimingAge,
      advantageAmount: matrix.values[lifeExpectancyIndex][claimingIndex],
    })),
  ];
  const greatestAdvantage = Math.max(
    ...candidates.map((candidate) => candidate.advantageAmount),
  );
  const claimingAges = candidates
    .filter((candidate) => candidate.advantageAmount === greatestAdvantage)
    .map((candidate) => candidate.claimingAge);

  return {
    claimingAges: [...new Set(claimingAges)].sort(
      (first, second) => first - second,
    ),
    advantageAmount: greatestAdvantage,
  };
}
