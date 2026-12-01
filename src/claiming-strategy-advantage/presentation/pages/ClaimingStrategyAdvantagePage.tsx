import { useState } from 'react';

import type { GenerateRetirementBenefitMatrixRequest } from '../../../retirement-analysis-matrix/application/models/GenerateRetirementBenefitMatrixModels';
import { BenefitInputForm } from '../../../retirement-analysis-matrix/presentation/components/BenefitInputForm';
import {
  CLAIMING_AGES,
  MINIMUM_CLAIMING_AGE,
} from '../../../retirement-analysis-matrix/domain/rules/BenefitRules';
import type {
  GenerateClaimingStrategyAdvantageMatrixRequest,
  GenerateClaimingStrategyAdvantageMatrixResponse,
} from '../../application/models/GenerateClaimingStrategyAdvantageMatrixModels';
import { generateClaimingStrategyAdvantageMatrix } from '../../application/services/GenerateClaimingStrategyAdvantageMatrix';
import { ClaimingStrategyAdvantageMatrixTable } from '../components/ClaimingStrategyAdvantageMatrixTable';

export function ClaimingStrategyAdvantagePage() {
  const [baselineClaimingAge, setBaselineClaimingAge] =
    useState<number>(MINIMUM_CLAIMING_AGE);
  const [advantageClaimingAges, setAdvantageClaimingAges] = useState<number[]>([
    ...CLAIMING_AGES,
  ]);
  const [response, setResponse] =
    useState<GenerateClaimingStrategyAdvantageMatrixResponse | null>(null);

  const handleCalculate = (
    benefitRequest: GenerateRetirementBenefitMatrixRequest,
  ) => {
    const request: GenerateClaimingStrategyAdvantageMatrixRequest = {
      ...benefitRequest,
      baselineClaimingAge,
      advantageClaimingAges,
    };

    setResponse(generateClaimingStrategyAdvantageMatrix(request));
  };

  const toggleAdvantageClaimingAge = (claimingAge: number) => {
    setAdvantageClaimingAges((currentAges) =>
      currentAges.includes(claimingAge)
        ? currentAges.filter((age) => age !== claimingAge)
        : [...currentAges, claimingAge].sort((first, second) => first - second),
    );
  };

  return (
    <section className="advantage-page">
      <header className="advantage-page__heading">
        <p className="advantage-page__eyebrow">Retirement planning analysis</p>
        <h1>Claiming Strategy Advantage</h1>
        <p>
          Compare cumulative retirement benefits at each projection age against
          a baseline claiming age.
        </p>
      </header>

      <section
        className="advantage-settings"
        aria-labelledby="advantage-settings-heading"
      >
        <h2 id="advantage-settings-heading">Comparison settings</h2>
        <div className="advantage-settings__fields">
          <div className="advantage-settings__baseline">
            <label htmlFor="baseline-claiming-age">Baseline claiming age</label>
            <select
              id="baseline-claiming-age"
              value={baselineClaimingAge}
              onChange={(event) =>
                setBaselineClaimingAge(Number(event.target.value))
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
                    onChange={() => toggleAdvantageClaimingAge(claimingAge)}
                  />
                  Claim at age {claimingAge}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <p className="advantage-settings__hint">
          Set these options, enter your monthly benefit estimates below, then
          select Calculate.
        </p>
      </section>

      <section
        className="advantage-inputs"
        aria-label="Monthly retirement benefit estimates"
      >
        <BenefitInputForm onCalculate={handleCalculate} />
      </section>

      {response && !response.isSuccessful && (
        <section
          className="advantage-errors"
          role="alert"
          aria-labelledby="advantage-errors-heading"
        >
          <h2 id="advantage-errors-heading">
            Review your claiming strategy details
          </h2>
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
          <h2 id="advantage-results-heading">Benefit advantage by age</h2>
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
    </section>
  );
}
