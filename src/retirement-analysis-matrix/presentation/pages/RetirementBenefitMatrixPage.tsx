import { useMemo } from 'react';

import type { GenerateRetirementBenefitMatrixRequest } from '../../application/models/GenerateRetirementBenefitMatrixModels';
import { generateRetirementBenefitMatrix } from '../../application/services/GenerateRetirementBenefitMatrix';
import { RetirementBenefitMatrixTable } from '../components/RetirementBenefitMatrixTable';

interface RetirementBenefitMatrixPageProps {
  request: GenerateRetirementBenefitMatrixRequest | null;
}

export function RetirementBenefitMatrixPage({
  request,
}: RetirementBenefitMatrixPageProps) {
  const response = useMemo(
    () => (request ? generateRetirementBenefitMatrix(request) : null),
    [request],
  );

  return (
    <section aria-label="Retirement benefit matrix results">
      {!response && (
        <p>Enter your retirement inputs above and select Calculate to begin.</p>
      )}

      {response && !response.isSuccessful && (
        <div className="analysis-validation-errors" role="alert">
          <ul>
            {response.validationErrors.map((error, index) => (
              <li key={`${error}-${index}`}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {response?.isSuccessful && (
        <RetirementBenefitMatrixTable matrix={response.matrix} />
      )}
    </section>
  );
}
