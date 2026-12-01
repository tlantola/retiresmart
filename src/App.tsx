import { useState } from 'react';

import { RetirementBenefitMatrixPage } from './retirement-analysis-matrix/presentation/pages/RetirementBenefitMatrixPage';
import { ClaimingStrategyAdvantagePage } from './claiming-strategy-advantage/presentation/pages/ClaimingStrategyAdvantagePage';
import './claiming-strategy-advantage/presentation/ClaimingStrategyAdvantage.css';

function App() {
  const [activePage, setActivePage] = useState<
    'retirement-benefits' | 'claiming-strategy-advantage'
  >('retirement-benefits');

  return (
    <div className="advantage-app">
      <nav
        className="advantage-app__navigation"
        aria-label="Retirement planning analyses"
      >
        <button
          type="button"
          aria-current={
            activePage === 'retirement-benefits' ? 'page' : undefined
          }
          onClick={() => setActivePage('retirement-benefits')}
        >
          Retirement benefit matrix
        </button>
        <button
          type="button"
          aria-current={
            activePage === 'claiming-strategy-advantage' ? 'page' : undefined
          }
          onClick={() => setActivePage('claiming-strategy-advantage')}
        >
          Claiming strategy advantage
        </button>
      </nav>

      <main className="advantage-app__content">
        {activePage === 'retirement-benefits' ? (
          <RetirementBenefitMatrixPage />
        ) : (
          <ClaimingStrategyAdvantagePage />
        )}
      </main>
    </div>
  );
}

export default App;
