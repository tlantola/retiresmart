import { useMemo } from 'react';

import type { GenerateRetirementBenefitMatrixRequest } from '../../../retirement-analysis-matrix/application/models/GenerateRetirementBenefitMatrixModels';
import { CLAIMING_AGES } from '../../../retirement-analysis-matrix/domain/rules/BenefitRules';
import type { GenerateClaimingStrategyAdvantageMatrixRequest } from '../../application/models/GenerateClaimingStrategyAdvantageMatrixModels';
import { generateClaimingStrategyAdvantageMatrix } from '../../application/services/GenerateClaimingStrategyAdvantageMatrix';
import { ClaimingStrategyAdvantageMatrixTable } from '../components/ClaimingStrategyAdvantageMatrixTable';

interface ClaimingStrategyAdvantagePageProps {
  request: GenerateRetirementBenefitMatrixRequest | null;
  baselineClaimingAge: number;
  advantageClaimingAges: number[];
  onBaselineClaimingAgeChange: (claimingAge: number) => void;
  onAdvantageClaimingAgesChange: (claimingAges: number[]) => void;
}

export function ClaimingStrategyAdvantagePage({
  request,
  baselineClaimingAge,
  advantageClaimingAges,
  onBaselineClaimingAgeChange,
  onAdvantageClaimingAgesChange,
}: ClaimingStrategyAdvantagePageProps) {
  const response = useMemo(() => {
    if (!request) {
      return null;
    }

    const advantageRequest: GenerateClaimingStrategyAdvantageMatrixRequest = {
      ...request,
      baselineClaimingAge,
      advantageClaimingAges,
    };

    return generateClaimingStrategyAdvantageMatrix(advantageRequest);
  }, [request, baselineClaimingAge, advantageClaimingAges]);

  return (
    <section className="advantage-page">
      <header className="advantage-page__heading">
        <p className="advantage-page__eyebrow">Retirement planning analysis</p>
        <h2>Claiming Strategy Advantage</h2>
        <p>
          Compare cumulative retirement benefits at each projection age against
          a baseline claiming age.
        </p>
      </header>

      <section
        className="advantage-settings"
        aria-labelledby="advantage-settings-heading"
      >
        <h3 id="advantage-settings-heading">Comparison settings</h3>
        <div className="advantage-settings__fields">
          <div className="advantage-settings__baseline">
            <label htmlFor="baseline-claiming-age">Baseline claiming age</label>
            <select
              id="baseline-claiming-age"
              value={baselineClaimingAge}
              onChange={(event) =>
                onBaselineClaimingAgeChange(Number(event.target.value))
              }
            >
              {CLAIMING_AGES.map((claimingAge) => (
                <option key={claimingAge} value={claimingAge}>
                  Age {claimingAge}
                </option>
              ))}
            </select>
          </div>

          <fieldset className="advantage-settings__ages">
            <legend>Claiming ages to compare</legend>
            <p>Select the claiming strategies to include in the matrix.</p>
            <div className="advantage-settings__age-options">
              {CLAIMING_AGES.map((claimingAge) => (
                <label key={claimingAge}>
                  <input
                    type="checkbox"
                    checked={advantageClaimingAges.includes(claimingAge)}
                    onChange={() =>
                      onAdvantageClaimingAgesChange(
                        advantageClaimingAges.includes(claimingAge)
                          ? advantageClaimingAges.filter(
                              (age) => age !== claimingAge,
                            )
                          : [...advantageClaimingAges, claimingAge].sort(
                              (first, second) => first - second,
                            ),
                      )
                    }
                  />
                  Claim at age {claimingAge}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <p className="advantage-settings__hint">
          Set these options, then select Calculate in Shared retirement inputs
          above.
        </p>
      </section>

      {response && !response.isSuccessful && (
        <section
          className="advantage-errors"
          role="alert"
          aria-labelledby="advantage-errors-heading"
        >
          <h3 id="advantage-errors-heading">
            Review your claiming strategy details
          </h3>
          <ul>
            {response.validationErrors.map((error, index) => (
              <li key={`${error}-${index}`}>{error}</li>
            ))}
          </ul>
        </section>
      )}

      {response?.isSuccessful && (
        <section
          className="advantage-results"
          aria-labelledby="advantage-results-heading"
        >
          <h3 id="advantage-results-heading">Benefit advantage by age</h3>
          <p>
            Positive amounts indicate more cumulative benefits than the
            baseline. Negative amounts indicate fewer.
          </p>
          <ClaimingStrategyAdvantageMatrixTable
            baselineClaimingAge={baselineClaimingAge}
            matrix={response.claimingStrategyAdvantageMatrix}
          />
        </section>
      )}
      {!response && (
        <p>Enter your retirement inputs above and select Calculate to begin.</p>
      )}
    </section>
  );
}
