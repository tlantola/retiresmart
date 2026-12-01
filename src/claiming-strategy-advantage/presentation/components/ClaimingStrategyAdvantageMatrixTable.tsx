import type { ClaimingStrategyAdvantageMatrix } from '../../domain/models/ClaimingStrategyAdvantageMatrixModels';

interface ClaimingStrategyAdvantageMatrixTableProps {
  baselineClaimingAge: number;
  matrix: ClaimingStrategyAdvantageMatrix;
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
}: ClaimingStrategyAdvantageMatrixTableProps) {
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
                Claim at age {claimingAge}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {matrix.projectionAges.map((projectionAge, projectionIndex) => (
            <tr key={projectionAge}>
              <th scope="row" aria-label={`Projection age ${projectionAge}`}>
                {projectionAge}
              </th>
              {matrix.claimingAges.map((claimingAge, claimingIndex) => {
                const value = matrix.values[projectionIndex][claimingIndex];
                const valueClass =
                  value > 0
                    ? 'advantage-positive'
                    : value < 0
                      ? 'advantage-negative'
                      : 'advantage-neutral';

                return (
                  <td className={valueClass} key={claimingAge}>
                    {currencyFormatter.format(value)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
