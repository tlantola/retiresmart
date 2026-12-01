import type { RetirementBenefitMatrix } from '../../domain/models/RetirementBenefitModels';

interface RetirementBenefitMatrixTableProps {
  matrix: RetirementBenefitMatrix;
}

export function RetirementBenefitMatrixTable({
  matrix,
}: RetirementBenefitMatrixTableProps) {
  const projections = Object.values(matrix.claimingAgeBenefits);

  if (projections.length === 0) {
    return null;
  }

  const projectionAges = Object.keys(
    projections[0].cumulativeBenefitAmountByAge,
  );

  return (
    <>
      <h3>Retirement Benefit Matrix</h3>

      <div
        className="retirement-benefit-table-scroll"
        role="region"
        aria-label="Retirement benefit matrix"
        tabIndex={0}
      >
        <table className="retirement-benefit-table">
          <thead>
            <tr>
              <th>Age / Claiming Age</th>

              {projections.map((projection) => (
                <th key={projection.claimingAge}>{projection.claimingAge}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {projectionAges.map((projectionAge) => {
              const valuesForAge = projections
                .map(
                  (projection) =>
                    projection.cumulativeBenefitAmountByAge[
                      Number(projectionAge)
                    ],
                )
                .filter((value): value is number => value !== undefined);

              const maximumValue = Math.max(...valuesForAge);

              return (
                <tr key={projectionAge}>
                  <td>{projectionAge}</td>

                  {projections.map((projection) => {
                    const value =
                      projection.cumulativeBenefitAmountByAge[
                        Number(projectionAge)
                      ];

                    const isOptimalStrategy =
                      value !== undefined && value === maximumValue;

                    return (
                      <td
                        key={projection.claimingAge}
                        style={{
                          backgroundColor: isOptimalStrategy
                            ? '#90EE90'
                            : undefined,
                          fontWeight: isOptimalStrategy ? 'bold' : undefined,
                        }}
                      >
                        {value === undefined
                          ? ''
                          : value.toLocaleString('en-US', {
                              style: 'currency',
                              currency: 'USD',
                              maximumFractionDigits: 0,
                            })}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
