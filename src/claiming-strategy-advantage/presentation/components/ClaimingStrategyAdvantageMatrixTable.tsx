import type {
  ClaimingStrategyAdvantageMatrix,
  ClaimingStrategyBreakEvenTransition,
} from '../../domain/models/ClaimingStrategyAdvantageMatrixModels';
import { findMaximumValueIndices } from '../../../shared/presentation/findMaximumValueIndices';

interface ClaimingStrategyAdvantageMatrixTableProps {
  baselineClaimingAge: number;
  matrix: ClaimingStrategyAdvantageMatrix;
  breakEvenTransitions: ClaimingStrategyBreakEvenTransition[];
}

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
  signDisplay: 'exceptZero',
});

export function ClaimingStrategyAdvantageMatrixTable({
  baselineClaimingAge,
  matrix,
  breakEvenTransitions,
}: ClaimingStrategyAdvantageMatrixTableProps) {
  const breakEvenProjectionAges = new Map(
    breakEvenTransitions.map((transition) => [
      transition.claimingAge,
      transition.projectionAge,
    ]),
  );

  return (
    <div
      className="advantage-table-scroll"
      role="region"
      aria-label="Claiming strategy advantage matrix"
      tabIndex={0}
    >
      <table className="advantage-table">
        <caption>
          Cumulative benefit advantage compared with claiming at age{' '}
          {baselineClaimingAge}.
        </caption>
        <thead>
          <tr>
            <th scope="col">Projection age</th>
            {matrix.claimingAges.map((claimingAge) => (
              <th scope="col" key={claimingAge}>
                <span>Claim at age {claimingAge}</span>
                <span className="advantage-table__break-even">
                  {breakEvenProjectionAges.has(claimingAge)
                    ? `Break-even: age ${breakEvenProjectionAges.get(claimingAge)}`
                    : 'Break-even not observed'}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {matrix.projectionAges.map((projectionAge, projectionIndex) => {
            const rowValues = matrix.values[projectionIndex];
            const maximumValueIndices = findMaximumValueIndices(rowValues);

            return (
              <tr key={projectionAge}>
                <th scope="row" aria-label={`Projection age ${projectionAge}`}>
                  {projectionAge}
                </th>
                {matrix.claimingAges.map((claimingAge, claimingIndex) => {
                  const value = rowValues[claimingIndex];
                  const valueClass =
                    value > 0
                      ? 'advantage-positive'
                      : value < 0
                        ? 'advantage-negative'
                        : 'advantage-neutral';
                  const isRowMaximum = maximumValueIndices.has(claimingIndex);
                  const isBreakEvenTransition =
                    breakEvenProjectionAges.get(claimingAge) === projectionAge;
                  const cellClasses = [
                    valueClass,
                    isRowMaximum ? 'matrix-cell--row-maximum' : undefined,
                    isBreakEvenTransition ? 'advantage-break-even' : undefined,
                  ]
                    .filter(Boolean)
                    .join(' ');

                  return (
                    <td
                      className={cellClasses}
                      aria-label={
                        isBreakEvenTransition
                          ? `Break-even transition for claiming age ${claimingAge} at projection age ${projectionAge}: ${currencyFormatter.format(value)}`
                          : undefined
                      }
                      key={claimingAge}
                    >
                      {currencyFormatter.format(value)}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
